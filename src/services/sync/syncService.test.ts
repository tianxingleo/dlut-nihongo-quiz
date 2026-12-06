import { describe, it, expect, vi, beforeEach } from 'vitest'
import type {
  DeviceInfo,
  DevicePayload,
  MergedSyncData,
  SyncImportResult,
  SyncRecordCounts,
  SyncStoreAdapter,
} from '../../types/sync'
import { SYNC_PAYLOAD_VERSION, SyncError } from '../../types/sync'
import {
  __resetSyncForTests,
  computeDebounceDelay,
  connect,
  getSyncStateSnapshot,
  parseSyncManifest,
  planDeviceFileUpload,
  readDeviceEnvelope,
  setSyncStoreAdapter,
  syncNow,
  SYNC_DEBOUNCE_MIN_MS,
  SYNC_DEBOUNCE_MAX_MS,
  SYNC_SHARD_PART_BYTES,
  SYNC_SHARD_THRESHOLD_BYTES,
} from './syncService'
import { createSyncGist, findSyncGist, getGist, patchGist } from './gistClient'
import { encryptPayload } from './crypto'

vi.mock('./gistClient', () => ({
  createSyncGist: vi.fn(),
  findSyncGist: vi.fn(),
  getGist: vi.fn(),
  patchGist: vi.fn(),
  listOwnGists: vi.fn(),
}))

const createSyncGistMock = vi.mocked(createSyncGist)
const findSyncGistMock = vi.mocked(findSyncGist)
const getGistMock = vi.mocked(getGist)
const patchGistMock = vi.mocked(patchGist)

/** 内存版适配器桩：行为对标第二阶段的 Dexie 实现 */
function createStubAdapter(): SyncStoreAdapter & { data: MergedSyncData; dirty: boolean } {
  const stub = {
    name: 'stub',
    dirty: false,
    data: {
      attempts: [],
      questionStats: [],
      tagStats: [],
      sessions: [],
      settings: [],
    } as MergedSyncData,
    async exportPayload(device: DeviceInfo): Promise<DevicePayload> {
      return {
        version: SYNC_PAYLOAD_VERSION,
        device,
        exportedAt: new Date().toISOString(),
        attempts: [...stub.data.attempts],
        questionStats: [...stub.data.questionStats],
        tagStats: [...stub.data.tagStats],
        sessions: [...stub.data.sessions],
        settings: [...stub.data.settings],
      }
    },
    async importPayload(merged: MergedSyncData): Promise<SyncImportResult> {
      stub.data = {
        attempts: [...merged.attempts],
        questionStats: [...merged.questionStats],
        tagStats: [...merged.tagStats],
        sessions: [...merged.sessions],
        settings: [...merged.settings],
      }
      return {
        attemptsAdded: 0,
        statsUpdated: 0,
        tagsUpdated: 0,
        sessionsAdded: 0,
        settingsUpdated: 0,
      }
    },
    async isDirty(): Promise<boolean> {
      return stub.dirty
    },
    async markDirty(): Promise<void> {
      stub.dirty = true
    },
    async clearDirty(): Promise<void> {
      stub.dirty = false
    },
    async getPendingCount(): Promise<number> {
      return stub.dirty ? 1 : 0
    },
    async getRecordCounts(): Promise<SyncRecordCounts> {
      return {
        attempts: stub.data.attempts.length,
        questions: stub.data.questionStats.length,
        tags: stub.data.tagStats.length,
        sessions: stub.data.sessions.length,
      }
    },
  }
  return stub
}

const TOKEN = 'ghp_测试令牌'
const PASSWORD = '同步密码'

function emptyGist(gistId: string, manifestDevices: Record<string, object> = {}) {
  return {
    id: gistId,
    description: 'DLUT Quiz Sync',
    updated_at: new Date().toISOString(),
    files: {
      'manifest.json': {
        filename: 'manifest.json',
        content: JSON.stringify({ version: SYNC_PAYLOAD_VERSION, devices: manifestDevices }),
      },
    },
  }
}

beforeEach(() => {
  __resetSyncForTests()
  vi.clearAllMocks()
})

describe('调度常量与清单容错', () => {
  it('批量延迟落在 60～120 秒窗口内', () => {
    for (let i = 0; i < 200; i++) {
      const delay = computeDebounceDelay()
      expect(delay).toBeGreaterThanOrEqual(SYNC_DEBOUNCE_MIN_MS)
      expect(delay).toBeLessThanOrEqual(SYNC_DEBOUNCE_MAX_MS)
    }
  })

  it('清单缺失或损坏时按空清单处理', () => {
    expect(parseSyncManifest(undefined)).toEqual({ version: 1, devices: {} })
    expect(parseSyncManifest('不是 JSON')).toEqual({ version: 1, devices: {} })
    expect(parseSyncManifest('[1,2]')).toEqual({ version: 1, devices: {} })
  })

  it('正常清单解析出设备条目', () => {
    const manifest = parseSyncManifest(
      JSON.stringify({ version: 1, devices: { a: { deviceId: 'a' } } }),
    )
    expect(manifest.devices.a.deviceId).toBe('a')
  })
})

describe('连接流程', () => {
  it('首次使用建 gist：写入清单与本设备文件', async () => {
    setSyncStoreAdapter(createStubAdapter())
    findSyncGistMock.mockResolvedValue(null)
    createSyncGistMock.mockResolvedValue({
      id: 'gist-new',
      description: 'DLUT Quiz Sync',
      updated_at: '',
      files: {},
    })
    getGistMock.mockResolvedValue(emptyGist('gist-new'))
    patchGistMock.mockResolvedValue(emptyGist('gist-new'))

    const snapshot = await connect({ token: TOKEN, password: PASSWORD, rememberToken: false })

    expect(findSyncGistMock).toHaveBeenCalledWith(TOKEN, 'DLUT Quiz Sync')
    expect(createSyncGistMock).toHaveBeenCalledTimes(1)
    const [, description, files] = createSyncGistMock.mock.calls[0] as [
      string,
      string,
      Record<string, { content: string }>,
    ]
    expect(description).toBe('DLUT Quiz Sync')
    const fileNames = Object.keys(files).sort()
    expect(fileNames).toHaveLength(2)
    expect(fileNames[0]).toMatch(/^device-.+\.json$/)
    expect(fileNames[1]).toBe('manifest.json')
    expect(snapshot.connected).toBe(true)
    expect(snapshot.gistId).toBe('gist-new')
  })

  it('老用户自动找回已有 gist，不建新 gist', async () => {
    setSyncStoreAdapter(createStubAdapter())
    findSyncGistMock.mockResolvedValue('gist-old')
    getGistMock.mockResolvedValue(emptyGist('gist-old'))
    patchGistMock.mockResolvedValue(emptyGist('gist-old'))

    const snapshot = await connect({ token: TOKEN, password: PASSWORD, rememberToken: true })

    expect(createSyncGistMock).not.toHaveBeenCalled()
    expect(snapshot.gistId).toBe('gist-old')
    expect(getSyncStateSnapshot().connected).toBe(true)
  })

  it('支持手动填写 gist id', async () => {
    setSyncStoreAdapter(createStubAdapter())
    getGistMock.mockResolvedValue(emptyGist('gist-manual'))
    patchGistMock.mockResolvedValue(emptyGist('gist-manual'))

    const snapshot = await connect({
      token: TOKEN,
      password: PASSWORD,
      rememberToken: false,
      gistId: 'gist-manual',
    })
    expect(findSyncGistMock).not.toHaveBeenCalled()
    expect(snapshot.gistId).toBe('gist-manual')
  })

  it('Token 格式错误直接拒绝，不发起请求', async () => {
    await expect(
      connect({ token: '不对的令牌', password: PASSWORD, rememberToken: false }),
    ).rejects.toThrow('Token 格式不正确')
    expect(findSyncGistMock).not.toHaveBeenCalled()
  })
})

describe('同步主流程', () => {
  async function connectForSync(): Promise<void> {
    setSyncStoreAdapter(createStubAdapter())
    findSyncGistMock.mockResolvedValue('gist-1')
    getGistMock.mockResolvedValue(emptyGist('gist-1'))
    patchGistMock.mockResolvedValue(emptyGist('gist-1'))
    await connect({ token: TOKEN, password: PASSWORD, rememberToken: false })
    vi.clearAllMocks()
  }

  it('并发同步只执行一轮（互斥锁防重入）', async () => {
    await connectForSync()
    getGistMock.mockResolvedValue(emptyGist('gist-1'))

    const [first, second] = await Promise.all([syncNow(), syncNow()])
    const statuses = [first.status, second.status].sort()
    // 一轮真正执行（up-to-date），另一轮被锁挡回 busy
    expect(statuses).toEqual(['busy', 'up-to-date'])
    expect(getGistMock).toHaveBeenCalledTimes(1)
  })

  it('上传时只写本设备文件与清单', async () => {
    const adapter = createStubAdapter()
    adapter.dirty = true
    setSyncStoreAdapter(adapter)
    findSyncGistMock.mockResolvedValue('gist-1')
    getGistMock.mockResolvedValue(emptyGist('gist-1'))
    patchGistMock.mockResolvedValue(emptyGist('gist-1'))
    await connect({ token: TOKEN, password: PASSWORD, rememberToken: false })

    expect(patchGistMock).toHaveBeenCalled()
    const [, , files] = patchGistMock.mock.calls[0] as [
      string,
      string,
      Record<string, { content: string }>,
    ]
    const fileNames = Object.keys(files).sort()
    expect(fileNames).toHaveLength(2)
    expect(fileNames[0]).toMatch(/^device-.+\.json$/)
    expect(fileNames[1]).toBe('manifest.json')
  })

  it('拉取远端新数据并合并落库', async () => {
    const adapter = createStubAdapter()
    setSyncStoreAdapter(adapter)
    findSyncGistMock.mockResolvedValue('gist-1')
    const remotePayload: DevicePayload = {
      version: SYNC_PAYLOAD_VERSION,
      device: { id: 'other', name: '另一台', createdAt: '' },
      exportedAt: '2026-12-06T00:00:00Z',
      attempts: [
        {
          uuid: 'remote-1',
          questionId: 'q9',
          sessionId: 's9',
          selectedKey: 'B',
          correctKey: 'B',
          isCorrect: true,
          elapsedMs: 500,
          mode: 'random',
          createdAt: '2026-12-06T00:00:00Z',
        },
      ],
      questionStats: [],
      tagStats: [],
      sessions: [],
      settings: [],
    }
    const encrypted = await encryptPayload(PASSWORD, JSON.stringify(remotePayload))
    getGistMock.mockResolvedValue({
      id: 'gist-1',
      description: 'DLUT Quiz Sync',
      updated_at: '2026-12-06T00:00:00Z',
      files: {
        'manifest.json': {
          filename: 'manifest.json',
          content: JSON.stringify({
            version: SYNC_PAYLOAD_VERSION,
            devices: {
              other: {
                deviceId: 'other',
                fileName: 'device-other.json',
                updatedAt: '2026-12-06T00:00:00Z',
              },
            },
          }),
        },
        'device-other.json': { filename: 'device-other.json', content: encrypted },
      },
    })
    patchGistMock.mockResolvedValue(emptyGist('gist-1'))

    await connect({ token: TOKEN, password: PASSWORD, rememberToken: false })

    expect(adapter.data.attempts.map((a) => a.uuid)).toContain('remote-1')
    expect(getSyncStateSnapshot().lastSyncAt).not.toBeNull()
  })

  it('GitHub 不可达时静默保留本地并标记离线', async () => {
    await connectForSync()
    getGistMock.mockRejectedValue(new SyncError('network', '连不上 GitHub'))

    const result = await syncNow()
    expect(result.status).toBe('offline')
    expect(getSyncStateSnapshot().lastError).toContain('GitHub')
    expect(getSyncStateSnapshot().connected).toBe(true)
  })
})

describe('超大载荷分片', () => {
  it('小载荷走单文件', () => {
    const plan = planDeviceFileUpload('abc', 'DQS1.短信封', 1)
    expect(plan.parts).toBe(1)
    expect(Object.keys(plan.files)).toEqual(['device-abc.json'])
  })

  it('大载荷按阈值切片，每片不超过分片上限', () => {
    const envelope = 'DQS1.' + 'x'.repeat(SYNC_SHARD_THRESHOLD_BYTES + 123)
    const plan = planDeviceFileUpload('abc', envelope, 1)
    expect(plan.parts).toBe(2)
    expect(plan.files['device-abc.part0.json']).toBeTruthy()
    expect(plan.files['device-abc.part1.json']).toBeTruthy()
    for (const file of Object.values(plan.files)) {
      if (file) expect(file.content.length).toBeLessThanOrEqual(SYNC_SHARD_PART_BYTES)
    }
    // 重组后与原文一致
    const joined =
      (plan.files['device-abc.part0.json']?.content ?? '') +
      (plan.files['device-abc.part1.json']?.content ?? '')
    expect(joined).toBe(envelope)
  })

  it('缩容时删除残留分片，扩容时删除残留单文件', () => {
    const shrink = planDeviceFileUpload('abc', 'DQS1.小', 3)
    expect(shrink.parts).toBe(1)
    expect(shrink.files['device-abc.part0.json']).toBeNull()
    expect(shrink.files['device-abc.part2.json']).toBeNull()

    const grow = planDeviceFileUpload('abc', 'DQS1.' + 'y'.repeat(SYNC_SHARD_THRESHOLD_BYTES), 1)
    expect(grow.parts).toBe(2)
    expect(grow.files['device-abc.json']).toBeNull()
  })

  it('下载分片重组：缺片则跳过该设备', () => {
    const gist = {
      id: 'g',
      description: '',
      updated_at: '',
      files: {
        'device-other.part0.json': { filename: '', content: 'AAA' },
      },
    }
    const entry = { deviceId: 'other', fileName: 'device-other.json', updatedAt: 't', parts: 2 }
    expect(readDeviceEnvelope(gist, entry)).toBeNull()
    const full = {
      ...gist,
      files: {
        ...gist.files,
        'device-other.part1.json': { filename: '', content: 'BBB' },
      },
    }
    expect(readDeviceEnvelope(full, entry)).toBe('AAABBB')
    expect(readDeviceEnvelope(full, { ...entry, parts: 1 })).toBeNull()
  })

  it('端到端：超大快照分片上传，分片下载合并落库', async () => {
    const adapter = createStubAdapter()
    // 生成超过阈值的答题数据（每条约 200 字符）
    for (let i = 0; i < 4200; i++) {
      adapter.data.attempts.push({
        uuid: `big-${i}`,
        updatedAt: '2026-12-06T00:00:00.000Z',
        questionId: `q${i % 500}`,
        sessionId: 's-big',
        selectedKey: 'A',
        correctKey: 'A',
        isCorrect: true,
        elapsedMs: 100,
        mode: 'sequential',
        createdAt: '2026-12-06T00:00:00.000Z',
      })
    }
    adapter.dirty = true
    setSyncStoreAdapter(adapter)
    findSyncGistMock.mockResolvedValue('gist-1')
    getGistMock.mockResolvedValue(emptyGist('gist-1'))
    patchGistMock.mockResolvedValue(emptyGist('gist-1'))
    await connect({ token: TOKEN, password: PASSWORD, rememberToken: false })

    // 上传走了分片
    const [, , files] = patchGistMock.mock.calls[0] as [
      string,
      string,
      Record<string, { content: string } | null>,
    ]
    const partNames = Object.keys(files).filter((n) => n.includes('.part'))
    expect(partNames.length).toBeGreaterThan(1)
    expect(files['manifest.json']).toBeTruthy()

    // 下载分片并重组解密：用刚上传的分片构造远端
    const remoteFiles: Record<string, { filename: string; content: string }> = {}
    for (const name of partNames) {
      const file = files[name]
      if (file) remoteFiles[name] = { filename: name, content: file.content }
    }
    const deviceId = getSyncStateSnapshot().deviceId
    expect(deviceId).toBeTruthy()
    getGistMock.mockResolvedValue({
      id: 'gist-1',
      description: 'DLUT Quiz Sync',
      updated_at: '2026-12-07T00:00:00Z',
      files: {
        'manifest.json': {
          filename: 'manifest.json',
          content: JSON.stringify({
            version: SYNC_PAYLOAD_VERSION,
            devices: {
              // 伪装成另一台设备的分片载荷
              other: {
                deviceId: 'other',
                fileName: 'device-other.json',
                updatedAt: '2026-12-07T00:00:00Z',
                parts: partNames.length,
              },
            },
          }),
        },
        // 把本机分片内容挂到 other 名下，验证重组与解密链路
        ...Object.fromEntries(
          partNames.map((name, i) => [
            `device-other.part${i}.json`,
            { filename: `device-other.part${i}.json`, content: remoteFiles[name].content },
          ]),
        ),
      },
    })
    // 清空本地，验证分片下载能恢复数据
    adapter.data.attempts = []
    const result = await syncNow()
    expect(result.status).toBe('ok')
    expect(result.downloadedDevices).toBe(1)
    expect(adapter.data.attempts.length).toBe(4200)
  }, 30000)
})

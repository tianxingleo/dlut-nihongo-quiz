/**
 * 同步服务：分设备文件策略 + 自动调度 + 互斥保护。
 *
 * 云端布局（一个私有 gist 内）：
 * - manifest.json：明文清单，只含各设备文件的版本元数据，不含学习数据；
 * - device-<id>.json：每设备独占一个加密文件，只由本设备写入，
 *   从根本上避免两设备同时写同一文件互相覆盖。
 *   清单是唯一的共享写点，采用读-改-写且只改自己条目，残留的并发覆盖窗口
 *   最多让某台设备的版本晚一轮被发现，不会丢学习数据。
 * - 超大载荷分片：加密信封超过阈值时按 ASCII 切片存为 device-<id>.partN.json，
 *   清单记录分片数，下载时重组后整体解密一次；缩容时顺手删除多余分片。
 *
 * 调度策略：本地变化只打脏标记，60～120 秒后批量同步一次；
 * 整轮练习结束、网络恢复、手动触发立即执行；打开网站检查云端更新；
 * 关页面时尽力同步一次（best-effort，不保证成功）。
 */
import type {
  DeviceInfo,
  DevicePayload,
  ManifestDeviceEntry,
  MergedSyncData,
  SyncManifest,
  SyncRecordCounts,
  SyncStateSnapshot,
  SyncStoreAdapter,
} from '../../types/sync'
import {
  SYNC_GIST_DESCRIPTION,
  SYNC_MANIFEST_FILENAME,
  SYNC_PAYLOAD_VERSION,
  SyncError,
  createInitialSyncState,
  syncDeviceFilename,
  syncDevicePartFilename,
} from '../../types/sync'
import { createSyncGist, findSyncGist, getGist, patchGist } from './gistClient'
import type { GistResponse } from './gistClient'
import { decryptPayload, encryptPayload } from './crypto'
import { createEmptyMerged, mergeDevicePayloads } from './merge'

/** 脏标记批量同步的延迟窗口：60～120 秒随机抖动，避免多设备同时打点 */
export const SYNC_DEBOUNCE_MIN_MS = 60_000
export const SYNC_DEBOUNCE_MAX_MS = 120_000

export function computeDebounceDelay(): number {
  return SYNC_DEBOUNCE_MIN_MS + Math.random() * (SYNC_DEBOUNCE_MAX_MS - SYNC_DEBOUNCE_MIN_MS)
}

/**
 * 分片阈值：加密信封（纯 ASCII，字符数即字节数）超过该长度即分片。
 * 按单条答题约 200 字节估算，约 3500 条答题才会触发；阈值留足余量，
 * 保证单个文件远小于 1MB 的展示截断线。
 */
export const SYNC_SHARD_THRESHOLD_BYTES = 700_000
export const SYNC_SHARD_PART_BYTES = 700_000

export interface DeviceFilePlan {
  /** 文件名 → 内容；null 表示删除云端残留的旧文件 */
  files: Record<string, { content: string } | null>
  parts: number
}

/**
 * 规划本设备文件的上传形态：纯函数。
 * 小载荷走单文件并清理可能残留的旧分片；大载荷切片并清理单文件与多余分片。
 */
export function planDeviceFileUpload(
  deviceId: string,
  envelope: string,
  previousParts = 1,
): DeviceFilePlan {
  const files: Record<string, { content: string } | null> = {}
  if (envelope.length <= SYNC_SHARD_THRESHOLD_BYTES) {
    files[syncDeviceFilename(deviceId)] = { content: envelope }
    if (previousParts > 1) {
      for (let i = 0; i < previousParts; i++) {
        files[syncDevicePartFilename(deviceId, i)] = null
      }
    }
    return { files, parts: 1 }
  }
  const parts = Math.ceil(envelope.length / SYNC_SHARD_PART_BYTES)
  for (let i = 0; i < parts; i++) {
    files[syncDevicePartFilename(deviceId, i)] = {
      content: envelope.slice(i * SYNC_SHARD_PART_BYTES, (i + 1) * SYNC_SHARD_PART_BYTES),
    }
  }
  if (previousParts <= 1) {
    files[syncDeviceFilename(deviceId)] = null
  }
  for (let i = parts; i < previousParts; i++) {
    files[syncDevicePartFilename(deviceId, i)] = null
  }
  return { files, parts }
}

/**
 * 读取远端设备信封：单文件直取，分片按序重组；缺片返回 null 交由调用方跳过。
 * 信封是 base64 ASCII，切片重组无编码风险。
 */
export function readDeviceEnvelope(gist: GistResponse, entry: ManifestDeviceEntry): string | null {
  const parts = entry.parts && entry.parts > 1 ? entry.parts : 1
  if (parts === 1) {
    return gist.files[entry.fileName]?.content ?? null
  }
  const chunks: string[] = []
  for (let i = 0; i < parts; i++) {
    const content = gist.files[syncDevicePartFilename(entry.deviceId, i)]?.content
    if (!content) return null
    chunks.push(content)
  }
  return chunks.join('')
}

/** 单次同步的结果：调用方按 status 展示，不抛同步错误 */
export type SyncResultStatus =
  | 'ok'
  | 'up-to-date'
  | 'busy'
  | 'not-connected'
  | 'needs-password'
  | 'offline'
  | 'error'

export interface SyncResult {
  status: SyncResultStatus
  /** 本轮是否上传了本设备文件 */
  uploaded: boolean
  /** 本轮实际下载合并的远端设备数 */
  downloadedDevices: number
  /** 因版本不一致或损坏而跳过的设备 */
  skippedDevices?: string[]
  message?: string
}

export interface ConnectOptions {
  token: string
  /** 同步密码：只放内存，从不持久化 */
  password: string
  /** 老用户手动填写的 gist id，不填则自动找回或新建 */
  gistId?: string
  /** 显式勾选后 Token 才写入本地存储 */
  rememberToken: boolean
  deviceName?: string
  autoSync?: boolean
}

// ─── 本地持久化（localStorage，不可用时退化为内存） ───

const CONFIG_KEY = 'dlut-quiz.sync.config.v1'
const TOKEN_KEY = 'dlut-quiz.sync.token.v1'
const DEVICE_KEY = 'dlut-quiz.sync.device.v1'

interface SyncConnectionConfig {
  gistId: string
  deviceId: string
  deviceName: string
  autoSync: boolean
  lastSyncAt: string | null
  /** deviceId → 已拉取到的云端版本，用于判断远端是否有新数据 */
  lastPulledAt: Record<string, string>
}

const memoryFallback = new Map<string, string>()

function storageGet(key: string): string | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(key)
  } catch {
    /* 隐私模式等异常时走内存兜底 */
  }
  return memoryFallback.get(key) ?? null
}

function storageSet(key: string, value: string): void {
  memoryFallback.set(key, value)
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value)
  } catch {
    /* 忽略，内存兜底已生效 */
  }
}

function storageRemove(key: string): void {
  memoryFallback.delete(key)
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key)
  } catch {
    /* 忽略 */
  }
}

function loadConfig(): SyncConnectionConfig | null {
  const raw = storageGet(CONFIG_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<SyncConnectionConfig>
    if (!parsed.gistId || !parsed.deviceId) return null
    return {
      gistId: parsed.gistId,
      deviceId: parsed.deviceId,
      deviceName: parsed.deviceName ?? '我的设备',
      autoSync: parsed.autoSync ?? true,
      lastSyncAt: parsed.lastSyncAt ?? null,
      lastPulledAt: parsed.lastPulledAt ?? {},
    }
  } catch {
    return null
  }
}

function saveConfig(config: SyncConnectionConfig): void {
  storageSet(CONFIG_KEY, JSON.stringify(config))
}

function newDeviceId(): string {
  const cryptoRef = globalThis.crypto as { randomUUID?: () => string } | undefined
  if (cryptoRef?.randomUUID) return cryptoRef.randomUUID().slice(0, 8)
  return `dev-${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`
}

function defaultDeviceName(): string {
  const platform = typeof navigator !== 'undefined' ? navigator.platform : ''
  return platform ? `${platform} 设备` : '我的设备'
}

/** 设备标识独立于连接配置持久化，断开重连后保持不变 */
function getOrCreateDeviceId(): string {
  const existing = storageGet(DEVICE_KEY)
  if (existing) return existing
  const id = newDeviceId()
  storageSet(DEVICE_KEY, id)
  return id
}

// ─── 模块状态 ───

let storeAdapter: SyncStoreAdapter | null = null
let memoryToken: string | null = null
let memoryPassword: string | null = null
let initialized = false
let debounceTimer: ReturnType<typeof setTimeout> | null = null
/** 互斥锁：同一时刻只允许一轮同步在途 */
let inFlight: Promise<SyncResult> | null = null
/** 适配器缺失时的内部脏标记（第二阶段以适配器为准） */
let internalDirty = false
let internalPending = 0

let state: SyncStateSnapshot = createInitialSyncState()
const listeners = new Set<(snapshot: SyncStateSnapshot) => void>()

function setState(patch: Partial<SyncStateSnapshot>): void {
  state = { ...state, ...patch }
  for (const listener of listeners) {
    try {
      listener(state)
    } catch (e) {
      console.warn('同步状态监听器异常:', e)
    }
  }
}

/** 第二阶段接入数据库胶水：注册 Dexie 适配器 */
export function setSyncStoreAdapter(adapter: SyncStoreAdapter | null): void {
  storeAdapter = adapter
  void refreshCounts()
}

export function getSyncStoreAdapter(): SyncStoreAdapter | null {
  return storeAdapter
}

export function subscribeSyncState(listener: (snapshot: SyncStateSnapshot) => void): () => void {
  listeners.add(listener)
  listener(state)
  return () => {
    listeners.delete(listener)
  }
}

export function getSyncStateSnapshot(): SyncStateSnapshot {
  return state
}

function getPersistedToken(): string | null {
  return memoryToken ?? storageGet(TOKEN_KEY)
}

function currentDevice(config: SyncConnectionConfig): DeviceInfo {
  return {
    id: config.deviceId,
    name: config.deviceName,
    createdAt: config.lastSyncAt ?? new Date().toISOString(),
    lastSyncAt: config.lastSyncAt ?? undefined,
  }
}

function emptyPayload(device: DeviceInfo): DevicePayload {
  return {
    version: SYNC_PAYLOAD_VERSION,
    device,
    exportedAt: new Date().toISOString(),
    ...createEmptyMerged(),
  }
}

/** 清单解析容错：缺失或损坏按空清单处理，下一轮上传时重建 */
export function parseSyncManifest(content: string | undefined): SyncManifest {
  if (!content) return { version: SYNC_PAYLOAD_VERSION, devices: {} }
  try {
    const parsed = JSON.parse(content) as Partial<SyncManifest>
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { version: SYNC_PAYLOAD_VERSION, devices: {} }
    }
    const devices = (parsed as SyncManifest).devices
    return {
      version: typeof parsed.version === 'number' ? parsed.version : SYNC_PAYLOAD_VERSION,
      devices: devices && typeof devices === 'object' ? devices : {},
    }
  } catch {
    return { version: SYNC_PAYLOAD_VERSION, devices: {} }
  }
}

function countRecords(data: MergedSyncData): SyncRecordCounts {
  return {
    attempts: data.attempts.length,
    questions: data.questionStats.length,
    tags: data.tagStats.length,
    sessions: data.sessions.length,
  }
}

async function refreshCounts(): Promise<void> {
  if (!storeAdapter) {
    setState({ recordCounts: null })
    return
  }
  try {
    setState({ recordCounts: await storeAdapter.getRecordCounts() })
  } catch (e) {
    console.warn('读取本地记录数失败:', e)
  }
}

async function refreshPending(): Promise<void> {
  try {
    const pending = storeAdapter ? await storeAdapter.getPendingCount() : internalPending
    setState({ pendingCount: pending })
  } catch {
    /* 计数失败不影响同步主流程 */
  }
}

// ─── 连接管理 ───

export async function connect(options: ConnectOptions): Promise<SyncStateSnapshot> {
  const token = options.token.trim()
  const password = options.password
  if (!token) throw new Error('请先填写 GitHub Token')
  if (!password) throw new Error('请先填写同步密码')
  if (!/^gh[op]_|^github_pat_/u.test(token)) {
    throw new Error('Token 格式不正确，应以 ghp_、gho_ 或 github_pat_ 开头')
  }

  memoryToken = token
  memoryPassword = password
  if (options.rememberToken) {
    storageSet(TOKEN_KEY, token)
  } else {
    storageRemove(TOKEN_KEY)
  }

  const deviceId = getOrCreateDeviceId()
  const deviceName = options.deviceName?.trim() || defaultDeviceName()
  const device: DeviceInfo = { id: deviceId, name: deviceName, createdAt: new Date().toISOString() }

  let gistId = options.gistId?.trim() || ''
  try {
    if (!gistId) {
      gistId = (await findSyncGist(token, SYNC_GIST_DESCRIPTION)) ?? ''
    }
    if (!gistId) {
      // 首次使用：建 gist，顺带写入清单与本设备初始文件
      const now = new Date().toISOString()
      const initial = storeAdapter ? await storeAdapter.exportPayload(device) : emptyPayload(device)
      const ownFile = syncDeviceFilename(deviceId)
      const envelope = await encryptPayload(password, JSON.stringify(initial))
      // 新 gist 没有残留文件，规划中的删除项直接丢弃
      const plan = planDeviceFileUpload(deviceId, envelope, 1)
      const initialFiles: Record<string, { content: string }> = {
        [SYNC_MANIFEST_FILENAME]: { content: '' },
      }
      for (const [name, file] of Object.entries(plan.files)) {
        if (file) initialFiles[name] = file
      }
      const manifest: SyncManifest = {
        version: SYNC_PAYLOAD_VERSION,
        devices: {
          [deviceId]: {
            deviceId,
            deviceName,
            fileName: ownFile,
            updatedAt: now,
            parts: plan.parts,
            recordCount:
              initial.attempts.length +
              initial.questionStats.length +
              initial.tagStats.length +
              initial.sessions.length,
          },
        },
      }
      initialFiles[SYNC_MANIFEST_FILENAME] = { content: JSON.stringify(manifest) }
      const created = await createSyncGist(token, SYNC_GIST_DESCRIPTION, initialFiles)
      gistId = created.id
    }
  } catch (e) {
    memoryToken = null
    memoryPassword = null
    throw e instanceof SyncError ? new Error(e.message) : e
  }

  const config: SyncConnectionConfig = {
    gistId,
    deviceId,
    deviceName,
    autoSync: options.autoSync ?? true,
    lastSyncAt: null,
    lastPulledAt: {},
  }
  saveConfig(config)
  setState({
    connected: true,
    needsPassword: false,
    lastError: null,
    deviceId,
    deviceName,
    gistId,
    autoSync: config.autoSync,
  })
  await refreshCounts()
  // 连接成功后立即做一轮全量对账，失败也不影响已建立的连接
  await syncNow({ reason: 'connect' })
  return getSyncStateSnapshot()
}

/**
 * 刷新页面后只丢了内存中的密码，Token 还在（用户曾勾选记住）时用它恢复：
 * 补上密码即可继续同步，无需重填 Token。
 */
export async function resumeWithPassword(password: string): Promise<SyncResult> {
  const config = loadConfig()
  const token = getPersistedToken()
  if (!config || !token) {
    return { status: 'not-connected', uploaded: false, downloadedDevices: 0 }
  }
  if (!password) {
    return {
      status: 'needs-password',
      uploaded: false,
      downloadedDevices: 0,
      message: '请填写同步密码',
    }
  }
  memoryToken = token
  memoryPassword = password
  setState({
    connected: true,
    needsPassword: false,
    lastError: null,
    deviceId: config.deviceId,
    deviceName: config.deviceName,
    gistId: config.gistId,
    autoSync: config.autoSync,
    lastSyncAt: config.lastSyncAt,
  })
  await refreshCounts()
  return syncNow({ reason: 'resume' })
}

export function disconnect(): SyncStateSnapshot {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
  memoryToken = null
  memoryPassword = null
  storageRemove(TOKEN_KEY)
  storageRemove(CONFIG_KEY)
  internalDirty = false
  internalPending = 0
  inFlight = null
  const deviceId = storageGet(DEVICE_KEY)
  state = { ...createInitialSyncState(), deviceId }
  for (const listener of listeners) {
    try {
      listener(state)
    } catch (e) {
      console.warn('同步状态监听器异常:', e)
    }
  }
  return state
}

export function setAutoSync(enabled: boolean): void {
  const config = loadConfig()
  if (config) {
    config.autoSync = enabled
    saveConfig(config)
  }
  setState({ autoSync: enabled })
  if (!enabled && debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
  if (enabled && state.connected) {
    void syncNow({ reason: 'auto-enabled' })
  }
}

// ─── 调度入口（第二阶段由数据库胶水调用） ───

/** 本地数据发生变化：打脏标记并安排 60～120 秒后批量同步 */
export async function markLocalChanged(reason = 'local-update'): Promise<void> {
  internalDirty = true
  internalPending += 1
  if (storeAdapter) {
    try {
      await storeAdapter.markDirty(reason)
    } catch (e) {
      console.warn('脏标记写入失败:', e)
    }
  }
  await refreshPending()
  scheduleDebouncedSync()
}

/** 整轮练习结束：立即执行一轮同步 */
export async function finishRound(): Promise<SyncResult> {
  await markLocalChanged('round-finished')
  if (!state.connected || !state.autoSync) {
    return {
      status: state.connected ? 'ok' : 'not-connected',
      uploaded: false,
      downloadedDevices: 0,
      message: '已记录本地变更',
    }
  }
  return syncNow({ reason: 'round-finished' })
}

function scheduleDebouncedSync(): void {
  if (!state.connected || !state.autoSync) return
  if (typeof setTimeout === 'undefined') return
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    debounceTimer = null
    void syncNow({ reason: 'debounced' })
  }, computeDebounceDelay())
}

function handleOnline(): void {
  if (!state.connected || !state.autoSync) return
  void syncNow({ reason: 'online' })
}

function handlePageHide(): void {
  if (!state.connected || !state.autoSync) return
  if (!getPersistedToken() || !memoryPassword) return
  // 关页面只做 best-effort：能发出去就发，发不出去脏标记还在，下次接着传
  void syncNow({ reason: 'pagehide', bestEffort: true })
}

/** 打开网站时检查云端更新：缺密码则挂起，等用户补密码 */
export async function checkRemoteOnStartup(): Promise<SyncResult> {
  if (!state.connected) {
    return { status: 'not-connected', uploaded: false, downloadedDevices: 0 }
  }
  if (!getPersistedToken() || !memoryPassword) {
    setState({ needsPassword: true, lastError: '请重新输入同步密码以恢复自动同步' })
    return {
      status: 'needs-password',
      uploaded: false,
      downloadedDevices: 0,
      message: '缺少同步密码',
    }
  }
  return syncNow({ reason: 'startup' })
}

export function initSync(): void {
  if (initialized) return
  initialized = true
  const config = loadConfig()
  const token = getPersistedToken()
  if (config && token) {
    setState({
      connected: true,
      deviceId: config.deviceId,
      deviceName: config.deviceName,
      gistId: config.gistId,
      autoSync: config.autoSync,
      lastSyncAt: config.lastSyncAt,
      needsPassword: !memoryPassword,
      lastError: memoryPassword ? null : '请重新输入同步密码以恢复自动同步',
    })
    void refreshCounts()
    void refreshPending()
  } else if (config) {
    setState({ lastError: '同步凭据已失效，请在设置页重新连接' })
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('online', handleOnline)
    window.addEventListener('pagehide', handlePageHide)
  }
  if (config && token && memoryPassword) {
    void checkRemoteOnStartup()
  }
}

// ─── 同步主流程 ───

export interface SyncNowOptions {
  reason?: string
  bestEffort?: boolean
}

/** 立即执行一轮同步：拉取合并后再上传，互斥锁防重入，从不抛出同步错误 */
export function syncNow(options: SyncNowOptions = {}): Promise<SyncResult> {
  if (inFlight) {
    return Promise.resolve({
      status: 'busy',
      uploaded: false,
      downloadedDevices: 0,
      message: '上一轮同步尚未结束',
    })
  }
  inFlight = runSyncCycle(options)
  return inFlight.finally(() => {
    inFlight = null
  })
}

interface RemotePayload {
  deviceId: string
  updatedAt: string
  payload: DevicePayload
}

async function runSyncCycle(options: SyncNowOptions): Promise<SyncResult> {
  const config = loadConfig()
  const token = getPersistedToken()
  if (!config || !token) {
    setState({ connected: false, lastError: '同步尚未连接，请在设置页完成连接' })
    return { status: 'not-connected', uploaded: false, downloadedDevices: 0 }
  }
  const password = memoryPassword
  if (!password) {
    setState({ needsPassword: true, lastError: '请重新输入同步密码以继续同步' })
    return { status: 'needs-password', uploaded: false, downloadedDevices: 0 }
  }

  setState({ syncing: true, lastError: null })
  try {
    const gist = await getGist(token, config.gistId)
    const manifest = parseSyncManifest(gist.files[SYNC_MANIFEST_FILENAME]?.content)
    const { remotes, skippedDevices } = await collectRemotePayloads(
      gist,
      manifest,
      config,
      password,
    )

    const device = currentDevice(config)
    device.lastSyncAt = config.lastSyncAt ?? undefined
    const localExport = storeAdapter
      ? await storeAdapter.exportPayload(device)
      : emptyPayload(device)
    const localDirty = storeAdapter ? await storeAdapter.isDirty() : internalDirty

    if (!localDirty && remotes.length === 0) {
      const now = new Date().toISOString()
      config.lastSyncAt = now
      saveConfig(config)
      setState({ lastSyncAt: now, pendingCount: 0 })
      return { status: 'up-to-date', uploaded: false, downloadedDevices: 0 }
    }

    const merged = mergeDevicePayloads(
      {
        attempts: localExport.attempts,
        questionStats: localExport.questionStats,
        tagStats: localExport.tagStats,
        sessions: localExport.sessions,
        settings: localExport.settings,
      },
      remotes.map((r) => r.payload),
    )

    if (storeAdapter) {
      await storeAdapter.importPayload(merged)
      await storeAdapter.clearDirty()
    }
    internalDirty = false
    internalPending = 0

    // 上传合并后的全量快照：每设备文件都是完整副本，任一文件都可用于恢复；
    // 合并幂等保证重复上传不会膨胀计数。
    const now = new Date().toISOString()
    const snapshot: DevicePayload = {
      version: SYNC_PAYLOAD_VERSION,
      device: { ...device, lastSyncAt: now },
      exportedAt: now,
      ...merged,
    }
    const counts = countRecords(merged)
    const ownFile = syncDeviceFilename(config.deviceId)
    const envelope = await encryptPayload(password, JSON.stringify(snapshot))
    const plan = planDeviceFileUpload(
      config.deviceId,
      envelope,
      manifest.devices[config.deviceId]?.parts ?? 1,
    )
    const nextManifest: SyncManifest = {
      version: SYNC_PAYLOAD_VERSION,
      devices: {
        ...manifest.devices,
        [config.deviceId]: {
          deviceId: config.deviceId,
          deviceName: config.deviceName,
          fileName: ownFile,
          updatedAt: now,
          parts: plan.parts,
          recordCount: counts.attempts + counts.questions + counts.tags + counts.sessions,
        },
      },
    }
    await patchGist(
      token,
      config.gistId,
      {
        ...plan.files,
        [SYNC_MANIFEST_FILENAME]: { content: JSON.stringify(nextManifest) },
      },
      { keepalive: options.bestEffort },
    )

    for (const remote of remotes) {
      config.lastPulledAt[remote.deviceId] = remote.updatedAt
    }
    config.lastPulledAt[config.deviceId] = now
    config.lastSyncAt = now
    saveConfig(config)
    setState({ lastSyncAt: now, pendingCount: 0, needsPassword: false })
    await refreshCounts()
    return {
      status: 'ok',
      uploaded: true,
      downloadedDevices: remotes.length,
      skippedDevices: skippedDevices.length > 0 ? skippedDevices : undefined,
    }
  } catch (e) {
    if (e instanceof SyncError && e.code === 'network') {
      // GitHub 不可达时静默保留本地：只记录状态，不打断用户
      setState({ lastError: e.message })
      return { status: 'offline', uploaded: false, downloadedDevices: 0, message: e.message }
    }
    const message = e instanceof Error ? e.message : '同步失败，本地数据不受影响'
    setState({ lastError: message })
    return { status: 'error', uploaded: false, downloadedDevices: 0, message }
  } finally {
    setState({ syncing: false })
  }
}

/**
 * 收集有新版本的远端载荷：只下载版本号超前的文件。
 * 第一块解密失败直接中断（多半是密码输错了）；单设备损坏则跳过该设备。
 */
async function collectRemotePayloads(
  gist: GistResponse,
  manifest: SyncManifest,
  config: SyncConnectionConfig,
  password: string,
): Promise<{ remotes: RemotePayload[]; skippedDevices: string[] }> {
  const remotes: RemotePayload[] = []
  const skippedDevices: string[] = []
  let decryptFailed = false
  for (const entry of Object.values(manifest.devices)) {
    if (!entry || entry.deviceId === config.deviceId) continue
    const pulledAt = config.lastPulledAt[entry.deviceId] ?? ''
    if (entry.updatedAt <= pulledAt) continue
    const envelope = readDeviceEnvelope(gist, entry)
    if (!envelope) {
      skippedDevices.push(entry.deviceId)
      continue
    }
    let plaintext: string
    try {
      plaintext = await decryptPayload(password, envelope)
    } catch (e) {
      if (e instanceof SyncError && e.code === 'decrypt-failed' && !decryptFailed) {
        decryptFailed = true
        throw e
      }
      skippedDevices.push(entry.deviceId)
      continue
    }
    let parsed: DevicePayload | null = null
    try {
      parsed = JSON.parse(plaintext) as DevicePayload
    } catch {
      skippedDevices.push(entry.deviceId)
      continue
    }
    if (!parsed || parsed.version !== SYNC_PAYLOAD_VERSION || !Array.isArray(parsed.attempts)) {
      skippedDevices.push(entry.deviceId)
      continue
    }
    remotes.push({ deviceId: entry.deviceId, updatedAt: entry.updatedAt, payload: parsed })
  }
  return { remotes, skippedDevices }
}

/** 单测专用：重置模块状态，避免用例间互相污染 */
export function __resetSyncForTests(): void {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
  storeAdapter = null
  memoryToken = null
  memoryPassword = null
  initialized = false
  inFlight = null
  internalDirty = false
  internalPending = 0
  state = createInitialSyncState()
  listeners.clear()
  storageRemove(CONFIG_KEY)
  storageRemove(TOKEN_KEY)
  storageRemove(DEVICE_KEY)
}

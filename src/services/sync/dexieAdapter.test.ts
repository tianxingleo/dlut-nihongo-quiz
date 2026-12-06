/**
 * Dexie 同步适配器的集成测试（fake-indexeddb + 真实 Dexie）。
 *
 * 覆盖：导出导入往返、uuid 去重、墓碑抑制回流与远端墓碑落库、
 * 设置白名单、会话按 uuid 更新、脏标记行为。
 */
import 'fake-indexeddb/auto'
import { describe, it, expect, beforeEach } from 'vitest'
import type { DeviceInfo, MergedSyncData } from '../../types/sync'
import { SYNC_PAYLOAD_VERSION } from '../../types/sync'
import { mergeDevicePayloads, createEmptyMerged } from './merge'
import { dexieSyncAdapter } from './dexieAdapter'
import { __resetSyncForTests, setSyncStoreAdapter } from './syncService'
import {
  createDefaultStats,
  createSession,
  db,
  questionTombstoneKey,
  recordAttempt,
  resetQuestionStats,
  setSetting,
  tagTombstoneKey,
} from '../../db/database'

const device: DeviceInfo = { id: 'test-dev', name: '测试', createdAt: '2026-01-01T00:00:00.000Z' }

async function resetDb() {
  await db.transaction('rw', db.tables, async () => {
    for (const t of db.tables) await t.clear()
  })
}

beforeEach(async () => {
  __resetSyncForTests()
  setSyncStoreAdapter(dexieSyncAdapter)
  await resetDb()
})

async function seedOneAttempt() {
  await recordAttempt({
    questionId: 'q1',
    sessionId: 's1',
    selectedKey: 'A',
    correctKey: 'A',
    isCorrect: true,
    elapsedMs: 100,
    mode: 'sequential',
    createdAt: '2026-12-06T10:00:00.000Z',
  })
  await db.sessions.put(
    createSession({
      mode: 'sequential',
      totalQuestions: 1,
      correctCount: 1,
      wrongCount: 0,
      startedAt: '2026-12-06T10:00:00.000Z',
    }),
  )
}

describe('导出导入往返', () => {
  it('导出 → 清库 → 导入，数据完整恢复且 uuid 稳定', async () => {
    await seedOneAttempt()
    await setSetting('dailyGoal', 42)
    const exported = await dexieSyncAdapter.exportPayload(device)
    const attemptUuid = exported.attempts[0].uuid
    expect(attemptUuid).toBeTruthy()

    await db.attempts.clear()
    await db.questionStats.clear()
    await db.sessions.clear()
    const result = await dexieSyncAdapter.importPayload({
      attempts: exported.attempts,
      questionStats: exported.questionStats,
      tagStats: exported.tagStats,
      sessions: exported.sessions,
      settings: exported.settings,
    })
    expect(result.attemptsAdded).toBe(1)
    const restored = await db.attempts.toCollection().first()
    expect(restored?.uuid).toBe(attemptUuid)
    expect(await db.questionStats.get('q1')).toBeTruthy()
    expect(await db.settings.get('dailyGoal')).toBeTruthy()
  })

  it('同一合并结果导入两次不产生重复', async () => {
    await seedOneAttempt()
    const exported = await dexieSyncAdapter.exportPayload(device)
    const merged: MergedSyncData = {
      attempts: exported.attempts,
      questionStats: exported.questionStats,
      tagStats: exported.tagStats,
      sessions: exported.sessions,
      settings: exported.settings,
    }
    await dexieSyncAdapter.importPayload(merged)
    await dexieSyncAdapter.importPayload(merged)
    expect(await db.attempts.count()).toBe(1)
    expect(await db.sessions.count()).toBe(1)
  })

  it('会话同 uuid 取较新者', async () => {
    await seedOneAttempt()
    const exported = await dexieSyncAdapter.exportPayload(device)
    const session = exported.sessions[0]
    await dexieSyncAdapter.importPayload({
      ...createEmptyMerged(),
      sessions: [{ ...session, correctCount: 99, updatedAt: '2027-01-01T00:00:00.000Z' }],
    })
    const updated = await db.sessions.toCollection().first()
    expect(updated?.correctCount).toBe(99)
    expect(await db.sessions.count()).toBe(1)
    // 更旧的同 uuid 会话不覆盖
    await dexieSyncAdapter.importPayload({
      ...createEmptyMerged(),
      sessions: [{ ...session, correctCount: 1, updatedAt: '2025-01-01T00:00:00.000Z' }],
    })
    expect((await db.sessions.toCollection().first())?.correctCount).toBe(99)
  })
})

describe('墓碑行为', () => {
  it('本地重置后导出含墓碑行，云端旧明细回流时被过滤', async () => {
    await seedOneAttempt()
    await resetQuestionStats(['q1'])
    const exported = await dexieSyncAdapter.exportPayload(device)
    const tombstone = exported.questionStats.find((s) => s.questionId === 'q1')
    expect(tombstone?.deleted).toBe(true)

    // 模拟云端仍有重置前的旧明细：合并后落库应被墓碑拦下
    const staleAttempt = {
      uuid: 'stale-uuid',
      updatedAt: '2025-01-01T00:00:00.000Z',
      questionId: 'q1',
      sessionId: 's1',
      selectedKey: 'A',
      correctKey: 'A',
      isCorrect: true,
      elapsedMs: 100,
      mode: 'sequential',
      createdAt: '2025-01-01T00:00:00.000Z',
    }
    const merged = mergeDevicePayloads(createEmptyMerged(), [
      {
        version: SYNC_PAYLOAD_VERSION,
        device,
        exportedAt: '2026-12-06T11:00:00.000Z',
        attempts: [staleAttempt],
        questionStats: [],
        tagStats: [],
        sessions: [],
        settings: [],
      },
    ])
    const result = await dexieSyncAdapter.importPayload(merged)
    expect(result.attemptsAdded).toBe(0)
    expect(await db.attempts.count()).toBe(0)
  })

  it('远端墓碑落库：删除本机统计行并写入墓碑', async () => {
    await seedOneAttempt()
    expect(await db.questionStats.get('q1')).toBeTruthy()
    await dexieSyncAdapter.importPayload({
      ...createEmptyMerged(),
      questionStats: [
        {
          ...createDefaultStats('q1', { updatedAt: '2026-12-07T00:00:00.000Z' }),
          deleted: true,
        },
      ],
    })
    expect(await db.questionStats.get('q1')).toBeUndefined()
    expect(await db.tombstones.get(questionTombstoneKey('q1'))).toBeTruthy()
  })

  it('墓碑之后的新作答不受影响', async () => {
    await seedOneAttempt()
    await resetQuestionStats(['q1'])
    const tomb = await db.tombstones.get(questionTombstoneKey('q1'))
    expect(tomb).toBeTruthy()
    // 重置后重新作答：新记录时间晚于墓碑
    await recordAttempt({
      questionId: 'q1',
      sessionId: 's2',
      selectedKey: 'B',
      correctKey: 'B',
      isCorrect: true,
      elapsedMs: 50,
      mode: 'sequential',
      createdAt: '2027-01-01T00:00:00.000Z',
    })
    const exported = await dexieSyncAdapter.exportPayload(device)
    const live = exported.questionStats.find((s) => s.questionId === 'q1')
    expect(live?.deleted).not.toBe(true)
    expect(live?.attemptCount).toBe(1)
  })
})

describe('设置白名单', () => {
  it('导出只含白名单键，凭据键永不外出', async () => {
    await setSetting('dailyGoal', 30)
    await setSetting('aiConfig', {
      apiKey: 'sk- secret',
      baseUrl: '',
      model: '',
      maxTokens: 1,
      temperature: 0,
    })
    const exported = await dexieSyncAdapter.exportPayload(device)
    expect(exported.settings.some((s) => s.key === 'dailyGoal')).toBe(true)
    expect(exported.settings.some((s) => s.key === 'aiConfig')).toBe(false)
  })
})

describe('脏标记行为', () => {
  it('markDirty/isDirty/clearDirty/getPendingCount 往返', async () => {
    expect(await dexieSyncAdapter.isDirty()).toBe(false)
    expect(await dexieSyncAdapter.getPendingCount()).toBe(0)
    await dexieSyncAdapter.markDirty()
    await dexieSyncAdapter.markDirty()
    expect(await dexieSyncAdapter.isDirty()).toBe(true)
    expect(await dexieSyncAdapter.getPendingCount()).toBe(2)
    await dexieSyncAdapter.clearDirty()
    expect(await dexieSyncAdapter.isDirty()).toBe(false)
    expect(await dexieSyncAdapter.getPendingCount()).toBe(0)
  })

  it('getRecordCounts 返回各表记录数', async () => {
    await seedOneAttempt()
    await db.tagStats.put({
      tag: 't',
      updatedAt: '2026-01-01T00:00:00.000Z',
      attemptCount: 1,
      correctCount: 1,
      wrongCount: 0,
    })
    const counts = await dexieSyncAdapter.getRecordCounts()
    expect(counts).toEqual({ attempts: 1, questions: 1, tags: 1, sessions: 1 })
  })

  it('tagTombstoneKey 可用（覆盖标签墓碑键构造）', () => {
    expect(tagTombstoneKey('语法')).toBe('tag:语法')
  })
})

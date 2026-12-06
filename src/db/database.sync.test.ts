/**
 * 数据库 v4 同步基础的集成测试（fake-indexeddb + 真实 Dexie）。
 *
 * 覆盖：补齐函数幂等、真实升级路径、写入器自动带同步字段、
 * 墓碑写入、脏标记打点、备份导入导出的同步兼容。
 */
import 'fake-indexeddb/auto'
import Dexie from 'dexie'
import { describe, it, expect, beforeEach, afterAll } from 'vitest'
import {
  backfillAttempt,
  backfillQuestionStats,
  backfillSession,
  backfillSetting,
  backfillTagStats,
  clearAllData,
  createDefaultStats,
  createSession,
  db,
  exportData,
  importData,
  questionTombstoneKey,
  recordAttempt,
  resetQuestionStats,
  setBookmark,
  clearWrongCount,
  setSetting,
  tagTombstoneKey,
  upgradeDatabaseToV4,
} from './database'
import { dexieSyncAdapter } from '../services/sync/dexieAdapter'
import { __resetSyncForTests, setSyncStoreAdapter } from '../services/sync/syncService'

const MIGRATION_DB = 'SyncV4MigrationTestDB'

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

afterAll(async () => {
  await Dexie.delete(MIGRATION_DB)
  __resetSyncForTests()
})

describe('补齐函数幂等', () => {
  it('缺失字段补上，已有字段绝不覆盖，重复执行结果稳定', () => {
    const attempt = { questionId: 'q1', createdAt: '2026-01-01T00:00:00.000Z' }
    backfillAttempt(attempt)
    expect(attempt.uuid).toBeTruthy()
    expect(attempt.updatedAt).toBe('2026-01-01T00:00:00.000Z')
    const snapshot = { ...attempt }
    backfillAttempt(attempt)
    expect(attempt).toEqual(snapshot)

    const existing = { uuid: 'keep', updatedAt: '2026-02-02T00:00:00.000Z' }
    backfillQuestionStats(existing)
    expect(existing).toEqual({ uuid: 'keep', updatedAt: '2026-02-02T00:00:00.000Z' })

    const tag = {}
    backfillTagStats(tag)
    expect(tag.updatedAt).toBeTruthy()

    const session = { startedAt: '2026-03-03T00:00:00.000Z' }
    backfillSession(session)
    expect(session.uuid).toBeTruthy()
    expect(session.updatedAt).toBe('2026-03-03T00:00:00.000Z')

    const setting = {}
    backfillSetting(setting)
    expect(setting.updatedAt).toBeTruthy()
  })
})

describe('v4 真实升级路径', () => {
  it('老库打开后各表补齐 uuid 与 updatedAt', async () => {
    await Dexie.delete(MIGRATION_DB)
    const legacy = new Dexie(MIGRATION_DB)
    legacy.version(1).stores({
      attempts: '++id, questionId',
      questionStats: 'questionId',
      tagStats: 'tag',
      sessions: '++id',
      settings: 'key',
    })
    await legacy.open()
    await legacy.table('attempts').add({
      questionId: 'q-old',
      sessionId: 's',
      selectedKey: 'A',
      correctKey: 'A',
      isCorrect: true,
      elapsedMs: 1,
      mode: 'sequential',
      createdAt: '2025-01-01T00:00:00.000Z',
    })
    await legacy.table('questionStats').put({
      questionId: 'q-old',
      attemptCount: 1,
      correctCount: 1,
      wrongCount: 0,
      lastSelectedKey: 'A',
      lastCorrect: true,
      lastAttemptAt: '2025-01-01T00:00:00.000Z',
      masteryLevel: 2,
      reviewDueAt: '',
      isBookmarked: false,
    })
    await legacy
      .table('tagStats')
      .put({ tag: '旧标签', attemptCount: 1, correctCount: 1, wrongCount: 0 })
    await legacy.table('sessions').add({
      mode: 'sequential',
      totalQuestions: 1,
      correctCount: 1,
      wrongCount: 0,
      startedAt: '2025-01-01T00:00:00.000Z',
    })
    await legacy.table('settings').put({ key: 'dailyGoal', value: '30' })
    legacy.close()

    const upgraded = new Dexie(MIGRATION_DB)
    upgraded.version(1).stores({
      attempts: '++id, questionId',
      questionStats: 'questionId',
      tagStats: 'tag',
      sessions: '++id',
      settings: 'key',
    })
    upgraded.version(2).stores({
      attempts: '++id, uuid, questionId',
      questionStats: 'questionId',
      tagStats: 'tag',
      sessions: '++id, uuid',
      settings: 'key',
      tombstones: 'key',
    })
    upgraded.version(2).upgrade((tx) => upgradeDatabaseToV4(tx))
    await upgraded.open()

    const attempt = await upgraded.table('attempts').toCollection().first()
    expect(attempt.uuid).toBeTruthy()
    expect(attempt.updatedAt).toBe('2025-01-01T00:00:00.000Z')
    const stat = await upgraded.table('questionStats').get('q-old')
    expect(stat.updatedAt).toBe('2025-01-01T00:00:00.000Z')
    const tag = await upgraded.table('tagStats').get('旧标签')
    expect(tag.updatedAt).toBeTruthy()
    const session = await upgraded.table('sessions').toCollection().first()
    expect(session.uuid).toBeTruthy()
    expect(session.updatedAt).toBe('2025-01-01T00:00:00.000Z')
    const setting = await upgraded.table('settings').get('dailyGoal')
    expect(setting.updatedAt).toBeTruthy()

    // 升级逻辑重跑一遍：已有值保持不变（remediation 幂等）
    await upgraded.transaction('rw', upgraded.tables, (tx) => upgradeDatabaseToV4(tx))
    const attemptAgain = await upgraded.table('attempts').toCollection().first()
    expect(attemptAgain.uuid).toBe(attempt.uuid)
    expect(attemptAgain.updatedAt).toBe(attempt.updatedAt)
    upgraded.close()
  })
})

describe('写入器同步字段', () => {
  const attemptInput = {
    questionId: 'q1',
    sessionId: 's1',
    selectedKey: 'A',
    correctKey: 'A',
    isCorrect: true,
    elapsedMs: 100,
    mode: 'sequential',
    createdAt: '2026-12-06T10:00:00.000Z',
  }

  it('recordAttempt 写入 uuid 与时间戳，并打脏标记', async () => {
    expect(await dexieSyncAdapter.isDirty()).toBe(false)
    await recordAttempt({ ...attemptInput })
    const saved = await db.attempts.toCollection().first()
    expect(saved?.uuid).toBeTruthy()
    expect(saved?.updatedAt).toBe('2026-12-06T10:00:00.000Z')
    const stat = await db.questionStats.get('q1')
    expect(stat?.updatedAt).toBe('2026-12-06T10:00:00.000Z')
    expect(await dexieSyncAdapter.isDirty()).toBe(true)
  })

  it('createSession 注入 uuid 与时间戳', () => {
    const session = createSession({
      mode: 'sequential',
      totalQuestions: 5,
      correctCount: 4,
      wrongCount: 1,
      startedAt: '2026-12-06T10:00:00.000Z',
    })
    expect(session.uuid).toBeTruthy()
    expect(session.updatedAt).toBe('2026-12-06T10:00:00.000Z')
  })

  it('setBookmark 与 clearWrongCount 刷新时间戳', async () => {
    await db.questionStats.put(createDefaultStats('q1', { updatedAt: '2025-01-01T00:00:00.000Z' }))
    await setBookmark('q1', true)
    const bookmarked = await db.questionStats.get('q1')
    expect(bookmarked?.isBookmarked).toBe(true)
    expect(bookmarked?.updatedAt).not.toBe('2025-01-01T00:00:00.000Z')
    await clearWrongCount('q1')
    const cleared = await db.questionStats.get('q1')
    expect(cleared?.wrongCount).toBe(0)
    expect(cleared?.masteryLevel).toBe(3)
  })

  it('setSetting 写时间戳，白名单键打脏、凭据键不打脏', async () => {
    await setSetting('dailyGoal', 50)
    const goal = await db.settings.get('dailyGoal')
    expect(goal?.updatedAt).toBeTruthy()
    expect(await dexieSyncAdapter.isDirty()).toBe(true)
    await dexieSyncAdapter.clearDirty()
    await setSetting('aiConfig', null)
    expect(await dexieSyncAdapter.isDirty()).toBe(false)
  })
})

describe('重置墓碑', () => {
  it('resetQuestionStats 删除数据并立墓碑', async () => {
    await recordAttempt({
      questionId: 'q1',
      sessionId: 's1',
      selectedKey: 'A',
      correctKey: 'B',
      isCorrect: false,
      elapsedMs: 100,
      mode: 'sequential',
      createdAt: '2026-12-06T10:00:00.000Z',
    })
    await db.tagStats.put({
      tag: '语法',
      updatedAt: '2026-12-06T10:00:00.000Z',
      attemptCount: 1,
      correctCount: 0,
      wrongCount: 1,
    })
    await dexieSyncAdapter.clearDirty()

    await resetQuestionStats(['q1'], ['语法'])

    expect(await db.attempts.count()).toBe(0)
    expect(await db.questionStats.count()).toBe(0)
    expect(await db.tagStats.count()).toBe(0)
    expect(await db.tombstones.get(questionTombstoneKey('q1'))).toBeTruthy()
    expect(await db.tombstones.get(tagTombstoneKey('语法'))).toBeTruthy()
    expect(await dexieSyncAdapter.isDirty()).toBe(true)
  })

  it('clearAllData 清空墓碑并打脏标记', async () => {
    await db.tombstones.put({
      key: questionTombstoneKey('q1'),
      updatedAt: '2026-01-01T00:00:00.000Z',
    })
    await clearAllData()
    expect(await db.tombstones.count()).toBe(0)
    expect(await dexieSyncAdapter.isDirty()).toBe(true)
  })
})

describe('备份导入导出兼容', () => {
  it('旧备份导入时补齐同步字段', async () => {
    await importData(
      JSON.stringify({
        version: 2,
        attempts: [
          {
            questionId: 'q-old',
            sessionId: 's',
            selectedKey: 'A',
            correctKey: 'A',
            isCorrect: true,
            elapsedMs: 1,
            mode: 'sequential',
            createdAt: '2025-06-01T00:00:00.000Z',
          },
        ],
        sessions: [
          {
            mode: 'sequential',
            totalQuestions: 1,
            correctCount: 1,
            wrongCount: 0,
            startedAt: '2025-06-01T00:00:00.000Z',
          },
        ],
      }),
    )
    const attempt = await db.attempts.toCollection().first()
    expect(attempt?.uuid).toBeTruthy()
    expect(attempt?.updatedAt).toBe('2025-06-01T00:00:00.000Z')
    const session = await db.sessions.toCollection().first()
    expect(session?.uuid).toBeTruthy()
  })

  it('同步内部键不参与备份：导出跳过、导入拒绝', async () => {
    await dexieSyncAdapter.markDirty()
    const exported = JSON.parse(await exportData())
    expect(exported.settings.every((s: { key: string }) => !s.key.startsWith('sync.'))).toBe(true)

    await importData(
      JSON.stringify({
        version: 2,
        settings: [{ key: 'sync.dirty', value: '{"count":999}' }],
      }),
    )
    expect(await dexieSyncAdapter.getPendingCount()).toBe(1)
  })
})

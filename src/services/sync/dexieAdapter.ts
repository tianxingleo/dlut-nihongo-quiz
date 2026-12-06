/**
 * 同步存储的 Dexie 实现：本地库与同步服务之间的胶水。
 *
 * 要点：
 * - 导出时把墓碑表合成为 deleted 行参与合并；导入时把合并结果中的墓碑写回墓碑表。
 * - 答题明细不逐条建墓碑：回流的旧明细靠"题目墓碑 + 时间比较"过滤。
 * - 脏标记存在设置表内的同步内部键中，不参与同步与备份。
 * - 落库只用 bulk 系列接口，避免逐条事务。
 */
import type {
  DevicePayload,
  MergedSyncData,
  SyncImportResult,
  SyncQuestionStats,
  SyncRecordCounts,
  SyncStoreAdapter,
  SyncTagStats,
} from '../../types/sync'
import { SYNC_PAYLOAD_VERSION } from '../../types/sync'
import { isSettingSyncable } from './merge'
import {
  backfillAttempt,
  backfillQuestionStats,
  backfillSession,
  backfillSetting,
  backfillTagStats,
  createDefaultStats,
  db,
  questionTombstoneKey,
  tagTombstoneKey,
} from '../../db/database'

/** 脏标记在设置表中的键，值是 { count, updatedAt } 的 JSON */
const DIRTY_KEY = 'sync.dirty'

const QUESTION_TOMBSTONE_PREFIX = 'qs:'
const TAG_TOMBSTONE_PREFIX = 'tag:'

interface DirtyState {
  count: number
  updatedAt: string
}

async function readDirtyState(): Promise<DirtyState> {
  try {
    const row = await db.settings.get(DIRTY_KEY)
    if (!row) return { count: 0, updatedAt: '' }
    const parsed = JSON.parse(row.value) as Partial<DirtyState>
    return {
      count: typeof parsed.count === 'number' ? parsed.count : 0,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    }
  } catch {
    return { count: 0, updatedAt: '' }
  }
}

function synthesizeQuestionTombstone(questionId: string, updatedAt: string): SyncQuestionStats {
  return {
    ...createDefaultStats(questionId, { updatedAt }),
    deleted: true,
  }
}

function synthesizeTagTombstone(tag: string, updatedAt: string): SyncTagStats {
  return {
    tag,
    updatedAt,
    deleted: true,
    attemptCount: 0,
    correctCount: 0,
    wrongCount: 0,
  }
}

async function exportQuestionStats(): Promise<SyncQuestionStats[]> {
  const [rows, tombstones] = await Promise.all([
    db.questionStats.toArray(),
    db.tombstones.toArray(),
  ])
  const byId = new Map<string, SyncQuestionStats>()
  for (const tomb of tombstones) {
    if (!tomb.key.startsWith(QUESTION_TOMBSTONE_PREFIX)) continue
    byId.set(
      tomb.key.slice(QUESTION_TOMBSTONE_PREFIX.length),
      synthesizeQuestionTombstone(tomb.key.slice(QUESTION_TOMBSTONE_PREFIX.length), tomb.updatedAt),
    )
  }
  for (const row of rows) {
    const current = byId.get(row.questionId)
    const candidate = backfillQuestionStats({ ...row })
    // 时间戳持平时墓碑优先：删除是显式用户动作，不应被同毫秒的旧行复活
    if (!current || (candidate.updatedAt ?? '') > (current.updatedAt ?? '')) {
      byId.set(row.questionId, candidate)
    }
  }
  return [...byId.values()]
}

async function exportTagStats(): Promise<SyncTagStats[]> {
  const [rows, tombstones] = await Promise.all([db.tagStats.toArray(), db.tombstones.toArray()])
  const byTag = new Map<string, SyncTagStats>()
  for (const tomb of tombstones) {
    if (!tomb.key.startsWith(TAG_TOMBSTONE_PREFIX)) continue
    const tag = tomb.key.slice(TAG_TOMBSTONE_PREFIX.length)
    byTag.set(tag, synthesizeTagTombstone(tag, tomb.updatedAt))
  }
  for (const row of rows) {
    const current = byTag.get(row.tag)
    const candidate = backfillTagStats({ ...row })
    if (!current || (candidate.updatedAt ?? '') > (current.updatedAt ?? '')) {
      byTag.set(row.tag, candidate)
    }
  }
  return [...byTag.values()]
}

export const dexieSyncAdapter: SyncStoreAdapter = {
  name: 'dexie-v1',

  async exportPayload(device): Promise<DevicePayload> {
    const [attempts, questionStats, tagStats, sessions, settings] = await Promise.all([
      db.attempts.toArray(),
      exportQuestionStats(),
      exportTagStats(),
      db.sessions.toArray(),
      db.settings.toArray(),
    ])
    return {
      version: SYNC_PAYLOAD_VERSION,
      device,
      exportedAt: new Date().toISOString(),
      attempts: attempts.map((a) => backfillAttempt({ ...a })),
      questionStats,
      tagStats,
      sessions: sessions.map((s) => backfillSession({ ...s })),
      settings: settings
        .filter((s) => isSettingSyncable(s.key))
        .map((s) => ({
          key: s.key,
          value: s.value,
          updatedAt: backfillSetting({ ...s }).updatedAt,
        })),
    }
  },

  async importPayload(merged: MergedSyncData): Promise<SyncImportResult> {
    return db.transaction(
      'rw',
      [db.attempts, db.questionStats, db.tagStats, db.sessions, db.settings, db.tombstones],
      async () => {
        // 先落统计与墓碑，再过滤答题明细：远端新墓碑也要能拦住同批回流的旧明细
        const liveStats = merged.questionStats.filter((s) => !s.deleted)
        const statsTombstones = merged.questionStats.filter((s) => s.deleted)
        if (liveStats.length > 0) {
          await db.questionStats.bulkPut(liveStats.map((s) => backfillQuestionStats({ ...s })))
        }
        if (statsTombstones.length > 0) {
          await db.questionStats.bulkDelete(statsTombstones.map((s) => s.questionId))
          await db.tombstones.bulkPut(
            statsTombstones.map((s) => ({
              key: questionTombstoneKey(s.questionId),
              updatedAt: s.updatedAt ?? new Date().toISOString(),
            })),
          )
        }

        const liveTags = merged.tagStats.filter((t) => !t.deleted)
        const tagTombstones = merged.tagStats.filter((t) => t.deleted)
        if (liveTags.length > 0) {
          await db.tagStats.bulkPut(liveTags.map((t) => backfillTagStats({ ...t })))
        }
        if (tagTombstones.length > 0) {
          await db.tagStats.bulkDelete(tagTombstones.map((t) => t.tag))
          await db.tombstones.bulkPut(
            tagTombstones.map((t) => ({
              key: tagTombstoneKey(t.tag),
              updatedAt: t.updatedAt ?? new Date().toISOString(),
            })),
          )
        }

        // 答题明细：墓碑覆盖的旧记录直接丢弃；已存在的 uuid 跳过；其余剥离自增主键追加
        const tombstoneMap = new Map<string, string>()
        for (const tomb of await db.tombstones.toArray()) {
          tombstoneMap.set(tomb.key, tomb.updatedAt)
        }
        const freshAttempts = merged.attempts
          .map((a) => backfillAttempt({ ...a }))
          .filter((a) => {
            const tombTs = tombstoneMap.get(questionTombstoneKey(a.questionId))
            if (!tombTs) return true
            // 墓碑之后的新作答保留，之前（含同时）的旧明细丢弃
            return (a.createdAt ?? '') > tombTs
          })
        let attemptsAdded = 0
        if (freshAttempts.length > 0) {
          const uuids = freshAttempts.map((a) => a.uuid)
          const matched = await db.attempts.where('uuid').anyOf(uuids).toArray()
          const existingUuids = new Set(matched.map((m) => m.uuid))
          const toAdd = freshAttempts
            .filter((a) => a.uuid && !existingUuids.has(a.uuid))
            .map(({ id: _id, ...rest }) => rest)
          if (toAdd.length > 0) {
            await db.attempts.bulkAdd(toAdd as typeof freshAttempts)
            attemptsAdded = toAdd.length
          }
        }

        // 会话：按 uuid 去重，同 uuid 取较新者
        let sessionsAdded = 0
        let sessionsUpdated = 0
        const incomingSessions = merged.sessions.map((s) => backfillSession({ ...s }))
        if (incomingSessions.length > 0) {
          const matched = await db.sessions
            .where('uuid')
            .anyOf(incomingSessions.map((s) => s.uuid))
            .toArray()
          const byUuid = new Map(matched.map((m) => [m.uuid, m]))
          const toAdd: typeof incomingSessions = []
          const toUpdate: typeof incomingSessions = []
          for (const incoming of incomingSessions) {
            const current = byUuid.get(incoming.uuid)
            if (!current) {
              const { id: _id, ...rest } = incoming
              toAdd.push({ ...rest, id: undefined } as (typeof incomingSessions)[number])
            } else if ((incoming.updatedAt ?? '') > (current.updatedAt ?? '')) {
              toUpdate.push({ ...incoming, id: current.id })
            }
          }
          if (toAdd.length > 0) {
            await db.sessions.bulkAdd(toAdd)
            sessionsAdded = toAdd.length
          }
          if (toUpdate.length > 0) {
            await db.sessions.bulkPut(toUpdate)
            sessionsUpdated = toUpdate.length
          }
        }

        // 设置：合并层已做白名单过滤与最后写入胜出，这里直接落库
        let settingsUpdated = 0
        if (merged.settings.length > 0) {
          await db.settings.bulkPut(
            merged.settings.map((s) => ({
              key: s.key,
              value: s.value,
              updatedAt: s.updatedAt ?? new Date().toISOString(),
            })),
          )
          settingsUpdated = merged.settings.length
        }

        return {
          attemptsAdded,
          statsUpdated: liveStats.length + statsTombstones.length,
          tagsUpdated: liveTags.length + tagTombstones.length,
          sessionsAdded: sessionsAdded + sessionsUpdated,
          settingsUpdated,
        }
      },
    )
  },

  async isDirty(): Promise<boolean> {
    return (await readDirtyState()).count > 0
  },

  async markDirty(): Promise<void> {
    const current = await readDirtyState()
    await db.settings.put({
      key: DIRTY_KEY,
      value: JSON.stringify({ count: current.count + 1, updatedAt: new Date().toISOString() }),
    })
  },

  async clearDirty(): Promise<void> {
    await db.settings.delete(DIRTY_KEY)
  },

  async getPendingCount(): Promise<number> {
    return (await readDirtyState()).count
  },

  async getRecordCounts(): Promise<SyncRecordCounts> {
    const [attempts, questions, tags, sessions] = await Promise.all([
      db.attempts.count(),
      db.questionStats.count(),
      db.tagStats.count(),
      db.sessions.count(),
    ])
    return { attempts, questions, tags, sessions }
  },
}

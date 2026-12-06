/**
 * 多设备数据合并：纯函数，不依赖 Dexie，方便单测。
 *
 * 核心规则：
 * - 答题记录按 uuid 去重；uuid 缺失时（第一阶段迁移前）退化为内容指纹去重。
 * - 每题统计、标签统计、设置为最后写入胜出，只整条替换、不做次数相加，
 *   错题重做清零、取消收藏、重置等语义都遵循同一条规则，避免重复合并导致计数膨胀。
 * - 会话按 uuid 合并，同 uuid 取较新者。
 * - 设置只合并白名单键，aiConfig 与凭据类键一律拦截。
 */
import type {
  DevicePayload,
  MergedSyncData,
  SyncAttempt,
  SyncQuestionStats,
  SyncSession,
  SyncSettingEntry,
  SyncTagStats,
} from '../../types/sync'
import {
  SYNC_SETTINGS_BLOCKLIST,
  SYNC_SETTINGS_FORBIDDEN_PATTERN,
  SYNC_SETTINGS_WHITELIST,
} from '../../types/sync'
import type { MyCourse } from '../../types/study'

/** 空时间戳归一为空串，参与字符串比较（ISO 格式下字典序即时间序） */
function tsOf(value: string | undefined): string {
  return value ?? ''
}

/**
 * 答题记录的内容指纹：uuid 缺失时的兼容去重键。
 * 第二阶段 uuid 落地后不再依赖它，残留的碰撞风险届时自然消除。
 */
export function attemptFingerprint(a: SyncAttempt): string {
  return [
    a.questionId,
    a.sessionId,
    a.selectedKey,
    a.correctKey,
    a.isCorrect ? '1' : '0',
    a.elapsedMs,
    a.mode,
    a.createdAt,
  ].join('|')
}

function attemptKey(a: SyncAttempt): string {
  return a.uuid ? `uuid:${a.uuid}` : `fp:${attemptFingerprint(a)}`
}

export function sessionFingerprint(s: SyncSession): string {
  return [
    s.mode,
    s.startedAt,
    s.finishedAt ?? '',
    s.totalQuestions,
    s.correctCount,
    s.wrongCount,
    s.tagFilter ?? '',
  ].join('|')
}

function sessionKey(s: SyncSession): string {
  return s.uuid ? `uuid:${s.uuid}` : `fp:${sessionFingerprint(s)}`
}

function sessionTs(s: SyncSession): string {
  return tsOf(s.updatedAt) || tsOf(s.finishedAt) || tsOf(s.startedAt)
}

/**
 * 最后写入胜出：时间戳较新者整条胜出；
 * 时间戳持平或缺失时选答题数更多者（更完整的历史），仍持平则保留已有者。
 * 该规则具有确定性与幂等性：同样的输入合并多少次结果都不变。
 */
function newerStatsWinner<T extends { updatedAt?: string }>(
  current: T,
  incoming: T,
  tsOfCurrent: (v: T) => string,
  sizeOf: (v: T) => number,
): T {
  const currentTs = tsOfCurrent(current)
  const incomingTs = tsOfCurrent(incoming)
  if (incomingTs > currentTs) return incoming
  if (currentTs > incomingTs) return current
  if (sizeOf(incoming) > sizeOf(current)) return incoming
  return current
}

/** 答题记录合并：按 uuid（缺失则按指纹）取并集，天然幂等 */
export function mergeAttempts(local: SyncAttempt[], remote: SyncAttempt[]): SyncAttempt[] {
  const merged = new Map<string, SyncAttempt>()
  for (const item of [...local, ...remote]) {
    const key = attemptKey(item)
    if (!merged.has(key)) {
      merged.set(key, item)
    }
  }
  return [...merged.values()]
}

function statsTs(s: SyncQuestionStats): string {
  return tsOf(s.updatedAt) || tsOf(s.lastAttemptAt)
}

function tagTs(t: SyncTagStats): string {
  return tsOf(t.updatedAt)
}

/**
 * 每题统计合并：按题号最后写入胜出。
 * 墓碑胜出时保留墓碑行（不丢弃），否则上传快照里没有删除信息，
 * 第三台设备永远学不到这次删除，删除语义无法收敛。
 */
export function mergeQuestionStats(
  local: SyncQuestionStats[],
  remote: SyncQuestionStats[],
): SyncQuestionStats[] {
  const merged = new Map<string, SyncQuestionStats>()
  for (const item of local) {
    merged.set(item.questionId, item)
  }
  for (const item of remote) {
    const current = merged.get(item.questionId)
    if (!current) {
      merged.set(item.questionId, item)
    } else {
      merged.set(
        item.questionId,
        newerStatsWinner(current, item, statsTs, (v) => v.attemptCount),
      )
    }
  }
  return [...merged.values()]
}

/**
 * 标签统计合并：规则同每题统计，胜出的墓碑同样保留在输出中。
 */
export function mergeTagStats(local: SyncTagStats[], remote: SyncTagStats[]): SyncTagStats[] {
  const merged = new Map<string, SyncTagStats>()
  for (const item of local) {
    merged.set(item.tag, item)
  }
  for (const item of remote) {
    const current = merged.get(item.tag)
    if (!current) {
      merged.set(item.tag, item)
    } else {
      merged.set(
        item.tag,
        newerStatsWinner(current, item, tagTs, (v) => v.attemptCount),
      )
    }
  }
  return [...merged.values()]
}

/** 会话合并：按 uuid 取并集，同 uuid 取较新者 */
export function mergeSessions(local: SyncSession[], remote: SyncSession[]): SyncSession[] {
  const merged = new Map<string, SyncSession>()
  for (const item of local) {
    merged.set(sessionKey(item), item)
  }
  for (const item of remote) {
    const key = sessionKey(item)
    const current = merged.get(key)
    if (!current) {
      merged.set(key, item)
    } else if (sessionTs(item) > sessionTs(current)) {
      merged.set(key, item)
    }
  }
  return [...merged.values()]
}

/** 设置项是否允许同步：白名单放行，黑名单与凭据特征一律拦截 */
export function isSettingSyncable(key: string): boolean {
  if (SYNC_SETTINGS_BLOCKLIST.includes(key)) return false
  if (SYNC_SETTINGS_FORBIDDEN_PATTERN.test(key)) return false
  return (SYNC_SETTINGS_WHITELIST as readonly string[]).includes(key)
}

function parseMyCourses(value: string): MyCourse[] {
  try {
    const parsed = JSON.parse(value) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is MyCourse =>
        !!item && typeof item === 'object' && typeof (item as MyCourse).courseId === 'string',
    )
  } catch {
    return []
  }
}

/**
 * 我的课程合并：按课程标识逐项最后写入胜出。
 * 整数组覆盖会丢操作（电脑加一门、手机加另一门只能留一个），逐项合并则两边都保留。
 * 删除标记同样参与合并并保留在输出中，保证第三台设备能收敛。
 */
export function mergeMyCourses(local: MyCourse[], remote: MyCourse[]): MyCourse[] {
  const merged = new Map<string, MyCourse>()
  for (const item of local) merged.set(item.courseId, item)
  for (const item of remote) {
    const current = merged.get(item.courseId)
    if (!current || tsOf(item.updatedAt) > tsOf(current.updatedAt)) {
      merged.set(item.courseId, item)
    }
  }
  return [...merged.values()].sort((a, b) => (a.courseId < b.courseId ? -1 : 1))
}

function mergeMyCoursesEntries(
  local: SyncSettingEntry,
  remote: SyncSettingEntry,
): SyncSettingEntry {
  const merged = mergeMyCourses(parseMyCourses(local.value), parseMyCourses(remote.value))
  return {
    key: 'myCourses',
    value: JSON.stringify(merged),
    updatedAt: tsOf(remote.updatedAt) > tsOf(local.updatedAt) ? remote.updatedAt : local.updatedAt,
  }
}

/** 设置合并：只处理白名单键，逐键最后写入胜出，时间戳持平时保留本地 */
export function mergeSettings(
  local: SyncSettingEntry[],
  remote: SyncSettingEntry[],
): SyncSettingEntry[] {
  const merged = new Map<string, SyncSettingEntry>()
  for (const item of local) {
    if (isSettingSyncable(item.key)) {
      merged.set(item.key, item)
    }
  }
  for (const item of remote) {
    if (!isSettingSyncable(item.key)) continue
    const current = merged.get(item.key)
    if (!current) {
      merged.set(item.key, item)
      continue
    }
    if (item.key === 'myCourses') {
      merged.set(item.key, mergeMyCoursesEntries(current, item))
      continue
    }
    if (tsOf(item.updatedAt) > tsOf(current.updatedAt)) {
      merged.set(item.key, item)
    }
  }
  return [...merged.values()].sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
}

export function createEmptyMerged(): MergedSyncData {
  return { attempts: [], questionStats: [], tagStats: [], sessions: [], settings: [] }
}

/** 两个数据源合并为一个结果：本地库与单个远端载荷、或两次合并结果之间都适用 */
export function mergePayloads(local: MergedSyncData, remote: DevicePayload): MergedSyncData {
  return {
    attempts: mergeAttempts(local.attempts, remote.attempts),
    questionStats: mergeQuestionStats(local.questionStats, remote.questionStats),
    tagStats: mergeTagStats(local.tagStats, remote.tagStats),
    sessions: mergeSessions(local.sessions, remote.sessions),
    settings: mergeSettings(local.settings, remote.settings),
  }
}

/**
 * 多设备折叠合并：本地库先作为底本，再依次并入各设备载荷。
 * 两两合并满足交换律与幂等性，因此设备到达顺序不影响最终结果。
 */
export function mergeDevicePayloads(
  local: MergedSyncData,
  remotes: DevicePayload[],
): MergedSyncData {
  return remotes.reduce(mergePayloads, local)
}

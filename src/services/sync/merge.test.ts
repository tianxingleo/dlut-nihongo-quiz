import { describe, it, expect } from 'vitest'
import type {
  DevicePayload,
  DeviceInfo,
  MergedSyncData,
  SyncAttempt,
  SyncQuestionStats,
  SyncTagStats,
  SyncSession,
} from '../../types/sync'
import {
  mergeAttempts,
  mergeQuestionStats,
  mergeTagStats,
  mergeSessions,
  mergeSettings,
  mergeDevicePayloads,
  createEmptyMerged,
} from './merge'

const device: DeviceInfo = { id: 'dev-a', name: '测试设备', createdAt: '2026-01-01T00:00:00Z' }

function attempt(overrides: Partial<SyncAttempt> = {}): SyncAttempt {
  return {
    questionId: 'q1',
    sessionId: 's1',
    selectedKey: 'A',
    correctKey: 'A',
    isCorrect: true,
    elapsedMs: 1200,
    mode: 'sequential',
    createdAt: '2026-01-01T10:00:00Z',
    ...overrides,
  }
}

function stats(overrides: Partial<SyncQuestionStats> = {}): SyncQuestionStats {
  return {
    questionId: 'q1',
    attemptCount: 1,
    correctCount: 1,
    wrongCount: 0,
    lastSelectedKey: 'A',
    lastCorrect: true,
    lastAttemptAt: '2026-01-01T10:00:00Z',
    masteryLevel: 2,
    reviewDueAt: '2026-01-02T10:00:00Z',
    isBookmarked: false,
    ...overrides,
  }
}

function tag(overrides: Partial<SyncTagStats> = {}): SyncTagStats {
  return { tag: '语法', attemptCount: 1, correctCount: 1, wrongCount: 0, ...overrides }
}

function session(overrides: Partial<SyncSession> = {}): SyncSession {
  return {
    mode: 'sequential',
    totalQuestions: 10,
    correctCount: 8,
    wrongCount: 2,
    startedAt: '2026-01-01T10:00:00Z',
    ...overrides,
  }
}

function payload(overrides: Partial<DevicePayload> = {}): DevicePayload {
  return {
    version: 1,
    device,
    exportedAt: '2026-01-01T10:00:00Z',
    attempts: [],
    questionStats: [],
    tagStats: [],
    sessions: [],
    settings: [],
    ...overrides,
  }
}

describe('答题记录合并', () => {
  it('按 uuid 去重：同一 uuid 只保留一条', () => {
    const merged = mergeAttempts(
      [attempt({ uuid: 'u1' })],
      [attempt({ uuid: 'u1', elapsedMs: 9999 }), attempt({ uuid: 'u2' })],
    )
    expect(merged).toHaveLength(2)
    expect(merged.map((a) => a.uuid).sort()).toEqual(['u1', 'u2'])
  })

  it('uuid 缺失时按内容指纹去重（兼容迁移前数据）', () => {
    const merged = mergeAttempts([attempt()], [attempt()])
    expect(merged).toHaveLength(1)
  })

  it('内容不同的无 uuid 记录都保留', () => {
    const merged = mergeAttempts([attempt({ selectedKey: 'A' })], [attempt({ selectedKey: 'B' })])
    expect(merged).toHaveLength(2)
  })
})

describe('每题统计合并（最后写入胜出）', () => {
  it('时间戳较新者整条胜出，不做次数相加', () => {
    const local = stats({ attemptCount: 5, correctCount: 5, updatedAt: '2026-01-01T10:00:00Z' })
    const remote = stats({ attemptCount: 2, correctCount: 1, updatedAt: '2026-01-02T10:00:00Z' })
    const merged = mergeQuestionStats([local], [remote])
    expect(merged).toHaveLength(1)
    expect(merged[0].attemptCount).toBe(2)
    expect(merged[0].updatedAt).toBe('2026-01-02T10:00:00Z')
  })

  it('错题重做清零语义：较新的零 wrongCount 覆盖旧值', () => {
    const local = stats({ wrongCount: 3, attemptCount: 5, updatedAt: '2026-01-01T10:00:00Z' })
    const remote = stats({ wrongCount: 0, attemptCount: 6, updatedAt: '2026-01-03T10:00:00Z' })
    const merged = mergeQuestionStats([local], [remote])
    expect(merged[0].wrongCount).toBe(0)
  })

  it('取消收藏语义：较新的 false 覆盖旧的 true', () => {
    const local = stats({ isBookmarked: true, updatedAt: '2026-01-01T10:00:00Z' })
    const remote = stats({ isBookmarked: false, updatedAt: '2026-01-02T10:00:00Z' })
    expect(mergeQuestionStats([local], [remote])[0].isBookmarked).toBe(false)
  })

  it('墓碑胜出时保留墓碑行（重置语义随快照传播，第三方设备才能收敛）', () => {
    const local = stats({ updatedAt: '2026-01-01T10:00:00Z' })
    const tombstone = stats({ updatedAt: '2026-01-05T10:00:00Z', deleted: true })
    const merged = mergeQuestionStats([local], [tombstone])
    expect(merged).toHaveLength(1)
    expect(merged[0].deleted).toBe(true)
    expect(merged[0].updatedAt).toBe('2026-01-05T10:00:00Z')
  })

  it('无时间戳时选答题数更多者（更完整的历史）', () => {
    const local = stats({ attemptCount: 3 })
    const remote = stats({ attemptCount: 7 })
    expect(mergeQuestionStats([local], [remote])[0].attemptCount).toBe(7)
  })
})

describe('标签统计与会话合并', () => {
  it('标签统计同样只替换不相加', () => {
    const merged = mergeTagStats(
      [tag({ attemptCount: 10, updatedAt: '2026-01-01T10:00:00Z' })],
      [tag({ attemptCount: 4, updatedAt: '2026-01-02T10:00:00Z' })],
    )
    expect(merged[0].attemptCount).toBe(4)
  })

  it('会话按 uuid 合并，同 uuid 取较新者', () => {
    const merged = mergeSessions(
      [session({ uuid: 's-1', correctCount: 5, updatedAt: '2026-01-01T10:00:00Z' })],
      [
        session({ uuid: 's-1', correctCount: 9, updatedAt: '2026-01-02T10:00:00Z' }),
        session({ uuid: 's-2' }),
      ],
    )
    expect(merged).toHaveLength(2)
    expect(merged.find((s) => s.uuid === 's-1')?.correctCount).toBe(9)
  })
})

describe('设置合并（白名单）', () => {
  it('只合并白名单键，逐键最后写入胜出', () => {
    const merged = mergeSettings(
      [
        { key: 'darkMode', value: 'false', updatedAt: '2026-01-01T10:00:00Z' },
        { key: 'dailyGoal', value: '30' },
      ],
      [
        { key: 'darkMode', value: 'true', updatedAt: '2026-01-02T10:00:00Z' },
        { key: 'aiConfig', value: '{"apiKey":"sk-xxx"}', updatedAt: '2026-01-03T10:00:00Z' },
        { key: 'githubToken', value: 'ghp_xxx', updatedAt: '2026-01-03T10:00:00Z' },
      ],
    )
    expect(merged.find((s) => s.key === 'darkMode')?.value).toBe('true')
    expect(merged.find((s) => s.key === 'dailyGoal')?.value).toBe('30')
    expect(merged.some((s) => s.key === 'aiConfig')).toBe(false)
    expect(merged.some((s) => s.key === 'githubToken')).toBe(false)
  })
})

describe('合并幂等与不膨胀', () => {
  const localBase: MergedSyncData = {
    ...createEmptyMerged(),
    attempts: [attempt({ uuid: 'u1' })],
    questionStats: [stats({ attemptCount: 5, updatedAt: '2026-01-01T10:00:00Z' })],
    tagStats: [tag({ attemptCount: 5, updatedAt: '2026-01-01T10:00:00Z' })],
    sessions: [session({ uuid: 's-1' })],
    settings: [{ key: 'dailyGoal', value: '30' }],
  }
  const remotePayload = payload({
    attempts: [attempt({ uuid: 'u1' }), attempt({ uuid: 'u2' })],
    questionStats: [stats({ attemptCount: 8, updatedAt: '2026-01-02T10:00:00Z' })],
    tagStats: [tag({ attemptCount: 8, updatedAt: '2026-01-02T10:00:00Z' })],
    sessions: [session({ uuid: 's-1' }), session({ uuid: 's-2' })],
    settings: [{ key: 'dailyGoal', value: '50', updatedAt: '2026-01-02T10:00:00Z' }],
  })

  it('同样载荷合并两次结果不变（幂等）', () => {
    const once = mergeDevicePayloads(localBase, [remotePayload])
    const twice = mergeDevicePayloads(once, [remotePayload])
    expect(twice).toEqual(once)
  })

  it('重复同步不膨胀计数（胜出值保持 8 而非累加）', () => {
    let current = localBase
    for (let i = 0; i < 3; i++) {
      current = mergeDevicePayloads(current, [remotePayload])
    }
    expect(current.attempts).toHaveLength(2)
    expect(current.questionStats[0].attemptCount).toBe(8)
    expect(current.tagStats[0].attemptCount).toBe(8)
    expect(current.sessions).toHaveLength(2)
    expect(current.settings.find((s) => s.key === 'dailyGoal')?.value).toBe('50')
  })

  it('设备顺序不影响合并结果', () => {
    const payloadB = payload({
      attempts: [attempt({ uuid: 'u3' })],
      questionStats: [stats({ questionId: 'q2', updatedAt: '2026-01-03T10:00:00Z' })],
    })
    const orderAB = mergeDevicePayloads(createEmptyMerged(), [remotePayload, payloadB])
    const orderBA = mergeDevicePayloads(createEmptyMerged(), [payloadB, remotePayload])
    expect(orderBA.attempts.map((a) => a.uuid).sort()).toEqual(
      orderAB.attempts.map((a) => a.uuid).sort(),
    )
    expect(orderBA.questionStats.map((s) => s.questionId).sort()).toEqual(
      orderAB.questionStats.map((s) => s.questionId).sort(),
    )
  })
})

/**
 * 个人学习中心的全局统计：全部本地派生，不持久化。
 *
 * 口径与单科页保持一致：去重按 uuid，掌握度与错题复用复习调度，
 * 日期归桶统一用本地日期键。
 */
import { UI } from '../../constants/index'
import { db, getDailyAttemptCount } from '../../db/database'
import type { Attempt, QuestionStats } from '../../types/question'
import { computeLongestStreak, computeStreak } from '../../utils/streak'
import { toLocalDateKey } from '../../utils/studyDates'
import { isReviewDue, isWrong } from '../review/reviewScheduler'

export interface StudyOverview {
  totalAttempts: number
  distinctQuestions: number
  accuracy: number
  mastered: number
  learning: number
  weak: number
  wrongTotal: number
  dueReview: number
  bookmarkTotal: number
  studyHours: number
  streakDays: number
  longestStreak: number
  activeDaysThisYear: number
  dailyDone: number
}

export interface HeatmapDay {
  date: string
  label: string
  count: number
  level: number
}

export interface WeeklyReport {
  weekAttempts: number
  lastWeekAttempts: number
  attemptDeltaRate: number | null
  weekAccuracy: number | null
  lastWeekAccuracy: number | null
  accuracyDeltaPoints: number | null
  dailyCounts: { date: string; weekday: string; count: number }[]
  courseShare: { courseId: string; name: string; count: number; rate: number }[]
  summary: string
  studiedCourseCount: number
}

export interface GlobalBuckets {
  wrongByCourse: { courseId: string; name: string; count: number }[]
  bookmarkByCourse: { courseId: string; name: string; count: number }[]
  recentAttempts: Attempt[]
}

const MAX_ELAPSED_MS = 300_000

function heatLevel(count: number): number {
  for (const hl of UI.HEATMAP_LEVELS) {
    if (count >= hl.min) return hl.level
  }
  return 0
}

/** 答题去重：同步层已按 uuid 并集，这里再按 uuid 兜底一次，避免备份导入重复 */
export function dedupeAttempts(attempts: Attempt[]): Attempt[] {
  const seen = new Set<string>()
  const result: Attempt[] = []
  for (const a of attempts) {
    const key = a.uuid || `${a.questionId}|${a.sessionId}|${a.createdAt}|${a.selectedKey}`
    if (seen.has(key)) continue
    seen.add(key)
    result.push(a)
  }
  return result
}

export async function buildStudyOverview(
  stats: QuestionStats[],
  attempts: Attempt[],
  dailyGoalDone?: number,
): Promise<StudyOverview> {
  const valid = dedupeAttempts(attempts)
  const distinct = new Set<string>()
  let correct = 0
  let elapsed = 0
  for (const a of valid) {
    distinct.add(a.questionId)
    if (a.isCorrect) correct++
    if (a.elapsedMs > 0 && a.elapsedMs < MAX_ELAPSED_MS) elapsed += a.elapsedMs
  }
  let mastered = 0
  let learning = 0
  let weak = 0
  let wrongTotal = 0
  let dueReview = 0
  let bookmarkTotal = 0
  const timestamps: string[] = []
  for (const s of stats) {
    if (!s.attemptCount) continue
    timestamps.push(s.lastAttemptAt)
    if (s.masteryLevel >= 4) mastered++
    else if (s.masteryLevel >= 2) learning++
    else weak++
    if (isWrong(s)) wrongTotal++
    if (isReviewDue(s)) dueReview++
    if (s.isBookmarked) bookmarkTotal++
  }
  const yearPrefix = String(new Date().getFullYear())
  const activeDaysThisYear = new Set(
    timestamps
      .map((ts) => new Date(ts))
      .filter((d) => !Number.isNaN(d.getTime()))
      .map(toLocalDateKey)
      .filter((key) => key.startsWith(yearPrefix)),
  ).size
  const dailyDone = dailyGoalDone ?? (await getDailyAttemptCount())
  return {
    totalAttempts: valid.length,
    distinctQuestions: distinct.size,
    accuracy: valid.length ? Math.round((correct / valid.length) * 1000) / 10 : 0,
    mastered,
    learning,
    weak,
    wrongTotal,
    dueReview,
    bookmarkTotal,
    studyHours: Math.round((elapsed / 3_600_000) * 10) / 10,
    streakDays: computeStreak(timestamps),
    longestStreak: computeLongestStreak(timestamps),
    activeDaysThisYear,
    dailyDone,
  }
}

/** 近十二周热力图：按本地日期归桶，共 84 天 */
export function buildHeatmap(attempts: Attempt[], weeks = 12): HeatmapDay[] {
  const countByDate = new Map<string, number>()
  for (const a of dedupeAttempts(attempts)) {
    const d = new Date(a.createdAt)
    if (Number.isNaN(d.getTime())) continue
    const key = toLocalDateKey(d)
    countByDate.set(key, (countByDate.get(key) ?? 0) + 1)
  }
  const days: HeatmapDay[] = []
  const now = new Date()
  const total = weeks * 7
  for (let i = total - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const date = toLocalDateKey(d)
    const count = countByDate.get(date) ?? 0
    days.push({ date, label: `${d.getMonth() + 1}/${d.getDate()}`, count, level: heatLevel(count) })
  }
  return days
}

const WEEKDAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

function startOfWeekMonday(now: Date): Date {
  const d = new Date(now)
  d.setHours(0, 0, 0, 0)
  const offset = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - offset)
  return d
}

/** 学习周报：本周与上周对比，总结由本地规则生成 */
export function buildWeeklyReport(
  attempts: Attempt[],
  questionCourse: Map<string, string>,
  courseNameOf: (courseId: string) => string,
  now: Date = new Date(),
): WeeklyReport {
  const valid = dedupeAttempts(attempts)
  const weekStart = startOfWeekMonday(now)
  const lastWeekStart = new Date(weekStart)
  lastWeekStart.setDate(lastWeekStart.getDate() - 7)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 7)

  const inRange = (ts: string, start: Date, end: Date) => {
    const t = new Date(ts).getTime()
    return !Number.isNaN(t) && t >= start.getTime() && t < end.getTime()
  }
  const thisWeek = valid.filter((a) => inRange(a.createdAt, weekStart, weekEnd))
  const lastWeek = valid.filter((a) => inRange(a.createdAt, lastWeekStart, weekStart))
  const accuracyOf = (list: Attempt[]) =>
    list.length ? (list.filter((a) => a.isCorrect).length / list.length) * 100 : null

  const weekAccuracy = accuracyOf(thisWeek)
  const lastWeekAccuracy = accuracyOf(lastWeek)
  const dailyCounts = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart)
    d.setDate(d.getDate() + i)
    const key = toLocalDateKey(d)
    const count = thisWeek.filter((a) => {
      const t = new Date(a.createdAt)
      return !Number.isNaN(t.getTime()) && toLocalDateKey(t) === key
    }).length
    return { date: key, weekday: WEEKDAY_NAMES[d.getDay()], count }
  })

  const byCourse = new Map<string, number>()
  for (const a of thisWeek) {
    const courseId = questionCourse.get(a.questionId) ?? 'other'
    byCourse.set(courseId, (byCourse.get(courseId) ?? 0) + 1)
  }
  const courseShare = [...byCourse.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([courseId, count]) => ({
      courseId,
      name: courseId === 'other' ? '其他课程' : courseNameOf(courseId),
      count,
      rate: thisWeek.length ? Math.round((count / thisWeek.length) * 100) : 0,
    }))

  const attemptDeltaRate =
    lastWeek.length > 0
      ? Math.round(((thisWeek.length - lastWeek.length) / lastWeek.length) * 1000) / 10
      : null
  const accuracyDeltaPoints =
    weekAccuracy !== null && lastWeekAccuracy !== null
      ? Math.round((weekAccuracy - lastWeekAccuracy) * 10) / 10
      : null
  const studiedCourseCount = byCourse.size
  const topCourse = courseShare[0]?.name ?? ''
  const summary =
    thisWeek.length === 0
      ? '本周还没有学习记录，从今日复习或继续学习开始即可。'
      : `本周共学习了 ${studiedCourseCount} 门课程，完成 ${thisWeek.length} 次答题。` +
        (topCourse ? `投入最多的是${topCourse}。` : '') +
        (accuracyDeltaPoints !== null && accuracyDeltaPoints > 0
          ? '整体正确率较上周有所提升。'
          : accuracyDeltaPoints !== null && accuracyDeltaPoints < 0
            ? '整体正确率略有回落，可以优先回顾本周错题。'
            : '保持节奏，继续巩固薄弱知识点。')

  return {
    weekAttempts: thisWeek.length,
    lastWeekAttempts: lastWeek.length,
    attemptDeltaRate,
    weekAccuracy: weekAccuracy === null ? null : Math.round(weekAccuracy * 10) / 10,
    lastWeekAccuracy: lastWeekAccuracy === null ? null : Math.round(lastWeekAccuracy * 10) / 10,
    accuracyDeltaPoints,
    dailyCounts,
    courseShare,
    summary,
    studiedCourseCount,
  }
}

/** 全局错题与收藏按课程聚合，并取最近动态 */
export function buildGlobalBuckets(
  stats: QuestionStats[],
  attempts: Attempt[],
  questionCourse: Map<string, string>,
  courseNameOf: (courseId: string) => string,
  limit = 8,
): GlobalBuckets {
  const wrong = new Map<string, number>()
  const bookmark = new Map<string, number>()
  for (const s of stats) {
    if (!s.attemptCount) continue
    const courseId = questionCourse.get(s.questionId)
    if (!courseId) continue
    if (isWrong(s)) wrong.set(courseId, (wrong.get(courseId) ?? 0) + 1)
    if (s.isBookmarked) bookmark.set(courseId, (bookmark.get(courseId) ?? 0) + 1)
  }
  const toList = (map: Map<string, number>) =>
    [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([courseId, count]) => ({ courseId, name: courseNameOf(courseId), count }))
  const recentAttempts = dedupeAttempts(attempts)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, limit)
  return { wrongByCourse: toList(wrong), bookmarkByCourse: toList(bookmark), recentAttempts }
}

/** 个人中心的数据拉取：热力与周报走时间索引，统计走题目统计表 */
export async function loadStudyCenterData(weeks = 12) {
  const since = new Date()
  since.setDate(since.getDate() - weeks * 7 - 14)
  const [stats, attempts, dailyDone] = await Promise.all([
    db.questionStats.toArray(),
    db.attempts.where('createdAt').aboveOrEqual(since.toISOString()).toArray(),
    getDailyAttemptCount(),
  ])
  // 兼容旧库中缺 createdAt 索引值的记录：补拉最新流水用于去重与趋势
  const recentFallback =
    attempts.length === 0 ? await db.attempts.orderBy('id').reverse().limit(1000).toArray() : []
  const merged = attempts.length ? attempts : recentFallback
  return { stats, attempts: merged, dailyDone }
}

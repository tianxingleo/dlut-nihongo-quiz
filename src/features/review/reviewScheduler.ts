import type { Category, QuestionStats } from '../../types/question'
import { db } from '../../db/database'
import { INTERVAL_DAYS, SCORING, UI } from '../../constants/index'
import { loadQuestionBank, filterVisibleQuestions } from '../question-bank/questionRepository'
import { getRelevantData } from '../question-bank/questionAggregate'

export interface Recommendation {
  tag: string
  questionCount: number
  correctRate: number
  wrongCount: number
  priority: number
}

// 错题统一口径：做错过 (wrongCount > 0) 且当前未恢复到掌握。
// HomePage/WrongBook/复习队列都用这个，避免显示数和实际队列不匹配。
export function isWrong(s: QuestionStats): boolean {
  return s.wrongCount > 0 && (s.wrongCount >= s.correctCount || s.masteryLevel <= 2)
}

// ─── 复习间隔：单一数据源 ────────────────────────────────────
// 全应用唯一的间隔计算：recordAttempt() 写入 reviewDueAt 与
// deriveReviewDueAt() 兜底派生都调用这里，保证写读一致。
// 当前实现为固定查表（INTERVAL_DAYS），与历史写入行为兼容；
// 更复杂的调度算法（如 FSRS）是后续事项，不在此处引入。

/** 按掌握度查表得到复习间隔天数（纯函数）。未知掌握度兜底 1 天。 */
export function calcIntervalDays(masteryLevel: number): number {
  return INTERVAL_DAYS[masteryLevel] ?? 1
}

/** 由「上次作答时间 + 掌握度」推算下次到期时间（纯函数）。 */
export function calcReviewDueAt(lastAttemptAt: string, masteryLevel: number): string {
  if (!lastAttemptAt) return ''
  const days = calcIntervalDays(masteryLevel)
  return new Date(new Date(lastAttemptAt).getTime() + days * 86_400_000).toISOString()
}

// 间隔重复：优先使用数据库中已存储的值（recordAttempt 会写入），
// 兜底派生计算（兼容 reviewDueAt 为空的旧数据）。
export function deriveReviewDueAt(s: QuestionStats): string {
  if (s.reviewDueAt) return s.reviewDueAt
  return calcReviewDueAt(s.lastAttemptAt, s.masteryLevel)
}

export function isReviewDue(s: QuestionStats, now: Date = new Date()): boolean {
  const due = deriveReviewDueAt(s)
  return !!due && new Date(due) <= now
}

export async function getWeakTags(
  category: Category = 'japanese2',
  options?: { isUnlocked?: boolean },
): Promise<Recommendation[]> {
  // tagStats 与 questionStats 不在同一张表，无法共享预扫描
  const [allTagStats, allQuestions] = await Promise.all([
    db.tagStats.toArray(),
    loadQuestionBank(category),
  ])
  const visibleQuestions = filterVisibleQuestions(allQuestions, options?.isUnlocked !== false)
  const tagsInBank = new Set<string>()
  for (const q of visibleQuestions) {
    for (const t of q.tags) tagsInBank.add(t)
    for (const g of q.grammarPoints) tagsInBank.add(g)
  }

  const results: Recommendation[] = []
  for (const tagStat of allTagStats) {
    if (tagStat.attemptCount === 0) continue
    if (!tagsInBank.has(tagStat.tag)) continue
    const rate = tagStat.correctCount / tagStat.attemptCount
    results.push({
      tag: tagStat.tag,
      questionCount: tagStat.attemptCount,
      correctRate: Math.round(rate * 100),
      wrongCount: tagStat.wrongCount,
      priority: tagStat.wrongCount * 3 + (1 - rate) * 10,
    })
  }

  return results.sort((a, b) => b.priority - a.priority).slice(0, UI.WEAK_TAGS_MAX)
}

export async function getReviewQueue(
  category: Category = 'japanese2',
  allStats?: QuestionStats[],
  options?: { isUnlocked?: boolean },
): Promise<string[]> {
  const { stats } = await getRelevantData(category, allStats, options)
  const scored: { id: string; score: number }[] = []
  for (const s of stats) {
    let score = 0
    if (s.masteryLevel <= 1) score += SCORING.LOW_MASTERY
    if (s.masteryLevel === 2) score += SCORING.MEDIUM_MASTERY
    if (!s.lastCorrect && s.attemptCount > 0) score += SCORING.LAST_WRONG
    if (s.wrongCount >= 2) score += s.wrongCount * SCORING.WRONG_MULTIPLIER
    if (isReviewDue(s)) score += SCORING.REVIEW_DUE
    if (s.isBookmarked) score += SCORING.BOOKMARKED
    if (score > 0) scored.push({ id: s.questionId, score })
  }
  return scored.sort((a, b) => b.score - a.score).map((x) => x.id)
}

export async function getWrongQuestionIds(
  category: Category = 'japanese2',
  allStats?: QuestionStats[],
  options?: { isUnlocked?: boolean },
): Promise<string[]> {
  const { stats } = await getRelevantData(category, allStats, options)
  return stats
    .filter(isWrong)
    .sort((a, b) => b.wrongCount - a.wrongCount)
    .map((s) => s.questionId)
}

export async function getUntouchedQuestionIds(
  category: Category = 'japanese2',
  allStats?: QuestionStats[],
  options?: { isUnlocked?: boolean },
): Promise<string[]> {
  const { questions, statsMap } = await getRelevantData(category, allStats, options)
  return questions
    .filter((q) => !statsMap.has(q.id) || statsMap.get(q.id)!.attemptCount === 0)
    .map((q) => q.id)
}

export async function getMasterySummary(
  category: Category = 'japanese2',
  allStats?: QuestionStats[],
  options?: { isUnlocked?: boolean },
): Promise<{ mastered: number; learning: number; weak: number; untouched: number }> {
  const { questions, stats } = await getRelevantData(category, allStats, options)
  const total = questions.length
  let mastered = 0,
    learning = 0,
    weak = 0,
    attempted = 0
  for (const s of stats) {
    if (s.masteryLevel >= 4) mastered++
    else if (s.masteryLevel >= 2) learning++
    else weak++
    if (s.attemptCount > 0) attempted++
  }
  return { mastered, learning, weak, untouched: total - attempted }
}

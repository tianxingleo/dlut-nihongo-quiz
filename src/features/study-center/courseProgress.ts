/**
 * 课程级进度聚合：按课程清单的入口聚合旗下多份题库。
 *
 * 数据源与课程广场一致：目录元数据给总数，题目统计给已做与正确率。
 * 不一次性加载全部题目全文，只读目录与统计表。
 */
import { ENTRIES, findEntry } from '../../config/entries'
import type { Category, QuestionStats } from '../../types/question'
import { summarizeProgress, type CatalogBank } from '../question-bank/questionCatalog'

export interface CourseProgress {
  courseId: string
  name: string
  icon: string
  total: number
  done: number
  rate: number
  attempts: number
  papers: Category[]
}

/** 目录分组的可视题目标识：隐藏题组按解锁状态过滤 */
export function visibleIdsOfBank(bank: CatalogBank, isUnlocked: boolean): string[] {
  return bank.groups.flatMap((g) => (isUnlocked || !g.hidden ? g.ids : []))
}

export function buildCourseProgress(
  banks: CatalogBank[],
  stats: QuestionStats[],
  isUnlocked: boolean,
): CourseProgress[] {
  const statsById = new Map(stats.map((s) => [s.questionId, s]))
  const idsByCategory = new Map<Category, string[]>()
  for (const bank of banks) {
    idsByCategory.set(bank.category, visibleIdsOfBank(bank, isUnlocked))
  }
  const result: CourseProgress[] = []
  for (const entry of ENTRIES) {
    const ids = entry.papers.flatMap((paper) => idsByCategory.get(paper) ?? [])
    const summary = summarizeProgress(ids, statsById)
    result.push({
      courseId: entry.key,
      name: entry.name,
      icon: entry.icon,
      total: ids.length,
      done: summary.done,
      rate: summary.rate,
      attempts: summary.attempts,
      papers: [...entry.papers],
    })
  }
  return result
}

export function courseProgressOf(
  list: CourseProgress[],
  courseId: string,
): CourseProgress | undefined {
  return list.find((c) => c.courseId === courseId)
}

/** 已有学习记录的课程标识：旗下任一题库有已做题即算 */
export function studiedCourseIds(
  list: CourseProgress[],
  statsByQuestionCourse: Map<string, string>,
  stats: QuestionStats[],
): Set<string> {
  const ids = new Set<string>()
  for (const s of stats) {
    if (!s.attemptCount) continue
    const courseId = statsByQuestionCourse.get(s.questionId)
    if (courseId) ids.add(courseId)
  }
  // 兜底：进度表中有已做数的课程也纳入，避免目录缺失时漏掉
  for (const c of list) {
    if (c.done > 0) ids.add(c.courseId)
  }
  return ids
}

/** 题目到课程的映射：按课程清单的题库归属反查 */
export function buildQuestionCourseMap(
  banks: CatalogBank[],
  isUnlocked: boolean,
): Map<string, string> {
  const categoryCourse = new Map<Category, string>()
  for (const entry of ENTRIES) {
    for (const paper of entry.papers) categoryCourse.set(paper, entry.key)
  }
  const map = new Map<string, string>()
  for (const bank of banks) {
    const courseId = categoryCourse.get(bank.category)
    if (!courseId) continue
    for (const id of visibleIdsOfBank(bank, isUnlocked)) map.set(id, courseId)
  }
  return map
}

export function entryNameOf(courseId: string, fallback = '未知课程'): string {
  return findEntry(courseId)?.name ?? fallback
}

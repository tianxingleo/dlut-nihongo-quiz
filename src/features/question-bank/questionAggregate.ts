import type { Question, Category, QuestionStats } from '../../types/question'
import { CATEGORIES } from '../../config/categories'
import { db } from '../../db/database'
import { getQuestions, loadQuestionBank, filterVisibleQuestions } from './questionRepository'

interface QuestionGroup {
  groupId: string
  groupTitle: string
  count: number
}

// 每份题库列表对应一份分组统计。
const groupsByBank = new WeakMap<Question[], QuestionGroup[]>()

export function getAllGroups(category: Category): QuestionGroup[] {
  const questions = getQuestions(category)
  const cached = groupsByBank.get(questions)
  if (cached) return cached

  const groups = new Map<string, QuestionGroup>()
  for (const { groupId, groupTitle } of questions) {
    const group = groups.get(groupId)
    if (group) group.count++
    else groups.set(groupId, { groupId, groupTitle, count: 1 })
  }
  const result = [...groups.values()]
  groupsByBank.set(questions, result)
  return result
}

let cachedCounts: Record<Category, number> | null = null
let countsCacheTime = 0
const COUNTS_CACHE_TTL = 60_000 // 1 分钟 TTL

export async function getCategoryCounts(): Promise<Record<Category, number>> {
  // 缓存有效期内直接返回
  if (cachedCounts && Date.now() - countsCacheTime < COUNTS_CACHE_TTL) {
    return cachedCounts
  }

  try {
    const base = import.meta.env.BASE_URL
    const resp = await fetch(`${base}_meta.json`)
    if (resp.ok) {
      const meta = await resp.json()
      const result = {} as Record<Category, number>
      for (const c of CATEGORIES) {
        result[c.key] = meta[c.key]?.count ?? 0
      }
      cachedCounts = result
      countsCacheTime = Date.now()
      return result
    }
  } catch {
    console.warn('_meta.json 不存在或解析失败，走 fallback')
  }
  const entries = await Promise.all(
    CATEGORIES.map(async (c) => [c.key, (await loadQuestionBank(c.key)).length] as const),
  )
  const result = entries.reduce(
    (acc, [k, n]) => {
      acc[k] = n
      return acc
    },
    {} as Record<Category, number>,
  )
  cachedCounts = result
  countsCacheTime = Date.now()
  return result
}

// ─── 相关数据打包 ─────────────────────────────────────────
export interface RelevantData {
  questions: Question[]
  stats: QuestionStats[]
  statsMap: Map<string, QuestionStats>
}

/**
 * 把"题库 + 该分类相关 stats"打包，调用方一次返回，避免各页面各扫一遍。
 * 按当前分类的题目 ID 分块查询 questionStats，避免加载全表。
 */
export async function getRelevantData(
  category: Category,
  allStats?: QuestionStats[],
  options?: { isUnlocked?: boolean },
): Promise<RelevantData> {
  const allQuestions = await loadQuestionBank(category)
  const questions =
    options?.isUnlocked === false ? filterVisibleQuestions(allQuestions, false) : allQuestions
  const validIds = questions.map((q) => q.id)

  let stats: QuestionStats[]
  if (allStats) {
    // 调用方已传入预加载的 stats，直接过滤
    const idSet = new Set(validIds)
    stats = allStats.filter((s) => idSet.has(s.questionId))
  } else {
    // 按 ID 分块查询，避免全表扫描
    const BATCH_SIZE = 100
    stats = []
    for (let i = 0; i < validIds.length; i += BATCH_SIZE) {
      const batch = validIds.slice(i, i + BATCH_SIZE)
      const batchStats = await db.questionStats.bulkGet(batch)
      for (const s of batchStats) {
        if (s) stats.push(s)
      }
    }
  }
  return { questions, stats, statsMap: new Map(stats.map((s) => [s.questionId, s])) }
}

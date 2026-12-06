import type { Question } from '../../types/question'
import { UI } from '../../constants/index'

/**
 * 搜索排序所需的最小字段集。分片构建时裁掉了空数组与空字符串，
 * 因此除题干外其余字段均为可选，缺失时按“不匹配”处理，与空值行为一致。
 */
export type SearchFields = Pick<Question, 'stem'> &
  Partial<Pick<Question, 'headword' | 'tags' | 'grammarPoints' | 'translation'>>

export interface ScoredQuestion<T> {
  question: T
  score: number
  /** 该条目在输入数组中的下标，用于分片合并时还原全局稳定顺序 */
  index: number
}

/**
 * 纯函数：多关键词（空格分隔，逻辑与）打分并按分数降序排列。
 * 排序是稳定排序，同分条目保持输入顺序；分片合并时用 `index` 还原跨分片的全局顺序。
 */
export function scoreQuestions<T extends SearchFields>(
  questions: T[],
  keyword: string,
  explanation: (q: T) => string | undefined,
): ScoredQuestion<T>[] {
  // 支持多关键词（空格分隔）
  const keywords = keyword
    .toLowerCase()
    .split(/\s+/)
    .filter((k) => k.length > 0)
  if (keywords.length === 0) return []

  const scoredResults: Array<ScoredQuestion<T>> = []

  for (let index = 0; index < questions.length; index++) {
    const q = questions[index]
    const details = explanation(q)?.toLowerCase()
    let score = 0
    let allKeywordsMatch = true

    for (const kw of keywords) {
      let keywordMatch = false
      let keywordScore = 0
      const stem = q.stem.toLowerCase()

      // 题干匹配（最高权重）
      if (stem.includes(kw)) {
        keywordMatch = true
        keywordScore += 10
        // 题干开头匹配额外加分
        if (stem.startsWith(kw)) keywordScore += 5
      }

      // 词条匹配
      if (q.headword && q.headword.toLowerCase().includes(kw)) {
        keywordMatch = true
        keywordScore += 8
      }

      // 标签匹配
      if (q.tags?.some((t) => t.toLowerCase().includes(kw))) {
        keywordMatch = true
        keywordScore += 6
      }

      // 语法点匹配
      if (q.grammarPoints?.some((g) => g.toLowerCase().includes(kw))) {
        keywordMatch = true
        keywordScore += 6
      }

      // 翻译匹配
      if (q.translation && q.translation.toLowerCase().includes(kw)) {
        keywordMatch = true
        keywordScore += 4
      }

      // 解析匹配（最低权重）
      if (details?.includes(kw)) {
        keywordMatch = true
        keywordScore += 2
      }

      if (!keywordMatch) {
        allKeywordsMatch = false
        break
      }
      score += keywordScore
    }

    if (allKeywordsMatch) {
      scoredResults.push({ question: q, score, index })
    }
  }

  // 按分数降序排序（稳定排序，同分保持输入顺序）
  scoredResults.sort((a, b) => b.score - a.score)
  return scoredResults
}

export function rankQuestions<T extends SearchFields>(
  questions: T[],
  keyword: string,
  explanation: (q: T) => string | undefined,
): T[] {
  // 返回排序后的结果（限制数量）
  return scoreQuestions(questions, keyword, explanation)
    .slice(0, UI.MAX_SEARCH_RESULTS)
    .map((r) => r.question)
}

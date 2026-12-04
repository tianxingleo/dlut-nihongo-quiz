import type { Question } from '../../types/question'
import { UI } from '../../constants/index'

type SearchFields = Pick<Question, 'stem' | 'headword' | 'tags' | 'grammarPoints' | 'translation'>

export function rankQuestions<T extends SearchFields>(
  questions: T[],
  keyword: string,
  explanation: (q: T) => string | undefined,
): T[] {
  // 支持多关键词（空格分隔）
  const keywords = keyword
    .toLowerCase()
    .split(/\s+/)
    .filter((k) => k.length > 0)
  if (keywords.length === 0) return []

  const scoredResults: Array<{ question: T; score: number }> = []

  for (const q of questions) {
    const details = explanation(q)?.toLowerCase()
    let score = 0
    let allKeywordsMatch = true

    for (const kw of keywords) {
      let keywordMatch = false
      let keywordScore = 0

      // 题干匹配（最高权重）
      if (q.stem.toLowerCase().includes(kw)) {
        keywordMatch = true
        keywordScore += 10
        // 题干开头匹配额外加分
        if (q.stem.toLowerCase().startsWith(kw)) keywordScore += 5
      }

      // 词条匹配
      if (q.headword && q.headword.toLowerCase().includes(kw)) {
        keywordMatch = true
        keywordScore += 8
      }

      // 标签匹配
      if (q.tags.some((t) => t.toLowerCase().includes(kw))) {
        keywordMatch = true
        keywordScore += 6
      }

      // 语法点匹配
      if (q.grammarPoints.some((g) => g.toLowerCase().includes(kw))) {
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
      scoredResults.push({ question: q, score })
    }
  }

  // 按分数降序排序
  scoredResults.sort((a, b) => b.score - a.score)

  // 返回排序后的结果（限制数量）
  return scoredResults.slice(0, UI.MAX_SEARCH_RESULTS).map((r) => r.question)
}

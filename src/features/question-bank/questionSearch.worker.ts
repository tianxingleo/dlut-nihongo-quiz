import { scoreQuestions } from './questionSearch'
import type { SearchFields } from './questionSearch'

/** Worker 与主线程之间的排序请求：一次只排一个分片，主线程负责合并。 */
export interface RankShardRequest {
  id: number
  keyword: string
  entries: Array<SearchFields & { id: string }>
  explanations: Record<string, string> | null
  /** 该分片首条在全局拼接顺序中的下标，用于合并时还原稳定顺序 */
  baseIndex: number
  limit: number
}

export interface RankedHit {
  entry: SearchFields & { id: string }
  score: number
  /** 全局下标 = baseIndex + 片内下标 */
  index: number
}

// 运行在 DedicatedWorker 全局作用域；用最小结构声明避免引入 webworker 类型库。
const scope = self as unknown as {
  onmessage: ((event: MessageEvent<RankShardRequest>) => void) | null
  postMessage: (message: unknown) => void
}

scope.onmessage = (event) => {
  const { id, keyword, entries, explanations, baseIndex, limit } = event.data
  try {
    const results: RankedHit[] = scoreQuestions(entries, keyword, (q) => explanations?.[q.id])
      .slice(0, limit)
      .map((r) => ({ entry: r.question, score: r.score, index: baseIndex + r.index }))
    scope.postMessage({ id, ok: true, results })
  } catch (error) {
    scope.postMessage({
      id,
      ok: false,
      message: error instanceof Error ? error.message : String(error),
    })
  }
}

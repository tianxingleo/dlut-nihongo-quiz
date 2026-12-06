import { UI } from '../../constants/index'
import type { SearchFields } from './questionSearch'

export interface ScoredHit<T> {
  entry: T
  score: number
  /** 全局下标：分片合并时同分按它升序，保证与单体排序结果一致 */
  index: number
}

interface WorkerResponse {
  id: number
  ok: boolean
  results?: ScoredHit<unknown>[]
}

let worker: Worker | null = null
let unavailable = false
let nextId = 0
const pending = new Map<number, (hits: ScoredHit<unknown>[] | null) => void>()

function getWorker(): Worker | null {
  if (unavailable || typeof Worker === 'undefined') return null
  if (worker) return worker
  try {
    worker = new Worker(new URL('./questionSearch.worker.ts', import.meta.url), {
      type: 'module',
    })
  } catch {
    worker = null
    unavailable = true
    return null
  }
  worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
    const data = event.data
    if (!data || typeof data.id !== 'number') return
    const resolve = pending.get(data.id)
    if (!resolve) return
    pending.delete(data.id)
    resolve(data.ok ? (data.results ?? []) : null)
  }
  worker.onerror = () => {
    unavailable = true
    worker = null
    for (const resolve of pending.values()) resolve(null)
    pending.clear()
  }
  return worker
}

/**
 * 把一个分片的排序交给 Worker。返回 null 表示 Worker 不可用、失败或超时，
 * 调用方应回退到主线程 `rankQuestions`，保证搜索永远有结果。
 */
export function rankShardInWorker<T extends SearchFields & { id: string }>(
  entries: T[],
  keyword: string,
  explanations: Record<string, string> | null,
  baseIndex: number,
  limit: number,
): Promise<ScoredHit<T>[] | null> {
  const target = getWorker()
  if (!target) return Promise.resolve(null)
  return new Promise((resolve) => {
    const id = nextId++
    const timer = setTimeout(() => {
      if (pending.delete(id)) resolve(null)
    }, UI.SEARCH_WORKER_TIMEOUT_MS)
    pending.set(id, (hits) => {
      clearTimeout(timer)
      resolve(hits as ScoredHit<T>[] | null)
    })
    try {
      target.postMessage({ id, keyword, entries, explanations, baseIndex, limit })
    } catch {
      pending.delete(id)
      clearTimeout(timer)
      resolve(null)
    }
  })
}

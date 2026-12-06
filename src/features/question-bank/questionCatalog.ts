import type { Category, Question, QuestionStats } from '../../types/question'
import { CATEGORIES, getCategoryMeta } from '../../config/categories'
import { UI } from '../../constants/index'
import { filterVisibleQuestions, getQuestions } from './questionRepository'
import { rankQuestions } from './questionSearch'
import type { SearchFields } from './questionSearch'
import { rankShardInWorker } from './searchWorker'
import type { ScoredHit } from './searchWorker'

export type CatalogGroup = {
  groupId: string
  groupTitle: string
  hidden: boolean
  ids: string[]
}
export type CatalogBank = { category: Category; groups: CatalogGroup[] }

/** 搜索分片里的原始条目：hidden 缺省为 false，可选字段缺失按空处理 */
type SearchShardEntry = SearchFields & { id: string; groupTitle: string; hidden?: boolean }
/** 归一化后的搜索条目：补上所属课程与 hidden 缺省值 */
export type SearchEntry = SearchFields & {
  id: string
  category: Category
  groupTitle: string
  hidden: boolean
}

function resourceUrl(name: string): string {
  return import.meta.env.BASE_URL + name
}

async function fetchJson<T>(name: string): Promise<T> {
  const response = await fetch(resourceUrl(name))
  if (!response.ok) throw new Error(`资源加载失败（${response.status}）`)
  return (await response.json()) as T
}

function jsonResource<T>(name: string) {
  let pending: Promise<T> | undefined
  return () =>
    (pending ??= fetchJson<T>(name).catch((error: unknown) => {
      pending = undefined
      throw error
    }))
}

function shardedResource<T>() {
  const pending = new Map<string, Promise<T>>()
  return (name: string) => {
    const hit = pending.get(name)
    if (hit) return hit
    const task = fetchJson<T>(name).catch((error: unknown) => {
      pending.delete(name)
      throw error
    })
    pending.set(name, task)
    return task
  }
}

export const loadCatalog = jsonResource<CatalogBank[]>('question-catalog.json')
const loadSearchFile = shardedResource<SearchShardEntry[]>()
const loadExplanationFile = shardedResource<Record<string, string>>()
const loadSearchShard = (category: Category) => loadSearchFile(`search/${category}.json`)
const loadExplanationShard = (category: Category) =>
  loadExplanationFile(`search/${category}.explanations.json`)

async function cachedQuestions(categories: Category[]): Promise<Question[]> {
  const lists = await Promise.all(
    categories.map(async (key) => {
      const loaded = getQuestions(key)
      if (loaded.length || !globalThis.caches) return loaded
      const response = await caches.match(resourceUrl(getCategoryMeta(key).bankFile), {
        ignoreVary: true,
      })
      if (!response) return []
      const questions = (await response.json()) as Question[]
      return questions.map((q) => ({ ...q, category: key }))
    }),
  )
  return lists.flat()
}

/**
 * 主线程只做分片拉取与结果合并，排序在 Worker 内完成。
 * 分片按课程顺序拼接，全局下标保证合并后的顺序与单体排序完全一致。
 */
async function rankShards(
  shards: SearchEntry[][],
  explanationMaps: Array<Record<string, string> | null>,
  keyword: string,
): Promise<SearchEntry[]> {
  const limit = UI.MAX_SEARCH_RESULTS
  let baseIndex = 0
  const calls = shards.map((entries, i) => {
    const base = baseIndex
    baseIndex += entries.length
    if (!entries.length) return Promise.resolve({ hits: [] as ScoredHit<SearchEntry>[] })
    return rankShardInWorker(entries, keyword, explanationMaps[i] ?? null, base, limit).then(
      (hits) => ({ hits }),
    )
  })
  const settled = await Promise.all(calls)
  const merged: ScoredHit<SearchEntry>[] = []
  for (const r of settled) {
    if (r.hits === null) {
      // Worker 不可用、失败或超时：回退到主线程单次排序，结果与原来完全一致
      const explanations = Object.assign({}, ...explanationMaps.filter((m) => m))
      return rankQuestions(shards.flat(), keyword, (q) => explanations[q.id])
    }
    merged.push(...r.hits)
  }
  merged.sort((a, b) => b.score - a.score || a.index - b.index)
  return merged.slice(0, limit).map((h) => h.entry)
}

export async function searchCatalog(
  keyword: string,
  options: {
    unlocked: boolean
    category?: Category
    includeExplanations: boolean
  },
) {
  const targets = options.category ? [options.category] : CATEGORIES.map((c) => c.key)
  const searchSettled = await Promise.allSettled(targets.map(loadSearchShard))
  const explanationSettled = options.includeExplanations
    ? await Promise.allSettled(targets.map(loadExplanationShard))
    : null
  const failedSearch = new Set<number>()
  const failedExplanations = new Set<number>()
  searchSettled.forEach((r, i) => {
    if (r.status === 'rejected') failedSearch.add(i)
  })
  explanationSettled?.forEach((r, i) => {
    if (r.status === 'rejected') failedExplanations.add(i)
  })
  const partial = failedSearch.size > 0 || failedExplanations.size > 0

  // 失败的分片用已缓存的题库兜底（内存或 Cache Storage），保持离线可搜
  const fallbackByCategory = new Map<Category, Question[]>()
  if (partial) {
    const missing: Category[] = []
    targets.forEach((category, i) => {
      if (failedSearch.has(i) || failedExplanations.has(i)) missing.push(category)
    })
    for (const q of await cachedQuestions(missing)) {
      const list = fallbackByCategory.get(q.category)
      if (list) list.push(q)
      else fallbackByCategory.set(q.category, [q])
    }
  }

  const shards: SearchEntry[][] = targets.map((category, i) => {
    const settled = searchSettled[i]
    if (settled.status === 'fulfilled') {
      return settled.value
        .filter((q) => options.unlocked || !q.hidden)
        .map((q) => ({ ...q, category, hidden: q.hidden ?? false }))
    }
    return filterVisibleQuestions(fallbackByCategory.get(category) ?? [], options.unlocked).map(
      (q) => ({
        id: q.id,
        category,
        groupTitle: q.groupTitle,
        hidden: false,
        stem: q.stem,
        headword: q.headword,
        tags: q.tags,
        grammarPoints: q.grammarPoints,
        translation: q.translation,
      }),
    )
  })
  const explanationMaps: Array<Record<string, string> | null> = targets.map((category, i) => {
    if (!options.includeExplanations) return null
    const settled = explanationSettled?.[i]
    if (settled?.status === 'fulfilled') return settled.value
    const map: Record<string, string> = {}
    for (const q of fallbackByCategory.get(category) ?? []) {
      if (q.explanation) map[q.id] = q.explanation
    }
    return map
  })

  return { partial, results: await rankShards(shards, explanationMaps, keyword) }
}

export function summarizeProgress(ids: Iterable<string>, stats: Map<string, QuestionStats>) {
  let done = 0
  let attempts = 0
  let correct = 0
  for (const id of ids) {
    const row = stats.get(id)
    if (!row?.attemptCount) continue
    done++
    attempts += row.attemptCount
    correct += row.correctCount
  }
  return { done, attempts, correct, rate: attempts ? Math.round((correct / attempts) * 100) : 0 }
}

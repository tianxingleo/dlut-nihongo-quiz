import type { Question, Category } from '../../types/question'
import {
  getCategoryMeta,
  isHiddenQuestionGroup,
  NO_SHUFFLE_CATEGORIES,
} from '../../config/categories'

// ─── 内部状态 ──────────────────────────────────────────────
const cache = new Map<Category, Question[]>()
const idIndex = new Map<string, Question>()
const inflight = new Map<Category, Promise<Question[]>>()

export function filterVisibleQuestions(questions: Question[], isUnlocked: boolean): Question[] {
  if (isUnlocked) return questions
  return questions.filter((q) => !isHiddenQuestionGroup(q.category, q.groupId))
}

// ─── 洗牌 ─────────────────────────────────────────────────
export function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function shuffleQuestionOptions(q: Question): Question {
  if (q.multiAnswer) return { ...q }
  const correctOpt = q.options.find((o) => o.key === q.answerKey)
  if (!correctOpt) return q
  const shuffled = shuffleArray(q.options)
  const correctIdx = shuffled.findIndex((o) => o.key === q.answerKey)
  const newOptions = shuffled.map((opt, i) => ({
    key: String.fromCharCode('A'.charCodeAt(0) + i),
    text: opt.text,
    originalKey: opt.key,
  }))
  return {
    ...q,
    options: newOptions,
    answerKey: newOptions[correctIdx].key,
  }
}

// ─── 加载与缓存 ────────────────────────────────────────────

/**
 * 加载题库 JSON 并缓存。
 * history/party/military 选项固定位置（多答案判分依赖原始 key）。
 * 内置并发保护：同一 category 的多次同时调用只会触发一次 fetch。
 */
export async function loadQuestionBank(category: Category = 'japanese2'): Promise<Question[]> {
  const cached = cache.get(category)
  if (cached) return cached
  // 并发保护：如果已有正在进行的加载，复用同一个 Promise
  const pending = inflight.get(category)
  if (pending) return pending
  const promise = doLoad(category)
  inflight.set(category, promise)
  try {
    return await promise
  } finally {
    inflight.delete(category)
  }
}

async function doLoad(category: Category): Promise<Question[]> {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const file = `${base}/${getCategoryMeta(category).bankFile}`
  const offlineMessage = '该题库尚未缓存，联网打开一次后可离线使用。'
  const resp = await fetch(file).catch(() => {
    throw new Error(navigator.onLine ? '题库加载失败，请检查网络后重试。' : offlineMessage)
  })
  if (resp.headers.get('X-Quiz-Cache-Miss') === 'bank') throw new Error(offlineMessage)
  if (!resp.ok) throw new Error(`无法加载题库 ${file}: ${resp.status}`)
  if (import.meta.env.PROD && globalThis.caches && !navigator.serviceWorker?.controller) {
    const scope = new URL(import.meta.env.BASE_URL, location.href).href
    const copy = resp.clone()
    await caches
      .open(`quiz:${scope}:banks`)
      .then((cache) => cache.put(file, copy))
      .catch(console.warn)
  }
  const raw: Question[] = await resp.json()
  const questions: Question[] = NO_SHUFFLE_CATEGORIES.has(category)
    ? raw.map((q) => ({ ...q, category: q.category || category }))
    : raw.map((q) => shuffleQuestionOptions({ ...q, category: q.category || category }))
  cache.set(category, questions)
  for (const q of questions) {
    idIndex.set(q.id, q)
  }
  return questions
}

/** 获取已缓存的题目列表（同步，不触发加载） */
export function getQuestions(category: Category = 'japanese2'): Question[] {
  return cache.get(category) || []
}

/** 按 ID 获取单题（O(1) 索引查找） */
export function getQuestionById(id: string): Question | undefined {
  return idIndex.get(id)
}

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { CATEGORIES } from '../../config/categories'
import type { Category } from '../../types/question'

const catA = CATEGORIES[0].key
const catB = CATEGORIES[1].key

function shardEntry(id: string, stem: string, extra: Record<string, unknown> = {}) {
  return { id, groupTitle: 'G', stem, ...extra }
}

const shardA = [
  shardEntry('a1', 'history of apple'),
  shardEntry('a2', 'nothing relevant'),
  shardEntry('a3', 'apple pie recipe', { hidden: true }),
]
const shardB = [shardEntry('b1', 'the apple store'), shardEntry('b2', 'orange juice')]

function okJson(data: unknown) {
  return { ok: true, status: 200, json: async () => data }
}

async function loadCatalogModule() {
  return await import('./questionCatalog')
}

describe('searchCatalog 分片加载', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.endsWith(`search/${catA}.json`)) return okJson(shardA)
        if (url.endsWith(`search/${catB}.json`)) return okJson(shardB)
        if (url.endsWith(`search/${catA}.explanations.json`)) return okJson({ a2: 'apple flavor' })
        if (url.endsWith(`search/${catB}.explanations.json`)) return okJson({})
        if (url.endsWith('.json')) return okJson([])
        return { ok: false, status: 404, json: async () => null }
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('指定课程时只拉取该课程分片，并过滤隐藏题目', async () => {
    const { searchCatalog } = await loadCatalogModule()
    const data = await searchCatalog('apple', {
      unlocked: false,
      category: catA as Category,
      includeExplanations: false,
    })
    expect(data.partial).toBe(false)
    expect(data.results.map((q) => q.id)).toEqual(['a1'])
    const urls = (fetch as unknown as ReturnType<typeof vi.fn>).mock.calls.map(
      (c) => c[0] as string,
    )
    expect(urls).toHaveLength(1)
    expect(urls[0]).toContain(`search/${catA}.json`)
  })

  it('解锁后可见隐藏题目', async () => {
    const { searchCatalog } = await loadCatalogModule()
    const data = await searchCatalog('apple', {
      unlocked: true,
      category: catA as Category,
      includeExplanations: false,
    })
    expect(data.results.map((q) => q.id).sort()).toEqual(['a1', 'a3'])
  })

  it('全库搜索合并多分片并保持全局顺序', async () => {
    const { searchCatalog } = await loadCatalogModule()
    const data = await searchCatalog('apple', {
      unlocked: false,
      includeExplanations: false,
    })
    expect(data.partial).toBe(false)
    // a1（课程 A 首片）与 b1 同分时排在前面
    expect(data.results.map((q) => q.id)).toEqual(['a1', 'b1'])
  })

  it('不勾选解析时不请求解析分片，勾选后解析参与匹配', async () => {
    const first = await loadCatalogModule()
    await first.searchCatalog('flavor', {
      unlocked: false,
      category: catA as Category,
      includeExplanations: false,
    })
    let urls = (fetch as unknown as ReturnType<typeof vi.fn>).mock.calls.map((c) => c[0] as string)
    expect(urls.some((u) => u.endsWith('.explanations.json'))).toBe(false)

    vi.resetModules()
    const second = await loadCatalogModule()
    const data = await second.searchCatalog('flavor', {
      unlocked: false,
      category: catA as Category,
      includeExplanations: true,
    })
    urls = (fetch as unknown as ReturnType<typeof vi.fn>).mock.calls.map((c) => c[0] as string)
    expect(urls.some((u) => u.endsWith('.explanations.json'))).toBe(true)
    expect(data.results.map((q) => q.id)).toEqual(['a2'])
  })

  it('分片加载失败时标记 partial 并用其余分片继续搜索', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.endsWith(`search/${catA}.json`)) return okJson(shardA)
        return { ok: false, status: 500, json: async () => null }
      }),
    )
    const { searchCatalog } = await loadCatalogModule()
    const data = await searchCatalog('apple', {
      unlocked: false,
      includeExplanations: false,
    })
    expect(data.partial).toBe(true)
    expect(data.results.map((q) => q.id)).toEqual(['a1'])
  })
})

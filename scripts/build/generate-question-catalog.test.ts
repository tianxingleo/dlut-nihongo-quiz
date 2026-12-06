import { describe, it, expect } from 'vitest'
import { generateQuestionCatalog } from './generate-question-catalog'
import { CATEGORIES } from '../../src/config/categories'

const ALLOWED_SHARD_KEYS = new Set([
  'id',
  'groupTitle',
  'hidden',
  'stem',
  'headword',
  'tags',
  'grammarPoints',
  'translation',
])

describe('generateQuestionCatalog 分片产物', () => {
  const files = generateQuestionCatalog()

  it('为每个课程生成搜索分片与解析分片，不再输出单体索引', () => {
    expect(files['question-search.json']).toBeUndefined()
    expect(files['question-explanations.json']).toBeUndefined()
    for (const { key } of CATEGORIES) {
      expect(files[`search/${key}.json`]).toBeTypeOf('string')
      expect(files[`search/${key}.explanations.json`]).toBeTypeOf('string')
    }
  })

  it('目录为分组式瘦结构：无 bankFile/count，题目标识总数与分片一致', () => {
    const catalog = JSON.parse(files['question-catalog.json']) as Array<{
      category: string
      bankFile?: string
      count?: number
      groups: Array<{ groupId: string; groupTitle: string; hidden: boolean; ids: string[] }>
    }>
    expect(catalog).toHaveLength(CATEGORIES.length)
    let catalogIds = 0
    let shardEntries = 0
    for (const bank of catalog) {
      expect(bank.bankFile).toBeUndefined()
      expect(bank.count).toBeUndefined()
      for (const g of bank.groups) {
        expect(typeof g.groupId).toBe('string')
        expect(typeof g.groupTitle).toBe('string')
        expect(typeof g.hidden).toBe('boolean')
        catalogIds += g.ids.length
      }
      shardEntries += (JSON.parse(files[`search/${bank.category}.json`]) as unknown[]).length
    }
    expect(catalogIds).toBeGreaterThan(0)
    expect(catalogIds).toBe(shardEntries)
  })

  it('搜索分片只保留必需字段，不含课程与题组标识', () => {
    for (const { key } of CATEGORIES) {
      const entries = JSON.parse(files[`search/${key}.json`]) as Array<Record<string, unknown>>
      for (const e of entries) {
        for (const k of Object.keys(e)) {
          expect(ALLOWED_SHARD_KEYS.has(k), `${key} 分片含多余字段 ${k}`).toBe(true)
        }
        expect(typeof e.id).toBe('string')
        expect(typeof e.stem).toBe('string')
      }
    }
  })

  it('题目 ID 全局唯一', () => {
    const ids = new Set<string>()
    for (const { key } of CATEGORIES) {
      const entries = JSON.parse(files[`search/${key}.json`]) as Array<{ id: string }>
      for (const e of entries) {
        expect(ids.has(e.id), `重复 ID ${e.id}`).toBe(false)
        ids.add(e.id)
      }
    }
  })
})

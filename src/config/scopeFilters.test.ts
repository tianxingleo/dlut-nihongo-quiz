import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CATEGORIES } from './categories'
import { SCOPE_FILTERS, findScopeFilter, getScopeFilters } from './scopeFilters'
import type { Question } from '../types/question'

/** 范围题数快照：改清单时同步更新这里 */
const EXPECTED_COUNTS: Record<string, number> = {
  'jp-3-2022': 23,
  'jp-3-2024': 30,
}

function loadBankIds(category: string): Set<string> {
  const meta = CATEGORIES.find((c) => c.key === category)
  if (!meta) throw new Error(`未知分类 ${category}`)
  const questions = JSON.parse(
    readFileSync(resolve(process.cwd(), 'public', meta.bankFile), 'utf8'),
  ) as Question[]
  return new Set(questions.map((q) => q.id))
}

describe('SCOPE_FILTERS config', () => {
  it('只给期末 2022/2024 配范围', () => {
    expect(Object.keys(SCOPE_FILTERS).sort()).toEqual(['jp-3-2022', 'jp-3-2024'])
    expect(getScopeFilters('jp-3')).toEqual([])
  })

  it('非法的 scope key 返回 undefined（刷题页忽略即可）', () => {
    expect(findScopeFilter('jp-3-2022', undefined)).toBeUndefined()
    expect(findScopeFilter('jp-3-2022', '不存在')).toBeUndefined()
    expect(findScopeFilter('jp-3-2022', 'final-44-50')?.label).toBe('44–50课')
  })
})

for (const [category, filters] of Object.entries(SCOPE_FILTERS)) {
  describe(`范围清单 ${category}`, () => {
    const bankIds = loadBankIds(category)
    for (const filter of filters ?? []) {
      it(`${filter.key} 的题量符合快照`, () => {
        expect(filter.questionIds.length).toBe(EXPECTED_COUNTS[category])
      })

      it(`${filter.key} 的题号不重复、格式正确、按原卷顺序排列`, () => {
        expect(new Set(filter.questionIds).size).toBe(filter.questionIds.length)
        for (const id of filter.questionIds) {
          expect(id.startsWith(`${category}-q`)).toBe(true)
        }
        expect([...filter.questionIds].sort()).toEqual(filter.questionIds)
      })

      it(`${filter.key} 的题号全部在题库里真实存在`, () => {
        for (const id of filter.questionIds) {
          expect(bankIds.has(id)).toBe(true)
        }
      })
    }
  })
}

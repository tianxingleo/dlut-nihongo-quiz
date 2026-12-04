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
  'japanese3-workbook': 247,
  'japanese3-homework': 70,
}

function loadBank(category: string): Question[] {
  const meta = CATEGORIES.find((c) => c.key === category)
  if (!meta) throw new Error(`未知分类 ${category}`)
  return JSON.parse(
    readFileSync(resolve(process.cwd(), 'public', meta.bankFile), 'utf8'),
  ) as Question[]
}

describe('SCOPE_FILTERS config', () => {
  it('期末卷、习题集和学习通作业提供范围练习', () => {
    expect(Object.keys(SCOPE_FILTERS).sort()).toEqual(Object.keys(EXPECTED_COUNTS).sort())
    expect(getScopeFilters('jp-3')).toEqual([])
  })

  it('非法的 scope key 返回 undefined（刷题页忽略即可）', () => {
    expect(findScopeFilter('jp-3-2022', undefined)).toBeUndefined()
    expect(findScopeFilter('jp-3-2022', '不存在')).toBeUndefined()
    expect(findScopeFilter('jp-3-2022', 'final-44-50')?.label).toBe('44–50课')
  })

  it('两个跨课题库都按考点选择复习题', () => {
    const workbook = findScopeFilter('japanese3-workbook', 'grammar-44-50')!.questionIds
    const homework = findScopeFilter('japanese3-homework', 'grammar-44-50')!.questionIds
    expect(workbook).toContain('japanese3-workbook-review-43-3-13') // 使役许可
    expect(workbook).toContain('japanese3-workbook-review-26-7-8') // 谦让语
    expect(workbook).not.toContain('japanese3-workbook-review-43-6-2') // 样态そう
    expect(workbook).not.toContain('japanese3-workbook-review-26-7-4') // 条件形
    expect(homework).toContain('japanese3-homework-review-l-31') // 郑重语
    expect(homework).toContain('japanese3-homework-final-review-55') // 使役
    expect(homework).not.toContain('japanese3-homework-review-l-23') // 样态そう
    expect(homework).not.toContain('japanese3-homework-final-review-29') // 混合考点
  })

  it('復習L与総復習全部使用单选题，多空按原次序组合', () => {
    const questions = loadBank('japanese3-homework')
    const reviewL = questions.filter((q) => q.groupId === 'review-l')
    const final = questions.filter((q) => q.groupId === 'final-review')
    expect(reviewL).toHaveLength(32)
    expect(final).toHaveLength(57)
    for (const question of [...reviewL, ...final]) {
      expect(question.questionType, question.id).toBe('single')
      expect(question.fillSlots, question.id).toBeUndefined()
      expect(question.options.length, question.id).toBeGreaterThan(1)
      expect(new Set(question.options.map(({ text }) => text)).size).toBe(question.options.length)
      expect(question.options.find(({ key }) => key === question.answerKey)?.text).toBe(
        question.answerText,
      )
    }
    expect(reviewL[2]?.answerText).toBe('① を ／ ② に')
    expect(final.find((q) => q.numberInGroup === 28)?.answerText).toContain('⑥ 話す')
    expect(questions.find((q) => q.groupId === 'review-k')?.questionType).toBe('fill')
  })
})

for (const [category, filters] of Object.entries(SCOPE_FILTERS)) {
  describe(`范围清单 ${category}`, () => {
    const bankIds = new Set(loadBank(category).map((q) => q.id))
    for (const filter of filters ?? []) {
      it(`${filter.key} 的题量符合快照`, () => {
        expect(filter.questionIds.length).toBe(EXPECTED_COUNTS[category])
      })

      it(`${filter.key} 的题号不重复、格式正确、按原卷顺序排列`, () => {
        expect(new Set(filter.questionIds).size).toBe(filter.questionIds.length)
        for (const id of filter.questionIds) {
          expect(id.startsWith(`${category}-`)).toBe(true)
        }
        const selected = new Set(filter.questionIds)
        expect([...bankIds].filter((id) => selected.has(id))).toEqual(filter.questionIds)
      })

      it(`${filter.key} 的题号全部在题库里真实存在`, () => {
        for (const id of filter.questionIds) {
          expect(bankIds.has(id)).toBe(true)
        }
      })
    }
  })
}

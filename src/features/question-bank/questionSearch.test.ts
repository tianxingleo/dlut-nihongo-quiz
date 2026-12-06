import { describe, it, expect } from 'vitest'
import { rankQuestions, scoreQuestions } from './questionSearch'
import type { SearchFields } from './questionSearch'
import { UI } from '../../constants/index'

type Entry = SearchFields & { id: string }

const entry = (overrides: Partial<Entry> & { id: string; stem: string }): Entry => ({
  tags: [],
  grammarPoints: [],
  ...overrides,
})

const noExplanation = () => undefined

describe('rankQuestions', () => {
  it('空关键词返回空结果', () => {
    const entries = [entry({ id: 'a', stem: 'abc' })]
    expect(rankQuestions(entries, '', noExplanation)).toEqual([])
    expect(rankQuestions(entries, '   ', noExplanation)).toEqual([])
  })

  it('多关键词按逻辑与匹配', () => {
    const entries = [
      entry({ id: 'both', stem: 'red apple' }),
      entry({ id: 'one', stem: 'red car' }),
    ]
    expect(rankQuestions(entries, 'red apple', noExplanation).map((q) => q.id)).toEqual(['both'])
  })

  it('题干权重高于翻译', () => {
    const entries = [
      entry({ id: 'trans', stem: 'nothing here', translation: 'keyword' }),
      entry({ id: 'stem', stem: 'has keyword inside' }),
    ]
    expect(rankQuestions(entries, 'keyword', noExplanation).map((q) => q.id)).toEqual([
      'stem',
      'trans',
    ])
  })

  it('题干开头匹配额外加分', () => {
    const entries = [
      entry({ id: 'middle', stem: 'xx keyword yy' }),
      entry({ id: 'prefix', stem: 'keyword at start' }),
    ]
    expect(rankQuestions(entries, 'keyword', noExplanation).map((q) => q.id)).toEqual([
      'prefix',
      'middle',
    ])
  })

  it('结果数量不超过上限', () => {
    const entries = Array.from({ length: UI.MAX_SEARCH_RESULTS + 10 }, (_, i) =>
      entry({ id: `q${i}`, stem: 'same keyword' }),
    )
    expect(rankQuestions(entries, 'keyword', noExplanation)).toHaveLength(UI.MAX_SEARCH_RESULTS)
  })

  it('解析参与匹配且权重最低', () => {
    const entries = [
      entry({ id: 'expl', stem: 'nothing' }),
      entry({ id: 'tag', stem: 'nothing', tags: ['keyword'] }),
    ]
    const results = rankQuestions(entries, 'keyword', (q) =>
      q.id === 'expl' ? 'contains keyword' : undefined,
    ).map((q) => q.id)
    expect(results).toEqual(['tag', 'expl'])
  })

  it('裁剪后的分片条目（缺失可选字段）与空值行为一致', () => {
    const pruned = entry({ id: 'a', stem: 'has keyword' })
    delete pruned.tags
    delete pruned.grammarPoints
    delete pruned.translation
    delete pruned.headword
    const full = entry({
      id: 'a',
      stem: 'has keyword',
      tags: [],
      grammarPoints: [],
      translation: '',
    })
    expect(rankQuestions([pruned], 'keyword', noExplanation)).toHaveLength(1)
    expect(rankQuestions([pruned], 'missing', noExplanation)).toHaveLength(0)
    expect(scoreQuestions([pruned], 'keyword', noExplanation)[0]?.score).toBe(
      scoreQuestions([full], 'keyword', noExplanation)[0]?.score,
    )
  })
})

describe('分片合并与单体排序一致', () => {
  it('按分片打分再按（分数降序，全局下标升序）合并，等价于整体排序', () => {
    const combined: Entry[] = [
      entry({ id: 'a1', stem: 'keyword alpha' }),
      entry({ id: 'a2', stem: 'nothing' }),
      entry({ id: 'b1', stem: 'keyword beta' }),
      entry({ id: 'b2', stem: 'keyword alpha beta' }),
      entry({ id: 'c1', stem: 'nope' }),
      entry({ id: 'c2', stem: 'keyword', tags: ['keyword'] }),
    ]
    // 故意制造同分：a1 与 b1 题干都只命中一次，分值相同
    const shards = [combined.slice(0, 2), combined.slice(2, 4), combined.slice(4)]
    let base = 0
    const merged = shards
      .flatMap((shard) => {
        const offset = base
        base += shard.length
        return scoreQuestions(shard, 'keyword', noExplanation)
          .slice(0, UI.MAX_SEARCH_RESULTS)
          .map((r) => ({ ...r, index: offset + r.index }))
      })
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, UI.MAX_SEARCH_RESULTS)
      .map((r) => r.question.id)
    expect(merged).toEqual(rankQuestions(combined, 'keyword', noExplanation).map((q) => q.id))
    // 同分时保持全局原始顺序：a1（下标 0）在 b1（下标 2）之前
    expect(merged.indexOf('a1')).toBeLessThan(merged.indexOf('b1'))
  })
})

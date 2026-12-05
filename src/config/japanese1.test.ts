import { describe, it, expect } from 'vitest'
import { entryDir, findEntry } from './entries'
import { dirNode } from './courseTree'
import { getCategoryMeta } from './categories'

describe('Japanese 1 integration', () => {
  it('offers two vocabulary ranges through a separate words folder', () => {
    const entry = findEntry('japanese1')!
    expect(entry.groups).toEqual([
      { key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] },
      { key: 'workbook', name: '习题集', papers: ['japanese1-workbook'] },
    ])
    // 侧栏里：大一 → 语言课 → 综合日语1 → 「单词」文件夹 → 两份题库
    expect(
      dirNode(entryDir(entry))
        ?.children?.find((n) => n.key === entry.key)
        ?.children?.[0]?.children?.map((n) => n.category),
    ).toEqual(['japanese1-midterm', 'japanese1-final'])
    for (const category of ['japanese1-midterm', 'japanese1-final'])
      expect(getCategoryMeta(category).bankFile).toBe(`${category}-question-bank.json`)
    // 习题集是网盘转写库，运行时文件在 banks 子目录下
    expect(getCategoryMeta('japanese1-workbook').bankFile).toBe(
      'banks/freshman/japanese1-workbook-question-bank.json',
    )
  })
  it('preserves the Japanese 2 subtitle', () => {
    expect(findEntry('japanese2-exams')?.desc).toBe('单词 · 语法（学习通99题 + 2021/2024 真题）')
  })
})

import { describe, it, expect } from 'vitest'
import {
  CATEGORIES,
  getCategoryMeta,
  NO_SHUFFLE_CATEGORIES,
  GROUPED_CATEGORIES,
  inferCategoryByIdPrefix,
} from './categories'

describe('CATEGORIES config', () => {
  it('covers existing subjects, computer papers and creativity', () => {
    expect(CATEGORIES.map((c) => c.key).sort()).toEqual([
      '2019-a-7',
      'ai-basics',
      'calculus1-1',
      'calculus1-8',
      'calculus1-9',
      'calculus1-final',
      'calculus1-midterm-supp',
      'calculus2-exercise',
      'calculus2-final',
      'calculus2-midterm',
      'calculus2-mooc',
      'computer-2021-final',
      'computer-2024-final',
      'computer-2026-midterm',
      'computer-c-exam',
      'computer-midterms',
      'creativity',
      'freshman-ai-intro',
      'freshman-analog-digital',
      'freshman-c-programming',
      'freshman-chemistry',
      'freshman-circuit',
      'freshman-complex-function',
      'freshman-digital-ruanguo',
      'freshman-discrete-1',
      'freshman-english-1',
      'freshman-english-2',
      'freshman-ic-intro',
      'freshman-linear-algebra',
      'freshman-physics-a1',
      'freshman-smart-hardware',
      'freshman-thermology',
      'general-advanced-ds',
      'general-ai',
      'general-analog-ic',
      'general-art-philosophy',
      'general-computational-intelligence',
      'general-cosmos',
      'general-digital-ic',
      'general-distributed-system',
      'general-econ',
      'general-lingshui-arch',
      'general-lingshui-circuit-analog',
      'general-lingshui-compiler',
      'general-lingshui-discrete',
      'general-lingshui-ds',
      'general-lingshui-integral-field',
      'general-lingshui-logic',
      'general-lingshui-network',
      'general-lingshui-physics-exp',
      'general-pop-music',
      'general-power-device',
      'general-software-testing',
      'general-video',
      'history',
      'japanese1-final',
      'japanese1-midterm',
      'japanese1-workbook',
      'japanese2',
      'japanese3',
      'japanese3-classroom-grammar',
      'japanese3-classroom-words',
      'japanese3-final-vocabulary',
      'japanese3-homework',
      'japanese3-n3',
      'japanese3-workbook',
      'jp-3',
      'jp-3-2022',
      'jp-3-2024',
      'jp1-mid24',
      'junior-adv-stats',
      'junior-compiler',
      'junior-ic-packaging',
      'junior-protocol-stack',
      'junior-se',
      'junior-semiconductor-device',
      'junior-xi-thought',
      'marxism-1',
      'marxism-2',
      'marxism-3',
      'marxism-5',
      'marxism-6',
      'marxism-7',
      'marxism-chapters',
      'math-1',
      'math-2',
      'math-2018-midterm',
      'military',
      'party',
      'principles-of-marxism-1',
      'sophomore-analog',
      'sophomore-arch',
      'sophomore-arch-ruanguo',
      'sophomore-db',
      'sophomore-db-ruanguo',
      'sophomore-digital',
      'sophomore-discrete-2',
      'sophomore-discrete-ruanguo',
      'sophomore-ds',
      'sophomore-ic-env',
      'sophomore-japanese-ruanguo',
      'sophomore-java',
      'sophomore-mao',
      'sophomore-math-cs',
      'sophomore-mathphys-ruanguo',
      'sophomore-microfab',
      'sophomore-network',
      'sophomore-network-ruanguo',
      'sophomore-numerical-ruanguo',
      'sophomore-os',
      'sophomore-os-ruanguo',
      'sophomore-physics-a2',
      'sophomore-physics-ruanguo',
      'sophomore-prob',
      'sophomore-prob-ruanguo',
      'sophomore-se-ruanguo',
      'sophomore-semiconductor',
      'sophomore-solid',
      'sophomore-thermo',
    ])
  })

  it('every entry has a unique short label and bankFile', () => {
    const shorts = new Set(CATEGORIES.map((c) => c.short))
    const files = new Set(CATEGORIES.map((c) => c.bankFile))
    expect(shorts.size).toBe(CATEGORIES.length)
    expect(files.size).toBe(CATEGORIES.length)
  })

  it('getCategoryMeta returns the entry for the key', () => {
    expect(getCategoryMeta('japanese2').long).toBe('综合日语2')
    expect(getCategoryMeta('japanese2').bankFile).toBe('japanese2-question-bank.json')
  })

  it('japanese2 has 4 subBanks covering word + 3 grammar banks', () => {
    const jp2 = getCategoryMeta('japanese2')
    expect(jp2.subBanks?.map((s) => s.key)).toEqual([
      'word',
      'grammar-textbook',
      'grammar-2021',
      'grammar-2024',
    ])
  })

  it('NO_SHUFFLE_CATEGORIES contains history/party/military/creativity (multi-answer banks)', () => {
    expect(NO_SHUFFLE_CATEGORIES.has('history')).toBe(true)
    expect(NO_SHUFFLE_CATEGORIES.has('party')).toBe(true)
    expect(NO_SHUFFLE_CATEGORIES.has('military')).toBe(true)
    expect(NO_SHUFFLE_CATEGORIES.has('creativity')).toBe(true)
    expect(NO_SHUFFLE_CATEGORIES.has('japanese2')).toBe(false)
    expect(NO_SHUFFLE_CATEGORIES.has('jp1-mid24')).toBe(true)
    expect(NO_SHUFFLE_CATEGORIES.has('japanese3-n3')).toBe(true)
    for (const category of CATEGORIES.filter((c) => c.key.startsWith('computer-'))) {
      expect(NO_SHUFFLE_CATEGORIES.has(category.key)).toBe(true)
      expect(GROUPED_CATEGORIES.has(category.key)).toBe(true)
    }
  })

  it('creativity entry declares partial bank and its bankFile', () => {
    const c = getCategoryMeta('creativity')
    expect(c.long).toBe('创造性思维与创新方法')
    expect(c.bankFile).toBe('creativity-question-bank.json')
    expect(c.desc).toContain('持续更新')
    expect(c.groupOrder).toEqual(['creativity-all'])
  })

  it('inferCategoryByIdPrefix maps id prefixes to categories with japanese2 fallback', () => {
    expect(inferCategoryByIdPrefix('hist-q1')).toBe('history')
    expect(inferCategoryByIdPrefix('history-q1')).toBe('history')
    expect(inferCategoryByIdPrefix('party-judge-q1')).toBe('party')
    expect(inferCategoryByIdPrefix('mil-ch1-q1')).toBe('military')
    expect(inferCategoryByIdPrefix('creativity-461f1ac77f')).toBe('creativity')
    // 日语题库历史上前缀不统一，兜底归 japanese2
    expect(inferCategoryByIdPrefix('g01-q0001')).toBe('japanese2')
    expect(inferCategoryByIdPrefix('w26-001')).toBe('japanese2')
    expect(inferCategoryByIdPrefix('')).toBe('japanese2')
  })

  it('GROUPED_CATEGORIES aligns with entries that have a group view', () => {
    for (const c of CATEGORIES) {
      const inGrouped = GROUPED_CATEGORIES.has(c.key)
      expect(inGrouped).toBe(Boolean(c.groupViewTitle))
    }
  })
})

// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import {
  containsLatex,
  needsRichMarkdown,
  questionNeedsRichMarkdown,
  renderQuestionMarkdown,
} from './renderQuestionMarkdown'
import type { Question } from '../types/question'

describe('computer question rendering', () => {
  it('preserves assembly formatting, tables, and mathematical notation', () => {
    const html = renderQuestionMarkdown(
      '```asm\nMOV AX, BX\nADD AX, 1\n```\n\n| 位 | 值 |\n|---|---|\n| 0 | 1 |\n\n$2^{16}$',
    )
    expect(html).toContain('MOV AX, BX\nADD AX, 1')
    expect(html).toContain('<table>')
    expect(html).toContain('class="katex"')
  })
  it('does not interpret MIPS register names as paired dollar math', () => {
    const html = renderQuestionMarkdown(
      'レジスタ$s0, $s1, $s2, $s3を使用。容量は$10^6$バイト。\n\n```asm\nadd $s0, $s1, $s2\n```',
    )
    expect(html).toContain('レジスタ$s0, $s1, $s2, $s3を使用。')
    expect(html).toContain('add $s0, $s1, $s2')
    expect(html.match(/class="katex"/g)).toHaveLength(1)
  })
  it('routes math papers and computer papers through the rich renderer', () => {
    expect(needsRichMarkdown('math-1')).toBe(true)
    expect(needsRichMarkdown('math-2')).toBe(true)
    expect(needsRichMarkdown('computer-2')).toBe(true)
    expect(needsRichMarkdown('jp-3-2022')).toBe(false)
  })

  it('renders the high-math paper formulas instead of leaving LaTeX source', () => {
    const html = renderQuestionMarkdown(
      '对下列级数求和 $$\\frac{1}{1 \\cdot 4} + \\frac{1}{4 \\cdot 7} + \\cdots + \\frac{1}{(3n-2)(3n+1)} + \\cdots$$',
    )
    expect(html).toContain('class="katex"')
    // KaTeX 会在 <math> 的 MathML 兜底里保留 TeX 原文，只校验屏幕可见的那部分
    const visible = html.replace(/<math[\s\S]*?<\/math>/g, '')
    expect(visible).not.toContain('\\frac')
    expect(visible).not.toContain('$$')
  })

  it('sanitizes raw OCR HTML while retaining content', () => {
    const html = renderQuestionMarkdown(
      '<img src="x" onerror="alert(1)"><script>alert(1)</script>题目',
    )
    expect(html).not.toContain('onerror')
    expect(html).not.toContain('<script')
    expect(html).toContain('题目')
  })

  it('renders LaTeX bracket delimiters and leaves fenced examples unchanged', () => {
    const html = renderQuestionMarkdown(
      '行内 \\(x^2\\)\n\n\\[\n\\frac{1}{2}\n\\]\n\n```tex\n\\(y\\)\n```',
    )
    expect(html.match(/class="katex"/g)).toHaveLength(2)
    expect(html).toContain('class="katex-display"')
    expect(html).toContain('<code class="language-tex">\\(y\\)')
  })
})

describe('physics and sophomore rendering', () => {
  it('routes sophomore science papers through the rich renderer', () => {
    for (const category of [
      'sophomore-physics-a2',
      'sophomore-physics-ruanguo',
      'sophomore-prob',
      'sophomore-prob-ruanguo',
      'sophomore-analog',
      'sophomore-digital',
      'sophomore-discrete-2',
      'sophomore-discrete-ruanguo',
      'sophomore-arch',
      'sophomore-arch-ruanguo',
      'sophomore-ds',
      'sophomore-db',
      'sophomore-db-ruanguo',
      'sophomore-os',
      'sophomore-os-ruanguo',
      'sophomore-network',
      'sophomore-network-ruanguo',
      'sophomore-java',
      'sophomore-math-cs',
      'sophomore-mathphys-ruanguo',
      'sophomore-microfab',
      'sophomore-ic-env',
      'sophomore-numerical-ruanguo',
      'sophomore-semiconductor',
      'sophomore-solid',
      'sophomore-thermo',
      'ai-basics',
    ]) {
      expect(needsRichMarkdown(category), category).toBe(true)
    }
  })

  it('keeps plain-text papers on the lightweight renderer', () => {
    for (const category of [
      'japanese2',
      'history',
      'party',
      'military',
      'creativity',
      'sophomore-mao',
      'sophomore-japanese-ruanguo',
      'sophomore-se-ruanguo',
    ]) {
      expect(needsRichMarkdown(category), category).toBe(false)
    }
  })

  it('renders physics inline formulas instead of leaving LaTeX source', () => {
    const html = renderQuestionMarkdown('氢原子处于 $n = 3$，$l = 1$ 的激发态')
    expect(html.match(/class="katex"/g)).toHaveLength(2)
    // KaTeX 会在 <math> 的 MathML 兜底里保留 TeX 原文，只校验屏幕可见的那部分
    const visible = html.replace(/<math[\s\S]*?<\/math>/g, '')
    expect(visible).not.toContain('$')
  })

  it('does not interpret JSP expression language as math', () => {
    const html = renderQuestionMarkdown('JSP 表达式 ${user.loginName} 与 ${item} 的效果')
    expect(html).not.toContain('katex')
    expect(html).toContain('${user.loginName}')
    expect(html).toContain('${item}')
  })
})

describe('questionNeedsRichMarkdown fallback', () => {
  const base = {
    id: 'test-q001',
    groupId: 'g1',
    groupTitle: '测试',
    numberInGroup: 1,
    stem: '纯文本题干',
    options: [],
    answerKey: 'A',
    answerText: '',
    translation: '',
    explanation: '纯文本解析',
    grammarPoints: [],
    tags: [],
    source: { file: 'test', group: 'g1', position: 0 },
    status: 'ready',
  } as const

  it('detects LaTeX delimiters in unseen categories', () => {
    expect(containsLatex('磁场能量变为原来的 $2^2 = 4$ 倍')).toBe(true)
    expect(containsLatex('可得\n\n$$E = mc^2$$\n\n则有')).toBe(true)
    expect(containsLatex('由 \\(a + b\\) 可知')).toBe(true)
    expect(containsLatex('纯文本题干')).toBe(false)
    expect(containsLatex('JSP 表达式 ${user.loginName} 的效果')).toBe(false)
    expect(containsLatex('```jsp\n${paramValues.a[1]}\n```')).toBe(false)
  })

  it('routes unseen categories with formulas through the rich renderer', () => {
    const withFormula = {
      ...base,
      category: 'elective-calligraphy',
      stem: '磁场能量变为原来的 $2^2 = 4$ 倍',
    } as unknown as Question
    expect(questionNeedsRichMarkdown(withFormula)).toBe(true)
    const plain = {
      ...base,
      category: 'elective-calligraphy',
    } as unknown as Question
    expect(questionNeedsRichMarkdown(plain)).toBe(false)
    const formulaInOption = {
      ...base,
      category: 'elective-calligraphy',
      options: [{ key: 'A', text: '$E = mc^2$' }],
    } as unknown as Question
    expect(questionNeedsRichMarkdown(formulaInOption)).toBe(true)
  })

  it('routes newly registered stage prefixes through the rich renderer', () => {
    for (const category of [
      'freshman-linear-algebra',
      'freshman-physics-a1',
      'freshman-discrete-1',
      'freshman-circuit',
      'junior-se',
      'junior-compiler',
      'junior-adv-stats',
      'junior-ic-packaging',
      'junior-xi-thought',
      'general-video',
      'general-econ',
    ]) {
      expect(needsRichMarkdown(category), category).toBe(true)
    }
  })

  it('keeps known plain-text categories plain even with dollar signs', () => {
    const japanese = {
      ...base,
      category: 'japanese2',
      stem: '含 $2^{16}$ 的日语题干',
    } as unknown as Question
    expect(questionNeedsRichMarkdown(japanese)).toBe(false)
  })
})

import { Marked } from 'marked'
import katex from 'katex'
import markedKatex from 'marked-katex-extension'
import { sanitizeHtml } from './renderMarkdown'
import { escapeHtml } from './html'
import { CATEGORIES } from '../config/categories'
import type { Question } from '../types/question'
import 'katex/dist/katex.min.css'

const KNOWN_CATEGORIES: ReadonlySet<string> = new Set(CATEGORIES.map((meta) => meta.key))

const renderer = new Marked({ gfm: true, breaks: false })
renderer.use(markedKatex({ throwOnError: false, nonStandard: true }))
// MIPS register names use a literal dollar sign; two registers are not a math span.
renderer.use({
  extensions: [
    {
      name: 'latexDelimiters',
      level: 'inline',
      start: (source) => {
        const index = source.search(/\\(?:\(|\[)/)
        if (index !== -1) return index
      },
      tokenizer(source) {
        const match = /^\\\(([\s\S]+?)\\\)|^\\\[([\s\S]+?)\\\]/.exec(source)
        if (match) {
          return {
            type: 'latexDelimiters',
            raw: match[0],
            text: (match[1] ?? match[2]).trim(),
            displayMode: match[2] !== undefined,
          }
        }
      },
      renderer: (token) =>
        katex.renderToString(token.text, { displayMode: token.displayMode, throwOnError: false }),
    },
    {
      name: 'mipsRegister',
      level: 'inline',
      start: (source) => source.indexOf('$'),
      tokenizer(source) {
        const match = /^\$(?:zero|at|v[01]|a[0-3]|t[0-9]|s[0-8]|k[01]|gp|sp|fp|ra)\b(?!\$)/.exec(
          source,
        )
        if (match) return { type: 'mipsRegister', raw: match[0] }
      },
      renderer: (token) => token.raw,
    },
    {
      // JSP 表达式语言 `${...}` 不是公式：同一字段里出现两个时会配对成 `$...$`
      // 被 KaTeX 吞掉，这里先截住并转义原文。
      name: 'jspExpression',
      level: 'inline',
      start: (source) => source.indexOf('${'),
      tokenizer(source) {
        const match = /^\$\{[^{}]*\}/.exec(source)
        if (match) return { type: 'jspExpression', raw: match[0] }
      },
      renderer: (token) => escapeHtml(token.raw),
    },
  ],
})

/** 大二卷里纯文科的三门：从不含公式，沿用轻量渲染以免改变现有展示。 */
const PLAIN_SOPHOMORE = new Set([
  'sophomore-mao',
  'sophomore-japanese-ruanguo',
  'sophomore-se-ruanguo',
])

/**
 * 哪些试卷类别的题干/选项/答案需要 KaTeX + marked 富渲染：计算机组成（`computer-*`，
 * 要代码块和公式）、高数（`math-*`、`calculus1-*`）、人工智能基础（`ai-basics`）、
 * 大二理工卷（`sophomore-*`，大物/概率论/模电/离散等）与新入库的大一/大三/通识卷
 * （`freshman-*`、`junior-*`、`general-*`，线代/大物/高统/经济等含公式，纯文字卷走
 * 富渲染也无妨）；日语等纯文本卷走轻量 renderMarkdown。
 *
 * 白名单漏掉的后果是整卷公式显示成源码（`math-*`、`sophomore-*` 都踩过这个坑），
 * 所以 QuestionCard 实际用的是下面的 questionNeedsRichMarkdown：未知分类再按题目
 * 内容兜底检测一次。
 */
export function needsRichMarkdown(category: string): boolean {
  if (PLAIN_SOPHOMORE.has(category)) return false
  return (
    category.startsWith('computer-') ||
    category.startsWith('math-') ||
    category.startsWith('calculus1-') ||
    category.startsWith('sophomore-') ||
    category.startsWith('freshman-') ||
    category.startsWith('junior-') ||
    category.startsWith('general-') ||
    category === 'ai-basics' ||
    category === '2019-a-7'
  )
}

/** 题目文本里是否出现 LaTeX 公式（行内 `$…$`、块级 `$$…$$`、`\(…\)`、`\[…\]`）。 */
export function containsLatex(markdown: string): boolean {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/\\\$/g, '')
    .replace(/\$\{[^{}]*\}/g, '')
  return /\$\$|\\[([]|\$[^$\n]+\$/.test(stripped)
}

type QuestionText = Pick<
  Question,
  'category' | 'stem' | 'options' | 'explanation' | 'answerText' | 'translation'
>

/**
 * 一道题要不要走富渲染：分类命中直接放行；已知纯文本分类（日语、历史等）
 * 保持原样；只有从没见过的分类（新入库的卷）才按内容兜底——题干/选项/解析/
 * 答案里只要出现公式定界符就放行，避免整卷公式变源码。
 */
export function questionNeedsRichMarkdown(question: QuestionText): boolean {
  if (needsRichMarkdown(question.category)) return true
  if (KNOWN_CATEGORIES.has(question.category)) return false
  const fields = [
    question.stem,
    question.explanation,
    question.answerText,
    question.translation,
    ...question.options.map((option) => option.text),
  ]
  return fields.some((field) => containsLatex(field ?? ''))
}

/** Preserve code blocks/tables and render OCR formulas without trusting source HTML. */
export function renderQuestionMarkdown(markdown: string): string {
  return sanitizeHtml(renderer.parse(markdown, { async: false }) as string)
}

/** Render answer text inside an inline result without adding paragraph wrappers. */
export function renderQuestionMarkdownInline(markdown: string): string {
  return sanitizeHtml(renderer.parseInline(markdown, { async: false }) as string)
}

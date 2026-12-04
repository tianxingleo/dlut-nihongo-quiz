import katexStyles from 'katex/dist/katex.min.css?url'
import paperStyles from './paperExport.css?inline'
import type { Question } from '../../types/question'
import { escapeHtml } from '../../utils/html'
import { renderQuestionMarkdown } from '../../utils/renderQuestionMarkdown'

export interface PaperExportOptions {
  workspaceHeightMm: number
  answers: boolean
  explanations: boolean
  placement: 'inline' | 'end'
  style: 'exam' | 'minimal' | 'study'
}

export interface PaperExportSource {
  title: string
  questions: Question[]
}

interface Section {
  label: string
  content: string
}

function questionOptions(question: Question): Section[] {
  const choices = (options: Question['options']) =>
    options.map(({ key, text }) => ({ label: key, content: text }))
  const sections = choices(question.options)
  question.fillSlots?.forEach((slot, index) => {
    if (slot.options?.length) {
      sections.push(
        { label: '', content: '**第 ' + (index + 1) + ' 空**' },
        ...choices(slot.options),
      )
    }
  })
  return sections
}

function reference(question: Question, options: PaperExportOptions): Section[] {
  const sections: Section[] = []
  if (options.answers) {
    const slots = question.fillSlots?.map((slot) =>
      slot.answers.filter((answer) => answer.trim()).join(' 或 '),
    )
    const answer = slots?.length && slots.every(Boolean) ? slots.join(' ／ ') : question.answerText
    const content = [question.answerKey, answer.trim()].filter(Boolean).join('\n\n')
    sections.push({ label: '参考答案', content: content || '暂无参考答案' })
    if (question.answerNote?.trim()) {
      sections.push({ label: '答案备注', content: question.answerNote })
    }
  }
  if (options.explanations) {
    sections.push({ label: '解析', content: question.explanation.trim() || '暂无解析' })
  }
  return sections
}

function referenceTitle(options: PaperExportOptions) {
  if (options.answers && options.explanations) return '参考答案与解析'
  return options.answers ? '参考答案' : '解析'
}

function markdownHeading(title: string) {
  return title.replace(/\s+/g, ' ').replace(/[\\#*_&<>\x60[\]]/g, '\\$&')
}

function withImageUrls(markdown: string) {
  const n3Base = new URL('n3/', new URL(import.meta.env.BASE_URL, location.href)).href
  return markdown.replace(/(!\[[^\]\n]*\]\()\.\x2fn3\//g, (_, start: string) => start + n3Base)
}

function writingSpace(heightMm: number) {
  return heightMm
    ? `<div class="writing-space" aria-hidden="true" style="height: ${heightMm}mm"></div>`
    : ''
}

export function buildPaperMarkdown(source: PaperExportSource, options: PaperExportOptions) {
  const blocks = ['# ' + markdownHeading(source.title), '共 ' + source.questions.length + ' 题']
  const appendix: string[] = []
  const space = writingSpace(options.workspaceHeightMm)
  const renderReference = (sections: Section[]) =>
    sections.flatMap(({ label, content }) => ['**' + label + '**', content])

  source.questions.forEach((question, index) => {
    const number = '第 ' + (index + 1) + ' 题'
    blocks.push('## ' + number, question.stem)
    for (const { label, content } of questionOptions(question)) {
      if (label) blocks.push('**' + markdownHeading(label) + '.**')
      blocks.push(content)
    }
    if (space) blocks.push(space)
    const sections = reference(question, options)
    if (options.placement === 'inline') {
      blocks.push(...renderReference(sections))
    } else if (sections.length) {
      appendix.push('### ' + number, ...renderReference(sections))
    }
  })

  if (appendix.length) blocks.push('## ' + referenceTitle(options), ...appendix)
  return withImageUrls(blocks.join('\n\n') + '\n')
}

export function buildPaperHtml(
  source: PaperExportSource,
  options: PaperExportOptions,
  previewLimit?: number,
) {
  const appendix: string[] = []
  const space = writingSpace(options.workspaceHeightMm)
  const questions = source.questions.slice(0, previewLimit ?? source.questions.length)
  const items = questions.map((question, index) => {
    const number = index + 1
    const contents = questionOptions(question)
      .map(({ label, content }) => {
        const text = renderQuestionMarkdown(content)
        return label
          ? `<div class="option"><b>${escapeHtml(label)}.</b><div>${text}</div></div>`
          : `<div class="slot-title">${text}</div>`
      })
      .join('')
    const sections = reference(question, options)
      .map(({ label, content }) => `<h4>${label}</h4><div>${renderQuestionMarkdown(content)}</div>`)
      .join('')
    if (sections && options.placement === 'end') {
      appendix.push(`<section class="reference"><h3>第 ${number} 题</h3>${sections}</section>`)
    }
    const inlineReference =
      sections && options.placement === 'inline' ? `<div class="reference">${sections}</div>` : ''
    return `<section class="question">
      <h2>第 ${number} 题</h2>
      <div class="stem">${renderQuestionMarkdown(question.stem)}</div>
      ${contents}${space}${inlineReference}
    </section>`
  })

  const title = escapeHtml(source.title)
  const base = escapeHtml(new URL(import.meta.env.BASE_URL, location.href).href)
  const css = escapeHtml(new URL(katexStyles, location.href).href)
  const appendixHtml = appendix.length
    ? `<section class="appendix"><h2>${referenceTitle(options)}</h2>${appendix.join('')}</section>`
    : ''
  return `<!doctype html>
  <html lang="zh-CN">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <base href="${base}" target="_blank">
      <title>${title}</title>
      <link rel="stylesheet" href="${css}">
      <style>${paperStyles}</style>
    </head>
    <body class="${options.style}">
      <main>
        <header><h1>${title}</h1><p>共 ${source.questions.length} 题</p></header>
        ${items.join('')}
        ${appendixHtml}
      </main>
    </body>
  </html>`
}

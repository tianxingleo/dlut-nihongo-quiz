// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { questionNeedsRichMarkdown, renderQuestionMarkdown } from './renderQuestionMarkdown'
import type { Question } from '../types/question'

const banks = [
  'public/banks/sophomore/sophomore-physics-a2-question-bank.json',
  'public/banks/sophomore/sophomore-physics-ruanguo-question-bank.json',
]

function stripMath(html: string): string {
  return html.replace(/<math[\s\S]*?<\/math>/g, '')
}

describe('physics banks smoke', () => {
  for (const file of banks) {
    const questions = JSON.parse(readFileSync(file, 'utf-8')) as Question[]
    it(`${file}: 每道题都走富渲染`, () => {
      for (const q of questions) {
        expect(questionNeedsRichMarkdown(q), q.id).toBe(true)
      }
    })
    it(`${file}: 题干/选项里的公式不再残留源码`, () => {
      let checked = 0
      for (const q of questions) {
        for (const text of [q.stem, ...q.options.map((o) => o.text)]) {
          if (!text.includes('$')) continue
          const visible = stripMath(renderQuestionMarkdown(text))
          expect(visible, `${q.id}: ${text.slice(0, 80)}`).not.toContain('$')
          checked += 1
        }
      }
      expect(checked).toBeGreaterThan(0)
    })
    it(`${file}: 解析里的公式不再残留源码`, () => {
      let checked = 0
      for (const q of questions.slice(0, 120)) {
        if (!q.explanation.includes('$')) continue
        const visible = stripMath(renderQuestionMarkdown(q.explanation))
        expect(visible, q.id).not.toContain('$')
        checked += 1
      }
      expect(checked).toBeGreaterThan(0)
    })
  }
})

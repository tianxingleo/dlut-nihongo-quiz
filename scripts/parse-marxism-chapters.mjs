/**
 * 从「马克思主义基本原理刷题（奶蛙版）.html」里提取 RAW 数组，
 * 生成 public/marxism-chapters-question-bank.json（章节练习，单选 + 多选）。
 *
 * 原文件结构：const RAW = [{t, q, o, a, e, c}]，其中
 *   t: 'single' | 'multi'，a 存答案字母（如 'C' / 'ABC'），
 *   c: 章节（绪论 / 第一章 … 第七章），e: 解析（只有绪论有，其余为空）。
 * 章节名按马原通用教材补全为 groupTitle，写入前会校验答案越界与题号重复。
 *
 * 用法：node scripts/parse-marxism-chapters.mjs <input-html>
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const OUT_PATH = resolve(ROOT, 'public/marxism-chapters-question-bank.json')

const CATEGORY = 'marxism-chapters'

// 原文件里的章节简称 → 题单标题（马原通用教材章节名，抽查过各章题目能对上）。
const CHAPTER_TITLES = {
  绪论: '绪论',
  第一章: '第一章 世界的物质性及发展规律',
  第二章: '第二章 实践与认识及其发展规律',
  第三章: '第三章 人类社会及其发展规律',
  第四章: '第四章 资本主义的本质及规律',
  第五章: '第五章 资本主义的发展及其趋势',
  第六章: '第六章 社会主义的发展及其规律',
  第七章: '第七章 共产主义崇高理想及其最终实现',
}
const CHAPTER_ORDER = ['绪论', '第一章', '第二章', '第三章', '第四章', '第五章', '第六章', '第七章']

function fail(message) {
  throw new Error(`[parse-marxism-chapters] ${message}`)
}

function extractRaw(html) {
  const match = html.match(/const RAW = (\[.*?\]);\s*\/\*/s)
  if (!match) fail('没找到 const RAW 数组，原文件结构可能变了')
  const raw = JSON.parse(match[1])
  if (!Array.isArray(raw) || raw.length === 0) fail('RAW 数组为空')
  return raw
}

function toQuestion(item, index, groupSeq, sourceFile) {
  const position = index + 1
  if (item.t !== 'single' && item.t !== 'multi') {
    fail(`第 ${position} 题题型未知：${JSON.stringify(item.t)}`)
  }
  const chapter = item.c
  if (!CHAPTER_TITLES[chapter]) fail(`第 ${position} 题章节未知：${JSON.stringify(chapter)}`)
  const options = item.o ?? []
  if (options.length < 2) fail(`第 ${position} 题选项不足 2 个`)
  const answerKey = (item.a ?? '').trim()
  if (!/^[A-Z]+$/.test(answerKey)) fail(`第 ${position} 题答案格式非法：${JSON.stringify(item.a)}`)
  if (item.t === 'single' && answerKey.length !== 1) {
    fail(`第 ${position} 题是单选但答案有 ${answerKey.length} 个字母`)
  }
  const maxKey = String.fromCharCode(64 + options.length)
  for (const letter of answerKey) {
    if (letter < 'A' || letter > maxKey) {
      fail(`第 ${position} 题答案 ${answerKey} 超出选项范围 A–${maxKey}`)
    }
  }
  if (item.t === 'multi' && answerKey.length < 2) {
    fail(`第 ${position} 题是多选但答案只有 1 个字母`)
  }

  const groupIndex = CHAPTER_ORDER.indexOf(chapter)
  const groupId = `${CATEGORY}-g${String(groupIndex + 1).padStart(2, '0')}`
  groupSeq[groupId] = (groupSeq[groupId] ?? 0) + 1

  const optionObjs = options.map((text, i) => ({
    key: String.fromCharCode(65 + i),
    text: String(text),
  }))
  const answerTexts = [...answerKey].map((letter) => optionObjs[letter.charCodeAt(0) - 65].text)
  const explanation = String(item.e ?? '').trim()

  const question = {
    id: `${CATEGORY}-q${String(position).padStart(3, '0')}`,
    category: CATEGORY,
    groupId,
    groupTitle: CHAPTER_TITLES[chapter],
    numberInGroup: groupSeq[groupId],
    stem: String(item.q),
    options: optionObjs,
    answerKey,
    answerText: answerTexts.join(item.t === 'multi' ? ' / ' : ''),
    translation: '',
    explanation,
    grammarPoints: [],
    tags: [],
    source: { file: sourceFile, group: chapter, position },
    answerProvenance: 'printed',
    status: 'ready',
    explanationSource: explanation ? 'printed' : 'none',
    questionType: item.t,
  }
  if (item.t === 'multi') question.multiAnswer = true
  return question
}

function main() {
  const input = process.argv[2]
  if (!input) fail('用法：node scripts/parse-marxism-chapters.mjs <input-html>')
  const html = readFileSync(resolve(input), 'utf-8')
  const raw = extractRaw(html)
  const sourceFile = basename(input)

  const groupSeq = {}
  const questions = raw.map((item, index) => toQuestion(item, index, groupSeq, sourceFile))

  const ids = new Set(questions.map((q) => q.id))
  if (ids.size !== questions.length) fail('生成的题号有重复')

  const counts = {}
  for (const q of questions) {
    counts[q.questionType] = (counts[q.questionType] ?? 0) + 1
  }
  writeFileSync(OUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, 'utf-8')
  console.log(
    `写入 ${questions.length} 题（单选 ${counts.single ?? 0}，多选 ${counts.multi ?? 0}，${Object.keys(groupSeq).length} 个题单）→ public/marxism-chapters-question-bank.json`,
  )
}

main()

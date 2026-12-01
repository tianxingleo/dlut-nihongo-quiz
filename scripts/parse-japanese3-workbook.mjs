import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const category = 'japanese3-workbook'
const file = 'data/raw/japanese3/workbook.md'
const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const units = [
  ['44', '第44课', 25],
  ['45', '第45课', 13],
  ['46', '第46课', 31],
  ['47', '第47课', 34],
  ['48', '第48课', 30],
  ['49', '第49课', 22],
  ['50', '第50课', 39],
  ['复43', '复习（43～50课）', 54],
  ['复26', '复习（26～50课）', 68],
]

function parseQuestion(body, originalNumber, section) {
  const [instructions, ...parts] = body
    .replace(/\n---\s*$/u, '')
    .split(/^\*\*(题目|答案|正确形式|句意|解析)\*\*：/mu)
  const fields = new Map()
  for (let index = 0; index < parts.length; index += 2) {
    const [name, value] = parts.slice(index, index + 2)
    assert.ok(!fields.has(name), `${originalNumber} 的「${name}」重复`)
    fields.set(name, value.trim())
  }
  const prompt = fields.get('题目')
  const answer = fields.get('答案')
  const explanation = fields.get('解析')
  assert.ok(
    prompt && /^[A-D](?:、[A-D])*$/u.test(answer) && explanation,
    `${originalNumber} 缺少题目、答案或解析`,
  )

  const [stem, ...optionParts] = prompt.split(/^([A-D])\. /mu)
  const options = []
  for (let index = 0; index < optionParts.length; index += 2) {
    const [key, text] = optionParts.slice(index, index + 2)
    assert.equal(key, 'ABCD'[options.length], `${originalNumber} 选项编号不连续`)
    assert.ok(text.trim(), `${originalNumber} 存在空选项`)
    options.push({ key, text: text.trim() })
  }
  assert.ok(stem.trim() && options.length >= 2, `${originalNumber} 缺少题干或选项`)
  const answerKeys = answer.split('、')
  const correctOptions = options.filter(({ key }) => answerKeys.includes(key))
  assert.equal(correctOptions.length, answerKeys.length, `${originalNumber} 答案与选项不匹配`)

  const multiAnswer = instructions.includes('不定项选择')
  assert.ok(multiAnswer || answerKeys.length === 1, `${originalNumber} 单选题存在多个答案`)
  return {
    stem: stem.trim().replace(/^\*\*提示\*\*：/mu, '提示：'),
    options,
    answerKey: correctOptions.map(({ key }) => key).join(''),
    answerText: correctOptions.map(({ text }) => text).join('；'),
    translation: fields.get('句意') ?? '',
    explanation,
    grammarPoints: [],
    tags: [section],
    questionType: multiAnswer ? 'multi' : 'single',
    ...(multiAnswer ? { multiAnswer } : {}),
  }
}

const headings = [...source.matchAll(/^(#{1,3}) (.+)$/gm)]
const groups = new Map(
  units.map(([prefix, title, count]) => [
    title,
    {
      prefix,
      count,
      id: prefix.startsWith('复') ? `review-${prefix.slice(1)}` : `lesson-${prefix}`,
      seen: 0,
    },
  ]),
)
const questions = []
const ids = new Set()
let groupTitle = ''
let section = ''
let pages = []
let context = ''

for (const [index, heading] of headings.entries()) {
  const [line, depth, title] = heading
  const body = source.slice(heading.index + line.length + 1, headings[index + 1]?.index)
  if (depth === '#') {
    groupTitle = title.replace(/（\d+ 题）$/u, '')
    section = ''
    context = ''
    const group = groups.get(groupTitle)
    if (group) {
      assert.equal(title, `${groupTitle}（${group.count} 题）`)
      const pageList = /^> 对应原书第 ([\d、]+) 页/mu.exec(body)?.[1]
      assert.ok(pageList, `${groupTitle} 缺少源页码`)
      pages = pageList.split('、').map(Number)
    }
    continue
  }
  if (depth === '##') {
    section = title.replace(/^[一二三四五六七八九十]+、|（\d+ 题）$/gu, '')
    const dialogue = /^\*\*完整对话[^\n]+\n\s*([\s\S]+)/mu.exec(body)?.[1] ?? ''
    context = dialogue.trim().replaceAll('\n', '  \n')
    continue
  }
  if (title === '阅读原文') {
    context = body.trim()
    continue
  }

  const original = /^(\d+|复\d+)-(\d+-(\d+|[a-z]))$/u.exec(title)
  if (!original) continue
  const group = groups.get(groupTitle)
  assert.ok(group?.prefix === original[1] && section, `${title} 所属单元或小节错误`)
  const id = `${category}-${group.id}-${original[2]}`
  assert.ok(!ids.has(id), `${title} 题号重复`)
  ids.add(id)
  const position = ++group.seen
  const question = parseQuestion(body, title, section)
  if (/^[a-z]$/u.test(original[3])) {
    const blank = original[3]
    assert.ok(context.includes(`（${blank}）`), `${title} 缺少共用原文`)
    question.stem = `${context}\n\n**第 ${blank} 空**\n\n${question.stem}`
  }
  questions.push({
    id,
    category,
    groupId: group.id,
    groupTitle,
    numberInGroup: position,
    ...question,
    source: { file, group: groupTitle, position, pages, originalNumbers: [title] },
    status: 'ready',
    answerProvenance: 'generated',
    explanationSource: 'generated',
  })
}

for (const [title, { seen, count }] of groups) {
  assert.equal(seen, count, `${title} 题数不符`)
}

const output = new URL(`../public/${category}-question-bank.json`, import.meta.url)
writeFileSync(output, JSON.stringify(questions, null, 2) + '\n')
console.log(`[${category}] 已生成 ${questions.length} 题`)

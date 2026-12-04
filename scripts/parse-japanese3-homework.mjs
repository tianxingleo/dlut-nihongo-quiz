import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const category = 'japanese3-homework'
const sources = [
  {
    file: 'data/raw/japanese3/homework-lessons-44-46.txt',
    answerProvenance: 'printed',
    groups: [
      { id: 'lesson-44', title: '第44课助词填空', count: 6 },
      { id: 'lesson-45', title: '第45课助词填空', count: 5 },
      { id: 'lesson-46', title: '第46课助词填空', count: 4 },
      { id: 'review-k', title: '復習K', count: 49, excludes: /^(?:2[89]|3[0-9]|4[01])$/ },
    ],
  },
  {
    file: 'data/raw/japanese3/homework-lessons-47-50.txt',
    answerProvenance: 'generated',
    groups: [
      { id: 'lesson-47', title: '第47课助词填空', count: 5 },
      { id: 'lesson-48', title: '第48课助词填空', count: 3 },
      { id: 'lesson-49', title: '第49课助词填空', count: 6 },
      { id: 'lesson-50', title: '第50课助词填空', count: 7 },
      { id: 'review-l', title: '復習L', count: 32 },
      { id: 'final-review', title: '総復習', count: 69, excludes: /^(?:1[6-9]|2[0-6]|57)$/ },
    ],
  },
]

// 空位从 0 开始。仅接受原解析列出的同义答案，保留作业要求的句型和活用。
const alternatives = {
  'lesson-45-3': { 1: ['で'] },
  'lesson-46-1': { 0: ['から'] },
  'lesson-46-3': { 0: ['から'] },
  'lesson-49-2': { 0: ['へ'] },
  'review-k-5': { 0: ['には', 'は'] },
  'final-review-28': { 3: ['あげたい'] },
  'final-review-29': { 2: ['習いたい', '習うつもりだ'] },
  'final-review-30': { 1: ['通う'] },
  'final-review-39': { 0: ['複雑で'] },
  'final-review-42': { 0: ['苦すぎて'] },
  'final-review-49': { 0: ['服を汚されてしまいました'] },
  'final-review-52': { 0: ['マンガをかくの'] },
}

const slotMarkers = '①②③④⑤⑥'
const optionPattern = /^[A-Z]\. /u
const joinLines = (lines) => lines.join('  \n')
const reviewChoices = JSON.parse(
  readFileSync(
    new URL('../data/raw/japanese3/homework-review-choices.json', import.meta.url),
    'utf8',
  ),
)
const usedReviewChoices = new Set()
const reviewChoiceHints = {
  'final-review-59': '第①空请用可能形的否定，表示孩子无法进入。',
  'final-review-60': '第②空请用自动词，表示钥匙没有找到。',
  'final-review-68': '请用自动词，表示这款吸尘器最畅销。',
}

function adaptReviewFill(id, stem, fillSlots) {
  const correct = fillSlots.map((slot) => slot.answers[0])
  const edited = reviewChoices[id]
  if (edited) usedReviewChoices.add(id)
  const distractors =
    edited ??
    fillSlots.map((slot) =>
      slot.options?.filter(({ text }) => !slot.answers.includes(text)).map(({ text }) => text),
    )
  assert.equal(distractors.length, correct.length, id)
  distractors.forEach((values, index) => {
    assert.ok(values?.length, `${id} 缺少第 ${index + 1} 空的干扰项`)
    assert.ok(
      values.every((text) => !fillSlots[index].answers.includes(text)),
      id,
    )
  })

  // 一个选项对应原题的全部空位。保留题号，便于对照作业和继续使用错题记录。
  let wrong
  if (correct.length === 1) {
    wrong = distractors[0].map((text) => [text])
  } else if (correct.length === 2) {
    const [[first], [second]] = distractors
    wrong = [
      [first, correct[1]],
      [correct[0], second],
      [first, second],
    ]
  } else {
    wrong = [0, 1, 2].map((offset) =>
      correct.map((text, index) => (index % 3 === offset ? distractors[index][0] : text)),
    )
  }
  const answerPosition = Number(id.split('-').at(-1)) % (wrong.length + 1)
  const optionText = (values) =>
    values.length === 1
      ? values[0]
      : values.map((text, index) => `${slotMarkers[index]} ${text}`).join(' ／ ')
  const texts = wrong.map(optionText)
  const answerText = optionText(correct)
  texts.splice(answerPosition, 0, answerText)
  assert.equal(new Set(texts).size, texts.length, id)

  const prompt = correct.length === 1 ? stem.replace('①', '（　）') : stem
  const hint = reviewChoiceHints[id]
  return {
    questionType: 'single',
    stem: hint ? `${prompt}\n\n${hint}` : prompt,
    options: texts.map((text, index) => ({ key: 'ABCD'[index], text })),
    answerKey: 'ABCD'[answerPosition],
    answerText,
  }
}

function parseOptions(lines, id) {
  assert.ok(lines.length >= 2 && lines.every((line) => optionPattern.test(line)), id)
  return lines.map((line) => ({ key: line[0], text: line.slice(3) }))
}

function parseQuestion(group, number, body, answer) {
  const id = `${group.id}-${number}`
  const lines = body.split('\n').map((line) => line.trim())
  if (/^[A-Z]．/.test(answer)) {
    const options = parseOptions(
      lines.filter((line) => optionPattern.test(line)),
      id,
    )
    const correct = options.find((option) => option.key === answer[0])
    assert.ok(correct, `${id} 缺少正确选项`)
    return {
      questionType: 'single',
      stem: joinLines(lines.filter((line) => !optionPattern.test(line))),
      options,
      answerKey: correct.key,
      answerText: correct.text,
    }
  }

  let fillSlots
  let stem
  if (answer.startsWith('①')) {
    const optionLine = /^[①②] [A-Z]\. /u
    stem = joinLines(lines.filter((line) => !optionLine.test(line)))
    const parts = answer.split('；')
    const choiceLines = lines.filter((line) => optionLine.test(line))
    assert.equal(choiceLines.length, parts.length, `${id} 的选项组数与答案不符`)
    fillSlots = parts.map((part, index) => {
      assert.equal(part[0], slotMarkers[index], id)
      assert.equal(choiceLines[index][0], part[0], id)
      assert.ok(stem.includes(part[0]), id)
      const options = parseOptions(choiceLines[index].slice(2).split(/\s+(?=[A-Z]\. )/u), id)
      const correct = options.find((option) => option.key === part[1])
      assert.ok(correct, `${id} 的${part[0]}缺少正确选项`)
      assert.equal(correct.text, part.slice(3), id)
      return { answers: [correct.text], options }
    })
  } else {
    const answers = answer.split(/／(?![^（）]*）)/u)
    assert.ok(answers.length <= slotMarkers.length, id)
    let slotIndex = 0
    stem = joinLines(lines).replace(/\(\s*\)|（\s*）|____/gu, () => slotMarkers[slotIndex++])
    assert.equal(slotIndex, answers.length, `${id} 的空位数与答案不符`)
    fillSlots = answers.map((text, index) => {
      const slot = /^([^（）]+?)(?:（([^）]+)）)?$/u.exec(text)
      assert.ok(slot, `${id} 的第 ${index + 1} 空格式错误`)
      const [, primary, note] = slot
      const variants = alternatives[id]?.[index] ?? []
      if (note && /^\p{Script=Hiragana}+$/u.test(note)) {
        return { answers: [primary, note, ...variants] }
      }
      return { answers: [primary, ...variants] }
    })
  }
  if (group.id === 'review-l' || group.id === 'final-review') {
    return adaptReviewFill(id, stem, fillSlots)
  }
  const answerText = fillSlots.map((slot) => slot.answers[0]).join('／')
  return { questionType: 'fill', stem, options: [], fillSlots, answerKey: answerText, answerText }
}

const questions = sources.flatMap(({ file, groups, answerProvenance }) => {
  const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
  const sections = source.split(/^(.+)\n(?:作答时间：[^\n]+\n)?={30}\n/gm).slice(1)
  assert.equal(sections.length, groups.length * 2, `${file} 的作业分组数量错误`)
  return groups.flatMap((group, index) => {
    assert.equal(sections[index * 2], group.title)
    const section = sections[index * 2 + 1]
    const records = [
      ...section.matchAll(/^(\d+)\. (.+(?:\n(?!\d+\. )[^\n]+)*)\n\n答案：(.+)\n解析：(.+)$/gm),
    ]
    const expectedNumbers = Array.from({ length: group.count }, (_, i) => i + 1).filter(
      (number) => !group.excludes?.test(String(number)),
    )
    assert.deepEqual(
      records.map((record) => Number(record[1])),
      expectedNumbers,
      group.title,
    )
    return records.map(([, originalNumber, body, answer, explanation], position) => {
      const number = Number(originalNumber)
      return {
        id: `${category}-${group.id}-${number}`,
        category,
        groupId: group.id,
        groupTitle: group.title,
        numberInGroup: number,
        ...parseQuestion(group, number, body, answer),
        translation: '',
        explanation,
        grammarPoints: [],
        tags: [group.title],
        source: {
          file,
          group: group.title,
          position: position + 1,
          originalNumbers: [originalNumber],
        },
        status: 'ready',
        answerProvenance,
        explanationSource: 'generated',
      }
    })
  })
})

assert.deepEqual([...usedReviewChoices].sort(), Object.keys(reviewChoices).sort())
const output = new URL(`../public/${category}-question-bank.json`, import.meta.url)
writeFileSync(output, JSON.stringify(questions, null, 2) + '\n')
console.log(`[${category}] 已生成 ${questions.length} 题`)

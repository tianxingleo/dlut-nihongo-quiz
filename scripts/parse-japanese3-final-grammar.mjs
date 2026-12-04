import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const category = 'japanese3-final-grammar'
const file = 'data/raw/japanese3/final-grammar.json'
const lessons = JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
assert.deepEqual(Object.keys(lessons), ['44', '45', '46', '47', '48', '49', '50'])

const questions = Object.entries(lessons).flatMap(([lesson, rows]) =>
  rows.map(([point, stem, answers, explanation], index) => {
    const groupId = `lesson-${lesson}`
    const groupTitle = `第${lesson}课`
    const numberInGroup = index + 1
    const id = `${category}-${groupId}-${numberInGroup}`
    assert.ok(point && stem.includes('（　）') && explanation, id)
    assert.equal(answers.length, 4, id)
    assert.equal(new Set(answers).size, 4, id)
    const [answerText, ...distractors] = answers
    const correctPosition = (index + Number(lesson)) % answers.length
    distractors.splice(correctPosition, 0, answerText)
    return {
      id,
      category,
      groupId,
      groupTitle,
      numberInGroup,
      stem,
      options: distractors.map((text, position) => ({ key: 'ABCD'[position], text })),
      answerKey: 'ABCD'[correctPosition],
      answerText,
      translation: '',
      explanation,
      grammarPoints: [point],
      tags: [groupTitle],
      source: { file, group: groupTitle, position: numberInGroup },
      status: 'ready',
      questionType: 'single',
      answerProvenance: 'generated',
      explanationSource: 'generated',
    }
  }),
)

const output = new URL(`../public/${category}-question-bank.json`, import.meta.url)
writeFileSync(output, JSON.stringify(questions, null, 2) + '\n')
console.log(`[${category}] 已生成 ${questions.length} 题`)

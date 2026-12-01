import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExamMarkdown } from './lib/parse-exam-markdown'

const category = 'japanese3-n3'
const sourceDir = join('data/raw', category)
const files = readdirSync(sourceDir)
  .filter((file) => /^\d{4}-\d{2}\.md$/.test(file))
  .sort()
const questions = files.flatMap((file) => {
  const text = readFileSync(join(sourceDir, file), 'utf8')
  const rows = parseExamMarkdown(text, { keepStemNewlines: true })
  const headers = [...text.matchAll(/^### 第(\d+)题$/gm)].map((match) => Number(match[1]))
  const exam = file.slice(0, -3)
  if (
    !headers.length ||
    new Set(headers).size !== headers.length ||
    rows.length !== headers.length
  ) {
    throw new Error(`${file} 题号重复、题目为空或解析遗漏`)
  }
  return rows.map(({ groupName, numberInGroup, stem, options, answerKey, answerText }) => {
    if (options.length !== 4 || options.find((opt) => opt.key === answerKey)?.text !== answerText) {
      throw new Error(`${file} 第${numberInGroup}题选项或答案不一致`)
    }
    return {
      id: `${category}-${exam}-q${numberInGroup}`,
      category,
      groupId: `${category}-${exam}`,
      groupTitle: groupName,
      numberInGroup,
      stem,
      options,
      answerKey,
      answerText,
      translation: '',
      explanation: '',
      grammarPoints: [],
      tags: [],
      source: { file, group: groupName, position: numberInGroup },
      answerProvenance: 'printed',
      status: 'ready',
    }
  })
})
if (!questions.length) throw new Error('没有可生成的 N3 题目')
writeFileSync(`public/${category}-question-bank.json`, JSON.stringify(questions, null, 2) + '\n')
console.log(`综合日语3 N3：${files.length} 个考期，${questions.length} 题`)

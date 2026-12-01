import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExamMarkdown } from './lib/parse-exam-markdown'

const category = 'japanese3-n3'
const sourceDir = join('data/raw', category)
const files = readdirSync(sourceDir)
  .filter((file) => /^\d{4}-\d{2}\.md$/.test(file))
  .sort()
const counts = [] as { file: string; questions: number; needsReview: number }[]
const questions = files.flatMap((file) => {
  const text = readFileSync(join(sourceDir, file), 'utf8')
  const rows = parseExamMarkdown(text, { keepStemNewlines: true })
  const headers = [...text.matchAll(/^### 第(\d+)题$/gm)].map((match) => Number(match[1]))
  const range = text.match(/^> 完形填空题号：(\d+)–(\d+)$/m)
  if (!range) throw new Error(`${file} 缺少完形填空题号范围`)
  const firstCloze = Number(range[1])
  const lastCloze = Number(range[2])
  if (firstCloze > lastCloze || !headers.includes(firstCloze) || !headers.includes(lastCloze)) {
    throw new Error(`${file} 完形填空题号范围与原题号不符`)
  }
  const exam = file.slice(0, -3)
  if (
    !headers.length ||
    new Set(headers).size !== headers.length ||
    rows.length !== headers.length
  ) {
    throw new Error(`${file} 题号重复、题目为空或解析遗漏`)
  }
  for (const [, asset] of text.matchAll(/!\[[^\]]*\]\(\.\/(n3\/[^)]+)\)/g)) {
    if (!asset.startsWith(`n3/${exam}/`) || !existsSync(join('public', asset))) {
      throw new Error(`${file} 原卷图片引用错误：${asset}`)
    }
  }
  const bank = rows.map(
    ({ groupName, numberInGroup, stem, options, answerKey, answerText, explanation }) => {
      if (
        options.length !== 4 ||
        options.find((opt) => opt.key === answerKey)?.text !== answerText.replace(/。$/, '')
      ) {
        throw new Error(`${file} 第${numberInGroup}题选项或答案不一致`)
      }
      const reviewNote = explanation.match(/^> 🤖 答案由 AI 推得：(.*)$/mu)?.[1]
      return {
        id: `${category}-${exam}-q${numberInGroup}`,
        category,
        groupId: `${category}-${exam}`,
        groupTitle: groupName,
        numberInGroup,
        stem: stem
          .replace(/(<p class="reading-prompt">.*?<\/p>)/g, '\n\n$1\n\n')
          .replace(
            /(?:^\[!\[.*?\]\(\.\/n3\/[^)]+\)\]\([^)]+\)(?:\n|$))+/gm,
            (pages) =>
              '\n<details><summary>查看原卷图页</summary>\n\n' + pages.trim() + '\n\n</details>\n',
          )
          .trim(),
        options,
        answerKey,
        answerText,
        translation: '',
        explanation: explanation.replace(/^\*\*正确答案[：:].*?\*\*\s*/u, '').trim(),
        grammarPoints: [],
        tags: [numberInGroup >= firstCloze && numberInGroup <= lastCloze ? '完形填空' : '阅读理解'],
        source: { file, group: groupName, position: numberInGroup },
        answerProvenance: reviewNote ? 'generated' : 'printed',
        status: reviewNote ? 'needs_review' : 'ready',
        ...(reviewNote ? { reviewNotes: [reviewNote] } : {}),
      }
    },
  )
  counts.push({
    file,
    questions: bank.length,
    needsReview: bank.filter((q) => q.status === 'needs_review').length,
  })
  return bank
})
if (!questions.length) throw new Error('没有可生成的 N3 题目')
writeFileSync(`public/${category}-question-bank.json`, JSON.stringify(questions, null, 2) + '\n')
writeFileSync(
  `data/processed/${category}-validation-report.json`,
  JSON.stringify({ questions: questions.length, exams: counts }, null, 2) + '\n',
)
console.log(`综合日语3 N3：${files.length} 个考期，${questions.length} 题`)

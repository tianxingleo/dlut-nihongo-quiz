import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseExamMarkdown } from './lib/parse-exam-markdown'

const category = 'japanese3-n3'
const sourceDir = join('data/raw', category)
const files = readdirSync(sourceDir)
  .filter((file) => /^\d{4}-\d{2}\.md$/.test(file))
  .sort()
const counts = [] as { file: string; questions: number; needsReview: number }[]
function formatStem(stem: string): string {
  const promptStart = stem.indexOf('<p class="reading-prompt">')
  if (promptStart < 0) return stem
  const material = stem.slice(0, promptStart).trim().split('\n')
  const isPassageImage = (line: string) => /^\[!\[(?:阅读|完形)原文（/.test(line)
  const images = material.filter(isPassageImage)
  const transcript = material
    .filter((line) => !isPassageImage(line))
    .join('\n')
    .trim()
  if (!images.length || !transcript) throw new Error('题目缺少文章截图或文字')
  const prompt = stem
    .slice(promptStart)
    .replace(
      /(?:^\[!\[.*?\]\(\.\/n3\/[^)]+\)\]\([^)]+\)(?:\n|$))+/gm,
      (pages) =>
        '\n<details><summary>查看整页原卷</summary>\n\n' + pages.trim() + '\n\n</details>\n',
    )
  return [
    ...images,
    '<details><summary>查看文章文字</summary>',
    transcript,
    '</details>',
    prompt.trim(),
  ].join('\n\n')
}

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
      const reason = explanation
        .replace(/^\*\*正确答案[：:].*?\*\*\s*/u, '')
        .replace(/^> 🤖 答案由 AI 推得：.*$/gmu, '')
        .trim()
      if (!reason) throw new Error(`${file} 第${numberInGroup}题缺少答案解析`)
      return {
        id: `${category}-${exam}-q${numberInGroup}`,
        category,
        groupId: `${category}-${exam}`,
        groupTitle: groupName,
        numberInGroup,
        stem: formatStem(stem),
        options,
        answerKey,
        answerText,
        translation: '',
        explanation: reason,
        grammarPoints: [],
        tags: [numberInGroup >= firstCloze && numberInGroup <= lastCloze ? '完形填空' : '阅读理解'],
        source: { file, group: groupName, position: numberInGroup },
        answerProvenance: reviewNote ? 'generated' : 'printed',
        status: reviewNote ? 'needs_review' : 'ready',
        ...(reviewNote ? { answerNote: reviewNote, reviewNotes: [reviewNote] } : {}),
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

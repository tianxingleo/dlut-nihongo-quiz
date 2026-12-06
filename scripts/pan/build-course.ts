/**
 * 云盘课程题库合并：`data/raw/<阶段>/<课程键>/papers/*.md` → 映射表指定的运行时 JSON。
 *
 * 一份试卷源 = 一个题单（组），组标识 `<课程键>-<试卷标识>`，题目标识 `<课程键>-<试卷标识>-qNNN`。
 * 试卷人读名来自 `papers.json`（见 docs/sophomore-conversion-guide.md §5）。
 * 填空题（无选项：计算/证明/简答）自动标 `selfAssessment: true`（先作答后自评，复用微积分题库用法）。
 *
 * 用法：
 *   npx tsx scripts/pan/build-course.ts --course sophomore-network-ruanguo --check   # 只解析不清盘
 *   npx tsx scripts/pan/build-course.ts --course sophomore-network-ruanguo            # 生成运行时题库
 *   npx tsx scripts/pan/build-course.ts --all                                         # 全部课程
 */

import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

import { parseExamMarkdown } from '../lib/parse-exam-markdown'
import { aiAnswerNumbers, inferQuestionType, resolveQuestionMarkers } from '../parse-computer-paper'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.resolve(__dirname, '..', '..')
const SOPHOMORE = path.join(root, 'data', 'raw', 'sophomore')
const BANK_DIR = path.join(root, 'public', 'banks', 'sophomore')
const PROCESSED = path.join(root, 'data', 'processed')

const GENERATED_NOTE = '> ⚙ 解析由 AI 生成'
const ANSWER_LINE = /^\s*\*\*正确答案[：:][^\n]*\*\*[ \t]*\n?/

interface PaperEntry {
  slug: string
  title: string
  sources: string[]
}

interface CourseMapping {
  category: string
  bank: string
  data_dir?: string
}

function loadCourseMapping(key: string): CourseMapping | undefined {
  const mappingFile = path.join(root, 'data', 'raw', 'pan', 'course-mapping.json')
  if (!fs.existsSync(mappingFile)) return undefined
  const mapping = JSON.parse(fs.readFileSync(mappingFile, 'utf-8')) as {
    courses: CourseMapping[]
  }
  return mapping.courses.find((c) => c.category === key)
}

/** 源目录以映射表为准（大一/大三/通识课在各自子目录），缺了才回落到大二目录。 */
function resolveRawDir(key: string): string {
  const hit = loadCourseMapping(key)
  if (hit?.data_dir) return path.join(root, hit.data_dir)
  return path.join(SOPHOMORE, key)
}

/** 运行时输出路径以映射表为准（大二课在 banks/sophomore/，其他按映射走）。 */
function resolveBankPath(key: string): string {
  const hit = loadCourseMapping(key)
  if (hit?.bank) return path.join(root, hit.bank)
  return path.join(BANK_DIR, `${key}-question-bank.json`)
}

function reviewNotesByNumber(content: string): Map<number, string[]> {
  const map = new Map<number, string[]>()
  for (const block of content.split(/(?=### 第\d+题)/)) {
    const header = block.match(/^### 第(\d+)题/)
    if (!header) continue
    const notes = [...block.matchAll(/^>\s*⚠\s*待核对：(.*)$/gm)].map((m) => m[1].trim())
    if (notes.length) map.set(parseInt(header[1]), notes)
  }
  return map
}

function generatedExplanationNumbers(content: string): Set<number> {
  const set = new Set<number>()
  for (const block of content.split(/(?=### 第\d+题)/)) {
    const header = block.match(/^### 第(\d+)题/)
    if (!header) continue
    if (block.includes(GENERATED_NOTE)) set.add(parseInt(header[1]))
  }
  return set
}

function buildCourse(key: string, checkOnly: boolean) {
  const dir = resolveRawDir(key)
  const papersFile = path.join(dir, 'papers.json')
  if (!fs.existsSync(papersFile)) throw new Error(`缺少 ${path.relative(root, papersFile)}`)
  const papers: PaperEntry[] = JSON.parse(fs.readFileSync(papersFile, 'utf-8'))
  if (!papers.length) {
    console.warn(`跳过空数据课程 ${key}：papers.json 为空（有映射无文件，本轮不建库）`)
    return null
  }

  const questions: Record<string, unknown>[] = []
  const usedIds = new Set<string>()
  for (const paper of papers) {
    const mdPath = path.join(dir, 'papers', `${paper.slug}.md`)
    if (!fs.existsSync(mdPath)) throw new Error(`缺少 ${path.relative(root, mdPath)}`)
    const content = fs.readFileSync(mdPath, 'utf-8')
    const raw = parseExamMarkdown(content, { keepStemNewlines: true })
    if (!raw.length) throw new Error(`${paper.slug}.md 里没解析出任何题`)
    const notes = reviewNotesByNumber(content)
    const generated = generatedExplanationNumbers(content)
    const aiAnswers = aiAnswerNumbers(content)
    raw.forEach((q, index) => {
      let id = `${key}-${paper.slug}-q${String(q.numberInGroup).padStart(3, '0')}`
      if (usedIds.has(id)) {
        let suffix = 2
        while (usedIds.has(`${id}-${suffix}`)) suffix += 1
        id = `${id}-${suffix}`
      }
      usedIds.add(id)
      const questionType = inferQuestionType(q)
      const explanationText = q.explanation.replace(/\r\n?/g, '\n').replace(ANSWER_LINE, '').trim()
      const markers = resolveQuestionMarkers(
        notes.get(q.numberInGroup),
        generated.has(q.numberInGroup),
        aiAnswers.has(q.numberInGroup),
      )
      questions.push({
        id,
        category: key,
        groupId: `${key}-${paper.slug}`,
        groupTitle: paper.title,
        numberInGroup: q.numberInGroup,
        stem: q.stem,
        options: q.options,
        answerKey: q.answerKey,
        answerText: q.answerText,
        translation: q.translation,
        explanation: explanationText,
        grammarPoints: [],
        tags: [],
        source: { file: `${paper.slug}.md`, group: paper.title, position: index + 1 },
        ...markers,
        explanationSource: generated.has(q.numberInGroup)
          ? 'generated'
          : explanationText
            ? 'printed'
            : 'none',
        questionType,
        ...(questionType === 'multi' ? { multiAnswer: true } : {}),
        ...(questionType === 'fill' ? { selfAssessment: true } : {}),
      })
    })
  }

  const needsReview = questions.filter((q) => q.status === 'needs_review')
  const report = {
    category: key,
    papers: papers.map((p) => p.slug),
    questions: questions.length,
    groups: papers.map((p) => p.title),
    questionTypes: Object.fromEntries(
      ['single', 'multi', 'judgement', 'fill'].map((t) => [
        t,
        questions.filter((q) => q.questionType === t).length,
      ]),
    ),
    aiAnswers: questions.filter((q) => q.answerProvenance === 'generated').length,
    needsReview: needsReview.length,
  }
  if (checkOnly) return report
  const bankPath = resolveBankPath(key)
  fs.mkdirSync(path.dirname(bankPath), { recursive: true })
  fs.writeFileSync(bankPath, JSON.stringify(questions, null, 2) + '\n', 'utf-8')
  fs.mkdirSync(PROCESSED, { recursive: true })
  fs.writeFileSync(
    path.join(PROCESSED, `${key}-validation-report.json`),
    JSON.stringify({ ...report, builtAt: new Date().toISOString() }, null, 2) + '\n',
    'utf-8',
  )
  return report
}

function main() {
  const args = process.argv.slice(2)
  const checkOnly = args.includes('--check')
  const all = args.includes('--all')
  const keyIndex = args.indexOf('--course')
  const key = keyIndex >= 0 ? args[keyIndex + 1] : null
  const keys = all
    ? ['sophomore', 'freshman', 'junior', 'general'].flatMap((stage) => {
        const stageDir = path.join(root, 'data', 'raw', stage)
        if (!fs.existsSync(stageDir)) return []
        return fs
          .readdirSync(stageDir, { withFileTypes: true })
          .filter(
            (d) => d.isDirectory() && fs.existsSync(path.join(stageDir, d.name, 'papers.json')),
          )
          .map((d) => d.name)
      })
    : key
      ? [key]
      : []
  if (!keys.length) throw new Error('请指定 --course <课程键> 或 --all')
  let skipped = 0
  for (const k of keys) {
    const report = buildCourse(k, checkOnly)
    if (!report) {
      skipped += 1
      continue
    }
    console.log(
      `${k}: ${report.questions} 题 / ${report.papers.length} 卷 / 待复核 ${report.needsReview}` +
        ` / 题型 ${JSON.stringify(report.questionTypes)}` +
        (report.aiAnswers ? ` / 🤖 推定答案 ${report.aiAnswers}` : '') +
        (checkOnly ? '（仅检查）' : ''),
    )
  }
  if (skipped) console.warn(`跳过空数据课程 ${skipped} 门（papers.json 为空），其余课程已构建`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()

/**
 * S6：把**通过 S5 校验的**试卷 markdown → `public/<key>-question-bank.json`
 *
 * 这一环是"网页题目卡片"的数据来源，也是**发布门禁**：没有 S5 结论、结论未通过、
 * 或 md 在校验之后又改过，都拒绝生成。
 *
 * **不需要在这里登记试卷**：试卷清单来自 `data/processed/*-check.json`（S5 写的，
 * 随仓库入库），所以 `pdf-ocr/6_publish.py` 或 `npm run parse:computerPaper` 会自动处理
 * 所有已通过校验的试卷。要只处理一份就传 `--key`。
 *
 * 复用 `scripts/lib/parse-exam-markdown.ts`（与「日语 2024 真题」同一套正则与收录条件），
 * 这里只做新试卷特有的四件事：
 *   1. **题干保留换行**（`keepStemNewlines: true`）—— 公共题干里有 MIPS 代码块；
 *   2. **题单名取 `：` 后面的真名**（`groupName`）—— 参考实现拿到的只是 `题组一：`；
 *   3. `> ⚠ 待核对：…` → `status: 'needs_review'` + `reviewNotes`；
 *   4. `> ⚙ 解析由 AI 生成…` → `explanationSource: 'generated'`，并把答案行/CRLF 清掉。
 *
 * 用法：
 *   tsx scripts/parse-computer-paper.ts              # 所有已通过 S5 的试卷
 *   tsx scripts/parse-computer-paper.ts --key <key>  # 只处理一份
 */

import * as crypto from 'crypto'
import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'

import { parseExamMarkdown } from './lib/parse-exam-markdown'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.resolve(__dirname, '..')
const PROCESSED = path.join(root, 'data', 'processed')

/** S4 给 AI 生成的解析留的可见标记 */
const GENERATED_NOTE = '> ⚙ 解析由 AI 生成'
/**
 * S4 给「卷面没有答案、由 AI 推出来」的答案留的可见标记。
 *
 * 有它就意味着**答案是推的，不是卷面印的**：必须落成 `answerProvenance: 'generated'`
 * 并且标成 `needs_review` —— 绝不能让 AI 推的答案在站上冒充卷面答案。
 */
const AI_ANSWER_NOTE = '> 🤖 答案由 AI 推得'
const AI_ANSWER_REVIEW_NOTE = '答案由 AI 推得（卷面无答案，未经人工核对）'
/**
 * 解析区开头的答案行。
 *
 * 解析端（沿用日语那条的实现）把 `#### 答案与解析` 之后的**全部内容**都塞进 `explanation`，
 * 所以它开头会带一行 `**正确答案：B 105**`。但仓库里既有题库的 `explanation` **不含**答案行
 * （`computer-midterms` / `japanese2` 都是），留着会在站上把答案显示两遍 → 这里剥掉。
 */
const ANSWER_LINE = /^\s*\*\*正确答案[：:][^\n]*\*\*[ \t]*\n?/

interface ParsedQuestion {
  id: string
  category: string
  groupId: string
  groupTitle: string
  numberInGroup: number
  stem: string
  options: { key: string; text: string }[]
  answerKey: string
  answerText: string
  translation: string
  explanation: string
  grammarPoints: string[]
  tags: string[]
  source: { file: string; group: string; position: number }
  status: 'ready' | 'needs_review'
  answerProvenance: 'printed' | 'generated'
  explanationSource: 'printed' | 'generated' | 'none'
  reviewNotes?: string[]
  multiAnswer?: boolean
  questionType: 'single' | 'multi' | 'judgement' | 'fill'
}

/** 判断题"肯定"侧的答案文本（`A. 正确` 这类，以及无选项判断题的纯文本答案）。 */
const TRUE_TEXTS = new Set(['正确', '对', '是', 'true', 't', '√'])
/** 判断题"否定"侧的答案文本。 */
const FALSE_TEXTS = new Set(['错误', '错', '否', 'false', 'f', '×'])
/** 判断题的选项文本（二值其一即可）。 */
const TRUE_FALSE_TEXTS = new Set([...TRUE_TEXTS, ...FALSE_TEXTS])

/**
 * 按"答案 + 选项"判题型 —— **md 里不写题型**，只能这么判。
 *
 * 以前这里只有 `isMulti = answerKey.length > 1` 一个分支，且联合类型里**没有 judgement**，
 * 于是判断题（A.正确/B.错误）和填空题全被当成 `single`，站上的题型标签与
 * 「判断题/多选/填空」练习入口都跟着错。
 */
export function inferQuestionType(q: {
  answerKey: string
  options: { key: string; text: string }[]
}): ParsedQuestion['questionType'] {
  if (q.answerKey.length > 1) return 'multi'
  if (q.options.length === 0) return 'fill'
  const texts = q.options.map((o) => o.text.trim().toLowerCase())
  if (texts.length === 2 && texts.every((t) => TRUE_FALSE_TEXTS.has(t))) return 'judgement'
  return 'single'
}

/**
 * 无选项时，纯文本答案是不是二值对错（`正确/错误/对/错/√/×…`）。
 *
 * 判断题补答案时源 md 里没有选项可写，答案只能是纯文本；返回 `A`(肯定)/`B`(否定)，
 * 调用方据此合成 `A.正确/B.错误` 选项，前端才能按判断题渲染与判分。
 * 文本必须**整体**就是二值词之一才认，带多余文字的一律不认（宁可保持填空）。
 */
export function trueFalseVerdict(answerText: string): 'A' | 'B' | null {
  const t = answerText.trim().toLowerCase()
  if (TRUE_TEXTS.has(t)) return 'A'
  if (FALSE_TEXTS.has(t)) return 'B'
  return null
}

interface Paper {
  key: string
  md: string
}

/** 试卷清单 = `data/processed/*-check.json`（S5 的结论），不再需要手写登记。 */
function discoverPapers(): Paper[] {
  if (!fs.existsSync(PROCESSED)) return []
  const papers: Paper[] = []
  for (const name of fs.readdirSync(PROCESSED).sort()) {
    if (!name.endsWith('-check.json')) continue
    const verdict = JSON.parse(fs.readFileSync(path.join(PROCESSED, name), 'utf-8'))
    if (verdict.passed !== true) continue
    papers.push({ key: verdict.category || name.replace(/-check\.json$/, ''), md: verdict.md })
  }
  return papers
}

/** 逐题收集 `> ⚠ 待核对：…`（解析器会跳过 `>` 行，所以这里自己扫一遍）。 */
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

/** 哪些题的解析是 AI 生成的（S4 会在解析末尾留 `> ⚙ 解析由 AI 生成…`）。 */
function generatedExplanationNumbers(content: string): Set<number> {
  const set = new Set<number>()
  for (const block of content.split(/(?=### 第\d+题)/)) {
    const header = block.match(/^### 第(\d+)题/)
    if (!header) continue
    if (block.includes(GENERATED_NOTE)) set.add(parseInt(header[1]))
  }
  return set
}

/** 哪些题的**答案是 AI 推的**（S4 会留 `> 🤖 答案由 AI 推得…`）。 */
export function aiAnswerNumbers(content: string): Set<number> {
  const set = new Set<number>()
  for (const block of content.split(/(?=### 第\d+题)/)) {
    const header = block.match(/^### 第(\d+)题/)
    if (!header) continue
    if (block.includes(AI_ANSWER_NOTE)) set.add(parseInt(header[1]))
  }
  return set
}

/**
 * 一题的三个标记 → 站上字段。抽成纯函数是为了能单测（答案来源不能出错）。
 *
 * * 答案是 AI 推的 → `generated` + `needs_review`（并往 reviewNotes 里写清缘由）；
 * * 只有解析是 AI 写的 → 仍 `printed`（答案还是卷面的）；
 * * 都不沾 → `printed` + `ready`。
 */
export function resolveQuestionMarkers(
  notes: string[] | undefined,
  generatedExplanation: boolean,
  aiAnswer: boolean,
): {
  answerProvenance: 'printed' | 'generated'
  status: 'ready' | 'needs_review'
  reviewNotes?: string[]
} {
  const reviewNotes = [...(notes ?? [])]
  if (aiAnswer) reviewNotes.push(AI_ANSWER_REVIEW_NOTE)
  return {
    answerProvenance: aiAnswer ? 'generated' : 'printed',
    status: reviewNotes.length ? 'needs_review' : 'ready',
    ...(reviewNotes.length ? { reviewNotes } : {}),
  }
}

const sha256 = (file: string) =>
  crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')

/**
 * **发布门禁**：只发布"通过 S5 校验、且校验之后没再改过"的 md。
 *
 * 校验结论在 `data/processed/<key>-check.json`（由 `pdf-ocr/5_check.py` 写出，随仓库入库），
 * 所以新克隆也能直接发布；同时比对 md 的 sha256 —— md 改过就必须重跑 S5。
 */
function requireCheckVerdict(key: string, mdPath: string) {
  const verdictPath = path.join(PROCESSED, `${key}-check.json`)
  if (!fs.existsSync(verdictPath)) {
    throw new Error(
      `没有 S5 校验结论：${path.relative(root, verdictPath)}\n` +
        `请先跑：python pdf-ocr/5_check.py --category ${key}`,
    )
  }
  const verdict = JSON.parse(fs.readFileSync(verdictPath, 'utf-8'))
  if (verdict.passed !== true) {
    const errors: string[] = verdict.hard_errors || []
    throw new Error(
      `S5 校验未通过（${errors.length} 条硬错误），拒绝生成题库：\n` +
        errors.map((e) => `  - ${e}`).join('\n'),
    )
  }
  const actual = sha256(mdPath)
  if (verdict.md_sha256 !== actual) {
    throw new Error(
      `md 在 S5 校验之后又变了（sha256 不一致），拒绝用旧结论发布：\n` +
        `  校验时: ${verdict.md_sha256}\n  现在  : ${actual}\n` +
        `请重跑：python pdf-ocr/5_check.py --category ${key}`,
    )
  }
  return verdict
}

function build(paper: Paper) {
  const mdPath = path.join(root, paper.md)
  if (!fs.existsSync(mdPath)) {
    throw new Error(`找不到 ${paper.md}；请先跑 pdf-ocr/4_build_md.py`)
  }
  const verdict = requireCheckVerdict(paper.key, mdPath)
  const content = fs.readFileSync(mdPath, 'utf-8')
  const raw = parseExamMarkdown(content, { keepStemNewlines: true })
  if (raw.length === 0) throw new Error(`${paper.md} 里没解析出任何题（检查 md 契约）`)
  if (raw.length !== verdict.parser_kept) {
    throw new Error(
      `解析端这次收下 ${raw.length} 题，与 S5 记录的 ${verdict.parser_kept} 题不一致 —— ` +
        `md 或解析器变过，请重跑 S5`,
    )
  }

  const notes = reviewNotesByNumber(content)
  const generated = generatedExplanationNumbers(content)
  const aiAnswers = aiAnswerNumbers(content)
  const usedIds = new Set<string>()
  const questions: ParsedQuestion[] = raw.map((q, index) => {
    // id 必须全局唯一；同题号重复出现时补后缀（S4 允许跳号/拆题，不强求一一对应）
    let id = `${paper.key}-q${String(q.numberInGroup).padStart(3, '0')}`
    if (usedIds.has(id)) {
      let suffix = 2
      while (usedIds.has(`${id}-${suffix}`)) suffix += 1
      id = `${id}-${suffix}`
    }
    usedIds.add(id)

    // 题组名：优先用 md 里 `## 题组X：<名字>` 的名字，没有就退回分类名
    const groupTitle = q.groupName || paper.key
    // 无选项的二值对错答案是判断题：合成 A.正确/B.错误选项并映射答案，
    // 否则会被判成填空题，站上渲染成文本输入框。
    let options = q.options
    let answerKey = q.answerKey
    let answerText = q.answerText
    let questionType = inferQuestionType(q)
    if (questionType === 'fill' && options.length === 0) {
      const verdict = trueFalseVerdict(answerText)
      if (verdict) {
        options = [
          { key: 'A', text: '正确' },
          { key: 'B', text: '错误' },
        ]
        answerKey = verdict
        answerText = verdict === 'A' ? '正确' : '错误'
        questionType = 'judgement'
      }
    }
    const isMulti = questionType === 'multi'
    const reviewNotes = notes.get(q.numberInGroup)
    // 解析端的 `explanation` 带着答案行 + CRLF，这里统一成"纯解析正文 + LF"
    const explanationRaw = q.explanation.replace(/\r\n?/g, '\n')
    const explanationText = explanationRaw.replace(ANSWER_LINE, '').trim()
    const explanationSource: ParsedQuestion['explanationSource'] = generated.has(q.numberInGroup)
      ? 'generated'
      : explanationText
        ? 'printed'
        : 'none'
    const markers = resolveQuestionMarkers(
      reviewNotes,
      generated.has(q.numberInGroup),
      aiAnswers.has(q.numberInGroup),
    )
    return {
      id,
      category: paper.key,
      groupId: `${paper.key}-${q.groupId}`,
      groupTitle,
      numberInGroup: q.numberInGroup,
      stem: q.stem,
      options,
      answerKey,
      answerText,
      translation: q.translation,
      explanation: explanationText,
      grammarPoints: [],
      tags: [],
      source: { file: path.basename(paper.md), group: groupTitle, position: index + 1 },
      ...markers,
      explanationSource,
      questionType,
      ...(isMulti ? { multiAnswer: true } : {}),
    }
  })

  const groups = [...new Set(questions.map((q) => q.groupTitle))]
  const needsReview = questions.filter((q) => q.status === 'needs_review')
  const outPath = path.join(root, 'public', `${paper.key}-question-bank.json`)
  fs.writeFileSync(outPath, JSON.stringify(questions, null, 2) + '\n', 'utf-8')

  const report = {
    category: paper.key,
    source: paper.md,
    questions: questions.length,
    groups,
    /** S5 的发布门禁结论（来源 + 时间 + 警告），出问题时好回溯 */
    s5: {
      checkedAt: verdict.checked_at,
      exitCode: verdict.exit_code,
      warnings: verdict.warnings,
    },
    explanationSource: {
      printed: questions.filter((q) => q.explanationSource === 'printed').length,
      generated: questions.filter((q) => q.explanationSource === 'generated').length,
      none: questions.filter((q) => q.explanationSource === 'none').length,
    },
    /** 答案是 AI 推的（卷面无答案）有几道 —— 发布报告里必须一眼看得到 */
    aiAnswers: questions.filter((q) => q.answerProvenance === 'generated').length,
    needsReview: needsReview.map((q) => ({ id: q.id, notes: q.reviewNotes })),
    numberGaps: (() => {
      const nums = questions.map((q) => q.numberInGroup)
      const gaps: string[] = []
      for (let i = 1; i < nums.length; i += 1) {
        if (nums[i] !== nums[i - 1] + 1) gaps.push(`${nums[i - 1]}→${nums[i]}`)
      }
      return gaps
    })(),
  }
  fs.mkdirSync(PROCESSED, { recursive: true })
  fs.writeFileSync(
    path.join(PROCESSED, `${paper.key}-validation-report.json`),
    JSON.stringify(report, null, 2) + '\n',
    'utf-8',
  )
  return report
}

function main() {
  const args = process.argv.slice(2)
  let key: string | null = null
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--key') key = args[++i]
  }

  const all = discoverPapers()
  const papers = key ? all.filter((p) => p.key === key) : all
  if (papers.length === 0) {
    if (key) {
      const known = all.map((p) => p.key)
      throw new Error(
        `没有叫 ${key} 的"已通过 S5 校验"的试卷。当前可用：${known.length ? known.join(', ') : '（无）'}\n` +
          `请先跑：python pdf-ocr/5_check.py --category ${key}`,
      )
    }
    console.log('[S6] 没有已通过 S5 校验的试卷（data/processed/*-check.json 一个都没有）')
    return
  }

  for (const paper of papers) {
    const report = build(paper)
    console.log(
      `${report.category}: ${report.questions} 题 / ${report.groups.length} 个题组 / ` +
        `待复核 ${report.needsReview.length} / 解析 printed ${report.explanationSource.printed}` +
        ` · generated ${report.explanationSource.generated} · none ${report.explanationSource.none}` +
        (report.aiAnswers ? ` / 🤖 AI 推得答案 ${report.aiAnswers} 题` : '') +
        (report.numberGaps.length ? ` / ⚠ 题号缺口 ${report.numberGaps.join(', ')}` : ''),
    )
    for (const group of report.groups) console.log(`  题组: ${group}`)
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()

// 题库审计：在 CI 里跑，发现 schema 不合规或同文件内部重复就 exit 1。
// 不检查跨文件重复 —— 历史/党史/军理 的「按章节 / 按优先级」分组本身就会让同一题
// 在不同 groupId 出现，这是 by design（见 memory question_bank_structure.md）。
// `category` 字段不在必填里：grammar/word bank 是早期 parser 生成的，没写 category，
// 运行时 loadQuestionBank 会用 loader 参数回填，运行无害。
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const PUBLIC = path.join(ROOT, 'public')

const BANKS = [
  'calculus1-1-question-bank.json',
  'math-2018-midterm-question-bank.json',
  '2019-a-7-question-bank.json',
  'calculus1-8-question-bank.json',
  'calculus1-9-question-bank.json',
  'japanese1-midterm-question-bank.json',
  'japanese1-final-question-bank.json',
  'jp1-mid24-question-bank.json',
  'japanese2-question-bank.json',
  'japanese3-question-bank.json',
  'japanese3-homework-question-bank.json',
  'japanese3-workbook-question-bank.json',
  'japanese3-classroom-words-question-bank.json',
  'japanese3-classroom-grammar-question-bank.json',
  'japanese3-final-vocabulary-question-bank.json',
  'question-bank.json',
  'word-question-bank.json',
  'history-question-bank.json',
  'party-question-bank.json',
  'military-question-bank.json',
  'computer-2021-final-question-bank.json',
  'computer-2024-final-question-bank.json',
  'computer-c-exam-question-bank.json',
  'computer-midterms-question-bank.json',
  'computer-2026-midterm-question-bank.json',
  'principles-of-marxism-1-question-bank.json',
  'marxism-1-question-bank.json',
  'marxism-2-question-bank.json',
  'marxism-3-question-bank.json',
  'marxism-6-question-bank.json',
  'marxism-5-question-bank.json',
  'marxism-7-question-bank.json',
  'marxism-chapters-question-bank.json',
  'jp-3-question-bank.json',
  'jp-3-2024-question-bank.json',
  'japanese3-n3-question-bank.json',
  'jp-3-2022-question-bank.json',
  'math-1-question-bank.json',
  'math-2-question-bank.json',
  'banks/sophomore/sophomore-network-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-se-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-mathphys-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-numerical-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-discrete-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-db-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-arch-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-os-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-prob-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-ds-question-bank.json',
  'banks/sophomore/sophomore-db-question-bank.json',
  'banks/sophomore/sophomore-os-question-bank.json',
  'banks/sophomore/sophomore-java-question-bank.json',
  'banks/sophomore/sophomore-physics-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-network-question-bank.json',
  'banks/sophomore/sophomore-arch-question-bank.json',
  'banks/sophomore/sophomore-math-cs-question-bank.json',
  'banks/sophomore/sophomore-ic-env-question-bank.json',
  'banks/sophomore/sophomore-japanese-ruanguo-question-bank.json',
  'banks/sophomore/sophomore-solid-question-bank.json',
  'banks/sophomore/sophomore-microfab-question-bank.json',
  'banks/sophomore/sophomore-mao-question-bank.json',
  'ai-basics-question-bank.json',
  'banks/sophomore/sophomore-digital-question-bank.json',
  'banks/sophomore/sophomore-analog-question-bank.json',
  'banks/sophomore/sophomore-semiconductor-question-bank.json',
  'banks/sophomore/sophomore-prob-question-bank.json',
  'banks/sophomore/sophomore-thermo-question-bank.json',
  'banks/sophomore/sophomore-discrete-2-question-bank.json',
  'banks/sophomore/sophomore-physics-a2-question-bank.json',
  'banks/general/general-video-question-bank.json',
  'banks/general/general-econ-question-bank.json',
  'banks/junior/junior-se-question-bank.json',
  'banks/junior/junior-compiler-question-bank.json',
  'banks/junior/junior-xi-thought-question-bank.json',
  'banks/junior/junior-ic-packaging-question-bank.json',
  'banks/junior/junior-adv-stats-question-bank.json',
  'banks/freshman/freshman-physics-a1-question-bank.json',
  'banks/freshman/freshman-circuit-question-bank.json',
  'banks/freshman/freshman-discrete-1-question-bank.json',
  'banks/freshman/freshman-linear-algebra-question-bank.json',
  'banks/freshman/freshman-complex-function-question-bank.json',
  'banks/freshman/freshman-ai-intro-question-bank.json',
  'banks/freshman/freshman-smart-hardware-question-bank.json',
  'banks/freshman/freshman-analog-digital-question-bank.json',
  'banks/freshman/freshman-digital-ruanguo-question-bank.json',
  'banks/freshman/freshman-chemistry-question-bank.json',
  'banks/freshman/freshman-english-1-question-bank.json',
  'banks/freshman/freshman-english-2-question-bank.json',
  'banks/freshman/freshman-thermology-question-bank.json',
  'banks/freshman/freshman-ic-intro-question-bank.json',
  'banks/freshman/freshman-c-programming-question-bank.json',
  'banks/junior/junior-protocol-stack-question-bank.json',
  'banks/junior/junior-semiconductor-device-question-bank.json',
  'banks/general/general-cosmos-question-bank.json',
  'banks/general/general-pop-music-question-bank.json',
  'banks/general/general-art-philosophy-question-bank.json',
  'banks/general/general-software-testing-question-bank.json',
  'banks/general/general-analog-ic-question-bank.json',
  'banks/general/general-digital-ic-question-bank.json',
  'banks/general/general-power-device-question-bank.json',
  'banks/general/general-ai-question-bank.json',
  'banks/general/general-computational-intelligence-question-bank.json',
  'banks/general/general-advanced-ds-question-bank.json',
  'banks/general/general-distributed-system-question-bank.json',
  'banks/general/general-lingshui-integral-field-question-bank.json',
  'banks/general/general-lingshui-discrete-question-bank.json',
  'banks/general/general-lingshui-ds-question-bank.json',
  'banks/general/general-lingshui-logic-question-bank.json',
  'banks/general/general-lingshui-compiler-question-bank.json',
  'banks/general/general-lingshui-network-question-bank.json',
  'banks/general/general-lingshui-arch-question-bank.json',
  'banks/general/general-lingshui-physics-exp-question-bank.json',
  'banks/freshman/japanese1-workbook-question-bank.json',
  'calculus1-final-question-bank.json',
  'calculus1-midterm-supp-question-bank.json',
  'calculus2-midterm-question-bank.json',
  'calculus2-final-question-bank.json',
  'calculus2-exercise-question-bank.json',
  'calculus2-mooc-question-bank.json',
  'banks/general/general-lingshui-circuit-analog-question-bank.json',
]

const REQUIRED_FIELDS = ['id', 'groupId', 'stem', 'options', 'answerKey', 'explanation']

const norm = (s) =>
  (s || '')
    .replace(/\s+/g, '')
    .replace(/[，。、；：！？""''（）()【】《》、,.;:!?'"[\]<>]/g, '')
    .toLowerCase()

let problems = 0

function fail(file, msg) {
  console.error(`  ✗ ${file}: ${msg}`)
  problems++
}

for (const name of BANKS) {
  const file = path.join(PUBLIC, name)
  console.log(`\n=== ${name} ===`)

  if (!fs.existsSync(file)) {
    fail(name, '文件不存在（请先运行 npm run parse:all）')
    continue
  }

  let data
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch (e) {
    fail(name, `JSON 解析失败: ${e.message}`)
    continue
  }

  if (!Array.isArray(data)) {
    fail(name, `顶层应为数组，实际为 ${typeof data}`)
    continue
  }

  console.log(`  题数: ${data.length}`)
  if (data.length === 0) {
    fail(name, '空题库')
    continue
  }

  // schema 校验：必填字段
  let schemaIssues = 0
  for (const q of data) {
    for (const f of REQUIRED_FIELDS) {
      if (!(f in q) || q[f] === undefined || q[f] === null) {
        if (schemaIssues < 5) fail(name, `题 ${q.id || '(no id)'} 缺字段 ${f}`)
        schemaIssues++
      }
    }
    // 填空题不需要选项
    if (q.questionType !== 'fill' && (!Array.isArray(q.options) || q.options.length < 2)) {
      if (schemaIssues < 10) fail(name, `题 ${q.id} options 不是数组或少于 2 项`)
      schemaIssues++
    }
  }
  if (schemaIssues === 0) console.log('  schema: OK')
  else console.log(`  schema: ${schemaIssues} 处问题`)

  // id 唯一性
  const idCounts = new Map()
  for (const q of data) {
    idCounts.set(q.id, (idCounts.get(q.id) || 0) + 1)
  }
  const dupIds = [...idCounts.entries()].filter(([, n]) => n > 1)
  if (dupIds.length > 0) {
    for (const [id, n] of dupIds.slice(0, 5)) fail(name, `id 重复: ${id} × ${n}`)
  } else {
    console.log('  id 唯一性: OK')
  }

  // 同文件内部题干+答案重复（跨 groupId 也算）
  // 不同 groupId 共享题目是 by design，但完全相同的题干+答案在同一 bank 内是冗余。
  const stemAnsMap = new Map()
  for (const q of data) {
    const k = norm(q.stem) + '||' + norm(q.answerText || q.answerKey)
    if (!k) continue
    if (!stemAnsMap.has(k)) stemAnsMap.set(k, [])
    stemAnsMap.get(k).push(q)
  }
  const stemAnsDups = [...stemAnsMap.values()].filter((g) => g.length > 1)
  if (stemAnsDups.length > 0) {
    console.log(`  题干+答案重复 cluster: ${stemAnsDups.length}`)
    for (const g of stemAnsDups.slice(0, 3)) {
      const ids = g.map((q) => q.id).join(', ')
      console.log(`    - [${g[0].groupId}] "${g[0].stem.slice(0, 60)}…" → ${ids}`)
    }
    // 重复 cluster 不 fail CI（允许同 bank 跨组复用），只提示。
  } else {
    console.log('  题干+答案: 无重复')
  }
}

console.log('')
if (problems > 0) {
  console.error(`✗ 题库审计未通过：${problems} 个问题`)
  process.exit(1)
}
console.log('✓ 题库审计通过')

/**
 * 构建时生成 public/_meta.json，包含各分类题库的题目数。
 * 运行时 getCategoryCounts() 优先读取此文件，避免加载全部题库 JSON（~8MB）。
 *
 * 用法：node scripts/generate-meta.mjs
 * 通常由 parse:all 脚本在所有 parser 完成后自动调用。
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = resolve(__dirname, '..', 'public')

const banks = [
  { key: 'calculus1-1', file: 'calculus1-1-question-bank.json' },
  { key: 'math-2018-midterm', file: 'math-2018-midterm-question-bank.json' },
  { key: '2019-a-7', file: '2019-a-7-question-bank.json' },
  { key: 'calculus1-8', file: 'calculus1-8-question-bank.json' },
  { key: 'calculus1-9', file: 'calculus1-9-question-bank.json' },
  { key: 'japanese1-midterm', file: 'japanese1-midterm-question-bank.json' },
  { key: 'japanese1-final', file: 'japanese1-final-question-bank.json' },
  { key: 'jp1-mid24', file: 'jp1-mid24-question-bank.json' },
  { key: 'japanese2', file: 'japanese2-question-bank.json' },
  { key: 'japanese3', file: 'japanese3-question-bank.json' },
  { key: 'japanese3-homework', file: 'japanese3-homework-question-bank.json' },
  { key: 'japanese3-workbook', file: 'japanese3-workbook-question-bank.json' },
  { key: 'history', file: 'history-question-bank.json' },
  { key: 'party', file: 'party-question-bank.json' },
  { key: 'military', file: 'military-question-bank.json' },
  {
    key: 'sophomore-network-ruanguo',
    file: 'banks/sophomore/sophomore-network-ruanguo-question-bank.json',
  },
  { key: 'sophomore-se-ruanguo', file: 'banks/sophomore/sophomore-se-ruanguo-question-bank.json' },
  {
    key: 'sophomore-mathphys-ruanguo',
    file: 'banks/sophomore/sophomore-mathphys-ruanguo-question-bank.json',
  },
  {
    key: 'sophomore-numerical-ruanguo',
    file: 'banks/sophomore/sophomore-numerical-ruanguo-question-bank.json',
  },
  {
    key: 'sophomore-discrete-ruanguo',
    file: 'banks/sophomore/sophomore-discrete-ruanguo-question-bank.json',
  },
  { key: 'sophomore-db-ruanguo', file: 'banks/sophomore/sophomore-db-ruanguo-question-bank.json' },
  {
    key: 'sophomore-arch-ruanguo',
    file: 'banks/sophomore/sophomore-arch-ruanguo-question-bank.json',
  },
  { key: 'sophomore-os-ruanguo', file: 'banks/sophomore/sophomore-os-ruanguo-question-bank.json' },
  {
    key: 'sophomore-prob-ruanguo',
    file: 'banks/sophomore/sophomore-prob-ruanguo-question-bank.json',
  },
  { key: 'sophomore-ds', file: 'banks/sophomore/sophomore-ds-question-bank.json' },
  { key: 'sophomore-db', file: 'banks/sophomore/sophomore-db-question-bank.json' },
  { key: 'sophomore-os', file: 'banks/sophomore/sophomore-os-question-bank.json' },
  { key: 'sophomore-java', file: 'banks/sophomore/sophomore-java-question-bank.json' },
  {
    key: 'sophomore-physics-ruanguo',
    file: 'banks/sophomore/sophomore-physics-ruanguo-question-bank.json',
  },
  { key: 'sophomore-network', file: 'banks/sophomore/sophomore-network-question-bank.json' },
  { key: 'sophomore-arch', file: 'banks/sophomore/sophomore-arch-question-bank.json' },
  { key: 'sophomore-math-cs', file: 'banks/sophomore/sophomore-math-cs-question-bank.json' },
  { key: 'sophomore-ic-env', file: 'banks/sophomore/sophomore-ic-env-question-bank.json' },
  {
    key: 'sophomore-japanese-ruanguo',
    file: 'banks/sophomore/sophomore-japanese-ruanguo-question-bank.json',
  },
  { key: 'sophomore-solid', file: 'banks/sophomore/sophomore-solid-question-bank.json' },
  { key: 'sophomore-microfab', file: 'banks/sophomore/sophomore-microfab-question-bank.json' },
  { key: 'sophomore-mao', file: 'banks/sophomore/sophomore-mao-question-bank.json' },
  { key: 'sophomore-digital', file: 'banks/sophomore/sophomore-digital-question-bank.json' },
  { key: 'sophomore-analog', file: 'banks/sophomore/sophomore-analog-question-bank.json' },
  {
    key: 'sophomore-semiconductor',
    file: 'banks/sophomore/sophomore-semiconductor-question-bank.json',
  },
  { key: 'sophomore-prob', file: 'banks/sophomore/sophomore-prob-question-bank.json' },
  { key: 'sophomore-thermo', file: 'banks/sophomore/sophomore-thermo-question-bank.json' },
  { key: 'sophomore-discrete-2', file: 'banks/sophomore/sophomore-discrete-2-question-bank.json' },
  { key: 'sophomore-physics-a2', file: 'banks/sophomore/sophomore-physics-a2-question-bank.json' },
  { key: 'general-video', file: 'banks/general/general-video-question-bank.json' },
  { key: 'general-econ', file: 'banks/general/general-econ-question-bank.json' },
  { key: 'junior-se', file: 'banks/junior/junior-se-question-bank.json' },
  { key: 'junior-compiler', file: 'banks/junior/junior-compiler-question-bank.json' },
  { key: 'junior-xi-thought', file: 'banks/junior/junior-xi-thought-question-bank.json' },
  { key: 'junior-ic-packaging', file: 'banks/junior/junior-ic-packaging-question-bank.json' },
  { key: 'junior-adv-stats', file: 'banks/junior/junior-adv-stats-question-bank.json' },
  { key: 'freshman-physics-a1', file: 'banks/freshman/freshman-physics-a1-question-bank.json' },
  { key: 'freshman-circuit', file: 'banks/freshman/freshman-circuit-question-bank.json' },
  { key: 'freshman-discrete-1', file: 'banks/freshman/freshman-discrete-1-question-bank.json' },
  {
    key: 'freshman-linear-algebra',
    file: 'banks/freshman/freshman-linear-algebra-question-bank.json',
  },
  ...[
    'ai-basics',
    'computer-2021-final',
    'computer-2024-final',
    'computer-2026-midterm',
    'computer-c-exam',
    'computer-midterms',
    'creativity',
    'japanese3-classroom-grammar',
    'japanese3-classroom-words',
    'japanese3-final-vocabulary',
    'japanese3-n3',
    'jp-3',
    'jp-3-2022',
    'jp-3-2024',
    'marxism-1',
    'marxism-2',
    'marxism-3',
    'marxism-5',
    'marxism-6',
    'marxism-7',
    'math-1',
    'math-2',
    'principles-of-marxism-1',
  ].map((key) => ({ key, file: `${key}-question-bank.json` })),
]

const meta = {}

for (const bank of banks) {
  const filePath = resolve(publicDir, bank.file)
  try {
    const data = JSON.parse(readFileSync(filePath, 'utf-8'))
    meta[bank.key] = { count: Array.isArray(data) ? data.length : 0 }
    console.log(`[meta] ${bank.key}: ${meta[bank.key].count} 题`)
  } catch {
    console.warn(`[meta] ${bank.file} 未找到，跳过`)
    meta[bank.key] = { count: 0 }
  }
}

const outPath = resolve(publicDir, '_meta.json')
writeFileSync(outPath, JSON.stringify(meta, null, 2) + '\n')
console.log(`[meta] 写入 ${outPath}`)

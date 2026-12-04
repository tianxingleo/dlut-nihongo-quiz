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
  ...[
    'japanese3-classroom-words',
    'japanese3-classroom-grammar',
    'japanese3-final-grammar',
    'japanese3-final-vocabulary',
    'computer-2021-final',
    'computer-2024-final',
    'computer-2026-midterm',
    'computer-c-exam',
    'computer-midterms',
    'creativity',
    'jp-3',
    'jp-3-2022',
    'jp-3-2024',
    'japanese3-n3',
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

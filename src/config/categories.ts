/**
 * 题库元数据：每份题库的标题、说明、bankFile 与题单分组。
 *
 * 数据源是课程清单（`./manifest.json`），运行时配置由
 * `scripts/build/generate-config.ts` 生成到 `./generated/`，
 * 本文件只保留类型定义并重导出生成物。新增题库只改清单，
 * 再跑生成器；不要在这里手加条目。
 */

import type { Category, SubBankMeta } from '../types/question'

export interface CategoryMeta {
  key: Category
  short: string
  long: string
  desc: string
  icon: string
  bankFile: string
  groupOrder?: string[]
  groupViewTitle?: string
  groupViewHint?: string
  subBanks?: SubBankMeta[]
}

export {
  CATEGORIES,
  getCategoryMeta,
  isHiddenQuestionGroup,
  NO_SHUFFLE_CATEGORIES,
  GROUPED_CATEGORIES,
  inferCategoryByIdPrefix,
} from './generated/categories.generated'

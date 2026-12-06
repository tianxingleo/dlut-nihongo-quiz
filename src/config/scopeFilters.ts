/**
 * 题库的**范围筛选**配置。
 *
 * 数据源是课程清单（`./manifest.json` 里各题库的 `scopeFilters`），
 * 运行时配置由 `scripts/build/generate-config.ts` 生成到 `./generated/`，
 * 本文件只保留类型定义并重导出生成物。改范围只改清单，再跑生成器。
 *
 * 有些试卷横跨多个学期（比如综合日语3的期末卷里混着期中范围的题），
 * 这里给它们各划一个「期末范围」子集，收录规则：
 * 语法/助词题看答案考查的语法点——第44–50课新语法，
 * 或题面是第44–50课作业、习题集、课堂测试的原句、同型句；
 * 单词题看 headword 是否出自第44–50课单词表。
 *
 * 题库页从这里读取范围配置，刷题页按 URL 中的分组与范围参数取交集。
 * 改动清单后跑 `npx vitest run src/config/scopeFilters.test.ts`，
 * 测试会逐条核对题号在对应题库里真实存在。
 */

export interface ScopeFilter {
  /** 范围标识，同时就是刷题页 URL 的 scope 参数 */
  key: string
  /** 范围名称，显示在按钮和刷题页标题上 */
  label: string
  /** 范围说明，显示在按钮旁边 */
  desc: string
  /** 范围内的题目 id（原卷题号顺序） */
  questionIds: string[]
  /** 只在原题分组提供范围入口 */
  groupOnly?: boolean
}

export {
  SCOPE_FILTERS,
  getScopeFilters,
  findScopeFilter,
} from './generated/scope-filters.generated'

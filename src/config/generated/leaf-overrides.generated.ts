/**
 * 自动生成，不要手改。
 * 数据源：src/config/manifest.json，生成器：scripts/build/generate-config.ts。
 * 改完清单后跑 `npx tsx scripts/build/generate-config.ts` 重新生成。
 */
import type { Category } from './category-types.generated'

/**
 * 侧栏叶子的手工覆盖，按分类 key 索引。没列到的分类 = 一片叶子，标题取 `short`。
 * 这里的 key 在整棵树里必须唯一（课程节点的 key 是入口 key，别撞上）。
 * 结构与 courseTree.ts 的 TreeNode 叶子兼容（type 固定为 leaf）。
 */
export const LEAF_OVERRIDES: Partial<
  Record<Category, { type: 'leaf'; key: string; label: string; category: Category; subBank?: string | null }[]>
> = {
  japanese2: [
    {
      type: 'leaf',
      key: 'jp2-word',
      label: '单词',
      category: 'japanese2',
      subBank: 'word',
    },
    {
      type: 'leaf',
      key: 'jp2-grammar',
      label: '语法',
      category: 'japanese2',
      subBank: null,
    },
  ],
  'japanese3-classroom-words': [
    {
      type: 'leaf',
      key: 'japanese3-classroom-words',
      label: '课堂测试 · 单词',
      category: 'japanese3-classroom-words',
    },
  ],
  'japanese3-classroom-grammar': [
    {
      type: 'leaf',
      key: 'japanese3-classroom-grammar',
      label: '课堂测试 · 语法',
      category: 'japanese3-classroom-grammar',
    },
  ],
}

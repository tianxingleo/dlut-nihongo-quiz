/**
 * 侧栏课程树：由课程清单（`./entries.ts`）**自动生成**，不要手工往这里加节点。
 *
 *   培养阶段（顶层分组，顺序见 `./stages.ts`）
 *     └ 课程（节点 key = 入口 key；只有一份题库又没有笔记的课程直接是一片叶子）
 *         └ 题库叶子 / 文件夹分组 / 笔记叶子
 *
 * 所以首页、课程页和侧栏永远是一套结构：新增或调整课程只改 `entries.ts`。
 * 题库叶子的标题取分类的 `short`（与课程页的题库卡同名）；个别分类在侧栏里
 * 要拆成几片、或者要换标题，写在下面的 `LEAF_OVERRIDES` 里。
 */

import { getCategoryMeta } from './categories'
import { ENTRIES, entryHasContent, type EntryMeta, type EntryNote } from './entries'
import { STAGES, type StageMeta } from './stages'
import type { Category } from '../types/question'

export interface TreeNode {
  type: 'group' | 'leaf'
  key: string
  label: string
  icon?: string
  children?: TreeNode[]
  category?: Category
  subBank?: string | null
  requireUnlock?: boolean
  route?: string
}

/**
 * 侧栏叶子的手工覆盖，按分类 key 索引。没列到的分类 = 一片叶子，标题取 `short`。
 * 这里的 key 在整棵树里必须唯一（课程节点的 key 是入口 key，别撞上）。
 */
const LEAF_OVERRIDES: Partial<Record<Category, TreeNode[]>> = {
  // 综合日语2 的题库分「单词 / 语法」两个子题库，侧栏各给一个入口
  japanese2: [
    { type: 'leaf', key: 'jp2-word', label: '单词', category: 'japanese2', subBank: 'word' },
    { type: 'leaf', key: 'jp2-grammar', label: '语法', category: 'japanese2', subBank: null },
  ],
  // 分类 key 与课程 key 都叫 jp-3，叶子另起一个 key
  'jp-3': [{ type: 'leaf', key: 'jp-3-midterm', label: '学习通期中', category: 'jp-3' }],
  // 课堂测试两份题库的 short 太长，侧栏里用短标题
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

function paperLeaves(paper: Category): TreeNode[] {
  return (
    LEAF_OVERRIDES[paper] ?? [
      { type: 'leaf', key: paper, label: getCategoryMeta(paper)?.short ?? paper, category: paper },
    ]
  )
}

function noteLeaf(note: EntryNote): TreeNode {
  return {
    type: 'leaf',
    key: note.route,
    label: note.label,
    icon: note.icon,
    route: note.route,
    requireUnlock: note.requireUnlock,
  }
}

function courseNode(entry: EntryMeta): TreeNode {
  const notes = (entry.notes ?? []).map(noteLeaf)
  const leaves = entry.papers.flatMap(paperLeaves)
  // 只有一份题库、没有笔记也没有分组：课程本身就是一片叶子，点一下直接进题库
  if (leaves.length === 1 && notes.length === 0 && !entry.groups?.length) {
    return { ...leaves[0], key: entry.key, label: entry.name, icon: entry.icon }
  }
  if (entry.groups?.length) {
    const grouped = new Set(entry.groups.flatMap((group) => group.papers))
    const folders: TreeNode[] = entry.groups.map((group) => ({
      type: 'group',
      key: group.key,
      label: group.name,
      children: group.papers.flatMap(paperLeaves),
    }))
    const loose = entry.papers.filter((paper) => !grouped.has(paper)).flatMap(paperLeaves)
    return {
      type: 'group',
      key: entry.key,
      label: entry.name,
      icon: entry.icon,
      children: [...folders, ...loose, ...notes],
    }
  }
  return {
    type: 'group',
    key: entry.key,
    label: entry.name,
    icon: entry.icon,
    children: [
      ...leaves.map((leaf) =>
        leaf.key === entry.key ? { ...leaf, key: 'paper-' + leaf.key } : leaf,
      ),
      ...notes,
    ],
  }
}

function stageGroup(stage: StageMeta): TreeNode {
  return {
    type: 'group',
    key: stage.key,
    label: stage.name,
    icon: stage.icon,
    children: ENTRIES.filter((entry) => entry.stage === stage.key && entryHasContent(entry)).map(
      courseNode,
    ),
  }
}

/** 没有任何课程的阶段不占位（分组为空就跳过） */
export const COURSE_TREE: TreeNode[] = STAGES.map(stageGroup).filter(
  (stage) => stage.children!.length > 0,
)

export function findLeafByKey(key: string): TreeNode | undefined {
  const stack = [...COURSE_TREE]
  while (stack.length) {
    const n = stack.pop()!
    if (n.type === 'leaf' && n.key === key) return n
    if (n.children) stack.push(...n.children)
  }
  return undefined
}

export function findLeafByCategory(category: Category): TreeNode | undefined {
  const stack = [...COURSE_TREE]
  while (stack.length) {
    const n = stack.pop()!
    if (n.type === 'leaf' && n.category === category) return n
    if (n.children) stack.push(...n.children)
  }
  return undefined
}

/**
 * 侧栏课程树：由课程清单（`./entries.ts`）**自动生成**，不要手工往这里加节点。
 *
 *   培养阶段（顶层分组，顺序见 `./stages.ts`）
 *     └ 课程类别（`./courseKinds.ts`；通识课没有这一层，直接挂在阶段下）
 *         └ 软件 / 硬件（只有专业课分方向）
 *             └ 课程（节点 key = 入口 key；只有一份题库又没有笔记的课程直接是一片叶子）
 *                 └ 题库叶子 / 文件夹分组 / 笔记叶子
 *
 * 首页目录（`LandingPage.vue`）走的就是这棵树：每往下一层，取的是当前节点的下一层分组，
 * 课程列表按 `entryDir` 从课程清单里挑。所以首页和侧栏永远是一套结构：
 * 新增或调整课程只改 `entries.ts`。
 * 题库叶子的标题取分类的 `short`（与课程页的题库卡同名）；个别分类在侧栏里
 * 要拆成几片、或者要换标题，写在下面的 `LEAF_OVERRIDES` 里。
 */

import { getCategoryMeta } from './categories'
import { COURSE_KINDS, TRACKS, type CourseKindMeta, type TrackMeta } from './courseKinds'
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

/**
 * 题库叶子和课程节点可能同名（分类 key 与入口 key 都叫 sophomore-os），
 * 这样的叶子另起一个 key，整棵树的 key 才不会撞。
 */
function ownLeaves(entryKey: string, leaves: TreeNode[]): TreeNode[] {
  return leaves.map((leaf) =>
    leaf.key === entryKey ? { ...leaf, key: 'paper-' + leaf.key } : leaf,
  )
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
      children: [...folders, ...ownLeaves(entry.key, loose), ...notes],
    }
  }
  return {
    type: 'group',
    key: entry.key,
    label: entry.name,
    icon: entry.icon,
    children: [...ownLeaves(entry.key, leaves), ...notes],
  }
}

/** 按某个字段把课程归堆；字段为空的课程不进任何一堆（调用方另行平铺） */
function groupBy(courses: EntryMeta[], keyOf: (entry: EntryMeta) => string | undefined) {
  const groups = new Map<string, EntryMeta[]>()
  for (const course of courses) {
    const key = keyOf(course)
    if (!key) continue
    const bucket = groups.get(key)
    if (bucket) bucket.push(course)
    else groups.set(key, [course])
  }
  return groups
}

/**
 * 方向分组。年级、类别、方向这些分组节点的 key 就是它在目录里的路径：年级是 `sophomore`，
 * 类别是 `sophomore/major`，方向是 `sophomore/major/software`——同一层里全树唯一
 * （「大一」「大二」下面各有一个「专业课」），又正好等于课程 `entryDir` 用 `/` 连起来，
 * 首页目录按它一层层往下走。
 */
function trackNode(dir: string, track: TrackMeta, courses: EntryMeta[]): TreeNode {
  return {
    type: 'group',
    key: `${dir}/${track.key}`,
    label: track.name,
    icon: track.icon,
    children: courses.map(courseNode),
  }
}

function kindNode(stage: StageMeta, kind: CourseKindMeta, courses: EntryMeta[]): TreeNode {
  const dir = `${stage.key}/${kind.key}`
  const byTrack = groupBy(courses, (entry) => entry.track)
  return {
    type: 'group',
    key: dir,
    label: kind.name,
    icon: kind.icon,
    children: [
      ...TRACKS.filter((track) => byTrack.has(track.key)).map((track) =>
        trackNode(dir, track, byTrack.get(track.key)!),
      ),
      // 没有方向的专业课直接挂在类别下
      ...courses.filter((entry) => !entry.track).map(courseNode),
    ],
  }
}

function stageGroup(stage: StageMeta): TreeNode {
  const courses = ENTRIES.filter((entry) => entry.stage === stage.key && entryHasContent(entry))
  const byKind = groupBy(courses, (entry) => entry.kind)
  return {
    type: 'group',
    key: stage.key,
    label: stage.name,
    icon: stage.icon,
    children: [
      ...COURSE_KINDS.filter((kind) => byKind.has(kind.key)).map((kind) =>
        kindNode(stage, kind, byKind.get(kind.key)!),
      ),
      // 没有类别的课（通识课）直接挂在阶段下
      ...courses.filter((entry) => !entry.kind).map(courseNode),
    ],
  }
}

/** 没有任何课程的阶段不占位（分组为空就跳过） */
export const COURSE_TREE: TreeNode[] = STAGES.map(stageGroup).filter(
  (stage) => stage.children!.length > 0,
)

/**
 * 目录里某一层对应的节点：`path` 是 `entryDir` 的内容，如 `['sophomore']` 是年级、
 * `['sophomore', 'major', 'software']` 是软件方向——`dirNode(entryDir(entry))` 就是
 * 某门课所在的目录，它的 children 里能找到这门课。空路径是根目录（下一层是年级）。
 * 路径走不通（没有这一层）返回 undefined。
 */
export function dirNode(path: string[]): TreeNode | undefined {
  let node: TreeNode = { type: 'group', key: '', label: '', children: COURSE_TREE }
  for (const segment of path) {
    const dir = node.key ? `${node.key}/${segment}` : segment
    const next = node.children?.find((n) => n.key === dir)
    if (!next) return undefined
    node = next
  }
  return node
}

/**
 * 这个节点是不是目录分组（年级 / 课程类别 / 方向），而不是课程或课程里的文件夹：
 * 目录分组的 key 就是它的路径，按路径找回来的是它自己。
 */
export function isDirectory(node: TreeNode): boolean {
  return node.type === 'group' && dirNode(node.key.split('/')) === node
}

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

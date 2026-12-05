/**
 * 课程清单：站上每一门课程的**唯一登记处**。
 *
 * 结构是三级，与大工云盘 `/00课程资料` 的「培养阶段 → 课程」两级目录对应
 * （阶段定义见 `./stages.ts`，逐门课的对照见 `docs/course-classification.md`）：
 *
 *   培养阶段（`stage`，首页分区 = 侧栏顶层分组）
 *     └ 课程（本文件的一项 = 一个入口，路由 `/<key>`）
 *         ├ 题库（`papers`，可以有多份；`groups` 是课程页里的文件夹分组）
 *         └ 笔记页（`notes`，静态路由）
 *
 * 约定：
 *   - 一门课 = 一个入口，只属于一个阶段；数组按阶段成段排列，每段前有一行分节注释。
 *   - `papers` 的顺序就是课程页与侧栏里题库的顺序；一个分类只能属于一个入口。
 *   - 侧栏课程树（`./courseTree.ts`）由本文件自动生成，不需要另外维护。
 *   - 课程名与云盘里的课程目录名保持一致；同一门课软国版在前、通用版在后。
 *
 * 这个文件由 `pdf-ocr/6_publish.py`（发布单份试卷）和 `scripts/pan/register-course.py`
 * （注册一门课）维护，也可以手改。约束见 `entries.test.ts`。
 */

import type { Category } from '../types/question'
import type { Stage } from './stages'

/** 课程页里的文件夹分组（题库多的时候按分组先选一层） */
export interface EntryGroup {
  key: string
  name: string
  papers: Category[]
}

/** 挂在课程下的笔记页（`src/content/*.md` 对应的静态路由） */
export interface EntryNote {
  label: string
  route: string
  icon?: string
  /** 只在暗阁解锁后出现（与题库的隐藏题组同一个开关） */
  requireUnlock?: boolean
}

export interface EntryMeta {
  /** 入口 key，同时就是路由路径 `/<key>`；只用小写字母、数字、连字符 */
  key: string
  /** 课程名（与云盘里的课程目录名一致，如「计算机组成与结构（软国）」） */
  name: string
  /** 课程图标字 */
  icon: string
  /** 课程卡副标题；不填则由首页自动生成（多份题库写份数，单份题库用该题库的说明） */
  desc?: string
  /** 所属培养阶段，见 `./stages.ts` */
  stage: Stage
  /** 该课程下的题库，**顺序即卡片顺序** */
  papers: Category[]
  groups?: EntryGroup[]
  notes?: EntryNote[]
}

/** 点课程卡要去的地方：课程页 / 笔记页的路由，或直达某个题库 */
export type EntryTarget = string | { path: string; query: { category: Category } }

export const ENTRIES: EntryMeta[] = [
  // ── 公共基础通识（云盘 00公共基础通识课程）
  {
    key: 'military',
    name: '军事理论',
    icon: '军',
    stage: 'general',
    papers: ['military'],
  },
  {
    key: 'party',
    name: '中共党史',
    icon: '党',
    stage: 'general',
    papers: ['party'],
  },
  {
    key: 'creativity',
    name: '创造性思维与创新方法',
    icon: '创',
    stage: 'general',
    papers: ['creativity'],
  },
  // ── 大一基础必修（云盘 01大一基础必修课程）
  {
    key: 'japanese1',
    name: '综合日语1（软国）',
    icon: '日',
    desc: '单词 · 期中与期末范围',
    stage: 'freshman',
    papers: ['japanese1-midterm', 'japanese1-final'],
    groups: [{ key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] }],
  },
  {
    key: 'japanese2-exams',
    name: '综合日语2（软国）',
    icon: '日',
    desc: '单词 · 语法（学习通99题 + 2021/2024 真题）',
    stage: 'freshman',
    papers: ['japanese2', 'jp1-mid24'],
    notes: [
      {
        label: '核心语法整理',
        route: '/grammar-notes',
        icon: '文',
        requireUnlock: true,
      },
    ],
  },
  {
    key: 'listening-speaking',
    name: '日语听说进阶',
    icon: '听',
    stage: 'freshman',
    papers: [],
    notes: [
      {
        label: '单词表',
        route: '/listening-speaking-notes',
        icon: '听',
      },
    ],
  },
  {
    key: 'math',
    name: '微积分1',
    icon: '微',
    desc: '2010–2017 期中合集 · 2018/2019/2024/2025 期中',
    stage: 'freshman',
    papers: ['calculus1-1', 'math-2018-midterm', '2019-a-7', 'calculus1-8', 'calculus1-9'],
  },
  {
    key: 'calculus2',
    name: '微积分2',
    icon: '积',
    desc: '2024 春过程考 2 套 · 第 1–18 课核心笔记',
    stage: 'freshman',
    papers: ['math-1', 'math-2'],
    notes: [
      {
        label: '核心笔记',
        route: '/calculus-notes',
        icon: '∫',
      },
    ],
  },
  {
    key: 'physics1',
    name: '大学物理1',
    icon: '物',
    stage: 'freshman',
    papers: [],
    notes: [
      {
        label: '期末复习笔记',
        route: '/physics-notes',
        icon: '物',
      },
    ],
  },
  {
    key: 'digital-circuit',
    name: '数字电路（软国）',
    icon: '电',
    stage: 'freshman',
    papers: [],
    notes: [
      {
        label: '英文术语整理',
        route: '/digital-circuit-notes',
        icon: '电',
      },
    ],
  },
  {
    key: 'history',
    name: '中国近现代史纲要',
    icon: '史',
    stage: 'freshman',
    papers: ['history'],
  },
  // ── 大二基础必修（云盘 02大二基础必修课程）
  {
    key: 'jp-3',
    name: '综合日语3（软国）',
    icon: '日',
    desc: '单词 · 期末单词 · 习题集 · 学习通作业与测试 · 2022/2024 期末',
    stage: 'sophomore',
    papers: [
      'japanese3',
      'japanese3-final-vocabulary',
      'jp-3-2022',
      'jp-3-2024',
      'jp-3',
      'japanese3-workbook',
      'japanese3-homework',
      'japanese3-n3',
      'japanese3-classroom-words',
      'japanese3-classroom-grammar',
    ],
  },
  {
    key: 'sophomore-japanese-ruanguo',
    name: '日语（软国）',
    icon: '日',
    stage: 'sophomore',
    papers: ['sophomore-japanese-ruanguo'],
  },
  {
    key: 'computer-organization',
    name: '计算机组成与结构（软国）',
    icon: '组',
    desc: '2021/2024 期末 · C 卷 · 期中合集 · 历年真题与习题集',
    stage: 'sophomore',
    papers: [
      'computer-2021-final',
      'computer-2024-final',
      'computer-c-exam',
      'computer-midterms',
      'computer-2026-midterm',
      'sophomore-arch-ruanguo',
    ],
  },
  {
    key: 'sophomore-arch',
    name: '计算机组织与结构',
    icon: '组',
    stage: 'sophomore',
    papers: ['sophomore-arch'],
  },
  {
    key: 'sophomore-os-ruanguo',
    name: '操作系统（软国）',
    icon: '操',
    stage: 'sophomore',
    papers: ['sophomore-os-ruanguo'],
  },
  {
    key: 'sophomore-os',
    name: '操作系统',
    icon: '操',
    stage: 'sophomore',
    papers: ['sophomore-os'],
  },
  {
    key: 'sophomore-network-ruanguo',
    name: '计算机网络（软国）',
    icon: '网',
    stage: 'sophomore',
    papers: ['sophomore-network-ruanguo'],
  },
  {
    key: 'sophomore-network',
    name: '计算机网络',
    icon: '网',
    stage: 'sophomore',
    papers: ['sophomore-network'],
  },
  {
    key: 'sophomore-db-ruanguo',
    name: '数据库系统（软国）',
    icon: '库',
    stage: 'sophomore',
    papers: ['sophomore-db-ruanguo'],
  },
  {
    key: 'sophomore-db',
    name: '数据库系统',
    icon: '库',
    stage: 'sophomore',
    papers: ['sophomore-db'],
  },
  {
    key: 'sophomore-ds',
    name: '数据结构与算法',
    icon: '数',
    stage: 'sophomore',
    papers: ['sophomore-ds'],
  },
  {
    key: 'sophomore-se-ruanguo',
    name: '软件工程（软国）',
    icon: '软',
    stage: 'sophomore',
    papers: ['sophomore-se-ruanguo'],
  },
  {
    key: 'sophomore-java',
    name: 'Java高级编程与应用',
    icon: 'J',
    stage: 'sophomore',
    papers: ['sophomore-java'],
  },
  {
    key: 'sophomore-discrete-ruanguo',
    name: '离散数学（软国）',
    icon: '离',
    stage: 'sophomore',
    papers: ['sophomore-discrete-ruanguo'],
  },
  {
    key: 'sophomore-discrete-2',
    name: '离散数学2',
    icon: '离',
    stage: 'sophomore',
    papers: ['sophomore-discrete-2'],
  },
  {
    key: 'sophomore-prob-ruanguo',
    name: '概率与统计（软国）',
    icon: '概',
    stage: 'sophomore',
    papers: ['sophomore-prob-ruanguo'],
  },
  {
    key: 'sophomore-prob',
    name: '概率论与数理统计',
    icon: '概',
    stage: 'sophomore',
    papers: ['sophomore-prob'],
  },
  {
    key: 'sophomore-numerical-ruanguo',
    name: '数值分析（软国）',
    icon: '值',
    stage: 'sophomore',
    papers: ['sophomore-numerical-ruanguo'],
  },
  {
    key: 'sophomore-mathphys-ruanguo',
    name: '数学物理方法（软国）',
    icon: '数',
    stage: 'sophomore',
    papers: ['sophomore-mathphys-ruanguo'],
  },
  {
    key: 'sophomore-math-cs',
    name: '计算机数学基础',
    icon: '基',
    stage: 'sophomore',
    papers: ['sophomore-math-cs'],
  },
  {
    key: 'sophomore-physics-ruanguo',
    name: '大学物理（软国）',
    icon: '物',
    stage: 'sophomore',
    papers: ['sophomore-physics-ruanguo'],
  },
  {
    key: 'sophomore-physics-a2',
    name: '大学物理A2',
    icon: '物',
    stage: 'sophomore',
    papers: ['sophomore-physics-a2'],
  },
  {
    key: 'sophomore-analog',
    name: '模拟电路',
    icon: '模',
    stage: 'sophomore',
    papers: ['sophomore-analog'],
  },
  {
    key: 'sophomore-digital',
    name: '数字电路与系统',
    icon: '数',
    stage: 'sophomore',
    papers: ['sophomore-digital'],
  },
  {
    key: 'sophomore-semiconductor',
    name: '半导体物理',
    icon: '半',
    stage: 'sophomore',
    papers: ['sophomore-semiconductor'],
  },
  {
    key: 'sophomore-solid',
    name: '固体物理',
    icon: '固',
    stage: 'sophomore',
    papers: ['sophomore-solid'],
  },
  {
    key: 'sophomore-thermo',
    name: '热力学与统计物理',
    icon: '热',
    stage: 'sophomore',
    papers: ['sophomore-thermo'],
  },
  {
    key: 'sophomore-microfab',
    name: '微电子工艺',
    icon: '工',
    stage: 'sophomore',
    papers: ['sophomore-microfab'],
  },
  {
    key: 'sophomore-ic-env',
    name: '集成电路工艺与环境',
    icon: '集',
    stage: 'sophomore',
    papers: ['sophomore-ic-env'],
  },
  {
    key: 'marxism',
    name: '马克思主义基本原理',
    icon: '马',
    desc: '机考真题 · 马原试卷 1/2/3/5/6/7',
    stage: 'sophomore',
    papers: [
      'principles-of-marxism-1',
      'marxism-1',
      'marxism-2',
      'marxism-3',
      'marxism-5',
      'marxism-6',
      'marxism-7',
    ],
  },
  {
    key: 'sophomore-mao',
    name: '毛泽东思想和中国特色社会主义理论体系概论',
    icon: '毛',
    stage: 'sophomore',
    papers: ['sophomore-mao'],
  },
  // ── 大三基础必修（云盘 03大三基础必修课程）
  {
    key: 'ai-basics',
    name: '人工智能基础',
    icon: '智',
    stage: 'junior',
    papers: ['ai-basics'],
  },
]

/** 按 key（路由参数）找课程。 */
export function findEntry(key: string | undefined | null): EntryMeta | undefined {
  if (!key) return undefined
  return ENTRIES.find((entry) => entry.key === key)
}

/** 这个分类（题库）属于哪门课程。 */
export function entryOfCategory(category: string): EntryMeta | undefined {
  return ENTRIES.find((entry) => (entry.papers as string[]).includes(category))
}

/** 当前看得到的笔记页：标了 `requireUnlock` 的只在暗阁解锁后出现。 */
export function visibleNotes(entry: EntryMeta, unlocked = true): EntryNote[] {
  return (entry.notes ?? []).filter((note) => !note.requireUnlock || unlocked)
}

/** 这门课现在有没有能打开的内容；没有的话首页和侧栏都不列它。 */
export function entryHasContent(entry: EntryMeta, unlocked = true): boolean {
  return entry.papers.length > 0 || visibleNotes(entry, unlocked).length > 0
}

/**
 * 点这门课该去哪：只有一份题库、又没有笔记和分组时直达题库；
 * 只有笔记且只看得到一篇时直达那一篇；其余情况进课程页。
 */
export function entryTarget(entry: EntryMeta, unlocked = true): EntryTarget {
  const notes = visibleNotes(entry, unlocked)
  if (entry.papers.length === 1 && notes.length === 0 && !entry.groups?.length) {
    return { path: '/home', query: { category: entry.papers[0] } }
  }
  if (entry.papers.length === 0 && notes.length === 1) return notes[0].route
  return `/${entry.key}`
}

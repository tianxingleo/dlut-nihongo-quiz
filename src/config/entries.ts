/**
 * 课程清单：站上每一门课程的**唯一登记处**。
 *
 * 站上的课程结构，与大工云盘 `/00课程资料` 的「培养阶段 → 课程」两级目录对应
 * （阶段定义见 `./stages.ts`，课程类别见 `./courseKinds.ts`，
 * 逐门课的对照见 `docs/course-classification.md`）：
 *
 *   培养阶段（`stage`，首页目录的第一层 = 侧栏顶层分组）
 *     └ 课程类别（`kind`；专业课再分 `track` 软件 / 硬件；通识课不填）
 *         └ 课程（本文件的一项 = 一个入口，路由 `/<key>`）
 *             ├ 题库（`papers`，可以有多份；`groups` 是课程页里的文件夹分组）
 *             └ 笔记页（`notes`，静态路由）
 *
 * 约定：
 *   - 一门课 = 一个入口，只属于一个阶段；数组按阶段、类别成段排列，每个阶段前有一行分节注释。
 *   - 阶段不是通识的课必须填 `kind`，专业课还必须填 `track`（`entries.test.ts` 会检查）：
 *     首页目录和侧栏课程树按它们分组，漏填的课在目录里没地方放。
 *   - `papers` 的顺序就是课程页与侧栏里题库的顺序；一个分类只能属于一个入口。
 *   - 课程名与云盘里的课程目录名保持一致。同一门课的软国版与通用版并成一个入口，
 *     软国版的题库排在前面。
 *   - 侧栏课程树（`./courseTree.ts`）由本文件自动生成，不需要另外维护。
 *
 * 这个文件由 `pdf-ocr/6_publish.py`（发布单份试卷）和 `scripts/pan/register-course.py`
 * （注册一门课）维护，也可以手改。约束见 `entries.test.ts`。
 */

import type { Category } from '../types/question'
import type { CourseKind, Track } from './courseKinds'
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
  /** 课程类别，见 `./courseKinds.ts`；通识课（`stage: 'general'`）不填 */
  kind?: CourseKind
  /** 专业课的软件 / 硬件方向；只有 `kind: 'major'` 的课要填 */
  track?: Track
  /** 该课程下的题库，**顺序即卡片顺序** */
  papers: Category[]
  groups?: EntryGroup[]
  notes?: EntryNote[]
}

/** 点课程卡要去的地方：课程页 / 笔记页的路由，或直达某个题库 */
export type EntryTarget = string | { path: string; query: { category: Category } }

export const ENTRIES: EntryMeta[] = [
  // ── 大一（云盘 01大一基础必修课程）
  {
    key: 'digital-circuit',
    name: '数字电路（软国）',
    icon: '电',
    stage: 'freshman',
    kind: 'major',
    track: 'hardware',
    papers: ['freshman-digital-ruanguo'],
    notes: [
      {
        label: '英文术语整理',
        route: '/digital-circuit-notes',
        icon: '电',
      },
    ],
  },
  {
    key: 'freshman-analog-digital',
    name: '模拟与数字电路（软院）',
    icon: '模',
    stage: 'freshman',
    kind: 'major',
    track: 'hardware',
    papers: ['freshman-analog-digital'],
  },
  {
    key: 'math',
    name: '微积分1',
    icon: '微',
    desc: '2010–2017 期中合集 · 2018/2019/2024/2025 期中 · 2020–2025 期末',
    stage: 'freshman',
    kind: 'basic',
    papers: [
      'calculus1-1',
      'math-2018-midterm',
      '2019-a-7',
      'calculus1-8',
      'calculus1-9',
      'calculus1-final',
      'calculus1-midterm-supp',
    ],
  },
  {
    key: 'calculus2',
    name: '微积分2',
    icon: '积',
    desc: '2024 春过程考 2 套 · 期中/期末/习题/慕课 · 第 1–18 课核心笔记',
    stage: 'freshman',
    kind: 'basic',
    papers: [
      'math-1',
      'math-2',
      'calculus2-midterm',
      'calculus2-final',
      'calculus2-exercise',
      'calculus2-mooc',
    ],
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
    kind: 'basic',
    papers: ['freshman-physics-a1'],
    notes: [
      {
        label: '期末复习笔记',
        route: '/physics-notes',
        icon: '物',
      },
    ],
  },
  {
    key: 'freshman-circuit',
    name: '电路理论',
    icon: '路',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-circuit'],
  },
  {
    key: 'freshman-discrete-1',
    name: '离散数学1',
    icon: '离',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-discrete-1'],
  },
  {
    key: 'freshman-linear-algebra',
    name: '线性代数与解析几何',
    icon: '线',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-linear-algebra'],
  },
  {
    key: 'freshman-complex-function',
    name: '复变函数与积分变换',
    icon: '复',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-complex-function'],
  },
  {
    key: 'freshman-ai-intro',
    name: '人工智能概论',
    icon: '智',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-ai-intro'],
  },
  {
    key: 'freshman-smart-hardware',
    name: '智能硬件设计基础',
    icon: '硬',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-smart-hardware'],
  },
  {
    key: 'freshman-chemistry',
    name: '普通化学',
    icon: '化',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-chemistry'],
  },
  {
    key: 'freshman-thermology',
    name: '热学',
    icon: '热',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-thermology'],
  },
  {
    key: 'freshman-ic-intro',
    name: '集成电路导论',
    icon: '芯',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-ic-intro'],
  },
  {
    key: 'freshman-c-programming',
    name: '程序设计基础与C程序设计',
    icon: 'C',
    stage: 'freshman',
    kind: 'basic',
    papers: ['freshman-c-programming'],
  },
  {
    key: 'japanese1',
    name: '综合日语1（软国）',
    icon: '日',
    desc: '单词 · 期中与期末范围 · 标准习题集',
    stage: 'freshman',
    kind: 'language',
    papers: ['japanese1-midterm', 'japanese1-final', 'japanese1-workbook'],
    groups: [
      { key: 'words', name: '单词', papers: ['japanese1-midterm', 'japanese1-final'] },
      { key: 'workbook', name: '习题集', papers: ['japanese1-workbook'] },
    ],
  },
  {
    key: 'japanese2-exams',
    name: '综合日语2（软国）',
    icon: '日',
    desc: '单词 · 语法（学习通99题 + 2021/2024 真题）',
    stage: 'freshman',
    kind: 'language',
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
    kind: 'language',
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
    key: 'freshman-english-1',
    name: '大学英语1',
    icon: '英',
    stage: 'freshman',
    kind: 'language',
    papers: ['freshman-english-1'],
  },
  {
    key: 'freshman-english-2',
    name: '大学英语2',
    icon: '语',
    stage: 'freshman',
    kind: 'language',
    papers: ['freshman-english-2'],
  },
  {
    key: 'military',
    name: '军事理论',
    icon: '军',
    stage: 'freshman',
    kind: 'ideology',
    papers: ['military'],
  },
  {
    key: 'history',
    name: '中国近现代史纲要',
    icon: '史',
    stage: 'freshman',
    kind: 'ideology',
    papers: ['history'],
  },
  // ── 大二（云盘 02大二基础必修课程）
  {
    key: 'sophomore-os',
    name: '操作系统',
    icon: '操',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-os-ruanguo', 'sophomore-os'],
  },
  {
    key: 'sophomore-network',
    name: '计算机网络',
    icon: '网',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-network-ruanguo', 'sophomore-network'],
  },
  {
    key: 'sophomore-db',
    name: '数据库系统',
    icon: '库',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-db-ruanguo', 'sophomore-db'],
  },
  {
    key: 'sophomore-ds',
    name: '数据结构与算法',
    icon: '数',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-ds'],
  },
  {
    key: 'sophomore-se-ruanguo',
    name: '软件工程（软国）',
    icon: '软',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-se-ruanguo'],
  },
  {
    key: 'sophomore-java',
    name: 'Java高级编程与应用',
    icon: 'J',
    stage: 'sophomore',
    kind: 'major',
    track: 'software',
    papers: ['sophomore-java'],
  },
  {
    key: 'computer-organization',
    name: '计算机组成与结构（软国）',
    icon: '组',
    desc: '2021/2024 期末 · C 卷 · 期中合集 · 历年真题与习题集',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: [
      'computer-2021-final',
      'computer-2024-final',
      'computer-c-exam',
      'computer-midterms',
      'computer-2026-midterm',
      'sophomore-arch-ruanguo',
      'sophomore-arch',
    ],
  },
  {
    key: 'sophomore-analog',
    name: '模拟电路',
    icon: '模',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['sophomore-analog'],
  },
  {
    key: 'sophomore-digital',
    name: '数字电路与系统',
    icon: '数',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['sophomore-digital'],
  },
  {
    key: 'sophomore-semiconductor',
    name: '半导体物理',
    icon: '半',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['sophomore-semiconductor'],
  },
  {
    key: 'sophomore-microfab',
    name: '微电子工艺',
    icon: '工',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['sophomore-microfab'],
  },
  {
    key: 'sophomore-ic-env',
    name: '集成电路工艺与环境',
    icon: '集',
    stage: 'sophomore',
    kind: 'major',
    track: 'hardware',
    papers: ['sophomore-ic-env'],
  },
  {
    key: 'sophomore-discrete-2',
    name: '离散数学2',
    icon: '离',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-discrete-ruanguo', 'sophomore-discrete-2'],
  },
  {
    key: 'sophomore-prob',
    name: '概率论与数理统计',
    icon: '概',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-prob-ruanguo', 'sophomore-prob'],
  },
  {
    key: 'sophomore-numerical-ruanguo',
    name: '数值分析（软国）',
    icon: '值',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-numerical-ruanguo'],
  },
  {
    key: 'sophomore-mathphys-ruanguo',
    name: '数学物理方法（软国）',
    icon: '数',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-mathphys-ruanguo'],
  },
  {
    key: 'sophomore-math-cs',
    name: '计算机数学基础',
    icon: '基',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-math-cs'],
  },
  {
    key: 'sophomore-physics-a2',
    name: '大学物理A2',
    icon: '物',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-physics-ruanguo', 'sophomore-physics-a2'],
  },
  {
    key: 'sophomore-solid',
    name: '固体物理',
    icon: '固',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-solid'],
  },
  {
    key: 'sophomore-thermo',
    name: '热力学与统计物理',
    icon: '热',
    stage: 'sophomore',
    kind: 'basic',
    papers: ['sophomore-thermo'],
  },
  {
    key: 'jp-3',
    name: '综合日语3（软国）',
    icon: '日',
    desc: '单词 · 期末单词 · 习题集 · 学习通作业与测试 · 2022/2024 期末',
    stage: 'sophomore',
    kind: 'language',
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
      'sophomore-japanese-ruanguo',
    ],
  },
  {
    key: 'marxism',
    name: '马克思主义基本原理',
    icon: '马',
    desc: '机考真题 · 马原试卷 1/2/3/5/6/7',
    stage: 'sophomore',
    kind: 'ideology',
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
    kind: 'ideology',
    papers: ['sophomore-mao'],
  },
  // ── 大三（云盘 03大三基础必修课程）
  {
    key: 'ai-basics',
    name: '人工智能基础',
    icon: '智',
    stage: 'junior',
    kind: 'major',
    track: 'software',
    papers: ['ai-basics'],
  },
  {
    key: 'junior-se',
    name: '软件工程',
    icon: '软',
    stage: 'junior',
    kind: 'major',
    track: 'software',
    papers: ['junior-se'],
  },
  {
    key: 'junior-compiler',
    name: '编译原理',
    icon: '编',
    stage: 'junior',
    kind: 'major',
    track: 'software',
    papers: ['junior-compiler'],
  },
  {
    key: 'junior-adv-stats',
    name: '高级统计方法',
    icon: '统',
    stage: 'junior',
    kind: 'major',
    track: 'software',
    papers: ['junior-adv-stats'],
  },
  {
    key: 'junior-protocol-stack',
    name: '网络协议栈分析与设计',
    icon: '协',
    stage: 'junior',
    kind: 'major',
    track: 'software',
    papers: ['junior-protocol-stack'],
  },
  {
    key: 'junior-xi-thought',
    name: '习近平新时代中国特色社会主义思想概论',
    icon: '习',
    stage: 'junior',
    kind: 'ideology',
    papers: ['junior-xi-thought'],
  },
  {
    key: 'junior-ic-packaging',
    name: 'IC封装',
    icon: '封',
    stage: 'junior',
    kind: 'major',
    track: 'hardware',
    papers: ['junior-ic-packaging'],
  },
  {
    key: 'junior-semiconductor-device',
    name: '半导体器件物理',
    icon: '器',
    stage: 'junior',
    kind: 'major',
    track: 'hardware',
    papers: ['junior-semiconductor-device'],
  },
  // ── 选修与通识课（云盘 00公共基础通识课程）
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
  {
    key: 'general-video',
    name: '影视鉴赏',
    icon: '影',
    stage: 'general',
    papers: ['general-video'],
  },
  {
    key: 'general-econ',
    name: '经济学原理',
    icon: '经',
    stage: 'general',
    papers: ['general-econ'],
  },
  {
    key: 'general-cosmos',
    name: '从爱因斯坦到霍金的宇宙',
    icon: '宙',
    stage: 'general',
    papers: ['general-cosmos'],
  },
  {
    key: 'general-pop-music',
    name: '从草根到殿堂：流行音乐导论',
    icon: '乐',
    stage: 'general',
    papers: ['general-pop-music'],
  },
  {
    key: 'general-art-philosophy',
    name: '艺术哲学_美是如何诞生的',
    icon: '美',
    stage: 'general',
    papers: ['general-art-philosophy'],
  },
  {
    key: 'general-software-testing',
    name: '软件测试与质量保证',
    icon: '测',
    stage: 'general',
    papers: ['general-software-testing'],
  },
  {
    key: 'general-analog-ic',
    name: '模拟集成电路设计',
    icon: '集',
    stage: 'general',
    papers: ['general-analog-ic'],
  },
  {
    key: 'general-digital-ic',
    name: '数字集成电路设计',
    icon: '晶',
    stage: 'general',
    papers: ['general-digital-ic'],
  },
  {
    key: 'general-power-device',
    name: '半导体功率器件',
    icon: '率',
    stage: 'general',
    papers: ['general-power-device'],
  },
  {
    key: 'general-ai',
    name: '人工智能',
    icon: '慧',
    stage: 'general',
    papers: ['general-ai'],
  },
  {
    key: 'general-computational-intelligence',
    name: '计算智能',
    icon: '算',
    stage: 'general',
    papers: ['general-computational-intelligence'],
  },
  {
    key: 'general-advanced-ds',
    name: '高级数据结构与算法',
    icon: '构',
    stage: 'general',
    papers: ['general-advanced-ds'],
  },
  {
    key: 'general-distributed-system',
    name: '分布式系统',
    icon: '布',
    stage: 'general',
    papers: ['general-distributed-system'],
  },
  {
    key: 'general-lingshui-integral-field',
    name: '积分变换与场论（凌水）',
    icon: '积',
    stage: 'general',
    papers: ['general-lingshui-integral-field'],
  },
  {
    key: 'general-lingshui-discrete',
    name: '离散数学（凌水）',
    icon: '散',
    stage: 'general',
    papers: ['general-lingshui-discrete'],
  },
  {
    key: 'general-lingshui-ds',
    name: '数据结构与算法（凌水）',
    icon: '结',
    stage: 'general',
    papers: ['general-lingshui-ds'],
  },
  {
    key: 'general-lingshui-logic',
    name: '数字逻辑（凌水）',
    icon: '逻',
    stage: 'general',
    papers: ['general-lingshui-logic'],
  },
  {
    key: 'general-lingshui-compiler',
    name: '编译原理（凌水）',
    icon: '译',
    stage: 'general',
    papers: ['general-lingshui-compiler'],
  },
  {
    key: 'general-lingshui-network',
    name: '计算机网络（凌水）',
    icon: '网',
    stage: 'general',
    papers: ['general-lingshui-network'],
  },
  {
    key: 'general-lingshui-arch',
    name: '计算机组成原理（凌水）',
    icon: '组',
    stage: 'general',
    papers: ['general-lingshui-arch'],
  },
  {
    key: 'general-lingshui-physics-exp',
    name: '大学物理实验2（凌水）',
    icon: '验',
    stage: 'general',
    papers: ['general-lingshui-physics-exp'],
  },
  {
    key: 'general-lingshui-circuit-analog',
    name: '电路与模拟电子技术（凌水）',
    icon: '电',
    stage: 'general',
    papers: ['general-lingshui-circuit-analog'],
  },
]

/**
 * 并进别的课程后留下的旧课程路由：`#/sophomore-os-ruanguo` 这类收藏过、分享出去的链接
 * 仍然打得开，落到并进去的那门课上。别名不能和现有入口 key 撞名。
 */
const COURSE_ALIASES: Record<string, string> = {
  'sophomore-japanese-ruanguo': 'jp-3',
  'sophomore-arch': 'computer-organization',
  'sophomore-os-ruanguo': 'sophomore-os',
  'sophomore-network-ruanguo': 'sophomore-network',
  'sophomore-db-ruanguo': 'sophomore-db',
  'sophomore-discrete-ruanguo': 'sophomore-discrete-2',
  'sophomore-prob-ruanguo': 'sophomore-prob',
  'sophomore-physics-ruanguo': 'sophomore-physics-a2',
}

/** 按 key（路由参数）找课程；并进别的课程的旧路由按别名认。 */
export function findEntry(key: string | undefined | null): EntryMeta | undefined {
  if (!key) return undefined
  const alias = COURSE_ALIASES[key]
  return ENTRIES.find((entry) => entry.key === (alias ?? key))
}

/**
 * 这门课所在目录的位置：年级 / 课程类别 / 方向，每一段都是 key
 * （通识课只有年级一段，非专业课到类别为止）。首页目录靠它挑出某一层下的课程，
 * 侧栏课程树（`./courseTree.ts`）里分组节点的 key 就是它用 `/` 连起来，
 * 所以两边永远是同一套结构。
 */
export function entryDir(entry: Pick<EntryMeta, 'stage' | 'kind' | 'track'>): string[] {
  return [entry.stage, entry.kind ?? '', entry.track ?? ''].filter(Boolean)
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

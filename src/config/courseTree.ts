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

export const COURSE_TREE: TreeNode[] = [
  {
    type: 'group',
    key: 'japanese1',
    label: '综合日语1',
    icon: '日',
    children: [
      {
        type: 'group',
        key: 'japanese1-words',
        label: '单词',
        children: [
          {
            type: 'leaf',
            key: 'japanese1-midterm',
            label: '期中范围（1—7课）',
            category: 'japanese1-midterm',
          },
          {
            type: 'leaf',
            key: 'japanese1-final',
            label: '期末范围（7—15课）',
            category: 'japanese1-final',
          },
        ],
      },
    ],
  },
  {
    type: 'group',
    key: 'computer-organization',
    label: '计算机组成（软国际）',
    icon: '组',
    children: [
      {
        type: 'leaf',
        key: 'computer-2021-final',
        label: '2021期末',
        category: 'computer-2021-final',
      },
      {
        type: 'leaf',
        key: 'computer-2024-final',
        label: '2024期末（部分试卷）',
        category: 'computer-2024-final',
      },
      {
        type: 'leaf',
        key: 'computer-c-exam',
        label: 'C卷（日期待核对）',
        category: 'computer-c-exam',
      },
      {
        type: 'leaf',
        key: 'computer-midterms',
        label: '期中三年合集',
        category: 'computer-midterms',
      },
      {
        type: 'leaf',
        key: 'computer-2026-midterm',
        label: '计算机组织与结构（软国）2026年',
        category: 'computer-2026-midterm',
      },
    ],
  },
  {
    type: 'group',
    key: 'freshman-spring',
    label: '大一下',
    icon: '一',
    children: [
      {
        type: 'group',
        key: 'japanese2-group',
        label: '综合日语2',
        children: [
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
          {
            type: 'leaf',
            key: 'jp1-mid24',
            label: '2024年期中',
            category: 'jp1-mid24',
          },
          {
            type: 'leaf',
            key: 'grammar-notes',
            label: '核心语法整理',
            route: '/grammar-notes',
            requireUnlock: true,
            icon: '文',
          },
        ],
      },
      { type: 'leaf', key: 'history', label: '中国近现代史', category: 'history', subBank: null },
      { type: 'leaf', key: 'military', label: '军事理论', category: 'military', subBank: null },
      {
        type: 'leaf',
        key: 'listening-speaking-notes',
        label: '日语听说进阶',
        route: '/listening-speaking-notes',
        icon: '听',
      },
      {
        type: 'leaf',
        key: 'calculus-notes',
        label: '微积分',
        route: '/calculus-notes',
        icon: '∫',
      },
      {
        type: 'leaf',
        key: 'physics-notes',
        label: '大学物理1',
        route: '/physics-notes',
        icon: '物',
      },
      {
        type: 'leaf',
        key: 'digital-circuit-notes',
        label: '数字电路（软国）',
        route: '/digital-circuit-notes',
        icon: '电',
      },
    ],
  },
  {
    type: 'group',
    key: 'general',
    label: '公共基础通识',
    icon: '通',
    children: [
      {
        type: 'group',
        key: 'four-histories',
        label: '四史',
        children: [{ type: 'leaf', key: 'party', label: '党史', category: 'party', subBank: null }],
      },
      {
        type: 'leaf',
        key: 'creativity',
        label: '创造性思维与创新方法',
        category: 'creativity',
        subBank: null,
      },
    ],
  },
  {
    type: 'group',
    key: 'marxism-group',
    label: '马克思主义原理',
    icon: '马',
    children: [
      {
        type: 'leaf',
        key: 'marxism-1',
        label: '马原试卷1',
        category: 'marxism-1',
      },
      {
        type: 'leaf',
        key: 'marxism-2',
        label: '马原试卷2',
        category: 'marxism-2',
      },
      {
        type: 'leaf',
        key: 'marxism-3',
        label: '马原试卷3',
        category: 'marxism-3',
      },
      {
        type: 'leaf',
        key: 'principles-of-marxism-1',
        label: '机考真题',
        category: 'principles-of-marxism-1',
      },
      {
        type: 'leaf',
        key: 'marxism-5',
        label: '马原试卷5',
        category: 'marxism-5',
      },
      {
        type: 'leaf',
        key: 'marxism-6',
        label: '马原试卷6',
        category: 'marxism-6',
      },
      {
        type: 'leaf',
        key: 'marxism-7',
        label: '马原试卷7',
        category: 'marxism-7',
      },
    ],
  },
  {
    type: 'group',
    key: 'jp-3-group',
    label: '综合日语3',
    icon: '组',
    children: [
      {
        type: 'leaf',
        key: 'jp3-word',
        label: '单词（第37–43课）',
        category: 'japanese3',
      },
      {
        type: 'leaf',
        key: 'japanese3-final-vocabulary',
        label: '期末单词（第44–50课，自编）',
        category: 'japanese3-final-vocabulary',
      },
      {
        type: 'leaf',
        key: 'jp-3-2022',
        label: '期末 2022',
        category: 'jp-3-2022',
      },
      {
        type: 'leaf',
        key: 'japanese3-n3',
        label: 'N3 完形与阅读',
        category: 'japanese3-n3',
      },
      {
        type: 'leaf',
        key: 'jp-3-2024',
        label: '期末 2024',
        category: 'jp-3-2024',
      },
      {
        type: 'leaf',
        key: 'jp-3',
        label: '学习通期中',
        category: 'jp-3',
      },
      {
        type: 'leaf',
        key: 'japanese3-workbook',
        label: '习题集',
        category: 'japanese3-workbook',
      },
      {
        type: 'leaf',
        key: 'japanese3-homework',
        label: '学习通下半学期作业',
        category: 'japanese3-homework',
      },
      {
        type: 'group',
        key: 'japanese3-classroom-tests',
        label: '学习通下半学期课堂测试',
        children: [
          {
            type: 'leaf',
            key: 'japanese3-classroom-words',
            label: '单词',
            category: 'japanese3-classroom-words',
          },
          {
            type: 'leaf',
            key: 'japanese3-classroom-grammar',
            label: '语法',
            category: 'japanese3-classroom-grammar',
          },
        ],
      },
    ],
  },
  {
    type: 'group',
    key: 'math-1-group',
    label: '微积分1',
    icon: '微',
    children: [
      {
        type: 'group',
        key: 'math-process',
        label: '过程考',
        children: [
          { type: 'leaf', key: 'math-1', label: '春季过程考 · 卷一', category: 'math-1' },
          { type: 'leaf', key: 'math-2', label: '春季过程考 · 卷二', category: 'math-2' },
        ],
      },
      {
        type: 'group',
        key: 'math-midterm',
        label: '期中',
        children: [
          {
            type: 'leaf',
            key: 'calculus1-1',
            label: '2010—2017年期中试卷合集',
            category: 'calculus1-1',
          },
          {
            type: 'leaf',
            key: 'math-2018-midterm',
            label: '2018年期中 A卷',
            category: 'math-2018-midterm',
          },
          { type: 'leaf', key: '2019-a-7', label: '2019年期中 A卷', category: '2019-a-7' },
          { type: 'leaf', key: 'calculus1-8', label: '2024年期中 A卷', category: 'calculus1-8' },
          { type: 'leaf', key: 'calculus1-9', label: '2025年期中 A卷', category: 'calculus1-9' },
        ],
      },
    ],
  },
  {
    type: 'group',
    key: 'sophomore',
    label: '大二基础必修',
    icon: '二',
    children: [
      {
        type: 'group',
        key: 'sophomore-software',
        label: '软件核心',
        children: [
          {
            type: 'leaf',
            key: 'sophomore-os-ruanguo',
            label: '操作系统（软国）',
            category: 'sophomore-os-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-network-ruanguo',
            label: '计算机网络（软国）',
            category: 'sophomore-network-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-db-ruanguo',
            label: '数据库系统（软国）',
            category: 'sophomore-db-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-arch-ruanguo',
            label: '计算机组成与结构（软国）',
            category: 'sophomore-arch-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-discrete-ruanguo',
            label: '离散数学（软国）',
            category: 'sophomore-discrete-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-prob-ruanguo',
            label: '概率与统计（软国）',
            category: 'sophomore-prob-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-numerical-ruanguo',
            label: '数值分析（软国）',
            category: 'sophomore-numerical-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-se-ruanguo',
            label: '软件工程（软国）',
            category: 'sophomore-se-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-mathphys-ruanguo',
            label: '数学物理方法（软国）',
            category: 'sophomore-mathphys-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-ds',
            label: '数据结构与算法',
            category: 'sophomore-ds',
          },
          {
            type: 'leaf',
            key: 'sophomore-os',
            label: '操作系统',
            category: 'sophomore-os',
          },
          {
            type: 'leaf',
            key: 'sophomore-network',
            label: '计算机网络',
            category: 'sophomore-network',
          },
          {
            type: 'leaf',
            key: 'sophomore-db',
            label: '数据库系统',
            category: 'sophomore-db',
          },
          {
            type: 'leaf',
            key: 'sophomore-arch',
            label: '计算机组织与结构',
            category: 'sophomore-arch',
          },
          {
            type: 'leaf',
            key: 'sophomore-discrete-2',
            label: '离散数学2',
            category: 'sophomore-discrete-2',
          },
          {
            type: 'leaf',
            key: 'sophomore-math-cs',
            label: '计算机数学基础',
            category: 'sophomore-math-cs',
          },
          {
            type: 'leaf',
            key: 'sophomore-prob',
            label: '概率论与数理统计',
            category: 'sophomore-prob',
          },
          {
            type: 'leaf',
            key: 'sophomore-physics-ruanguo',
            label: '大学物理（软国）',
            category: 'sophomore-physics-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-java',
            label: 'Java高级编程与应用',
            category: 'sophomore-java',
          },
        ],
      },
      {
        type: 'group',
        key: 'sophomore-physics',
        label: '物理电子',
        children: [
          {
            type: 'leaf',
            key: 'sophomore-physics-a2',
            label: '大学物理A2',
            category: 'sophomore-physics-a2',
          },
          {
            type: 'leaf',
            key: 'sophomore-analog',
            label: '模拟电路',
            category: 'sophomore-analog',
          },
          {
            type: 'leaf',
            key: 'sophomore-digital',
            label: '数字电路与系统',
            category: 'sophomore-digital',
          },
          {
            type: 'leaf',
            key: 'sophomore-semiconductor',
            label: '半导体物理',
            category: 'sophomore-semiconductor',
          },
          {
            type: 'leaf',
            key: 'sophomore-solid',
            label: '固体物理',
            category: 'sophomore-solid',
          },
          {
            type: 'leaf',
            key: 'sophomore-thermo',
            label: '热力学与统计物理',
            category: 'sophomore-thermo',
          },
          {
            type: 'leaf',
            key: 'sophomore-microfab',
            label: '微电子工艺',
            category: 'sophomore-microfab',
          },
          {
            type: 'leaf',
            key: 'sophomore-ic-env',
            label: '集成电路工艺与环境',
            category: 'sophomore-ic-env',
          },
        ],
      },
      {
        type: 'group',
        key: 'sophomore-general',
        label: '语言思政',
        children: [
          {
            type: 'leaf',
            key: 'sophomore-japanese-ruanguo',
            label: '日语（软国）',
            category: 'sophomore-japanese-ruanguo',
          },
          {
            type: 'leaf',
            key: 'sophomore-mao',
            label: '毛泽东思想和中国特色社会主义理论体系概论',
            category: 'sophomore-mao',
          },
        ],
      },
    ],
  },
  {
    type: 'group',
    key: 'junior-major',
    label: '大三专业课',
    icon: '三',
    children: [
      {
        type: 'leaf',
        key: 'ai-basics',
        label: '人工智能基础',
        category: 'ai-basics',
      },
    ],
  },
]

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

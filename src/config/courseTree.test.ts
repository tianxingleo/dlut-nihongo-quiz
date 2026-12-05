import { describe, it, expect } from 'vitest'
import { COURSE_TREE, dirNode, type TreeNode } from './courseTree'
import { ENTRIES, entryDir, entryHasContent, findEntry } from './entries'
import { STAGES } from './stages'
import { CATEGORIES } from './categories'
import { COURSE_KINDS, TRACKS } from './courseKinds'

function walk(nodes: TreeNode[], visit: (n: TreeNode) => void): void {
  for (const n of nodes) {
    visit(n)
    if (n.children) walk(n.children, visit)
  }
}

function flatten(nodes: TreeNode[]): TreeNode[] {
  const out: TreeNode[] = []
  walk(nodes, (n) => out.push(n))
  return out
}

function findNodeByKey(key: string): TreeNode | undefined {
  return flatten(COURSE_TREE).find((n) => n.key === key)
}

/** 某个目录下一层的 [key, label]；根目录传空数组 */
function outline(path: string[]) {
  return dirNode(path)?.children?.map((n) => [n.key, n.label])
}

describe('COURSE_TREE config', () => {
  it('top-level groups are the stages that have courses, in STAGES order', () => {
    const withCourses = STAGES.filter((stage) => ENTRIES.some((e) => e.stage === stage.key))
    expect(COURSE_TREE.map((n) => n.key)).toEqual(withCourses.map((s) => s.key))
    withCourses.forEach((stage, i) => {
      expect(COURSE_TREE[i]?.label).toBe(stage.name)
      expect(COURSE_TREE[i]?.icon).toBe(stage.icon)
    })
  })

  it('groups courses by year, kind and track', () => {
    // 年级在前、通识课放最后
    expect(outline([])).toEqual([
      ['freshman', '大一'],
      ['sophomore', '大二'],
      ['junior', '大三'],
      ['general', '选修与通识课'],
    ])
    // 通识课不分类别，直接挂在阶段下
    expect(outline(['general'])).toEqual([
      ['party', '中共党史'],
      ['creativity', '创造性思维与创新方法'],
      ['general-video', '影视鉴赏'],
      ['general-econ', '经济学原理'],
      ['general-cosmos', '从爱因斯坦到霍金的宇宙'],
      ['general-pop-music', '从草根到殿堂：流行音乐导论'],
      ['general-art-philosophy', '艺术哲学_美是如何诞生的'],
      ['general-software-testing', '软件测试与质量保证'],
      ['general-analog-ic', '模拟集成电路设计'],
      ['general-digital-ic', '数字集成电路设计'],
      ['general-power-device', '半导体功率器件'],
      ['general-ai', '人工智能'],
      ['general-computational-intelligence', '计算智能'],
      ['general-advanced-ds', '高级数据结构与算法'],
      ['general-distributed-system', '分布式系统'],
      ['general-lingshui-integral-field', '积分变换与场论（凌水）'],
      ['general-lingshui-discrete', '离散数学（凌水）'],
      ['general-lingshui-ds', '数据结构与算法（凌水）'],
      ['general-lingshui-logic', '数字逻辑（凌水）'],
      ['general-lingshui-compiler', '编译原理（凌水）'],
      ['general-lingshui-network', '计算机网络（凌水）'],
      ['general-lingshui-arch', '计算机组成原理（凌水）'],
      ['general-lingshui-physics-exp', '大学物理实验2（凌水）'],
      ['general-lingshui-circuit-analog', '电路与模拟电子技术（凌水）'],
    ])
    expect(outline(['freshman'])).toEqual([
      ['freshman/major', '专业课'],
      ['freshman/basic', '基础课'],
      ['freshman/language', '语言课'],
      ['freshman/ideology', '思政课'],
    ])
    // 专业课再分软件 / 硬件，哪边有课哪边才出现
    expect(outline(['freshman', 'major'])).toEqual([['freshman/major/hardware', '硬件']])
    expect(outline(['sophomore', 'major'])).toEqual([
      ['sophomore/major/software', '软件'],
      ['sophomore/major/hardware', '硬件'],
    ])
    const courses = (path: string) => dirNode(path.split('/'))?.children?.map((n) => n.key)
    expect(courses('freshman/major/hardware')).toEqual([
      'digital-circuit',
      'freshman-analog-digital',
    ])
    expect(courses('sophomore/major/software')).toEqual([
      'sophomore-os',
      'sophomore-network',
      'sophomore-db',
      'sophomore-ds',
      'sophomore-se-ruanguo',
      'sophomore-java',
    ])
    expect(courses('sophomore/major/hardware')).toEqual([
      'computer-organization',
      'sophomore-analog',
      'sophomore-digital',
      'sophomore-semiconductor',
      'sophomore-microfab',
      'sophomore-ic-env',
    ])
    expect(courses('sophomore/basic')).toEqual([
      'sophomore-discrete-2',
      'sophomore-prob',
      'sophomore-numerical-ruanguo',
      'sophomore-mathphys-ruanguo',
      'sophomore-math-cs',
      'sophomore-physics-a2',
      'sophomore-solid',
      'sophomore-thermo',
    ])
    expect(courses('sophomore/language')).toEqual(['jp-3'])
    expect(courses('sophomore/ideology')).toEqual(['marxism', 'sophomore-mao'])
    // 军事理论在云盘 00 与 01 下各有一份，归大一
    expect(courses('freshman/ideology')).toEqual(['military', 'history'])
    // 人工智能基础在云盘 03 大三下
    expect(outline(['junior'])).toEqual([
      ['junior/major', '专业课'],
      ['junior/ideology', '思政课'],
    ])
    expect(outline(['junior', 'major'])).toEqual([
      ['junior/major/software', '软件'],
      ['junior/major/hardware', '硬件'],
    ])
    expect(courses('junior/major/software')).toEqual([
      'ai-basics',
      'junior-se',
      'junior-compiler',
      'junior-adv-stats',
      'junior-protocol-stack',
    ])
    expect(courses('junior/major/hardware')).toEqual([
      'junior-ic-packaging',
      'junior-semiconductor-device',
    ])
    expect(courses('junior/ideology')).toEqual(['junior-xi-thought'])
    // 大一基础课：新入库的排在原有三门之后
    expect(courses('freshman/basic')).toEqual([
      'math',
      'calculus2',
      'physics1',
      'freshman-circuit',
      'freshman-discrete-1',
      'freshman-linear-algebra',
      'freshman-complex-function',
      'freshman-ai-intro',
      'freshman-smart-hardware',
      'freshman-chemistry',
      'freshman-thermology',
      'freshman-ic-intro',
      'freshman-c-programming',
    ])
    // 大一语言课：综日1/综日2/听说之后是大学英语1/2
    expect(courses('freshman/language')).toEqual([
      'japanese1',
      'japanese2-exams',
      'listening-speaking',
      'freshman-english-1',
      'freshman-english-2',
    ])
  })

  it('every directory lists its sub-groups first, then courses in ENTRIES order', () => {
    // 根目录下一层是有课程的阶段；其余每个目录都按课程的 entryDir 找到
    expect(outline([])).toEqual(
      STAGES.filter((stage) => ENTRIES.some((e) => e.stage === stage.key)).map((s) => [
        s.key,
        s.name,
      ]),
    )
    const directories = new Set(ENTRIES.map((entry) => entryDir(entry).join('/')))
    for (const dir of directories) {
      const level = dir ? dir.split('/') : []
      const node = dirNode(level)!
      const courses = ENTRIES.filter(
        (entry) => entryHasContent(entry) && entryDir(entry).join('/') === dir,
      )
      // 直接挂在这个目录下的课程：entryDir 到这里就结束了（通识课没有类别、非专业课没有方向）
      const loose = courses.filter((entry) => entryDir(entry).length === level.length)
      // 子分组：阶段下是类别、类别下是方向，各按自己表里的顺序，没有课程的不出现
      const groups = (level.length === 1 ? COURSE_KINDS : level.length === 2 ? TRACKS : [])
        .filter((meta) => courses.some((entry) => entryDir(entry)[level.length] === meta.key))
        .map((meta) => `${dir}/${meta.key}`)
      expect(
        node.children?.map((n) => n.key),
        dir,
      ).toEqual([...groups, ...loose.map((entry) => entry.key)])
    }
  })

  it('dirNode walks the directory path and rejects unknown paths', () => {
    // 某门课所在的目录 = 它的 entryDir，课程节点就在这个目录的下一层
    for (const entry of ENTRIES) {
      const dir = dirNode(entryDir(entry))
      expect(dir?.key, entry.key).toBe(entryDir(entry).join('/'))
      expect(
        dir?.children?.some((n) => n.key === entry.key),
        entry.key,
      ).toBe(true)
    }
    expect(dirNode([])?.children).toBe(COURSE_TREE)
    expect(dirNode(['sophomore', 'nope'])).toBeUndefined()
    expect(dirNode(['freshman', 'basic', 'software'])).toBeUndefined()
    expect(dirNode(['junior', 'basic'])).toBeUndefined()
  })

  it('a paper leaf named after its course gets a distinct key', () => {
    // 分类 key 与入口 key 都叫 sophomore-os：课程节点保留入口 key，题库叶子另起一个
    const os = findNodeByKey('sophomore-os')!
    expect(os.type).toBe('group')
    expect(os.children?.map((n) => [n.key, n.category, n.label])).toEqual([
      ['sophomore-os-ruanguo', 'sophomore-os-ruanguo', '操作系统（软国）'],
      ['paper-sophomore-os', 'sophomore-os', '操作系统'],
    ])
    const jp3 = findNodeByKey('jp-3')!
    expect(jp3.type).toBe('group')
    expect(jp3.children?.find((n) => n.category === 'jp-3')).toMatchObject({
      key: 'paper-jp-3',
      label: '学习通期中',
    })
  })

  it('single-paper courses are leaves named after the course', () => {
    for (const key of ['sophomore-java', 'history']) {
      const entry = findEntry(key)!
      const node = findNodeByKey(key)
      expect(node, `${key} node must exist`).toBeDefined()
      expect(node!.type).toBe('leaf')
      expect(node!.category).toBe(entry.papers[0])
      expect(node!.label).toBe(entry.name)
      expect(node!.icon).toBe(entry.icon)
    }
  })

  it('multi-paper courses are groups whose category leaves match the entry papers', () => {
    for (const entry of ENTRIES.filter((e) => e.papers.length > 1)) {
      const node = findNodeByKey(entry.key)
      expect(node, `${entry.key} node must exist`).toBeDefined()
      expect(node!.type).toBe('group')
      expect(node!.label).toBe(entry.name)
      expect(node!.icon).toBe(entry.icon)
      const categories: string[] = []
      walk(node!.children ?? [], (n) => {
        if (n.category) categories.push(n.category)
      })
      expect([...new Set(categories)], `${entry.key} leaf categories`).toEqual(entry.papers)
    }
  })

  it('note leaves come after paper leaves and keep route / label / requireUnlock', () => {
    for (const entry of ENTRIES.filter((e) => (e.notes?.length ?? 0) > 0)) {
      const node = findNodeByKey(entry.key)
      expect(node, `${entry.key} node must exist`).toBeDefined()
      const children = node!.children ?? []
      const notes = children.filter((c) => c.route)
      expect(
        notes.map((n) => ({ route: n.route, label: n.label, requireUnlock: n.requireUnlock })),
        `${entry.key} note leaves`,
      ).toEqual(
        entry.notes!.map((note) => ({
          route: note.route,
          label: note.label,
          requireUnlock: note.requireUnlock,
        })),
      )
      const lastPaper = children.reduce((last, c, i) => (c.category ? i : last), -1)
      const firstNote = children.findIndex((c) => c.route)
      if (lastPaper >= 0) {
        expect(lastPaper, `${entry.key} notes must come after papers`).toBeLessThan(firstNote)
      }
    }
  })

  it('japanese1 exposes its papers through a words folder', () => {
    const entry = findEntry('japanese1')!
    const course = findNodeByKey('japanese1')
    expect(course?.type).toBe('group')
    const folder = course?.children?.[0]
    expect(folder?.key).toBe('words')
    expect(folder?.type).toBe('group')
    expect(folder?.label).toBe('单词')
    expect(folder?.children?.map((n) => n.category)).toEqual([
      'japanese1-midterm',
      'japanese1-final',
    ])
    // 标准习题集另起一个文件夹，不跟单词混在一起
    const workbook = course?.children?.[1]
    expect(workbook?.key).toBe('workbook')
    expect(workbook?.label).toBe('习题集')
    expect(workbook?.children?.map((n) => n.category)).toEqual(['japanese1-workbook'])
  })

  it('japanese2-exams splits japanese2 into word and grammar leaves', () => {
    const course = findNodeByKey('japanese2-exams')
    expect(course?.type).toBe('group')
    const word = course?.children?.find((n) => n.key === 'jp2-word')
    const grammar = course?.children?.find((n) => n.key === 'jp2-grammar')
    expect(word?.category).toBe('japanese2')
    expect(word?.subBank).toBe('word')
    expect(grammar?.category).toBe('japanese2')
    expect(grammar?.subBank).toBeNull()
  })

  it('every node has a unique key', () => {
    const keys = flatten(COURSE_TREE).map((n) => n.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('leaf categories exist and every category appears in the tree', () => {
    const validCats = new Set(CATEGORIES.map((c) => c.key))
    const seen = new Set<string>()
    walk(COURSE_TREE, (n) => {
      if (n.type === 'leaf' && n.category) {
        expect(validCats.has(n.category), `unknown category ${n.category}`).toBe(true)
        seen.add(n.category)
      }
    })
    expect([...seen].sort(), 'tree must cover every category').toEqual([...validCats].sort())
  })

  it('every leaf has a category or a route', () => {
    walk(COURSE_TREE, (n) => {
      if (n.type === 'leaf') {
        expect(n.category || n.route, `leaf ${n.key} needs a category or a route`).toBeTruthy()
      }
    })
  })

  it('every leaf subBank reference exists in the referenced category', () => {
    const catMap = new Map(CATEGORIES.map((c) => [c.key, c]))
    walk(COURSE_TREE, (n) => {
      if (n.type === 'leaf' && n.category && n.subBank != null) {
        const cat = catMap.get(n.category)
        expect(cat, `category ${n.category} must exist`).toBeDefined()
        const subKeys = (cat!.subBanks ?? []).map((sb) => sb.key)
        expect(
          subKeys.includes(n.subBank!),
          `subBank "${n.subBank}" not found in category "${n.category}"`,
        ).toBe(true)
      }
    })
  })

  it('leaf nodes with requireUnlock do not break the contract when locked', () => {
    walk(COURSE_TREE, (n) => {
      if (n.type === 'leaf' && n.requireUnlock) {
        // requireUnlock 节点允许不挂 category（如纯路由入口）
        expect(n.route || n.category, 'requireUnlock leaf needs route or category').toBeTruthy()
      }
    })
  })
})

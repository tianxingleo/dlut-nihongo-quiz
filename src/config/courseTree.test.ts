import { describe, it, expect } from 'vitest'
import { COURSE_TREE, type TreeNode } from './courseTree'
import { ENTRIES, findEntry } from './entries'
import { STAGES } from './stages'
import { CATEGORIES } from './categories'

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

describe('COURSE_TREE config', () => {
  it('top-level groups mirror STAGES in key, order, label and icon', () => {
    expect(COURSE_TREE.map((n) => n.key)).toEqual(STAGES.map((s) => s.key))
    STAGES.forEach((stage, i) => {
      expect(COURSE_TREE[i]?.label).toBe(stage.name)
      expect(COURSE_TREE[i]?.icon).toBe(stage.icon)
    })
  })

  it('stage children follow the ENTRIES order of their stage', () => {
    STAGES.forEach((stage, i) => {
      expect(
        COURSE_TREE[i]?.children?.map((c) => c.key),
        `stage ${stage.key} children order`,
      ).toEqual(ENTRIES.filter((e) => e.stage === stage.key).map((e) => e.key))
    })
  })

  it('single-paper courses are leaves named after the course', () => {
    for (const key of ['sophomore-os-ruanguo', 'history']) {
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
    expect(folder?.children?.map((n) => n.category)).toEqual(entry.papers)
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

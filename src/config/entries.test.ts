import { describe, it, expect } from 'vitest'
import {
  ENTRIES,
  entryDir,
  entryHasContent,
  entryOfCategory,
  entryTarget,
  findEntry,
  visibleNotes,
  type EntryMeta,
} from './entries'
import { CATEGORIES } from './categories'
import { COURSE_KINDS, TRACKS } from './courseKinds'
import { STAGES } from './stages'

describe('ENTRIES config', () => {
  it('every entry has a unique key / name, an icon, a valid stage and some content', () => {
    expect(new Set(ENTRIES.map((e) => e.key)).size).toBe(ENTRIES.length)
    expect(new Set(ENTRIES.map((e) => e.name)).size).toBe(ENTRIES.length)
    const stageKeys = new Set(STAGES.map((s) => s.key))
    for (const entry of ENTRIES) {
      expect(entry.key, 'entry key must be lowercase letters / digits / hyphens').toMatch(
        /^[a-z0-9-]+$/,
      )
      expect(entry.icon, `${entry.key} is missing an icon`).toBeTruthy()
      expect(stageKeys.has(entry.stage), `${entry.key} has an unknown stage`).toBe(true)
      expect(
        entry.papers.length > 0 || (entry.notes?.length ?? 0) > 0,
        `${entry.key} has neither papers nor notes`,
      ).toBe(true)
    }
  })

  it('referenced categories exist and every category belongs to exactly one entry', () => {
    const keys = new Set(CATEGORIES.map((c) => c.key))
    const seen = new Map<string, string>()
    for (const entry of ENTRIES) {
      expect(new Set(entry.papers).size, `${entry.key} repeats a paper`).toBe(entry.papers.length)
      for (const paper of entry.papers) {
        expect(keys.has(paper), `entry ${entry.key} references unknown category ${paper}`).toBe(
          true,
        )
        expect(
          seen.has(paper),
          `${paper} belongs to both ${seen.get(paper)} and ${entry.key}`,
        ).toBe(false)
        seen.set(paper, entry.key)
      }
    }
    for (const category of CATEGORIES) {
      expect(entryOfCategory(category.key), `${category.key} has no owning entry`).toBeDefined()
    }
  })

  it('groups reference only own papers and partition them without overlap', () => {
    for (const entry of ENTRIES) {
      const groups = entry.groups ?? []
      expect(new Set(groups.map((g) => g.key)).size, `${entry.key} repeats a group key`).toBe(
        groups.length,
      )
      if (groups.length === 0) continue
      const grouped = groups.flatMap((g) => g.papers)
      expect(new Set(grouped).size, `${entry.key} groups repeat a paper`).toBe(grouped.length)
      for (const paper of grouped) {
        expect(
          entry.papers.includes(paper),
          `${entry.key} group references foreign paper ${paper}`,
        ).toBe(true)
      }
      expect([...grouped].sort(), `${entry.key} groups must partition papers`).toEqual(
        [...entry.papers].sort(),
      )
    }
  })

  it('notes have a label, an absolute route and unique routes within the entry', () => {
    for (const entry of ENTRIES) {
      const routes: string[] = []
      for (const note of entry.notes ?? []) {
        expect(note.label, `${entry.key} note is missing a label`).toBeTruthy()
        expect(note.route.startsWith('/'), `${entry.key} note route must start with /`).toBe(true)
        routes.push(note.route)
      }
      expect(new Set(routes).size, `${entry.key} repeats a note route`).toBe(routes.length)
    }
  })

  it('entries are segmented by stage in array order', () => {
    const stageIndex = new Map(STAGES.map((s, i) => [s.key, i]))
    let last = 0
    for (const entry of ENTRIES) {
      const index = stageIndex.get(entry.stage)!
      expect(index, `${entry.key} breaks the stage segmentation`).toBeGreaterThanOrEqual(last)
      last = index
    }
  })

  it('courses outside 通识 carry a kind, and only 专业课 carries a track', () => {
    // 首页目录和侧栏课程树按 kind / track 分组：漏填的课在目录里没地方放
    const kinds = new Set(COURSE_KINDS.map((k) => k.key))
    const tracks = new Set(TRACKS.map((t) => t.key))
    for (const entry of ENTRIES) {
      if (entry.stage === 'general') {
        expect(entry.kind, `${entry.key} is a 通识课 and must not carry a kind`).toBeUndefined()
      } else {
        expect(kinds.has(entry.kind!), `${entry.key} is missing a known kind`).toBe(true)
      }
      if (entry.kind === 'major') {
        expect(tracks.has(entry.track!), `${entry.key} is 专业课 and needs a track`).toBe(true)
      } else {
        expect(entry.track, `${entry.key} is not 专业课 and must not carry a track`).toBeUndefined()
      }
      expect(entryDir(entry).at(-1)).toBe(entry.track ?? entry.kind ?? entry.stage)
    }
  })

  it('stage keys never collide with entry keys', () => {
    // 课程树里年级节点的 key 就是阶段 key，撞名会让目录路径（entryDir）走错节点
    const entryKeys = new Set(ENTRIES.map((e) => e.key))
    for (const stage of STAGES) {
      expect(entryKeys.has(stage.key), `entry key "${stage.key}" collides with a stage`).toBe(false)
    }
  })

  it('courses of the same kind sit next to each other inside a stage', () => {
    // 文件按阶段、类别成段，读起来和首页目录对得上；发布脚本也把新课程插在同类别最后一门之后
    let stage = ''
    let group = ''
    const closed = new Set<string>()
    for (const entry of ENTRIES) {
      const current = entry.track ?? entry.kind ?? ''
      if (entry.stage !== stage) {
        stage = entry.stage
        group = current
        closed.clear()
        continue
      }
      if (current === group) continue
      // 换了一组：刚结束的这一组后面不能再回来
      expect(closed.has(current), `${entry.key} is split from the other "${current}" courses`).toBe(
        false,
      )
      closed.add(group)
      group = current
    }
  })

  it('the soft-country papers of a course come before their generic counterparts', () => {
    for (const entry of ENTRIES) {
      entry.papers.forEach((paper, i) => {
        const j = entry.papers.indexOf(`${paper}-ruanguo`)
        if (j >= 0)
          expect(i, `${entry.key}: ${paper}-ruanguo should come before ${paper}`).toBeGreaterThan(j)
      })
    }
  })

  it('old course routes kept as aliases land on the course that absorbed them', () => {
    // 并进别的课程后，#/sophomore-os-ruanguo 这类收藏、分享出去的链接仍然打得开
    const categoryKeys = new Set(CATEGORIES.map((c) => c.key))
    for (const key of [
      'sophomore-japanese-ruanguo',
      'sophomore-arch',
      'sophomore-os-ruanguo',
      'sophomore-network-ruanguo',
      'sophomore-db-ruanguo',
      'sophomore-discrete-ruanguo',
      'sophomore-prob-ruanguo',
      'sophomore-physics-ruanguo',
    ]) {
      expect(categoryKeys.has(key), `${key} should be a paper`).toBe(true)
      const course = findEntry(key)!
      expect(course, `${key} must resolve`).toBeDefined()
      expect(course.key, `${key} is no longer a course of its own`).not.toBe(key)
      expect(course.papers, `${key} should be a paper of ${course.key}`).toContain(key)
      expect(entryOfCategory(key)?.key).toBe(course.key)
    }
  })

  it('keeps the calculus ownership regression fixed', () => {
    const math = findEntry('math')!
    expect(math.papers).not.toContain('math-1')
    expect(math.papers).not.toContain('math-2')
    const calculus2 = findEntry('calculus2')!
    expect(calculus2.papers).toEqual(['math-1', 'math-2'])
    expect(calculus2.notes?.map((n) => n.route)).toContain('/calculus-notes')
    expect(entryOfCategory('sophomore-arch-ruanguo')?.key).toBe('computer-organization')
    // 军事理论、人工智能基础按实际上课的学期归大一
    expect(findEntry('military')?.stage).toBe('freshman')
    expect(findEntry('ai-basics')?.stage).toBe('freshman')
    expect(findEntry('marxism')?.stage).toBe('sophomore')
  })

  it('entryTarget sends single-paper courses to the bank and note-only courses to the note', () => {
    expect(entryTarget(findEntry('military')!)).toEqual({
      path: '/home',
      query: { category: 'military' },
    })
    expect(entryTarget(findEntry('jp-3')!)).toBe('/jp-3')
    expect(entryTarget(findEntry('physics1')!)).toBe('/physics-notes')
    const japanese2 = findEntry('japanese2-exams')!
    expect(visibleNotes(japanese2, false)).toHaveLength(0)
    expect(visibleNotes(japanese2, true)).toHaveLength(1)
  })

  it('entryHasContent respects the unlock switch for note-only entries', () => {
    expect(entryHasContent(findEntry('military')!)).toBe(true)
    const lockedOnly: EntryMeta = {
      key: 'locked-only',
      name: 'locked-only',
      icon: '锁',
      stage: 'general',
      papers: [],
      notes: [{ label: 'hidden notes', route: '/locked-notes', requireUnlock: true }],
    }
    expect(entryHasContent(lockedOnly, false)).toBe(false)
    expect(entryHasContent(lockedOnly, true)).toBe(true)
  })

  it('findEntry / entryOfCategory behave as expected', () => {
    const first = ENTRIES[0]
    expect(findEntry(first.key)?.name).toBe(first.name)
    expect(findEntry('missing-entry')).toBeUndefined()
    expect(findEntry(undefined)).toBeUndefined()
    expect(entryOfCategory('japanese2')?.key).toBe('japanese2-exams')
    expect(entryOfCategory('jp1-mid24')?.key).toBe('japanese2-exams')
  })
})

import { describe, it, expect } from 'vitest'
import {
  ENTRIES,
  entryHasContent,
  entryOfCategory,
  entryTarget,
  findEntry,
  visibleNotes,
  type EntryMeta,
} from './entries'
import { CATEGORIES } from './categories'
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

  it('soft-country variants come before their generic counterparts', () => {
    ENTRIES.forEach((entry, i) => {
      if (!entry.name.endsWith('（软国）')) return
      const base = entry.name.replace(/（软国）$/, '')
      const j = ENTRIES.findIndex((other) => other.name === base)
      if (j >= 0) expect(i, `${entry.name} must come before ${base}`).toBeLessThan(j)
    })
  })

  it('keeps the calculus ownership regression fixed', () => {
    const math = findEntry('math')!
    expect(math.papers).not.toContain('math-1')
    expect(math.papers).not.toContain('math-2')
    const calculus2 = findEntry('calculus2')!
    expect(calculus2.papers).toEqual(['math-1', 'math-2'])
    expect(calculus2.notes?.map((n) => n.route)).toContain('/calculus-notes')
    expect(entryOfCategory('sophomore-arch-ruanguo')?.key).toBe('computer-organization')
    expect(findEntry('military')?.stage).toBe('general')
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

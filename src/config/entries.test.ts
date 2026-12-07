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
    // 首页目录和侧栏按 kind 分组：漏填的课在目录里没地方放；
    // track 只做专业课卡上的方向角标，不分组，但专业课必须填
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
      expect(entryDir(entry)).toEqual([entry.stage, entry.kind ?? ''].filter(Boolean))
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
    // 并进别的课程后，/sophomore-os-ruanguo 这类收藏、分享出去的链接仍然打得开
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
    expect(calculus2.papers).toEqual([
      'math-1',
      'math-2',
      'calculus2-midterm',
      'calculus2-final',
      'calculus2-exercise',
      'calculus2-mooc',
    ])
    expect(calculus2.notes?.map((n) => n.route)).toContain('/calculus-notes')
    expect(entryOfCategory('sophomore-arch-ruanguo')?.key).toBe('computer-organization')
    // 人工智能基础在云盘 03 大三下；军事理论在 00 与 01 下各有一份，归大一
    expect(findEntry('ai-basics')?.stage).toBe('junior')
    expect(findEntry('military')?.stage).toBe('freshman')
    expect(findEntry('marxism')?.stage).toBe('sophomore')
  })

  it('every course sits in the year of its cloud-drive directory', () => {
    // 大工云盘 /00课程资料 的编号目录，逐门课的对照见 docs/course-classification.md 第 2 节。
    // 年级跟目录编号走，别按「实际上课的学期」挪：挪过一次人工智能基础，首页就把它从大三
    // 挪到了大一。并了软国版与通用版的课按两版共同的目录算
    const cloudDir: Record<string, string> = {
      // 01 大一基础必修课程
      'digital-circuit': '01',
      math: '01',
      calculus2: '01',
      physics1: '01',
      japanese1: '01',
      'listening-speaking': '01',
      military: '01', // 00 与 01 下各有一份，按 01 算
      history: '01',
      'freshman-circuit': '01',
      'freshman-discrete-1': '01',
      'freshman-linear-algebra': '01',
      'freshman-complex-function': '01',
      'freshman-ai-intro': '01',
      'freshman-smart-hardware': '01',
      'freshman-analog-digital': '01',
      'freshman-chemistry': '01',
      'freshman-english-1': '01',
      'freshman-english-2': '01',
      'freshman-thermology': '01',
      'freshman-ic-intro': '01',
      'freshman-c-programming': '01',
      // 02 大二基础必修课程
      'sophomore-os': '02',
      'sophomore-network': '02',
      'sophomore-db': '02',
      'sophomore-ds': '02',
      'sophomore-se-ruanguo': '02',
      'sophomore-java': '02',
      'computer-organization': '02',
      'sophomore-analog': '02',
      'sophomore-digital': '02',
      'sophomore-semiconductor': '02',
      'sophomore-microfab': '02',
      'sophomore-ic-env': '02',
      'sophomore-discrete-2': '02',
      'sophomore-prob': '02',
      'sophomore-numerical-ruanguo': '02',
      'sophomore-mathphys-ruanguo': '02',
      'sophomore-math-cs': '02',
      'sophomore-physics-a2': '02',
      'sophomore-solid': '02',
      'sophomore-thermo': '02',
      'jp-3': '02',
      marxism: '02',
      'sophomore-mao': '02',
      // 03 大三基础必修课程
      'ai-basics': '03',
      'junior-se': '03',
      'junior-compiler': '03',
      'junior-adv-stats': '03',
      'junior-xi-thought': '03',
      'junior-ic-packaging': '03',
      'junior-protocol-stack': '03',
      'junior-semiconductor-device': '03',
      // 00 公共基础通识课程
      party: '00',
      creativity: '00',
      'general-video': '00',
      'general-econ': '00',
      'general-cosmos': '00',
      'general-pop-music': '00',
      'general-art-philosophy': '00',
      // 04/06/08 专业选修与凌水课程：站上无对应年级，归选修与通识课（general）
      'general-software-testing': '04',
      'general-analog-ic': '06',
      'general-digital-ic': '06',
      'general-power-device': '06',
      'general-ai': '08',
      'general-computational-intelligence': '08',
      'general-advanced-ds': '08',
      'general-distributed-system': '08',
      'general-lingshui-circuit-analog': '凌水',
      'general-lingshui-integral-field': '凌水',
      'general-lingshui-discrete': '凌水',
      'general-lingshui-ds': '凌水',
      'general-lingshui-logic': '凌水',
      'general-lingshui-compiler': '凌水',
      'general-lingshui-network': '凌水',
      'general-lingshui-arch': '凌水',
      'general-lingshui-physics-exp': '凌水',
    }
    // 阶段声明的网盘目录（stages.ts 的 source）以两位编号开头，如 01大一基础必修课程
    const stageOfDir: Record<string, string> = {
      ...Object.fromEntries(STAGES.map((s) => [s.source.slice(0, 2), s.key])),
      // 选修分区与凌水校区在站上都归 general
      '04': 'general',
      '06': 'general',
      '08': 'general',
      凌水: 'general',
    }
    for (const entry of ENTRIES) {
      // 云盘里没有的课（下面单独点名）没有目录可对
      if (!(entry.key in cloudDir)) continue
      expect(
        stageOfDir[cloudDir[entry.key]],
        `${entry.key} sits in cloud dir ${cloudDir[entry.key]}`,
      ).toBe(entry.stage)
    }
    // 云盘里没有的课单独点名，别悄悄多出来
    expect(ENTRIES.filter((e) => !(e.key in cloudDir)).map((e) => e.key)).toEqual([
      'japanese2-exams',
    ])
  })

  it('entryTarget sends single-paper courses to the bank and note-only courses to the note', () => {
    expect(entryTarget(findEntry('military')!)).toEqual({
      path: '/home',
      query: { category: 'military' },
    })
    expect(entryTarget(findEntry('jp-3')!)).toBe('/jp-3')
    expect(entryTarget(findEntry('physics1')!)).toBe('/physics1')
    expect(entryTarget(findEntry('digital-circuit')!)).toBe('/digital-circuit')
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

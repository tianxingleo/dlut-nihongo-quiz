/**
 * 课程配置生成器：课程清单（`src/config/manifest.json`）是唯一数据源，
 * 本脚本校验清单并生成运行时配置到 `src/config/generated/`。
 *
 * 用法：
 *   npx tsx scripts/build/generate-config.ts          # 重新生成
 *   npx tsx scripts/build/generate-config.ts --check  # 只校验不断言生成物最新（改清单后忘记跑本脚本会报错）
 *
 * 新增一门课：往清单的 courses 数组里加一项，再跑本脚本。不要手改 generated/ 下的文件。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const CONFIG_DIR = resolve(HERE, '../../src/config')
const MANIFEST_PATH = resolve(CONFIG_DIR, 'manifest.json')
const GENERATED_DIR = resolve(CONFIG_DIR, 'generated')

interface ManifestPaper {
  key: string
  short: string
  long: string
  desc: string
  icon: string
  bankFile: string
  groupOrder?: string[]
  groupViewTitle?: string
  groupViewHint?: string
  subBanks?: {
    key: string
    name: string
    desc: string
    groupOrder: string[]
    requireUnlock?: boolean
    groupViewTitle?: string
    groupViewHint?: string
  }[]
  noShuffle?: boolean
  idPrefixes?: string[]
  sidebarLeaves?: { key?: string; label: string; subBank?: string | null }[]
  scopeFilters?: {
    key: string
    label: string
    desc: string
    questionIds: string[]
    groupOnly?: boolean
  }[]
}

interface ManifestCourse {
  key: string
  name: string
  icon: string
  desc?: string
  stage: string
  kind?: string
  track?: string
  papers: ManifestPaper[]
  groups?: { key: string; name: string; papers: string[] }[]
  notes?: { label: string; route: string; icon?: string; requireUnlock?: boolean }[]
}

interface Manifest {
  version: number
  idPrefixFallback: string
  aliases: Record<string, string>
  courses: ManifestCourse[]
}

const STAGE_ORDER = ['freshman', 'sophomore', 'junior', 'general']
const KINDS = new Set(['major', 'basic', 'language', 'ideology'])
const TRACKS = new Set(['software', 'hardware'])
const KEY_RE = /^[a-z0-9-]+$/

function fail(message: string): never {
  throw new Error(`清单校验失败：${message}`)
}

/** 结构与引用完整性校验（schema 管字段形状，这里管跨条目的引用关系）。 */
function validate(manifest: Manifest): void {
  if (manifest.version !== 1) fail(`version 必须为 1，实际 ${manifest.version}`)
  if (!Array.isArray(manifest.courses) || manifest.courses.length === 0) fail('courses 不能为空')

  const courseKeys = new Set<string>()
  const courseNames = new Set<string>()
  const paperKeys = new Set<string>()
  const shorts = new Set<string>()
  const bankFiles = new Set<string>()
  let lastStageIndex = 0

  for (const course of manifest.courses) {
    if (!KEY_RE.test(course.key)) fail(`课程 key 非法：${course.key}`)
    if (courseKeys.has(course.key)) fail(`课程 key 重复：${course.key}`)
    courseKeys.add(course.key)
    if (courseNames.has(course.name)) fail(`课程名重复：${course.name}`)
    courseNames.add(course.name)
    if (!course.icon) fail(`课程 ${course.key} 缺少 icon`)

    const stageIndex = STAGE_ORDER.indexOf(course.stage)
    if (stageIndex < 0) fail(`课程 ${course.key} 的 stage 非法：${course.stage}`)
    if (stageIndex < lastStageIndex)
      fail(`课程 ${course.key} 打破了按阶段分段的排列（${course.stage} 出现在后面）`)
    lastStageIndex = stageIndex

    if (course.stage === 'general') {
      if (course.kind !== undefined) fail(`通识课 ${course.key} 不能填 kind`)
    } else if (!course.kind || !KINDS.has(course.kind)) {
      fail(`课程 ${course.key} 缺少合法的 kind`)
    }
    if (course.kind === 'major') {
      if (!course.track || !TRACKS.has(course.track)) fail(`专业课 ${course.key} 缺少合法的 track`)
    } else if (course.track !== undefined) {
      fail(`非专业课 ${course.key} 不能填 track`)
    }

    if (course.papers.length === 0 && (course.notes?.length ?? 0) === 0)
      fail(`课程 ${course.key} 既没有 papers 也没有 notes`)

    const ownPapers = new Set<string>()
    for (const paper of course.papers) {
      if (paperKeys.has(paper.key)) fail(`题库 ${paper.key} 被多门课登记`)
      paperKeys.add(paper.key)
      ownPapers.add(paper.key)
      if (shorts.has(paper.short)) fail(`题库 short 重复：${paper.short}`)
      shorts.add(paper.short)
      if (bankFiles.has(paper.bankFile)) fail(`bankFile 重复：${paper.bankFile}`)
      bankFiles.add(paper.bankFile)
      if (
        !paper.key ||
        !paper.short ||
        !paper.long ||
        !paper.desc ||
        !paper.icon ||
        !paper.bankFile
      )
        fail(`题库 ${paper.key} 有必填字段为空`)
      const subKeys = new Set<string>()
      for (const sub of paper.subBanks ?? []) {
        if (subKeys.has(sub.key)) fail(`题库 ${paper.key} 的子题库 key 重复：${sub.key}`)
        subKeys.add(sub.key)
        if (sub.groupOrder.length === 0) fail(`题库 ${paper.key} 的子题库 ${sub.key} 没有题单`)
      }
      for (const leaf of paper.sidebarLeaves ?? []) {
        if (!leaf.label) fail(`题库 ${paper.key} 的侧栏叶子缺少 label`)
        if (leaf.subBank != null && !subKeys.has(leaf.subBank))
          fail(`题库 ${paper.key} 的侧栏叶子引用了不存在的子题库：${leaf.subBank}`)
      }
      const scopeKeys = new Set<string>()
      for (const scope of paper.scopeFilters ?? []) {
        if (scopeKeys.has(scope.key)) fail(`题库 ${paper.key} 的范围 key 重复：${scope.key}`)
        scopeKeys.add(scope.key)
        if (new Set(scope.questionIds).size !== scope.questionIds.length)
          fail(`题库 ${paper.key} 的范围 ${scope.key} 有重复题号`)
        for (const id of scope.questionIds) {
          if (!id.startsWith(`${paper.key}-`))
            fail(`范围 ${paper.key}/${scope.key} 的题号 ${id} 不属于本题库`)
        }
      }
    }

    const groupKeys = new Set<string>()
    const grouped: string[] = []
    for (const group of course.groups ?? []) {
      if (groupKeys.has(group.key)) fail(`课程 ${course.key} 的分组 key 重复：${group.key}`)
      groupKeys.add(group.key)
      for (const paper of group.papers) {
        if (!ownPapers.has(paper)) fail(`课程 ${course.key} 的分组引用了本课之外的题库：${paper}`)
        grouped.push(paper)
      }
    }
    if ((course.groups?.length ?? 0) > 0) {
      const own = [...ownPapers].sort()
      const partitioned = [...grouped].sort()
      if (own.length !== partitioned.length || own.some((key, i) => key !== partitioned[i])) {
        fail(`课程 ${course.key} 的分组必须恰好划分全部 papers，不重不漏`)
      }
    }

    const routes = new Set<string>()
    for (const note of course.notes ?? []) {
      if (!note.label) fail(`课程 ${course.key} 的笔记缺少 label`)
      if (!note.route.startsWith('/')) fail(`课程 ${course.key} 的笔记路由必须以 / 开头`)
      if (routes.has(note.route)) fail(`课程 ${course.key} 的笔记路由重复：${note.route}`)
      routes.add(note.route)
    }
  }

  if (!paperKeys.has(manifest.idPrefixFallback))
    fail(`idPrefixFallback 不是合法题库：${manifest.idPrefixFallback}`)
  for (const [alias, target] of Object.entries(manifest.aliases)) {
    if (courseKeys.has(alias)) fail(`别名 ${alias} 与现存课程 key 撞名`)
    if (!courseKeys.has(target)) fail(`别名 ${alias} 的目标课程不存在：${target}`)
  }

  // id 前缀互不相交：命中顺序才与排列无关
  const prefixes: [string, string][] = []
  for (const course of manifest.courses) {
    for (const paper of course.papers) {
      for (const prefix of paper.idPrefixes ?? []) prefixes.push([paper.key, prefix])
    }
  }
  for (let i = 0; i < prefixes.length; i++) {
    for (let j = i + 1; j < prefixes.length; j++) {
      const [, a] = prefixes[i]
      const [, b] = prefixes[j]
      if (a.startsWith(b) || b.startsWith(a))
        fail(`id 前缀相交：${prefixes[i][0]} 的 ${a} 与 ${prefixes[j][0]} 的 ${b}`)
    }
  }
}

// ─── 生成 ────────────────────────────────────────────────────

const HEADER = `/**
 * 自动生成，不要手改。
 * 数据源：src/config/manifest.json，生成器：scripts/build/generate-config.ts。
 * 改完清单后跑 \`npx tsx scripts/build/generate-config.ts\` 重新生成。
 */
`

function tsString(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
}

const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/

/** 把清单里的纯数据值序列化为 TypeScript 字面量（单引号、无分号，风格与手写一致）。 */
function tsValue(value: unknown, indent: string): string {
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'string') return tsString(value)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]'
    if (value.every((item) => typeof item === 'string' || typeof item === 'number')) {
      const inline = `[${value.map((item) => tsValue(item, indent)).join(', ')}]`
      if (inline.length <= 100 - indent.length) return inline
    }
    const inner = indent + '  '
    return `[\n${value.map((item) => `${inner}${tsValue(item, inner)},`).join('\n')}\n${indent}]`
  }
  const entries = Object.entries(value as Record<string, unknown>)
  if (entries.length === 0) return '{}'
  const inner = indent + '  '
  const lines = entries.map(([key, item]) => {
    const renderedKey = IDENT_RE.test(key) ? key : tsString(key)
    return `${inner}${renderedKey}: ${tsValue(item, inner)},`
  })
  return `{\n${lines.join('\n')}\n${indent}}`
}

function generateCategoryTypes(papers: ManifestPaper[]): string {
  const union = papers.map((paper) => `  | ${tsString(paper.key)}`).join('\n')
  return `${HEADER}export type Category =\n${union}\n`
}

function generateCategories(papers: ManifestPaper[], idPrefixFallback: string): string {
  const metas = papers.map((paper) => {
    const {
      noShuffle: _noShuffle,
      idPrefixes: _idPrefixes,
      sidebarLeaves: _leaves,
      scopeFilters: _scopes,
      ...meta
    } = paper
    return meta
  })
  const noShuffle = papers.filter((paper) => paper.noShuffle).map((paper) => paper.key)
  const prefixBranches = papers.flatMap((paper) =>
    (paper.idPrefixes ?? []).map((prefix) => ({ prefix, key: paper.key })),
  )

  return `${HEADER}import type { CategoryMeta } from '../categories'
import type { Category } from './category-types.generated'

export const CATEGORIES: CategoryMeta[] = ${tsValue(metas, '')}

const CATEGORY_MAP: Record<Category, CategoryMeta> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.key] = c
    return acc
  },
  {} as Record<Category, CategoryMeta>,
)

export function getCategoryMeta(cat: Category): CategoryMeta {
  return CATEGORY_MAP[cat]
}

const hiddenGroupsByCategory = new Map(
  CATEGORIES.map(({ key, subBanks }) => [
    key,
    new Set(subBanks?.filter((bank) => bank.requireUnlock).flatMap((bank) => bank.groupOrder)),
  ]),
)

export function isHiddenQuestionGroup(category: Category, groupId: string): boolean {
  return hiddenGroupsByCategory.get(category)?.has(groupId) ?? false
}

export const NO_SHUFFLE_CATEGORIES: ReadonlySet<Category> = new Set(${tsValue(noShuffle, '')})

export const GROUPED_CATEGORIES: ReadonlySet<Category> = new Set(
  CATEGORIES.filter((c) => c.groupViewTitle).map((c) => c.key),
)

/**
 * 按 questionId 前缀推断所属学科（database.ts version 3 升级用它回填旧库记录）。
 * 仅覆盖升级路径会出现的旧学科前缀；首页进度归属另有更细的分支（含新学科），
 * 不要把新学科前缀加到这里，而是各归各的 startsWith(cat.key + '-')。
 */
export function inferCategoryByIdPrefix(id: string): Category {
${prefixBranches.map(({ prefix, key }) => `  if (id.startsWith(${tsString(prefix)})) return ${tsString(key)}`).join('\n')}
  return ${tsString(idPrefixFallback)}
}
`
}

function generateEntries(manifest: Manifest): string {
  const entries = manifest.courses.map((course) => {
    const papers = course.papers.map((paper) => paper.key)
    return {
      key: course.key,
      name: course.name,
      icon: course.icon,
      ...(course.desc ? { desc: course.desc } : {}),
      stage: course.stage,
      ...(course.kind ? { kind: course.kind } : {}),
      ...(course.track ? { track: course.track } : {}),
      papers,
      ...(course.groups ? { groups: course.groups } : {}),
      ...(course.notes ? { notes: course.notes } : {}),
    }
  })

  return `${HEADER}import type { EntryMeta, EntryNote, EntryTarget } from '../entries'

export const ENTRIES: EntryMeta[] = ${tsValue(entries, '')}

/**
 * 并进别的课程后留下的旧课程路由：\`#/sophomore-os-ruanguo\` 这类收藏过、分享出去的链接
 * 仍然打得开，落到并进去的那门课上。别名不能和现有入口 key 撞名。
 */
const COURSE_ALIASES: Record<string, string> = ${tsValue(manifest.aliases, '')}

/** 按 key（路由参数）找课程；并进别的课程的旧路由按别名认。 */
export function findEntry(key: string | undefined | null): EntryMeta | undefined {
  if (!key) return undefined
  const alias = COURSE_ALIASES[key]
  return ENTRIES.find((entry) => entry.key === (alias ?? key))
}

/**
 * 这门课所在目录的位置：年级 / 课程类别，每一段都是 key
 * （通识课只有年级一段）。目录最多两层：专业课的软件 / 硬件方向
 * 不再是独立的一层，只作为课程卡上的角标展示。
 * 首页目录靠它挑出某一层下的课程，
 * 侧栏课程树（\`./courseTree.ts\`）里分组节点的 key 就是它用 \`/\` 连起来，
 * 所以两边永远是同一套结构。
 */
export function entryDir(entry: Pick<EntryMeta, 'stage' | 'kind'>): string[] {
  return [entry.stage, entry.kind ?? ''].filter(Boolean)
}

/** 这个分类（题库）属于哪门课程。 */
export function entryOfCategory(category: string): EntryMeta | undefined {
  return ENTRIES.find((entry) => (entry.papers as string[]).includes(category))
}

/** 当前看得到的笔记页：标了 \`requireUnlock\` 的只在暗阁解锁后出现。 */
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
  return \`/\${entry.key}\`
}
`
}

function generateScopeFilters(papers: ManifestPaper[]): string {
  const withScopes = papers.filter((paper) => paper.scopeFilters?.length)
  const record: Record<string, unknown> = {}
  for (const paper of withScopes) {
    record[paper.key] = paper.scopeFilters!.map((scope) => ({
      key: scope.key,
      label: scope.label,
      desc: scope.desc,
      questionIds: scope.questionIds,
      ...(scope.groupOnly ? { groupOnly: scope.groupOnly } : {}),
    }))
  }

  return `${HEADER}import type { ScopeFilter } from '../scopeFilters'
import type { Category } from './category-types.generated'

export const SCOPE_FILTERS: Partial<Record<Category, ScopeFilter[]>> = ${tsValue(record, '')}

/** 取某个分类下配置的所有范围（没有就返回空数组） */
export function getScopeFilters(category: Category): ScopeFilter[] {
  return SCOPE_FILTERS[category] ?? []
}

/** 按 key 找某个分类下的范围（URL 参数非法时返回 undefined，调用方忽略即可） */
export function findScopeFilter(
  category: Category,
  key: string | undefined | null,
): ScopeFilter | undefined {
  if (!key) return undefined
  return getScopeFilters(category).find((s) => s.key === key)
}
`
}

function generateLeafOverrides(papers: ManifestPaper[]): string {
  const withLeaves = papers.filter((paper) => paper.sidebarLeaves?.length)
  const record: Record<string, unknown> = {}
  for (const paper of withLeaves) {
    record[paper.key] = paper.sidebarLeaves!.map((leaf) => ({
      type: 'leaf',
      key: leaf.key ?? paper.key,
      label: leaf.label,
      category: paper.key,
      ...(leaf.subBank !== undefined ? { subBank: leaf.subBank } : {}),
    }))
  }

  return `${HEADER}import type { Category } from './category-types.generated'

/**
 * 侧栏叶子的手工覆盖，按分类 key 索引。没列到的分类 = 一片叶子，标题取 \`short\`。
 * 这里的 key 在整棵树里必须唯一（课程节点的 key 是入口 key，别撞上）。
 * 结构与 courseTree.ts 的 TreeNode 叶子兼容（type 固定为 leaf）。
 */
export const LEAF_OVERRIDES: Partial<
  Record<Category, { type: 'leaf'; key: string; label: string; category: Category; subBank?: string | null }[]>
> = ${tsValue(record, '')}
`
}

function main(): void {
  const checkOnly = process.argv.includes('--check')
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as Manifest
  validate(manifest)

  const papers = manifest.courses.flatMap((course) => course.papers)
  const outputs: [string, string][] = [
    ['category-types.generated.ts', generateCategoryTypes(papers)],
    ['categories.generated.ts', generateCategories(papers, manifest.idPrefixFallback)],
    ['entries.generated.ts', generateEntries(manifest)],
    ['scope-filters.generated.ts', generateScopeFilters(papers)],
    ['leaf-overrides.generated.ts', generateLeafOverrides(papers)],
  ]

  if (checkOnly) {
    const stale: string[] = []
    for (const [file, content] of outputs) {
      let current: string | null = null
      try {
        current = readFileSync(resolve(GENERATED_DIR, file), 'utf8')
      } catch {
        current = null
      }
      if (current !== content) stale.push(file)
    }
    if (stale.length > 0) {
      console.error(`生成物已过期（改清单后忘记跑生成器）：${stale.join('、')}`)
      console.error('请跑 npx tsx scripts/build/generate-config.ts 重新生成。')
      process.exit(1)
    }
    console.log(
      `清单校验通过，生成物最新（${manifest.courses.length} 门课，${papers.length} 份题库）。`,
    )
    return
  }

  mkdirSync(GENERATED_DIR, { recursive: true })
  for (const [file, content] of outputs) {
    writeFileSync(resolve(GENERATED_DIR, file), content)
  }
  console.log(
    `已生成 ${outputs.length} 个文件到 src/config/generated/（${manifest.courses.length} 门课，${papers.length} 份题库）。`,
  )
}

main()

/**
 * 笔记页配置表：slug → 笔记内容的唯一映射
 *
 * 路由表（`/notes/:slug` 与旧路由重定向）与笔记页都从这里取配置，
 * 新增一篇笔记只需在这里加一条记录，不用再建壳子页面。
 *
 * 正文用动态导入按需加载，每篇笔记正文是独立分块；
 * 本文件只含元信息，被路由表静态引用也不会拖大首屏体积。
 */

/** 单篇笔记的展示配置 */
export interface NoteConfig {
  /** 路由标识，对应 `/notes/:slug` */
  slug: string
  /** 笔记标题 */
  title: string
  /** 标题旁的小标签 */
  chip?: string
  /** 笔记主体语言：仅 'ja'（日语类）启用假名注音开关与注音逻辑 */
  lang?: 'ja' | 'zh' | 'en'
  /** 是否启用公式渲染 */
  enableKatex?: boolean
  /** 页脚说明 */
  footerNote?: string
  /** 合并前的旧路由，保留做重定向，不断开收藏与外链 */
  legacyPath: string
  /** 旧路由名称（合并前路由表里的名字），重定向记录沿用 */
  legacyName: string
  /** 笔记正文加载器 */
  load: () => Promise<string>
}

export const NOTES: NoteConfig[] = [
  {
    slug: 'grammar',
    title: '核心语法整理',
    chip: '第 26–36 课 + 查漏补缺',
    lang: 'ja',
    legacyPath: '/grammar-notes',
    legacyName: 'grammar-notes',
    load: () => import('../content/grammar-notes.md?raw').then((m) => m.default),
  },
  {
    slug: 'calculus',
    title: '微积分2 · 核心笔记',
    chip: '第 1–18 课',
    lang: 'zh',
    enableKatex: true,
    legacyPath: '/calculus-notes',
    legacyName: 'calculus-notes',
    load: () => import('../content/calculus-notes.md?raw').then((m) => m.default),
  },
  {
    slug: 'digital-circuit',
    title: '数字电路 · 英文术语整理',
    chip: 'Lesson 1—16',
    lang: 'en',
    footerNote: '来源：数字电路课程 PPT（第 1—16 讲，15 个文件）',
    legacyPath: '/digital-circuit-notes',
    legacyName: 'digital-circuit-notes',
    load: () => import('../content/digital-circuit-notes.md?raw').then((m) => m.default),
  },
  {
    slug: 'physics',
    title: '大学物理1 · 复习笔记',
    chip: '期末冲刺',
    lang: 'zh',
    enableKatex: true,
    footerNote: '覆盖力学、振动与波、相对论、静电场 · 含考试范围与不考内容标注',
    legacyPath: '/physics-notes',
    legacyName: 'physics-notes',
    load: () => import('../content/physics-notes.md?raw').then((m) => m.default),
  },
  {
    slug: 'listening-speaking',
    title: '日语听说进阶 · 单词表',
    chip: '大一下',
    lang: 'ja',
    footerNote: '覆盖职场、通勤、日常生活、传统文化等场景 · 含易混词辨析',
    legacyPath: '/listening-speaking-notes',
    legacyName: 'listening-speaking-notes',
    load: () => import('../content/listening-speaking-notes.md?raw').then((m) => m.default),
  },
]

/** 按 slug 取笔记配置，找不到返回 undefined */
export function getNoteConfig(slug: string): NoteConfig | undefined {
  return NOTES.find((note) => note.slug === slug)
}

/** 规范的笔记访问地址 */
export function notePath(slug: string): string {
  return `/notes/${slug}`
}

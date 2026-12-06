import { createRouter, createWebHistory } from 'vue-router'
import type { RouteLocationNormalized } from 'vue-router'
import { findEntry } from '../config/entries'
import { NOTES, notePath } from '../config/notes'

// 笔记页路由：动态路由 + 配置表驱动，slug→内容映射见 `src/config/notes.ts`。
// 旧的独立笔记路由保留做重定向，不断开现有链接与收藏。
const notesRoutes = [
  { path: '/notes/:slug', name: 'notes', component: () => import('../pages/NotesPage.vue') },
  ...NOTES.map((note) => ({
    path: note.legacyPath,
    name: note.legacyName,
    redirect: notePath(note.slug),
  })),
]

// 信息架构收束（两层导航）说明：
//   顶层只有「课程广场 / 我的学习 / 全局搜索 / 设置」；进入课程后由布局层叠加「学科工作台」
//  （面包屑 + 课程切换器 + Tab），工作台 Tab 直接复用下面的既有功能路由。
//   为此新增两个规范地址（与旧地址同内容、可互换），旧地址全部保留可用：
//   - /courses：课程广场的规范别名（内容同 /）
//   - /course/:entryKey：课程页的规范地址（内容同 /:entryKey）
const entryPageGuard = (to: RouteLocationNormalized) =>
  findEntry(to.params.entryKey as string) ? true : { path: '/' }

// GitHub Pages 是纯静态托管，刷新深链接会先落到 public/404.html。
// 404 页把完整路径（含查询串与片段）存入 sessionStorage 后跳回应用根目录，
// 这里在首次导航时取出并恢复，保证刷新与外链直达可用。
const SPA_REDIRECT_KEY = 'spa-redirect'

function consumeStoredRedirect(): string | null {
  try {
    if (typeof sessionStorage === 'undefined') return null
    const raw = sessionStorage.getItem(SPA_REDIRECT_KEY)
    if (!raw) return null
    sessionStorage.removeItem(SPA_REDIRECT_KEY)
    return raw
  } catch {
    return null
  }
}

function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL ?? '/'
  const normalized = base.endsWith('/') ? base.slice(0, -1) : base
  if (normalized && pathname.startsWith(normalized)) {
    const stripped = pathname.slice(normalized.length) || '/'
    return stripped.startsWith('/') ? stripped : `/${stripped}`
  }
  return pathname
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('../pages/LandingPage.vue'),
      alias: '/courses',
    },
    { path: '/home', name: 'home', component: () => import('../pages/HomePage.vue') },
    { path: '/quiz', name: 'quiz', component: () => import('../pages/QuizPage.vue') },
    { path: '/wrong', name: 'wrong', component: () => import('../pages/WrongBookPage.vue') },
    {
      path: '/bookmarks',
      name: 'bookmarks',
      component: () => import('../pages/BookmarksPage.vue'),
    },
    { path: '/history', name: 'history', component: () => import('../pages/HistoryPage.vue') },
    { path: '/analysis', name: 'analysis', component: () => import('../pages/AnalysisPage.vue') },
    { path: '/settings', name: 'settings', component: () => import('../pages/SettingsPage.vue') },
    { path: '/study', name: 'study', component: () => import('../pages/StudyCenterPage.vue') },
    ...notesRoutes,
    {
      path: '/hidden-portal',
      name: 'hidden-portal',
      component: () => import('../pages/HiddenPortal.vue'),
    },
    // 课程页规范地址：/course/<入口 key>，与旧的 /<入口 key> 同内容。
    // 放在所有静态路由之后；不认识的 key 直接回广场（而不是掉进 404 兜底）。
    {
      path: '/course/:entryKey',
      name: 'course',
      component: () => import('../pages/LandingPage.vue'),
      beforeEnter: entryPageGuard,
    },
    // 入口卡（学科/试卷集合）的二级页：路径就是入口 key，清单由 src/config/entries.ts 决定。
    // 旧地址保留可用（书签与外链不断开），新导航统一使用上面的 /course/:entryKey。
    {
      path: '/:entryKey',
      name: 'entry',
      component: () => import('../pages/LandingPage.vue'),
      beforeEnter: entryPageGuard,
    },
    // 兜底：未知路径渲染 404 页，避免主区域空白
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../pages/NotFoundPage.vue'),
    },
  ],
  // 从页面靠下的位置点进去时，新页面要从顶部开始看，不能停在上一个页面的滚动位置。
  // 同一页面内换参数（如课程页切换文件夹、题库页换分类）不动滚动；
  // 首页目录是例外——年级 → 类别 → 方向，每换一层都是换一屏内容，要回到顶部。
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const onPlaza = to.path === '/' || to.path === '/courses'
    const browsing = onPlaza && to.query.dir !== from.query.dir
    return to.path === from.path && !browsing ? undefined : { top: 0 }
  },
})

// 首次导航时恢复深链接，只跑一次，避免干扰正常的前后退与站内跳转。
// 优先级：404 页存的路径 > 旧版 `#/…` 哈希链接（收藏与分享出去的老地址仍可打开）。
let spaRestored = false
router.beforeEach((to) => {
  if (spaRestored) return true
  spaRestored = true
  const stored = consumeStoredRedirect()
  if (stored) {
    try {
      const url = new URL(stored, 'http://localhost')
      const restored = stripBase(url.pathname) + url.search + url.hash
      if (restored && restored !== to.fullPath) return restored
    } catch {
      // 存的内容解析失败就留在首页，不阻断启动
    }
    return true
  }
  try {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
      const legacy = window.location.hash.slice(1)
      if (legacy && legacy !== to.fullPath) return legacy
    }
  } catch {
    // 忽略运行环境差异
  }
  return true
})

export default router

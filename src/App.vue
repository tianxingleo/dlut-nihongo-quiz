<script setup lang="ts">
import UiIcon from './components/ui/UiIcon.vue'
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCategoryStore } from './stores/category'
import { COURSE_TREE } from './config/courseTree'
import { useHiddenSite } from './composables/useHiddenSite'
import { useAI } from './composables/useAI'
import { UI } from './constants'
import { initSync, setSyncStoreAdapter } from './services/sync/syncService'
import { dexieSyncAdapter } from './services/sync/dexieAdapter'
import type { Category } from './types/question'
import { CATEGORIES, getCategoryMeta } from './config/categories'
import { ENTRIES, entryOfCategory, entryTarget, findEntry, visibleNotes } from './config/entries'
import { getNoteConfig } from './config/notes'
import { stageOf } from './config/stages'
import SearchOverlay from './components/layout/SearchOverlay.vue'
import TreeNav from './components/layout/TreeNav.vue'
import WorkspaceBar from './components/layout/WorkspaceBar.vue'
import type { WorkspaceTabKey } from './components/layout/WorkspaceBar.vue'
import ToastContainer from './components/ui/ToastContainer.vue'
import { useOverlay } from './composables/useOverlay'

const router = useRouter()
const route = useRoute()
// 页面组件不再靠 :key 强行重挂载：切参时各页面自己监听 route.query / 订阅 store 来刷新，
// 本地状态也在参数变化时手动重置（见各页面的 watch），避免复用组件留下脏状态。
const categoryStore = useCategoryStore()
const { activeCategory, activeSubBankKey: activeSubBank } = storeToRefs(categoryStore)
const searchOpen = ref(false)
const drawerOpen = ref(false)
// 抽屉弹层行为（焦点移入 / 归还、Esc 关闭、背景滚动锁定）走通用逻辑
const drawerPanel = ref<HTMLElement>()
const drawerBtn = ref<HTMLElement | null>(null)
useOverlay(drawerOpen, {
  panel: drawerPanel,
  trigger: drawerBtn,
  onClose: () => {
    drawerOpen.value = false
  },
})

const { isUnlocked, unlockProgress, startLongPress, cancelLongPress, lock } = useHiddenSite()
const { initAI } = useAI()

function exitHidden() {
  lock()
}

let pressStartX = 0
let pressStartY = 0
function onPressStart(e: MouseEvent | TouchEvent) {
  if (e instanceof MouseEvent) {
    pressStartX = e.clientX
    pressStartY = e.clientY
  } else {
    const t = e.touches[0]
    pressStartX = t.clientX
    pressStartY = t.clientY
  }
  startLongPress()
}
function onPressMove(e: MouseEvent | TouchEvent) {
  let x: number, y: number
  if (e instanceof MouseEvent) {
    x = e.clientX
    y = e.clientY
  } else {
    x = e.touches[0].clientX
    y = e.touches[0].clientY
  }
  if (
    Math.abs(x - pressStartX) > UI.LONG_PRESS_MOVE_THRESHOLD ||
    Math.abs(y - pressStartY) > UI.LONG_PRESS_MOVE_THRESHOLD
  ) {
    cancelLongPress()
  }
}
function onPressEnd() {
  if (unlockProgress.value < 100) {
    cancelLongPress()
  }
}

// 两层导航的顶层：只保留「课程广场 / 我的学习 / 全局搜索 / 设置」。
// 刷题、错题、收藏、统计收进学科工作台 Tab（见 WorkspaceBar），历史页保留旧地址可用。
// 全局搜索是打开检索浮层的按钮（类名 search-trigger 供端到端定位，勿改）。
const topNavLinks = [
  { to: '/', label: '课程广场' },
  { to: '/study', label: '我的学习' },
  { to: '/settings', label: '设置' },
] as const

onMounted(async () => {
  await categoryStore.loadActiveCategory()
  // 初始化 AI 功能
  await initAI()
  // 初始化云端同步：先注册本地库适配器，再恢复连接并在后台检查云端更新
  setSyncStoreAdapter(dexieSyncAdapter)
  initSync()
})

function navigateTo(path: string) {
  drawerOpen.value = false
  router.push(path)
}

let searchTrigger: HTMLElement | null = null
function openSearch(event: MouseEvent) {
  searchTrigger = event.currentTarget as HTMLElement
  searchOpen.value = true
  drawerOpen.value = false
}

async function onSelectLeaf(payload: {
  category: Category
  subBank: string | null
  route?: string
}) {
  drawerOpen.value = false
  if (payload.route) {
    router.push(payload.route)
    return
  }
  if (payload.category !== activeCategory.value) {
    await categoryStore.setActiveCategory(payload.category)
  }
  // 始终设置 subBank（包括 null），切换同 category 内的子题库
  categoryStore.setActiveSubBankKey(payload.subBank)
  router.push('/home')
}

function closeSearch() {
  searchOpen.value = false
  void nextTick(() => {
    if (searchTrigger?.offsetParent) searchTrigger.focus()
    else document.querySelector<HTMLElement>('.nav-drawer-btn')?.focus()
  })
}

function handleSearchNavigate(questionId: string, category: Category) {
  closeSearch()
  router.push({ path: '/quiz', query: { category, ids: questionId } })
}

// ---- 学科工作台：当前课程上下文 ----
function asCategory(value: unknown): Category | undefined {
  return typeof value === 'string' && CATEGORIES.some((c) => c.key === value)
    ? (value as Category)
    : undefined
}

/** 地址栏里显式点的试卷（如 /home?category=history、搜索直达的单题） */
const queryCategory = computed(() => asCategory(route.query.category))
/** 续刷地址里带的试卷（paper 参数首段是学科 key） */
const paperCategory = computed(() => asCategory(String(route.query.paper ?? '').split('|')[0]))

/** 功能页（工作台 Tab 的去向）：一律归入当前学科上下文 */
const WORKSPACE_ROUTE_NAMES = new Set(['home', 'quiz', 'wrong', 'bookmarks', 'history', 'analysis'])

/** 笔记页所属的课程：按笔记配置的旧路由反查课程清单 */
function entryOfNoteSlug(slug: unknown): (typeof ENTRIES)[number] | undefined {
  if (typeof slug !== 'string') return undefined
  const legacyPath = getNoteConfig(slug)?.legacyPath
  if (!legacyPath) return undefined
  return ENTRIES.find((entry) => (entry.notes ?? []).some((note) => note.route === legacyPath))
}

/** 当前课程：课程页参数 > 笔记归属 > 功能页的试卷（显式参数优先于激活学科） */
const workspaceEntry = computed(() => {
  const param = route.params.entryKey
  if (typeof param === 'string' && param) return findEntry(param)
  if (route.name === 'notes') return entryOfNoteSlug(route.params.slug)
  if (typeof route.name === 'string' && WORKSPACE_ROUTE_NAMES.has(route.name)) {
    const cat = queryCategory.value ?? paperCategory.value ?? activeCategory.value
    return entryOfCategory(cat)
  }
  return undefined
})

/** 工作台 Tab 的目标试卷：课程内的显式选择优先，否则取该课程第一份题库 */
const workspaceCategory = computed<Category>(() => {
  const entry = workspaceEntry.value
  if (!entry) return activeCategory.value
  const preferred = queryCategory.value ?? paperCategory.value ?? activeCategory.value
  if ((entry.papers as string[]).includes(preferred)) return preferred
  return (entry.papers[0] as Category | undefined) ?? activeCategory.value
})

const workspaceNotes = computed(() =>
  workspaceEntry.value ? visibleNotes(workspaceEntry.value, isUnlocked.value) : [],
)
const workspaceStageName = computed(() =>
  workspaceEntry.value ? stageOf(workspaceEntry.value.stage).name : '',
)
/** 多份题库的课程才需要在面包屑里点出当前试卷 */
const workspacePaperLabel = computed(() => {
  const entry = workspaceEntry.value
  if (!entry || entry.papers.length <= 1) return undefined
  if (!(entry.papers as string[]).includes(workspaceCategory.value)) return undefined
  return getCategoryMeta(workspaceCategory.value).short
})

/** 当前命中的工作台 Tab；课程页、历史页等不命中任何 Tab */
const workspaceActiveTab = computed<WorkspaceTabKey | ''>(() => {
  if (route.name === 'notes') return 'notes'
  switch (route.path) {
    case '/home':
      return 'overview'
    case '/quiz':
      return 'quiz'
    case '/wrong':
      return 'wrong'
    case '/bookmarks':
      return 'bookmarks'
    case '/analysis':
      return 'stats'
    default:
      return ''
  }
})

/** 在工作台内时顶层的「课程广场」保持高亮，明确当前所处的第一层 */
const plazaActive = computed(
  () => route.path === '/' || route.path === '/courses' || Boolean(workspaceEntry.value),
)

/** 课程页的新规范地址；旧的 /<key> 保留可用 */
function coursePagePath(entryKey: string): string {
  return `/course/${entryKey}`
}

// 工作台 Tab 是真链接（WorkspaceBar 内直达），各目标页从 ?category 自行对齐激活学科，
// 这里不再做"先切 store 再跳转"。

function switchWorkspaceCourse(entryKey: string) {
  const entry = findEntry(entryKey)
  if (!entry || entry.key === workspaceEntry.value?.key) return
  drawerOpen.value = false
  const target = entryTarget(entry, isUnlocked.value)
  // 课程页统一走新规范地址；直达题库与笔记的目标保持原样
  const rewritten =
    typeof target === 'string' && ENTRIES.some((e) => target === `/${e.key}`)
      ? coursePagePath(entry.key)
      : target
  router.push(rewritten)
}
</script>
<template>
  <div class="app-shell">
    <!-- 跳过导航直达主内容 — 键盘用户快捷键 -->
    <a href="#main-content" class="skip-to-content">跳到主内容</a>
    <nav class="nav" aria-label="主导航">
      <div class="nav-inner">
        <div class="nav-left">
          <button
            ref="drawerBtn"
            class="nav-drawer-btn"
            @click="drawerOpen = !drawerOpen"
            :aria-expanded="drawerOpen"
            aria-controls="drawer-panel"
            aria-label="课程菜单"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <RouterLink class="nav-brand" to="/">题库</RouterLink>
        </div>
        <div class="nav-desktop-links">
          <RouterLink
            v-for="l in topNavLinks"
            :key="l.to"
            :to="l.to"
            :class="{ 'plaza-active': l.to === '/' && plazaActive }"
            @click="navigateTo(l.to)"
            >{{ l.label }}</RouterLink
          >
          <button class="search-trigger" @click="openSearch">
            <UiIcon name="search" /> 全局搜索
          </button>
          <a
            class="github-star-btn"
            href="https://github.com/tianxingleo/dlut-nihongo-quiz"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
              <path
                d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"
              />
            </svg>
            <span>Star</span>
          </a>
        </div>
        <div class="nav-right-mobile">
          <button class="nav-search-icon" @click="openSearch" aria-label="搜索">
            <UiIcon name="search" :size="18" />
          </button>
          <a
            class="github-star-btn-mobile"
            href="https://github.com/tianxingleo/dlut-nihongo-quiz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Star"
          >
            <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
              <path
                d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"
              />
            </svg>
          </a>
        </div>
      </div>
    </nav>

    <Transition name="drawer">
      <div v-if="drawerOpen" class="drawer-backdrop" @click="drawerOpen = false">
        <div
          ref="drawerPanel"
          class="drawer-panel"
          id="drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-label="课程导航"
          @click.stop
        >
          <div class="drawer-header">
            <span class="drawer-title">课程导航</span>
            <button class="drawer-close" @click="drawerOpen = false" aria-label="关闭">
              <UiIcon name="close" :size="12" />
            </button>
          </div>
          <div class="drawer-body">
            <div class="drawer-section">
              <div class="drawer-section-title">主导航</div>
              <div class="drawer-nav-links">
                <RouterLink to="/" @click="navigateTo('/')">课程广场</RouterLink>
                <RouterLink to="/study" @click="navigateTo('/study')">我的学习</RouterLink>
                <button class="mobile-search-trigger" @click="openSearch">
                  <UiIcon name="search" /> 全局搜索
                </button>
                <RouterLink to="/settings" @click="navigateTo('/settings')">设置</RouterLink>
              </div>
            </div>
            <div class="drawer-section">
              <div class="drawer-section-title">题库</div>
              <TreeNav
                :nodes="COURSE_TREE"
                :active-category="activeCategory"
                :active-sub-bank="activeSubBank"
                :current-route="route.path"
                :is-unlocked="isUnlocked"
                @select-leaf="onSelectLeaf"
              />
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="fade">
      <WorkspaceBar
        v-if="workspaceEntry"
        :entry="workspaceEntry"
        :category="workspaceCategory"
        :stage-name="workspaceStageName"
        :paper-label="workspacePaperLabel"
        :active-tab="workspaceActiveTab"
        :notes="workspaceNotes"
        @switch-course="switchWorkspaceCourse"
      />
    </Transition>

    <main class="main" id="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <footer class="app-footer">
      <div class="footer-inner">
        <span
          class="footer-copyright"
          tabindex="0"
          role="button"
          aria-label="长按进入暗阁"
          @mousedown="onPressStart"
          @mousemove="onPressMove"
          @mouseup="onPressEnd"
          @mouseleave="onPressEnd"
          @touchstart="onPressStart"
          @touchmove="onPressMove"
          @touchend="onPressEnd"
          @keydown.enter.prevent="startLongPress"
          @keydown.space.prevent="startLongPress"
        >
          <span class="press-ring" :style="{ transform: `scaleX(${unlockProgress / 100})` }"></span>
          题库 &copy; 2025 tianxingleo
        </span>
        <a href="https://github.com/tianxingleo/dlut-nihongo-quiz" target="_blank">GitHub</a>
        <span>Apache-2.0</span>
        <span>DLUT 国际信息与软件学院</span>
        <TransitionGroup name="fade">
          <button
            v-if="isUnlocked"
            key="portal"
            class="footer-exit-btn"
            @click="router.push('/hidden-portal')"
          >
            暗阁
          </button>
          <button v-if="isUnlocked" key="exit" class="footer-exit-btn" @click="exitHidden">
            合上
          </button>
        </TransitionGroup>
      </div>
    </footer>
  </div>

  <SearchOverlay :visible="searchOpen" @close="closeSearch" @navigate="handleSearchNavigate" />
  <ToastContainer />
</template>
<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 跳过导航链接 — 对屏幕阅读器和键盘用户可见，普通用户隐藏 */
.skip-to-content {
  position: absolute;
  top: 0;
  left: 0;
  z-index: var(--z-skip);
  padding: 8px 16px;
  background: var(--accent);
  color: var(--text-on-accent);
  font-size: var(--text-md);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-100%);
  transition: transform var(--dur-fast) var(--ease-ink);
}
.skip-to-content:focus {
  transform: translateY(0);
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.nav {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
}

/* 顶栏内容收进版心，与工作台、主内容左右对齐 */
.nav-inner {
  display: flex;
  align-items: center;
  gap: 14px;
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 24px;
  height: 44px;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.nav-drawer-btn {
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: none;
  border: none;
  padding: 6px 4px;
  cursor: pointer;
  flex-shrink: 0;
}
.nav-drawer-btn span {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--text-primary);
  transition: background 0.18s var(--ease-ink);
  border-radius: var(--radius-none);
}
.nav-drawer-btn:hover span {
  background: var(--accent);
}

.nav-brand {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  flex-shrink: 0;
  letter-spacing: 1px;
  user-select: none;
  text-decoration: none;
}
.nav-brand:hover {
  color: var(--accent);
}

.nav-desktop-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  flex-shrink: 0;
}
.nav-desktop-links a,
.nav-desktop-links button {
  padding: 4px 8px;
  text-decoration: none;
  color: var(--text-secondary);
  font-size: var(--text-base);
  transition:
    color 0.18s var(--ease-ink),
    background 0.18s var(--ease-ink);
  white-space: nowrap;
  border-radius: var(--radius-none);
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: inherit;
}
.nav-desktop-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 8px;
  right: 8px;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transition: transform 0.22s var(--ease-brush);
  transform-origin: left center;
}
.nav-desktop-links a:hover::after {
  transform: scaleX(1);
}
.nav-desktop-links a:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}
.nav-desktop-links a.router-link-exact-active,
.nav-desktop-links a.plaza-active {
  color: var(--accent);
  font-weight: 500;
}
.nav-desktop-links a.router-link-exact-active::after,
.nav-desktop-links a.plaza-active::after {
  transform: scaleX(1);
}

.search-trigger {
  border: 1px solid var(--border);
  color: var(--text-muted);
}
.search-trigger:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* GitHub Star 按钮 */
.github-star-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-none);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size: var(--text-base);
  font-weight: 600;
  text-decoration: none;
  transition:
    border-color 0.2s var(--ease-ink),
    color 0.2s var(--ease-ink),
    background 0.2s var(--ease-ink),
    transform 0.2s var(--ease-ink);
  white-space: nowrap;
}
.github-star-btn:hover {
  border-color: var(--accent);
  background: var(--bg-hover);
  color: var(--accent);
  transform: translateY(-1px);
}
.github-star-btn svg {
  flex-shrink: 0;
}
.github-star-btn-mobile {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  padding: 4px;
  transition: color 0.18s var(--ease-ink);
}
.github-star-btn-mobile:hover {
  color: var(--accent);
}

.nav-right-mobile {
  display: none;
  margin-left: auto;
  align-items: center;
  gap: 8px;
}
.nav-search-icon {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: var(--text-xl);
  padding: 4px;
  cursor: pointer;
  line-height: 1;
}
.nav-search-icon:hover {
  color: var(--accent);
}

/* Drawer */
.drawer-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--overlay);
  z-index: var(--z-drawer);
}
.drawer-panel {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(320px, 86vw);
  background: var(--bg-card);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.drawer-title {
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: 600;
  letter-spacing: 2px;
  color: var(--text-primary);
}
.drawer-close {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: var(--text-lg);
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
}
.drawer-close:hover {
  color: var(--accent);
}
.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0 20px;
}
.drawer-section {
  padding: 8px 12px;
}
.drawer-section + .drawer-section {
  border-top: 1px solid var(--border);
  margin-top: 8px;
  padding-top: 12px;
}
.drawer-section-title {
  font-size: var(--text-xs);
  color: var(--text-muted);
  letter-spacing: 1px;
  margin-bottom: 8px;
  font-weight: 600;
  text-transform: uppercase;
  padding: 0 4px;
}
.drawer-nav-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.drawer-nav-links a,
.drawer-nav-links button {
  display: block;
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  font-size: var(--text-md);
  color: var(--text-primary);
  text-decoration: none;
  background: none;
  border: none;
  font-family: inherit;
  cursor: pointer;
  border-radius: var(--radius-none);
  transition:
    background 0.15s var(--ease-ink),
    color 0.15s var(--ease-ink);
}
.drawer-nav-links a:hover,
.drawer-nav-links button:hover {
  background: var(--bg-hover);
}
.drawer-nav-links a.router-link-exact-active {
  color: var(--accent);
  font-weight: 500;
}
.mobile-search-trigger {
  color: var(--text-muted) !important;
  margin-top: 4px;
}
.mobile-search-trigger:hover {
  color: var(--accent) !important;
}

/* Drawer transitions — 遮罩淡入淡出，面板左右滑进滑出（进出各走正常过渡，不用反向动画模拟） */
.drawer-enter-active {
  transition: opacity 0.18s var(--ease-page);
}
.drawer-leave-active {
  transition: opacity 0.14s var(--ease-ink);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-active .drawer-panel {
  transition: transform 0.22s var(--ease-page);
}
.drawer-leave-active .drawer-panel {
  transition: transform 0.16s var(--ease-ink);
}
.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(-100%);
}

.main {
  flex: 1;
  padding: 32px 24px;
  max-width: var(--container);
  margin: 0 auto;
  width: 100%;
}

.page-fade-enter-active {
  transition:
    opacity 0.22s var(--ease-page),
    transform 0.26s var(--ease-page);
}
.page-fade-leave-active {
  transition:
    opacity 0.14s var(--ease-ink),
    transform 0.16s var(--ease-ink);
}
.page-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .page-fade-enter-active,
  .page-fade-leave-active {
    transition: opacity 0.1s ease;
  }
  .page-fade-enter-from,
  .page-fade-leave-to {
    transform: none;
  }
}

.app-footer {
  padding: 20px 24px;
  border-top: 1px solid var(--border);
  background: var(--bg-card);
  margin-top: auto;
}
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: var(--text-base);
  color: var(--text-muted);
  flex-wrap: wrap;
}
/* 条目内部不断字；分隔点贴着后一个条目走，换行不断成孤点 */
.footer-inner > * {
  white-space: nowrap;
}
.footer-inner > :not(:first-child)::before {
  content: '·';
  margin-right: 10px;
  color: var(--border);
}
.footer-inner a {
  color: var(--text-secondary);
}
.footer-inner a:hover {
  color: var(--accent);
  text-decoration: none;
}
.footer-exit-btn {
  background: none;
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-family: var(--font-display);
  font-size: var(--text-sm);
  letter-spacing: 2px;
  padding: 2px 10px;
  cursor: pointer;
  transition:
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink),
    background 0.18s var(--ease-ink);
}
.footer-exit-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
}

@media (max-width: 640px) {
  .nav-inner {
    gap: 8px;
    padding: 0 12px;
  }
  .nav-desktop-links {
    display: none;
  }
  .nav-right-mobile {
    display: flex;
  }
  .nav-brand {
    font-size: var(--text-lg);
  }
  .main {
    padding: 20px 16px;
  }
  .footer-inner {
    font-size: var(--text-sm);
    gap: 6px;
  }
}

/* Hidden site entrance — long press trigger */
.footer-copyright {
  position: relative;
  cursor: default;
  user-select: none;
  -webkit-user-select: none;
  min-height: 44px;
  min-width: 44px;
  display: inline-flex;
  align-items: center;
  padding: 6px 4px;
}
.press-ring {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--accent);
  opacity: 0.6;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.08s linear;
  pointer-events: none;
}
</style>

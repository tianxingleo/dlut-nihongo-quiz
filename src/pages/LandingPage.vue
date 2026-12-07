<script setup lang="ts">
import { ref, onMounted, computed, watch, defineAsyncComponent } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  pruneInactiveSessions,
  sessionActivityMs,
  sessionModeLabel,
} from '../features/quiz/sessionResume'
import { loadCatalog, summarizeProgress } from '../features/question-bank/questionCatalog'
import { useHiddenSite } from '../composables/useHiddenSite'
import { CATEGORIES, getCategoryMeta } from '../config/categories'
import { findScopeFilter } from '../config/scopeFilters'
import { storeToRefs } from 'pinia'
import { useCategoryStore } from '../stores/category'
import { useStudyProfile } from '../composables/useStudyProfile'
import { useToast } from '../composables/useToast'
import {
  ENTRIES,
  entryDir,
  entryHasContent,
  entryOfCategory,
  entryTarget,
  findEntry,
  visibleNotes,
} from '../config/entries'
import { dirNode, isDirectory, type TreeNode } from '../config/courseTree'
import { TRACKS } from '../config/courseKinds'
import { stageOf } from '../config/stages'
import { db } from '../db/database'
import {
  filterVisibleQuestions,
  loadQuestionBank,
} from '../features/question-bank/questionRepository'
import type { PaperExportSource } from '../features/quiz/paperExport'
import type { Category } from '../types/question'
import type { CategoryMeta } from '../config/categories'
import type { EntryMeta, EntryNote, EntryTarget } from '../config/entries'

const route = useRoute()
const router = useRouter()
const PaperExportDialog = defineAsyncComponent(
  () => import('../components/quiz/PaperExportDialog.vue'),
)
const { isUnlocked } = useHiddenSite()
/** 当前是不是某门课的课程页（路由 `/<入口 key>`，课程清单在 src/config/entries.ts） */
const currentEntry = computed(() => findEntry(route.params.entryKey as string | undefined))
/** 该课程下的某个文件夹分组，顺序就是 entries.ts 里 `papers` 的顺序 */
const currentGroup = computed(() =>
  currentEntry.value?.groups?.find((g) => g.key === route.query.group),
)
const showingFolders = computed(() =>
  Boolean(currentEntry.value?.groups?.length && !currentGroup.value),
)
/** 这门课当前看得到的笔记（标了 requireUnlock 的只在暗阁解锁后出现） */
const entryNotes = computed(() =>
  currentEntry.value ? visibleNotes(currentEntry.value, isUnlocked.value) : [],
)
const folderCards = computed(() =>
  (currentEntry.value?.groups ?? []).map((g) => ({
    ...g,
    count: g.papers.reduce((sum, key) => sum + (counts.value[key] || 0), 0),
    progress: aggregateProgress(g.papers),
  })),
)
const entryPapers = computed(() =>
  (currentGroup.value?.papers ?? currentEntry.value?.papers ?? [])
    .map((key) => getCategoryMeta(key))
    .filter((c): c is CategoryMeta => Boolean(c)),
)
const entryQuestionCount = computed(() =>
  entryPapers.value.reduce((sum, c) => sum + (counts.value[c.key] || 0), 0),
)
const entrySummary = computed(() => {
  const entry = currentEntry.value
  if (!entry) return ''
  const parts = [stageOf(entry.stage).name]
  if (entry.papers.length) {
    parts.push(
      `${entry.papers.length} 份试卷 · ${loading.value || error.value ? '—' : entryQuestionCount.value} 题`,
    )
  }
  if (entryNotes.value.length) parts.push(`${entryNotes.value.length} 篇笔记`)
  return parts.join(' · ')
})

/**
 * 新导航的课程去向：课程页统一走 /course/<key> 规范地址；
 * 单题库直达与单笔记直达保持原样。旧的 /<key> 仍然可用。
 */
function courseTarget(entry: EntryMeta): EntryTarget {
  const target = entryTarget(entry, isUnlocked.value)
  if (typeof target === 'string' && ENTRIES.some((e) => target === `/${e.key}`)) {
    return `/course/${entry.key}`
  }
  return target
}

/** 广场上回望当前上下文：点一下回到正在学的课程工作台 */
const categoryStore = useCategoryStore()
const { activeCategory } = storeToRefs(categoryStore)
const currentCourseEntry = computed(() => entryOfCategory(activeCategory.value))
const studyProfile = useStudyProfile()
const { showToast } = useToast()

async function toggleJoinCourse(courseId: string) {
  try {
    if (studyProfile.isJoined(courseId)) {
      await studyProfile.leave(courseId)
      showToast('已从我的课程移除', 'info')
    } else {
      await studyProfile.join(courseId)
      showToast('已加入我的课程', 'success')
    }
  } catch {
    showToast('操作失败，请重试', 'error')
  }
}

/**
 * 首页的课程卡，每张一行；`dir` 是这门课所在的目录（见 entries.ts 的 entryDir）。
 * 只有一份题库的课程点进去直达题库，其余进课程页再选（规则见 entries.ts 的 entryTarget）。
 */
const courseCards = computed(() =>
  ENTRIES.filter((entry) => entryHasContent(entry, isUnlocked.value)).map((entry) => ({
    dir: entryDir(entry).join('/'),
    key: entry.key,
    name: entry.name,
    icon: entry.icon,
    // 专业课的方向角标（软件 / 硬件）：方向不再是目录的一层，只在这里展示
    trackName: TRACKS.find((t) => t.key === entry.track)?.name ?? '',
    desc: entry.desc || autoDesc(entry),
    notes: visibleNotes(entry, isUnlocked.value),
    to: courseTarget(entry),
    // 行尾的规模：有题库写题数；只有笔记的课程写「笔记」
    count:
      entry.papers.length > 0
        ? `${entry.papers.reduce((sum, key) => sum + (counts.value[key] || 0), 0)} 题`
        : '笔记',
    progress: aggregateProgress(entry.papers),
  })),
)
/** 首页统计条上的课程数 */
const subjectCount = computed(() => courseCards.value.length)

/** 没手写副标题的课程：多份题库写份数；只有一份时用该题库自己的说明（题数在行尾已有，不重复） */
function autoDesc(entry: { papers: Category[]; notes?: EntryNote[] }): string {
  if (entry.papers.length === 0) return '笔记整理'
  if (entry.papers.length !== 1) return `${entry.papers.length} 份试卷 · 按卷选择题单 · 答案解析`
  return getCategoryMeta(entry.papers[0])?.desc.replace(/ · \d+ 题(?= ·|$)/, '') ?? ''
}

/**
 * 首页目录：年级 → 课程类别，最多两层，一层层往里选，`?dir=` 记着走到了哪一层。
 * 走的就是侧栏那棵课程树（src/config/courseTree.ts），所以首页和侧栏永远是一套结构。
 */
const selection = computed(() =>
  typeof route.query.dir === 'string' ? route.query.dir.split('/') : [],
)
/** 当前这一层；路径走不通（没有这一层）时为空，页面只留返回入口 */
const dir = computed(() => dirNode(selection.value))
/** 标题里的面包屑，如「大二 · 专业课」 */
const crumbs = computed(() =>
  selection.value
    .map((_, depth) => dirNode(selection.value.slice(0, depth + 1))?.label)
    .filter(Boolean)
    .join(' · '),
)
/** 还能往下点的分组（年级 / 类别）；没有了就说明这一层直接是课程 */
const subdirs = computed(() => dir.value?.children?.filter(isDirectory) ?? [])
const visibleCourses = computed(() =>
  courseCards.value.filter((course) => course.dir === selection.value.join('/')),
)
/** 我加入的课程（按我的学习里的顺序）：广场顶层直接摆出来，不用再钻目录 */
const myCourses = computed(() => {
  const byKey = new Map(courseCards.value.map((c) => [c.key, c]))
  return studyProfile.visibleCourses.value
    .map((mc) => byKey.get(mc.courseId))
    .filter((c) => c !== undefined)
})
/** 课程名筛选：在目录里按名找课，跨目录平铺结果 */
const courseKeyword = ref('')
const filteredCourses = computed(() => {
  const kw = courseKeyword.value.trim()
  if (!kw) return []
  return courseCards.value.filter((c) => c.name.includes(kw))
})
/** 筛选结果里每门课的所属目录，如「大二 · 专业课」 */
function dirCrumb(dirPath: string): string {
  if (!dirPath) return ''
  const segments = dirPath.split('/')
  return segments
    .map((_, depth) => dirNode(segments.slice(0, depth + 1))?.label)
    .filter(Boolean)
    .join(' · ')
}
/** 某个分组下一共有几门课：它的 key 就是目录路径，下面的课程都在这个路径之下 */
function courseCount(node: TreeNode): number {
  return courseCards.value.filter(
    (course) => course.dir === node.key || course.dir.startsWith(node.key + '/'),
  ).length
}
/** 目录路径走不通（手改的地址、过期的链接）就退到最近的一层有效目录，别把人留在空页面上 */
watch(
  selection,
  (path) => {
    if (!path.length || dirNode(path)) return
    let depth = path.length - 1
    while (depth > 0 && !dirNode(path.slice(0, depth))) depth--
    router.replace({ path: '/', query: depth ? { dir: path.slice(0, depth).join('/') } : {} })
  },
  { immediate: true },
)
const counts = ref<Record<Category, number>>({} as Record<Category, number>)
const categoryProgress = ref<Partial<Record<Category, ReturnType<typeof summarizeProgress>>>>({})
function aggregateProgress(papers: Category[]) {
  const stats = papers.map((key) => categoryProgress.value[key])
  const done = stats.reduce((sum, item) => sum + (item?.done ?? 0), 0)
  const correct = stats.reduce((sum, item) => sum + (item?.correct ?? 0), 0)
  const attempts = stats.reduce((sum, item) => sum + (item?.attempts ?? 0), 0)
  return { done, rate: attempts ? Math.round((correct / attempts) * 100) : 0 }
}
const totalDone = ref(0)
const totalQuestions = ref(0)
const loading = ref(true)
const error = ref('')
const paperExport = ref<PaperExportSource | null>(null)
const loadingPaper = ref<Category | null>(null)
const paperExportError = ref('')
const recent = ref<{
  key: string
  category: Category
  label: string
  index: number
  total: number
}>()

async function openPaperExport(category: Category, title: string) {
  const from = route.fullPath
  paperExportError.value = ''
  loadingPaper.value = category
  try {
    const bank = await loadQuestionBank(category)
    if (route.fullPath !== from) return
    const questions = filterVisibleQuestions(bank, isUnlocked.value)
    if (!questions.length) {
      paperExportError.value = title + '暂无可导出的题目。'
      return
    }
    paperExport.value = { title, questions }
  } catch (e) {
    if (route.fullPath === from) {
      paperExportError.value = e instanceof Error ? e.message : '试卷加载失败，请重试。'
    }
  } finally {
    loadingPaper.value = null
  }
}

watch([() => route.fullPath, isUnlocked], () => {
  paperExport.value = null
  paperExportError.value = ''
})

async function refresh() {
  loading.value = true
  error.value = ''
  try {
    const [banks, stats, sessions] = await Promise.all([
      loadCatalog(),
      db.questionStats.toArray(),
      pruneInactiveSessions(),
    ])
    const statsById = new Map(stats.map((s) => [s.questionId, s]))
    const share = banks.map(({ category, groups }) => ({
      category,
      ids: groups.flatMap((g) => (isUnlocked.value || !g.hidden ? g.ids : [])),
    }))
    counts.value = Object.fromEntries(
      share.map(({ category, ids }) => [category, ids.length]),
    ) as Record<Category, number>
    categoryProgress.value = Object.fromEntries(
      share.map(({ category, ids }) => [category, summarizeProgress(ids, statsById)]),
    )
    totalQuestions.value = share.reduce((sum, { ids }) => sum + ids.length, 0)
    totalDone.value = Object.values(categoryProgress.value).reduce((sum, row) => sum + row.done, 0)
    recent.value = undefined
    const visibleIds = new Map(share.map(({ category, ids }) => [category, new Set(ids)]))
    const latest = Object.entries(sessions)
      .sort(([, a], [, b]) => sessionActivityMs(b) - sessionActivityMs(a))
      .find(([key, session]) => {
        const hasProgress =
          session.lastActivityAt || !session.optionSignatures || session.currentIndex > 0
        const ids = visibleIds.get(key.split('|')[0] as Category)
        return hasProgress && ids && session.questionIds.every((id) => ids.has(id))
      })
    if (latest) {
      const [key, session] = latest
      const bank = banks.find((bank) => bank.category === key.split('|')[0])
      const course = CATEGORIES.find((category) => category.key === bank?.category)
      if (bank && course) {
        const [, scope] = key.split('|')
        const groups = new Set(scope.split(','))
        const title = bank.groups.find((g) => groups.has(g.groupId))?.groupTitle
        // paperKey 第四段可能是范围 key（如 final-44-50）或旧的题型标记，只认范围
        const scopeLabel = findScopeFilter(bank.category as Category, key.split('|')[3])?.label
        const label =
          scope === 'all'
            ? session.mode.startsWith('tag:')
              ? session.mode.slice(4).trim()
              : (scopeLabel ?? '整科练习')
            : scope === 'review' || groups.size > 1
              ? sessionModeLabel(session.mode)
              : title
                ? [title, scopeLabel].filter(Boolean).join(' · ')
                : sessionModeLabel(session.mode)
        recent.value = {
          key,
          category: course.key,
          label: `${course.long} · ${label}`,
          index: session.currentIndex + Number(session.submitted) + 1,
          total: session.totalQuestions,
        }
      }
    }
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载题库失败，请刷新页面重试'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await categoryStore.loadActiveCategory()
  await Promise.all([refresh(), studyProfile.refresh()])
})
watch(isUnlocked, refresh)
</script>

<template>
  <div class="landing">
    <PaperExportDialog v-if="paperExport" :source="paperExport" @close="paperExport = null" />

    <!-- 课程页：某门课的题库与笔记 -->
    <Transition name="fade" mode="out-in">
      <header v-if="currentEntry" key="course-head" class="paper-header">
        <div class="paper-header-top">
          <RouterLink class="btn btn-ghost" :to="currentGroup ? '/' + currentEntry.key : '/'">{{
            currentGroup ? '返回' + currentEntry.name : '返回课程广场'
          }}</RouterLink>
          <button
            type="button"
            class="btn btn-sm"
            :class="studyProfile.isJoined(currentEntry.key) ? 'btn-ghost' : 'btn-outline'"
            @click="toggleJoinCourse(currentEntry.key)"
          >
            <Transition name="fade" mode="out-in">
              <span :key="String(studyProfile.isJoined(currentEntry.key))">{{
                studyProfile.isJoined(currentEntry.key) ? '已加入我的课程' : '加入我的课程'
              }}</span>
            </Transition>
          </button>
        </div>
        <h1>{{ currentEntry.name }}{{ currentGroup ? ' · ' + currentGroup.name : '' }}</h1>
        <p>
          {{ entrySummary
          }}{{
            showingFolders
              ? '，选择分类后查看试卷。'
              : entryPapers.length
                ? '，选择试卷后进入题单。'
                : ''
          }}
        </p>
      </header>

      <!-- 首页 -->
      <section v-else key="hero" class="hero">
        <h1 class="hero-title">期末复习题库</h1>
        <p class="hero-sub">大连理工大学国际信息与软件学院</p>
        <Transition name="fade">
          <div v-if="recent" class="hero-actions">
            <RouterLink
              class="btn btn-accent btn-lg"
              :to="{
                path: '/quiz',
                query: { resume: '1', category: recent.category, paper: recent.key },
              }"
              >继续上次</RouterLink
            >
          </div>
        </Transition>
        <Transition name="fade">
          <p v-if="recent" class="resume-detail">
            {{ recent.label }} · 第 {{ recent.index }}/{{ recent.total }} 题
          </p>
        </Transition>
        <Transition name="fade">
          <p v-if="currentCourseEntry" class="current-course">
            当前课程：{{ currentCourseEntry.name }} ·
            <RouterLink :to="courseTarget(currentCourseEntry)">进入工作台</RouterLink>
          </p>
        </Transition>
      </section>
    </Transition>

    <!-- 我加入的课程：顶层直接摆出来，不用再钻目录 -->
    <Transition name="rise">
      <section
        v-if="!currentEntry && !selection.length && myCourses.length"
        class="my-courses"
        aria-label="我的课程"
      >
        <h2>我的课程</h2>
        <TransitionGroup name="x-list" tag="div" class="my-course-list">
          <RouterLink v-for="c in myCourses" :key="c.key" class="my-course-chip" :to="c.to">
            <span class="sc-icon" aria-hidden="true">{{ c.icon }}</span>
            <span class="my-course-name">{{ c.name }}</span>
            <Transition name="fade" mode="out-in">
              <span :key="loading || error ? 'na' : c.count" class="my-course-count">{{
                loading || error ? '—' : c.count
              }}</span>
            </Transition>
          </RouterLink>
        </TransitionGroup>
        <RouterLink class="btn btn-ghost btn-sm" to="/study">去我的学习管理</RouterLink>
      </section>
    </Transition>

    <section class="subjects" :class="{ 'subjects-index': !currentEntry }">
      <h2>
        {{
          courseKeyword.trim() && !currentEntry
            ? '筛选结果'
            : showingFolders
              ? '选择分类'
              : currentEntry
                ? entryPapers.length
                  ? '选择试卷'
                  : '笔记'
                : crumbs || '选择年级或通识课程'
        }}
      </h2>
      <Transition name="fade">
        <div v-if="!currentEntry" class="course-filter">
          <input
            v-model.trim="courseKeyword"
            type="search"
            placeholder="按课程名筛选…"
            aria-label="按课程名筛选课程"
          />
          <Transition name="fade" mode="out-in">
            <p v-if="courseKeyword" :key="filteredCourses.length" role="status">
              {{
                filteredCourses.length ? `找到 ${filteredCourses.length} 门课程` : '没有匹配的课程'
              }}
            </p>
          </Transition>
        </div>
      </Transition>

      <!-- 首页目录：年级 → 课程类别，最多两层；结构与侧栏课程树同源 -->
      <template v-if="!currentEntry">
        <!-- 按名筛选：跨目录平铺，附所属目录 -->
        <section v-if="courseKeyword" class="subject-grid" aria-label="筛选结果">
          <TransitionGroup name="x-list">
            <div v-for="c in filteredCourses" :key="c.key" class="course-row">
              <RouterLink class="subject-card subject-link course-link" :to="c.to">
                <span class="sc-icon" aria-hidden="true">{{ c.icon }}</span>
                <div class="sc-body">
                  <h4 class="sc-title">
                    <span class="sc-title-text">{{ c.name }}</span>
                    <span v-if="c.trackName" class="sc-tag">{{ c.trackName }}</span>
                    <span v-if="c.notes.length" class="sc-tag">笔记</span>
                  </h4>
                  <p class="sc-desc">{{ c.desc }}</p>
                  <p class="sc-crumb">{{ dirCrumb(c.dir) }}</p>
                  <p v-if="c.progress.done" class="sc-progress-text">
                    已做 {{ c.progress.done }} 题 · 正确率 {{ c.progress.rate }}%
                  </p>
                </div>
                <div class="sc-count">
                  <Transition name="fade" mode="out-in">
                    <span :key="loading || error ? 'na' : c.count">{{
                      loading || error ? '—' : c.count
                    }}</span>
                  </Transition>
                </div>
              </RouterLink>
              <button
                type="button"
                class="btn btn-sm join-btn"
                :class="studyProfile.isJoined(c.key) ? 'btn-ghost' : 'btn-outline'"
                :aria-pressed="studyProfile.isJoined(c.key)"
                @click="toggleJoinCourse(c.key)"
              >
                <Transition name="fade" mode="out-in">
                  <span :key="String(studyProfile.isJoined(c.key))">{{
                    studyProfile.isJoined(c.key) ? '已加入' : '加入'
                  }}</span>
                </Transition>
              </button>
            </div>
          </TransitionGroup>
        </section>
        <template v-else>
          <Transition name="fade">
            <RouterLink
              v-if="selection.length"
              class="btn btn-ghost dir-back"
              :to="{
                path: '/',
                query: { dir: selection.slice(0, -1).join('/') || undefined },
              }"
              >返回上一级</RouterLink
            >
          </Transition>
          <nav v-if="subdirs.length" class="subject-grid" aria-label="课程目录">
            <TransitionGroup name="x-list">
              <RouterLink
                v-for="node in subdirs"
                :key="node.key"
                class="subject-card subject-link dir-option"
                :to="{ path: '/', query: { dir: node.key } }"
              >
                <span class="sc-icon" aria-hidden="true">{{ node.icon }}</span>
                <span class="sc-title">{{ node.label }}</span>
                <span class="sc-count">{{ courseCount(node) }} 门课程</span>
              </RouterLink>
            </TransitionGroup>
          </nav>
          <section v-else>
            <Transition name="fade" mode="out-in">
              <p v-if="!visibleCourses.length" key="none">该分类暂无题库。</p>
              <div v-else key="list" class="subject-grid">
                <TransitionGroup name="x-list">
                  <div v-for="c in visibleCourses" :key="c.key" class="course-row">
                    <RouterLink class="subject-card subject-link course-link" :to="c.to">
                      <span class="sc-icon" aria-hidden="true">{{ c.icon }}</span>
                      <div class="sc-body">
                        <h4 class="sc-title">
                          <span class="sc-title-text">{{ c.name }}</span>
                          <span v-if="c.trackName" class="sc-tag">{{ c.trackName }}</span>
                          <span v-if="c.notes.length" class="sc-tag">笔记</span>
                        </h4>
                        <p class="sc-desc">{{ c.desc }}</p>
                        <p v-if="c.progress.done" class="sc-progress-text">
                          已做 {{ c.progress.done }} 题 · 正确率 {{ c.progress.rate }}%
                        </p>
                      </div>
                      <div class="sc-count">
                        <Transition name="fade" mode="out-in">
                          <span :key="loading || error ? 'na' : c.count">{{
                            loading || error ? '—' : c.count
                          }}</span>
                        </Transition>
                      </div>
                    </RouterLink>
                    <button
                      type="button"
                      class="btn btn-sm join-btn"
                      :class="studyProfile.isJoined(c.key) ? 'btn-ghost' : 'btn-outline'"
                      :aria-pressed="studyProfile.isJoined(c.key)"
                      @click="toggleJoinCourse(c.key)"
                    >
                      <Transition name="fade" mode="out-in">
                        <span :key="String(studyProfile.isJoined(c.key))">{{
                          studyProfile.isJoined(c.key) ? '已加入' : '加入'
                        }}</span>
                      </Transition>
                    </button>
                  </div>
                </TransitionGroup>
              </div>
            </Transition>
          </section>
        </template>
      </template>

      <!-- 课程页 -->
      <div v-else class="subject-grid">
        <TransitionGroup v-if="showingFolders" name="x-list">
          <RouterLink
            v-for="folder in folderCards"
            :key="folder.key"
            class="subject-card subject-link"
            :to="{ path: '/' + currentEntry.key, query: { group: folder.key } }"
          >
            <div class="sc-body">
              <h3 class="sc-title">{{ folder.name }}</h3>
              <p class="sc-desc">{{ folder.papers.length }} 份题库</p>
              <p v-if="folder.progress.done" class="sc-progress-text">
                已做 {{ folder.progress.done }} 题 · 正确率 {{ folder.progress.rate }}%
              </p>
            </div>
            <div class="sc-count">
              <Transition name="fade" mode="out-in">
                <span :key="loading || error ? 'na' : folder.count"
                  >{{ loading || error ? '—' : folder.count }} 题</span
                >
              </Transition>
            </div>
          </RouterLink>
        </TransitionGroup>
        <!-- 选定分类（或本来就没有分类）后才列试卷，与页头文案一致 -->
        <TransitionGroup v-else name="x-list">
          <div v-for="s in entryPapers" :key="s.key" class="paper-row">
            <RouterLink
              class="subject-card subject-link"
              :to="{ path: '/home', query: { category: s.key } }"
            >
              <div class="sc-body">
                <h3 class="sc-title">{{ s.short }}</h3>
                <p class="sc-desc">{{ s.desc }}</p>
                <div class="sc-progress" v-if="categoryProgress[s.key]?.done">
                  <div class="sc-progress-bar">
                    <div
                      class="sc-progress-fill"
                      :style="{
                        transform: `scaleX(${
                          Math.min(
                            100,
                            ((categoryProgress[s.key]?.done ?? 0) / (counts[s.key] || 1)) * 100,
                          ) / 100
                        })`,
                      }"
                    />
                  </div>
                  <span class="sc-progress-text">
                    已做 {{ categoryProgress[s.key]?.done ?? 0 }} 题 · 正确率
                    {{ categoryProgress[s.key]?.rate }}%
                  </span>
                </div>
              </div>
              <div class="sc-count">
                <Transition name="fade" mode="out-in">
                  <span :key="counts[s.key] || 'na'">{{ counts[s.key] || '—' }} 题</span>
                </Transition>
              </div>
            </RouterLink>
            <button
              type="button"
              class="btn btn-outline btn-sm"
              :disabled="loadingPaper !== null"
              :aria-label="'导出试卷：' + s.short"
              @click="openPaperExport(s.key, s.short)"
            >
              <span v-if="loadingPaper === s.key" class="ui-spinner" aria-hidden="true" />{{
                loadingPaper === s.key ? '正在加载…' : '导出试卷'
              }}
            </button>
          </div>
        </TransitionGroup>
        <Transition name="rise">
          <section v-if="entryNotes.length" class="entry-notes" aria-label="笔记">
            <h3 class="entry-notes-title">笔记</h3>
            <TransitionGroup name="x-list">
              <RouterLink
                v-for="note in entryNotes"
                :key="note.route"
                class="subject-card subject-link"
                :to="note.route"
              >
                <span class="sc-icon" aria-hidden="true">{{ note.icon || '文' }}</span>
                <div class="sc-body">
                  <h4 class="sc-title">{{ note.label }}</h4>
                </div>
                <span class="sc-count">笔记</span>
              </RouterLink>
            </TransitionGroup>
          </section>
        </Transition>
      </div>

      <Transition name="fade">
        <p v-if="paperExportError" role="alert">{{ paperExportError }}</p>
      </Transition>
      <Transition name="fade" mode="out-in">
        <p v-if="loading" key="loading" role="status">正在读取题库目录…</p>
        <div v-else-if="error" key="error" role="status">
          {{ error }} <button class="btn btn-outline" @click="refresh">重试</button>
        </div>
      </Transition>
    </section>

    <Transition name="rise">
      <section v-if="!currentEntry && !loading && !error" class="stats-strip" aria-label="题库统计">
        <div class="strip-item">
          <span class="strip-num">{{ totalQuestions.toLocaleString() }}</span>
          <span class="strip-label">题库总量</span>
        </div>
        <div class="strip-divider" />
        <div class="strip-item">
          <span class="strip-num">{{ totalDone.toLocaleString() }}</span>
          <span class="strip-label">已做题数</span>
        </div>
        <div class="strip-divider" />
        <div class="strip-item">
          <span class="strip-num">{{ subjectCount }}</span>
          <span class="strip-label">门课程</span>
        </div>
      </section>
    </Transition>
  </div>
</template>

<style scoped>
.landing {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 24px;
}

.paper-header {
  padding: 40px 0 28px;
}
.paper-header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.paper-header h1 {
  margin: 20px 0 12px;
  font-family: var(--font-display);
  font-size: var(--text-hero);
}
.paper-header p {
  color: var(--text-secondary);
  line-height: 1.7;
}
.subject-link {
  color: inherit;
  text-decoration: none;
}

/* Hero */
.hero {
  padding: 24px 0 28px;
  border-bottom: 1px solid var(--border);
}
.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-hero);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
  overflow-wrap: break-word;
  min-width: 0;
  line-height: 1.2;
}
.hero-sub {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  color: var(--text-secondary);
}
.hero-actions {
  display: flex;
  margin-top: 16px;
}

.resume-detail {
  margin-top: 16px;
  color: var(--text-muted);
  font-size: var(--text-sm);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.current-course {
  margin-top: 12px;
  color: var(--text-muted);
  font-size: var(--text-base);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

/* Stats strip */
.stats-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 32px 0;
  margin-bottom: 64px;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.strip-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 36px;
}
.strip-num {
  font-family: var(--font-display);
  font-size: var(--text-stat);
  font-weight: 600;
  color: var(--text-primary);
}
.strip-label {
  font-size: var(--text-base);
  color: var(--text-muted);
  margin-top: 4px;
}
.strip-divider {
  width: 1px;
  height: 36px;
  background: var(--border);
}

/* Subjects */
.subjects {
  margin-bottom: 72px;
}
.subjects h2,
.my-courses h2 {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  margin-block: 20px 4px;
}
/* 我加入的课程：顶层快捷区，紧凑 chips */
.my-courses {
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}
.my-course-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 12px 0;
  position: relative;
}
.my-course-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  text-decoration: none;
  transition:
    border-color 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink);
}
.my-course-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.my-course-name {
  font-size: var(--text-md);
  font-weight: 500;
}
.my-course-count {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
/* 课程名筛选：输入框走全局表单基线，这里只排位置 */
.course-filter {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 12px 0 4px;
}
.course-filter input {
  width: min(280px, 100%);
}
.course-filter p {
  font-size: var(--text-sm);
  color: var(--text-muted);
}
/* 筛选结果里的所属目录 */
.sc-crumb {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.subject-grid {
  display: flex;
  flex-direction: column;
  /* 列表过渡的离开项绝对定位，锚定在这个容器里 */
  position: relative;
}
.subject-card {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 14px 12px;
  border-bottom: 1px solid var(--border);
  transition: background-color 0.18s var(--ease-ink);
}
.subject-card:hover {
  background-color: var(--bg-hover);
}
.subject-card:focus-visible {
  outline-offset: -2px;
}
.paper-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--border);
}
.paper-row .subject-card {
  border-bottom: 0;
}
.course-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--border);
}
.course-row .subject-card {
  border-bottom: 0;
}
.course-link {
  min-width: 0;
}
.join-btn {
  flex-shrink: 0;
  margin-right: 4px;
}
.sc-body {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.sc-title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: 2px;
}
.sc-desc {
  font-size: var(--text-base);
  color: var(--text-muted);
}
.sc-progress {
  margin-top: 8px;
}
.sc-progress-bar {
  height: 4px;
  background: var(--bg-hover);
  border-radius: var(--radius-none);
  overflow: hidden;
  margin-bottom: 4px;
}
.sc-progress-fill {
  height: 100%;
  width: 100%;
  background: var(--accent);
  border-radius: var(--radius-none);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease-brush);
}
.sc-progress-text {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.sc-count {
  font-size: var(--text-base);
  color: var(--text-secondary);
  font-weight: 500;
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}

/* 首页目录：年级 → 课程类别 → 课程 */
.subjects-index {
  margin-bottom: clamp(32px, 5vw, 56px);
}
.subjects-index h2 {
  margin-bottom: 8px;
}
.dir-back {
  margin-bottom: 12px;
}
.subjects-index .subject-card {
  align-items: center;
  padding-block: 14px;
}
.sc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  font-family: var(--font-display);
  font-size: var(--text-base);
  color: var(--text-secondary);
  background: var(--bg-hover);
}
.sc-title-text {
  line-height: 1.4;
}
.sc-tag {
  margin-left: 8px;
  padding: 1px 6px;
  border: 1px solid var(--border);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: 400;
  color: var(--text-muted);
  vertical-align: middle;
  white-space: nowrap;
}
.subjects-index .sc-title {
  margin-bottom: 4px;
}
.subjects-index .sc-desc {
  line-height: 1.5;
  text-wrap: pretty;
}
/* 目录里的分组（年级 / 类别）只有一行：图标 + 名称 + 这一层下有几门课 */
.subjects-index .dir-option .sc-title {
  flex: 1;
  margin-bottom: 0;
}

/* 课程页里的笔记 */
.entry-notes {
  margin-top: 28px;
  position: relative;
}
.entry-notes-title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: 4px;
}
.entry-notes .subject-card {
  align-items: center;
}
.entry-notes .sc-title {
  margin-bottom: 0;
}

@media (max-width: 640px) {
  .landing {
    padding-inline: 14px;
  }
  .hero {
    padding: 16px 0 20px;
  }
  .stats-strip {
    flex-wrap: wrap;
    gap: 12px;
    padding: 20px 0;
  }
  .strip-item {
    padding: 0 20px;
  }
  .strip-divider {
    display: none;
  }
  .subject-card {
    padding-inline: 4px;
    gap: 8px;
  }
  .subjects-index .subject-card {
    padding-block: 12px;
    gap: 10px;
  }
}
</style>

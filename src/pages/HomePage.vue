<script setup lang="ts">
import UiIcon from '../components/ui/UiIcon.vue'
import { summarizeProgress } from '../features/question-bank/questionCatalog'
import {
  ref,
  shallowRef,
  computed,
  onMounted,
  onBeforeUnmount,
  watch,
  defineAsyncComponent,
} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHiddenSite } from '../composables/useHiddenSite'
import {
  loadQuestionBank,
  filterVisibleQuestions,
} from '../features/question-bank/questionRepository'
import { getAllGroups } from '../features/question-bank/questionAggregate'
import {
  getWeakTags,
  getMasterySummary,
  getWrongQuestionIds,
  getUntouchedQuestionIds,
  getReviewQueue,
} from '../features/review/reviewScheduler'
import { db } from '../db/database'
import {
  clearActiveSession,
  pickSessionForScope,
  pruneInactiveSessions,
  type ActiveSessionMap,
} from '../features/quiz/sessionResume'
import { getDailyAttemptCount, getSetting, resetQuestionStats } from '../db/database'
import { storeToRefs } from 'pinia'
import { useCategoryStore } from '../stores/category'
import { CATEGORIES, GROUPED_CATEGORIES, getCategoryMeta } from '../config/categories'
import { getScopeFilters } from '../config/scopeFilters'
import { STORAGE_KEYS } from '../constants'
import { computeStreak } from '../utils/streak'
import StatCard from '../components/ui/StatCard.vue'
import TagBadge from '../components/ui/TagBadge.vue'
import PageSkeleton from '../components/ui/PageSkeleton.vue'
import ActionMenuButton from '../components/ui/ActionMenuButton.vue'
import type { PaperExportSource } from '../features/quiz/paperExport'
import type { Recommendation } from '../features/review/reviewScheduler'
import type { Question, QuestionStats, QuizMode } from '../types/question'

// 「未做」「错题」按钮共用：点击后弹出顺序/随机选项
const ORDER_ITEMS = [
  { key: 'seq', label: '顺序', value: false },
  { key: 'rnd', label: '随机', value: true },
]

const router = useRouter()
const PaperExportDialog = defineAsyncComponent(
  () => import('../components/quiz/PaperExportDialog.vue'),
)
const route = useRoute()
const categoryStore = useCategoryStore()
const { activeCategory, activeSubBankKey } = storeToRefs(categoryStore)
const { isUnlocked } = useHiddenSite()
const loading = ref(true)
const error = ref('')
const questions = ref<Question[]>([])
const paperExport = shallowRef<PaperExportSource | null>(null)
const groupsWithFillQuestions = computed(
  () => new Set(questions.value.filter((q) => q.questionType === 'fill').map((q) => q.groupId)),
)
const totals = computed(() => {
  const groupIds = currentSubBank.value && new Set(currentSubBank.value.groupOrder)
  const ids = questions.value.filter((q) => !groupIds || groupIds.has(q.groupId)).map((q) => q.id)
  return { total: ids.length, ...summarizeProgress(ids, progressStats.value) }
})
const progressStats = shallowRef(new Map<string, QuestionStats>())
const wrongCount = ref(0)
const recentCorrectRate = ref(0)
const weakTags = ref<Recommendation[]>([])
const mastery = ref({ mastered: 0, learning: 0, weak: 0, untouched: 0 })
const wrongIds = ref<string[]>([])
const untouchedIds = ref<string[]>([])
const reviewDueIds = ref<string[]>([])
/** 所有未完成的会话记录：paperKey → 会话（不同试卷分开存） */
const activeSessionMap = ref<ActiveSessionMap>({})
/** 当前展示的那条记录属于哪份试卷 */
const activeSessionKey = ref('')
const activeSession = computed(() =>
  activeSessionKey.value ? (activeSessionMap.value[activeSessionKey.value] ?? null) : null,
)
const streak = ref(0)
const dailyGoal = ref(30)
const dailyDone = ref(0)
const groupStats = ref<
  Record<
    string,
    {
      total: number
      done: number
      attempts: number
      correct: number
      wrong: number
      wrongIds: string[]
      untouchedIds: string[]
    }
  >
>({})

/** 掌握程度四段的顺序与中文名，进度条与下方标尺共用 */
const MASTERY_FIELDS = [
  { key: 'mastered', label: '已掌握' },
  { key: 'learning', label: '学习中' },
  { key: 'weak', label: '薄弱' },
  { key: 'untouched', label: '未做' },
] as const

/** 标尺单行高度，以及同行相邻标签之间要求的最小水平间距（px） */
const RULER_ROW_HEIGHT = 18
const RULER_LABEL_GAP = 10

/** 估算标签渲染宽度：全角字 12px、数字等半角 7px、空格 3.5px（对应 12px 字号），略高估更安全 */
function estimateLabelWidth(label: string, value: number): number {
  let width = 0
  for (const ch of `${label} ${value}`) {
    width += ch === ' ' ? 3.5 : ch.charCodeAt(0) > 0xff ? 12 : 7
  }
  return width
}

/**
 * 给标尺标签分行：先按分段占比算出每个标签的中心点，若与同行上一个标签挨得太近，
 * 就落到下一行，避免过窄的相邻分段把两个数字挤在一起。
 * width <= 0（还没测量到标尺宽度）时全部放在第一行。
 */
function layoutMasteryRuler<T extends { label: string; value: number }>(
  items: T[],
  width: number,
): { items: (T & { row: number; top: number })[]; height: number } {
  if (!items.length) return { items: [], height: 0 }
  if (width <= 0) {
    return { items: items.map((item) => ({ ...item, row: 0, top: 0 })), height: RULER_ROW_HEIGHT }
  }
  const total = items.reduce((sum, item) => sum + item.value, 0)
  const rowRight: number[] = []
  let placed = 0
  const laid = items.map((item) => {
    const center = total > 0 ? ((placed + item.value / 2) / total) * width : 0
    const half = estimateLabelWidth(item.label, item.value) / 2
    let row = rowRight.findIndex((right) => right + RULER_LABEL_GAP <= center - half)
    if (row < 0) {
      row = rowRight.length
      rowRight.push(Number.NEGATIVE_INFINITY)
    }
    rowRight[row] = center + half
    placed += item.value
    return { ...item, row, top: row * RULER_ROW_HEIGHT }
  })
  return { items: laid, height: rowRight.length * RULER_ROW_HEIGHT }
}

/** 标尺实际像素宽度，用于分行判定；ResizeObserver 让它在容器宽度变化后跟着更新 */
const rulerEl = ref<HTMLElement | null>(null)
const rulerWidth = ref(0)
let rulerObserver: ResizeObserver | null = null

watch(rulerEl, (el) => {
  rulerObserver?.disconnect()
  rulerObserver = null
  if (!el) return
  rulerWidth.value = el.clientWidth
  if (typeof ResizeObserver === 'undefined') return
  rulerObserver = new ResizeObserver((entries) => {
    const width = entries[0]?.contentRect.width ?? 0
    if (width !== rulerWidth.value) rulerWidth.value = width
  })
  rulerObserver.observe(el)
})

onBeforeUnmount(() => rulerObserver?.disconnect())

/**
 * 标尺只列出数量大于 0 的分段：每个槽与同名进度条分段共用同一 flex 权重，
 * 所以数字落在自己色块正下方；数量为 0 的分段没有色块可依附，标签也就不显示。
 */
const masteryRuler = computed(() =>
  layoutMasteryRuler(
    MASTERY_FIELDS.map((field) => ({
      key: field.key,
      label: field.label,
      value: mastery.value[field.key],
    })).filter((item) => item.value > 0),
    rulerWidth.value,
  ),
)

async function refresh() {
  loading.value = true
  error.value = ''
  try {
    const cat = activeCategory.value
    const unlocked = isUnlocked.value
    // 一次拿到题库 + 全表 stats，所有下游函数共享同一份数据，避免重复扫描
    const [rawAll, allStatsArr] = await Promise.all([
      loadQuestionBank(cat),
      db.questionStats.toArray(),
    ])
    // 表站未解锁时，剔除里站专属 groupId（requireUnlock subBank），避免 tag、薄弱、掌握度被污染。
    const all = filterVisibleQuestions(rawAll, unlocked)
    questions.value = all

    const validIds = new Set(all.map((q) => q.id))
    const statsMap = new Map<string, QuestionStats>()
    const relevantStats: QuestionStats[] = []
    for (const s of allStatsArr) {
      if (!validIds.has(s.questionId)) continue
      statsMap.set(s.questionId, s)
      relevantStats.push(s)
    }

    progressStats.value = statsMap
    wrongCount.value = 0
    for (const s of relevantStats) {
      if (s.wrongCount > 0) wrongCount.value++
    }

    // streak 用所有学科的 stats（跨学科仍保持连续），grace period 见 utils/streak.ts
    streak.value = computeStreak(allStatsArr.map((s) => s.lastAttemptAt))

    // recent 正确率：取 attempts 反向，按当前 category 过滤后再切片，
    // 避免 limit(100) 拿到的全是其他 category 导致"近期正确率"失真
    const recentAll = await db.attempts.orderBy('id').reverse().limit(500).toArray()
    const recent = recentAll.filter((a) => validIds.has(a.questionId)).slice(0, 30)
    recentCorrectRate.value =
      recent.length > 0
        ? Math.round((recent.filter((a) => a.isCorrect).length / recent.length) * 100)
        : 0

    // 5 个 reviewScheduler 函数共用一份 stats，避免再扫 5 次
    const [weak, mast, wrong, untouched, reviewQueue] = await Promise.all([
      getWeakTags(cat, { isUnlocked: unlocked }),
      getMasterySummary(cat, allStatsArr, { isUnlocked: unlocked }),
      getWrongQuestionIds(cat, allStatsArr, { isUnlocked: unlocked }),
      getUntouchedQuestionIds(cat, allStatsArr, { isUnlocked: unlocked }),
      getReviewQueue(cat, allStatsArr, { isUnlocked: unlocked }),
    ])
    weakTags.value = weak
    mastery.value = mast
    wrongIds.value = wrong
    untouchedIds.value = untouched
    reviewDueIds.value = reviewQueue

    const groups = getAllGroups(cat)
    const next: typeof groupStats.value = {}
    for (const g of groups) {
      const groupQs = all.filter((q) => q.groupId === g.groupId)
      const groupIds = new Set(groupQs.map((q) => q.id))
      let gDone = 0,
        gAttempts = 0,
        gCorrect = 0,
        gWrong = 0
      for (const id of groupIds) {
        const s = statsMap.get(id)
        if (!s) continue
        if (s.attemptCount > 0) gDone++
        gAttempts += s.attemptCount
        gCorrect += s.correctCount
        if (s.wrongCount > 0) gWrong++
      }
      next[g.groupId] = {
        total: g.count,
        done: gDone,
        attempts: gAttempts,
        correct: gCorrect,
        wrong: gWrong,
        wrongIds: wrong.filter((id) => groupIds.has(id)),
        untouchedIds: groupQs
          .filter((q) => !statsMap.get(q.id) || statsMap.get(q.id)!.attemptCount === 0)
          .map((q) => q.id),
      }
    }
    groupStats.value = next

    // 会话记录按试卷分开存：这里只挑「当前正在看的这套题」的那条来展示
    const sessions = Object.fromEntries(
      Object.entries(await pruneInactiveSessions()).filter(([, session]) =>
        session.questionIds.every((id) => validIds.has(id)),
      ),
    )
    const picked = pickSessionForScope(sessions, {
      category: cat,
      groups: currentSubBank.value?.groupOrder ?? null,
    })
    activeSessionMap.value = sessions
    activeSessionKey.value = picked?.key ?? ''

    // 每日目标
    dailyGoal.value = await getSetting(STORAGE_KEYS.DAILY_GOAL, 30)
    dailyDone.value = await getDailyAttemptCount()

    loading.value = false
  } catch (e) {
    loading.value = false
    error.value = e instanceof Error ? e.message : '加载题库失败，请刷新页面重试'
  }
}

onMounted(async () => {
  await categoryStore.loadActiveCategory()
  const category = CATEGORIES.find((item) => item.key === route.query.category)
  if (category) await categoryStore.setActiveCategory(category.key)
  await refresh()
})

// 不再依赖重挂载：同页切参（?category=）时对齐激活学科，下面的学科监听负责刷新数据
watch(
  () => route.query.category,
  async (category) => {
    const found = CATEGORIES.find((item) => item.key === category)
    if (found && found.key !== activeCategory.value) {
      await categoryStore.setActiveCategory(found.key)
    }
  },
)

// --- 重置题单的二次确认状态：切学科时必须清掉，否则旧题单的确认态会带到新学科 ---
const confirmingGroupId = ref<string | null>(null)
let confirmTimeout: ReturnType<typeof setTimeout> | null = null

watch([activeCategory, isUnlocked], () => {
  paperExport.value = null
  confirmingGroupId.value = null
  refresh()
})

function startQuiz(mode: QuizMode | 'weakness' | 'review', options?: { shuffle?: boolean }) {
  const params: Record<string, string> = {
    category: activeCategory.value,
    mode: mode === 'review' ? 'wrong' : mode,
    fresh: '1',
  }
  if (options?.shuffle) params.shuffle = '1'
  if (mode === 'review' && reviewDueIds.value.length > 0) {
    params.ids = reviewDueIds.value.join(',')
    params.source = 'due'
  } else if (mode === 'wrong' && wrongIds.value.length > 0) {
    params.ids = wrongIds.value.join(',')
  } else if (mode === 'untouched' && untouchedIds.value.length > 0) {
    params.ids = untouchedIds.value.join(',')
  }
  router.push({ path: '/quiz', query: params })
}

function startTagQuiz(tag: string) {
  router.push({ path: '/quiz', query: { category: activeCategory.value, tag, fresh: '1' } })
}

function startGroupQuiz(
  groupId: string,
  mode: 'sequential' | 'random' | 'wrong' | 'untouched',
  options?: { shuffle?: boolean; questionType?: string; scope?: string },
) {
  const s = groupStats.value[groupId]
  if (!s) return
  const params: Record<string, string> = {
    category: activeCategory.value,
    group: groupId,
    mode,
    fresh: '1',
  }
  if (options?.shuffle) params.shuffle = '1'
  if (options?.questionType) params.questionType = options.questionType
  if (options?.scope) params.scope = options.scope
  if (mode === 'wrong' && s.wrongIds.length > 0) {
    params.ids = s.wrongIds.join(',')
  } else if (mode === 'untouched' && s.untouchedIds.length > 0) {
    params.ids = s.untouchedIds.join(',')
  }
  router.push({ path: '/quiz', query: params })
}

/** 按范围练习：错题/未做取全科统计与范围的交集 */
function startScopeQuiz(
  scopeKey: string,
  mode: 'sequential' | 'random' | 'wrong' | 'untouched',
  options?: { shuffle?: boolean },
) {
  const scope = scopeFilters.value.find((s) => s.key === scopeKey)
  if (!scope) return
  const params: Record<string, string> = {
    category: activeCategory.value,
    scope: scopeKey,
    mode,
    fresh: '1',
  }
  if (options?.shuffle) params.shuffle = '1'
  const scopeSet = new Set(scope.questionIds)
  if (mode === 'wrong') {
    const ids = wrongIds.value.filter((id) => scopeSet.has(id))
    if (ids.length === 0) return
    params.ids = ids.join(',')
  } else if (mode === 'untouched') {
    const ids = untouchedIds.value.filter((id) => scopeSet.has(id))
    if (ids.length === 0) return
    params.ids = ids.join(',')
  }
  router.push({ path: '/quiz', query: params })
}

function resumeSession() {
  router.push({ path: '/quiz', query: { resume: '1', paper: activeSessionKey.value } })
}

/** 有存盘会话就续上；没有就当新练习开始：随机顺序、从头开始 */
function continueOrStart() {
  if (activeSession.value) resumeSession()
  else startQuiz('random')
}

/** 只清掉当前这套题的记录，别的试卷的进度不受影响 */
async function discardSession() {
  const key = activeSessionKey.value
  if (!key) return
  await clearActiveSession(key)
  const next = { ...activeSessionMap.value }
  delete next[key]
  activeSessionMap.value = next
  activeSessionKey.value = ''
}

/** 当前这条记录属于哪套题，用于卡片上标明「继续的是哪一份」 */
const activeSessionPaper = computed(() => {
  const key = activeSessionKey.value
  if (!key) return ''
  const [, set = '', tag = '', extra = ''] = key.split('|')
  const sub = meta.value.subBanks?.find((s) => s.groupOrder.join(',') === set)
  const group = set && set !== 'all' ? questions.value.find((q) => q.groupId === set) : null
  // paperKey 第四段可能是范围 key（如 final-44-50）或旧的题型标记（如 fill），只认范围
  const scope = scopeFilters.value.find((s) => s.key === extra)
  const title = sub ? sub.name : (group?.groupTitle ?? '')
  return [title, scope?.label ?? '', tag].filter(Boolean).join(' · ')
})

// --- 重置题单（确认态声明见上面的学科监听处） ---

async function resetGroupStats(groupId: string) {
  const groupQs = questions.value.filter((q) => q.groupId === groupId)
  const questionIds = groupQs.map((q) => q.id)
  // 收集该题单涉及的所有标签
  const tags = [...new Set(groupQs.flatMap((q) => q.tags))]
  await resetQuestionStats(questionIds, tags)
  await refresh()
}

function handleResetGroup(groupId: string) {
  if (confirmingGroupId.value === groupId) {
    if (confirmTimeout) clearTimeout(confirmTimeout)
    confirmTimeout = null
    confirmingGroupId.value = null
    resetGroupStats(groupId)
  } else {
    confirmingGroupId.value = groupId
    if (confirmTimeout) clearTimeout(confirmTimeout)
    confirmTimeout = setTimeout(() => {
      confirmingGroupId.value = null
    }, 3000)
  }
}

const meta = computed(() => getCategoryMeta(activeCategory.value))

const scopeFilters = computed(() => getScopeFilters(activeCategory.value))
const bankScopeFilters = computed(() => scopeFilters.value.filter((scope) => !scope.groupOnly))
const groupScopes = computed(() => {
  const byGroup = new Map<string, { key: string; label: string; count: number }[]>()
  for (const scope of scopeFilters.value) {
    const ids = new Set(scope.questionIds)
    const counts = new Map<string, number>()
    for (const question of questions.value) {
      if (ids.has(question.id)) {
        counts.set(question.groupId, (counts.get(question.groupId) ?? 0) + 1)
      }
    }
    for (const [groupId, count] of counts) {
      const groupScope = { key: scope.key, label: scope.label, count }
      const scopes = byGroup.get(groupId)
      if (scopes) scopes.push(groupScope)
      else byGroup.set(groupId, [groupScope])
    }
  }
  return byGroup
})
/** 每个范围内的错题/未做数：全科统计与范围取交集 */
const scopeCounts = computed(() => {
  const counts: Record<string, { wrong: number; untouched: number }> = {}
  for (const scope of bankScopeFilters.value) {
    const set = new Set(scope.questionIds)
    counts[scope.key] = {
      wrong: wrongIds.value.filter((id) => set.has(id)).length,
      untouched: untouchedIds.value.filter((id) => set.has(id)).length,
    }
  }
  return counts
})

const dailyGoalReached = computed(() => dailyGoal.value > 0 && dailyDone.value >= dailyGoal.value)
const hasSubBanks = computed(() => {
  const sb = meta.value.subBanks
  return Boolean(sb && sb.length > 0)
})
const currentSubBank = computed(() => {
  if (!hasSubBanks.value || !activeSubBankKey.value) return null
  return meta.value.subBanks!.find((s) => s.key === activeSubBankKey.value) || null
})
const visibleSubBanks = computed(() => {
  const sb = meta.value.subBanks
  if (!sb) return []
  if (isUnlocked.value) return sb
  return sb.filter((s) => !s.requireUnlock)
})
const isGroupView = computed(
  () =>
    GROUPED_CATEGORIES.has(activeCategory.value) ||
    (hasSubBanks.value && Boolean(activeSubBankKey.value)),
)
const isWordSubBank = computed(() => activeSubBankKey.value === 'word')
const titleText = computed(() => {
  if (meta.value.long === '综合日语2' && currentSubBank.value) return currentSubBank.value.name
  return meta.value.long === '综合日语2' ? '综合日语2' : meta.value.long
})

function openPaperExport(
  group?: { groupId: string; groupTitle: string },
  scope?: { label: string; questionIds: string[] },
) {
  const groupIds = group ? [group.groupId] : currentSubBank.value?.groupOrder
  const groups = groupIds ? new Set(groupIds) : null
  const ids = scope ? new Set(scope.questionIds) : null
  const selected = questions.value.filter(
    (question) => (!groups || groups.has(question.groupId)) && (!ids || ids.has(question.id)),
  )
  if (selected.length) {
    paperExport.value = {
      title: scope?.label ?? group?.groupTitle ?? currentSubBank.value?.name ?? titleText.value,
      questions: selected,
    }
  }
}

const subtitleText = computed(() => {
  const n = totals.value.total
  const k = activeCategory.value
  if (k === 'japanese2') {
    if (currentSubBank.value) {
      const gCount = currentSubBank.value.groupOrder.length
      const qCount = questions.value.filter((q) =>
        currentSubBank.value!.groupOrder.includes(q.groupId),
      ).length
      if (isWordSubBank.value) return `${qCount} 题 · 第26-36课 · 汉字 / 假名`
      return `${qCount} 题 · ${gCount}大题组`
    }
    return `${n} 题 · 4个子题库 · 综合复习`
  }
  if (k === 'history') return `${n} 题 · 11个刷题单 · 单选/多选/判断`
  if (k === 'party') return `${n} 题 · 7个刷题单 · 单选/多选/判断`
  if (k === 'military') return `${n} 题 · 22个刷题单 · 单选/多选/判断`
  if (k.startsWith('computer-'))
    return `${n} 题 · ${new Set(questions.value.map((q) => q.groupId)).size} 个题单`
  return `${n} 题`
})
const tagSectionTitle = computed(() => (isWordSubBank.value ? '按课/标签复习' : '按语法标签复习'))
// 从可见题目汇总标签，避免显示里站专属内容。
const visibleTags = computed(() => {
  const map = new Map<string, number>()
  for (const q of questions.value) {
    for (const t of q.tags) map.set(t, (map.get(t) || 0) + 1)
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)
})
const weakSectionTitle = computed(() => (isWordSubBank.value ? '薄弱课/标签' : '薄弱语法点'))

function selectSubBank(key: string) {
  categoryStore.setActiveSubBankKey(key)
}

function clearSubBank() {
  categoryStore.setActiveSubBankKey(null)
}

function startSubBankFull(
  mode: 'sequential' | 'random' | 'wrong' | 'untouched',
  options?: { shuffle?: boolean },
) {
  const sb = currentSubBank.value
  if (!sb) return
  const params: Record<string, string> = {
    category: activeCategory.value,
    mode,
    groups: sb.groupOrder.join(','),
    fresh: '1',
  }
  if (options?.shuffle) params.shuffle = '1'
  if (mode === 'wrong') {
    const allWrong: string[] = []
    for (const gid of sb.groupOrder) {
      const s = groupStats.value[gid]
      if (s) allWrong.push(...s.wrongIds)
    }
    if (allWrong.length > 0) params.ids = allWrong.join(',')
  } else if (mode === 'untouched') {
    const allUntouched: string[] = []
    for (const gid of sb.groupOrder) {
      const s = groupStats.value[gid]
      if (s) allUntouched.push(...s.untouchedIds)
    }
    if (allUntouched.length > 0) params.ids = allUntouched.join(',')
  }
  router.push({ path: '/quiz', query: params })
}

const groupViewList = computed(() => {
  const cat = activeCategory.value
  const subBank = hasSubBanks.value ? currentSubBank.value : null
  if (!subBank && !GROUPED_CATEGORIES.has(cat)) return []

  const order = subBank?.groupOrder ?? meta.value.groupOrder ?? []
  const groups = getAllGroups(cat)
  const groupsById = new Map(groups.map((group) => [group.groupId, group]))
  const visibleTitles = new Map(questions.value.map((q) => [q.groupId, q.groupTitle]))
  const ordered = order.flatMap((id) => {
    const group = groupsById.get(id)
    return group ? [{ ...group, groupTitle: visibleTitles.get(id) || group.groupTitle }] : []
  })

  if (subBank) return ordered
  const configuredIds = new Set(order)
  return ordered.concat(groups.filter((group) => !configuredIds.has(group.groupId)))
})

const groupViewSectionTitle = computed(() => {
  if (currentSubBank.value) return currentSubBank.value.groupViewTitle || '题组'
  return meta.value.groupViewTitle || '刷题单'
})
const groupViewHint = computed(() => {
  if (currentSubBank.value) return currentSubBank.value.desc
  return meta.value.groupViewHint || ''
})
</script>
<template>
  <Transition name="fade" mode="out-in">
    <div v-if="loading" key="loading" class="home"><PageSkeleton type="card" /></div>
    <div v-else-if="error" key="error" class="home-error">
      <div class="error-box">
        <h2>加载失败</h2>
        <p>{{ error }}</p>
        <RouterLink to="/">返回课程列表</RouterLink>
        <button class="btn btn-accent" @click="refresh">重试</button>
      </div>
    </div>
    <div v-else key="content" class="home">
      <PaperExportDialog v-if="paperExport" :source="paperExport" @close="paperExport = null" />
      <!-- 返回课程页走工作台面包屑（见 App.vue 的 WorkspaceBar），这里不再重复放返回入口 -->
      <header class="home-header">
        <div class="title-row">
          <h1>{{ titleText }}</h1>
          <span v-if="streak > 0" class="streak-chip" :title="`最近 ${streak} 天连续答题`"
            >连续 {{ streak }} 天</span
          >
        </div>
        <p class="subtitle">{{ subtitleText }}</p>
      </header>

      <section v-if="activeCategory === 'japanese3-n3'" class="section">
        <h2>按题型练习</h2>
        <div class="resume-actions">
          <button class="btn btn-outline" @click="startTagQuiz('完形填空')">完形填空</button>
          <button class="btn btn-outline" @click="startTagQuiz('阅读理解')">阅读理解</button>
        </div>
      </section>

      <section v-if="bankScopeFilters.length > 0" class="section">
        <h2>按范围练习</h2>
        <div v-for="scope in bankScopeFilters" :key="scope.key" class="full-set-bar">
          <div class="full-set-info">
            <h2>{{ scope.label }}</h2>
            <p class="full-set-desc">{{ scope.desc }} · {{ scope.questionIds.length }} 题</p>
          </div>
          <div class="full-set-actions">
            <button class="btn btn-accent" @click="startScopeQuiz(scope.key, 'sequential')">
              顺序
            </button>
            <button class="btn btn-outline" @click="startScopeQuiz(scope.key, 'random')">
              随机
            </button>
            <button class="btn btn-outline" @click="openPaperExport(undefined, scope)">
              导出试卷
            </button>
            <ActionMenuButton
              :label="`未做 (${scopeCounts[scope.key]?.untouched ?? 0})`"
              :items="ORDER_ITEMS"
              :disabled="(scopeCounts[scope.key]?.untouched ?? 0) === 0"
              @select="(shuffle) => startScopeQuiz(scope.key, 'untouched', { shuffle })"
            />
            <ActionMenuButton
              variant="danger"
              :label="`错题 (${scopeCounts[scope.key]?.wrong ?? 0})`"
              :items="ORDER_ITEMS"
              :disabled="(scopeCounts[scope.key]?.wrong ?? 0) === 0"
              @select="(shuffle) => startScopeQuiz(scope.key, 'wrong', { shuffle })"
            />
          </div>
        </div>
      </section>

      <!-- 有存盘会话就是「继续上次」，没有就退化成「开始练习」：随机顺序、从头开始 -->
      <div class="resume-banner">
        <div class="resume-info">
          <span class="resume-title">{{ activeSession ? '继续上次' : '开始练习' }}</span>
          <Transition name="fade">
            <span v-if="activeSession" class="resume-meta-group">
              <span class="resume-meta">{{ activeSessionPaper || titleText }}</span>
              <span class="resume-meta">
                第 {{ activeSession.currentIndex + Number(activeSession.submitted) + 1 }} /
                {{ activeSession.totalQuestions }} 题
              </span>
            </span>
          </Transition>
        </div>
        <div class="resume-actions">
          <button class="btn btn-accent" @click="continueOrStart">
            <Transition name="fade" mode="out-in">
              <span :key="activeSession ? 'resume' : 'start'">{{
                activeSession ? '继续' : '开始'
              }}</span>
            </Transition>
          </button>
          <Transition name="fade">
            <button v-if="activeSession" class="btn btn-ghost" @click="discardSession">放弃</button>
          </Transition>
        </div>
      </div>

      <section class="section" v-if="!isGroupView && !hasSubBanks">
        <h2>快速开始</h2>
        <div class="quick-actions">
          <button class="btn btn-accent" @click="startQuiz('sequential')">顺序刷题</button>
          <button class="btn btn-outline" @click="startQuiz('random')">随机刷题</button>
          <button class="btn btn-outline" :disabled="!totals.total" @click="openPaperExport()">
            导出试卷
          </button>
          <Transition name="fade">
            <ActionMenuButton
              v-if="reviewDueIds.length > 0"
              :label="`待复习 (${reviewDueIds.length})`"
              :items="ORDER_ITEMS"
              @select="(shuffle) => startQuiz('review', { shuffle })"
            />
          </Transition>
          <Transition name="fade">
            <ActionMenuButton
              v-if="untouchedIds.length > 0"
              :label="`未做题 (${untouchedIds.length})`"
              :items="ORDER_ITEMS"
              @select="(shuffle) => startQuiz('untouched', { shuffle })"
            />
          </Transition>
          <Transition name="fade">
            <ActionMenuButton
              v-if="wrongIds.length > 0"
              variant="danger"
              :label="`错题重刷 (${wrongIds.length})`"
              :items="ORDER_ITEMS"
              @select="(shuffle) => startQuiz('wrong', { shuffle })"
            />
          </Transition>
          <button class="btn btn-outline" @click="startQuiz('weakness')">弱点突破</button>
        </div>
      </section>

      <!-- Grammar notes entry — only visible when unlocked -->
      <section
        v-if="isUnlocked && activeCategory === 'japanese2' && activeSubBankKey !== 'word'"
        class="grammar-entry-card"
        role="button"
        tabindex="0"
        aria-label="核心语法整理"
        @click="router.push('/grammar-notes')"
        @keydown.enter="router.push('/grammar-notes')"
        @keydown.space.prevent="router.push('/grammar-notes')"
      >
        <div class="ge-icon" aria-hidden="true">文</div>
        <div class="ge-body">
          <div class="ge-title">核心语法整理</div>
          <div class="ge-sub">第 26–36 课句型 · 变形规则 · 易混辨析 · 速记口诀</div>
        </div>
        <div class="ge-arrow" aria-hidden="true"><UiIcon name="arrow-right" :size="20" /></div>
      </section>

      <!-- Sub-bank selection cards -->
      <Transition name="sb-fade" mode="out-in">
        <section class="section" v-if="hasSubBanks && !activeSubBankKey" key="subbanks">
          <h2>选择题库</h2>
          <p class="section-hint">选择一个子题库进入对应题组</p>
          <TransitionGroup name="x-list" tag="div" class="subbank-grid">
            <div
              v-for="sb in visibleSubBanks"
              :key="sb.key"
              class="subbank-card"
              role="button"
              tabindex="0"
              :aria-label="sb.name"
              @click="selectSubBank(sb.key)"
              @keydown.enter="selectSubBank(sb.key)"
              @keydown.space.prevent="selectSubBank(sb.key)"
            >
              <div class="sb-icon">
                {{ sb.key === 'textbook' ? '文' : sb.key === '2021' ? '試' : '卷' }}
              </div>
              <div class="sb-body">
                <div class="sb-title">{{ sb.name }}</div>
                <div class="sb-desc">{{ sb.desc }}</div>
                <div class="sb-meta">
                  {{ questions.filter((q) => sb.groupOrder.includes(q.groupId)).length }} 题 ·
                  {{ sb.groupOrder.length }} 个分组
                </div>
              </div>
              <div class="sb-arrow"><UiIcon name="arrow-right" :size="20" /></div>
            </div>
          </TransitionGroup>
        </section>

        <!-- Sub-bank group view with full-set bar -->
        <section class="section" v-else-if="hasSubBanks && activeSubBankKey" key="groups">
          <div class="subbank-back-row">
            <button class="btn btn-ghost back-btn" @click="clearSubBank">题库列表</button>
          </div>
          <div class="full-set-bar">
            <div class="full-set-info">
              <h2>{{ currentSubBank?.name }}</h2>
              <p class="full-set-desc">{{ currentSubBank?.desc }}</p>
            </div>
            <div class="full-set-actions">
              <button class="btn btn-accent" @click="startSubBankFull('sequential')">
                刷整套 · 顺序
              </button>
              <button class="btn btn-outline" @click="startSubBankFull('random')">
                刷整套 · 随机
              </button>
              <button class="btn btn-outline" :disabled="!totals.total" @click="openPaperExport()">
                导出试卷
              </button>
              <ActionMenuButton
                label="未做"
                :items="ORDER_ITEMS"
                @select="(shuffle) => startSubBankFull('untouched', { shuffle })"
              />
              <ActionMenuButton
                variant="danger"
                label="错题"
                :items="ORDER_ITEMS"
                @select="(shuffle) => startSubBankFull('wrong', { shuffle })"
              />
            </div>
          </div>
        </section>
      </Transition>

      <!-- Grouped categories (history/party/military): full-set bar + group cards -->
      <section class="section" v-if="isGroupView && !hasSubBanks">
        <div class="full-set-bar">
          <div class="full-set-info">
            <h2>{{ groupViewSectionTitle }}</h2>
            <p class="full-set-desc">{{ groupViewHint }}</p>
          </div>
          <div class="full-set-actions">
            <button class="btn btn-accent" @click="startQuiz('sequential')">刷整套 · 顺序</button>
            <button class="btn btn-outline" @click="startQuiz('random')">刷整套 · 随机</button>
            <button class="btn btn-outline" :disabled="!totals.total" @click="openPaperExport()">
              导出试卷
            </button>
            <ActionMenuButton
              label="未做"
              :items="ORDER_ITEMS"
              @select="(shuffle) => startQuiz('untouched', { shuffle })"
            />
            <ActionMenuButton
              variant="danger"
              label="错题"
              :items="ORDER_ITEMS"
              @select="(shuffle) => startQuiz('wrong', { shuffle })"
            />
          </div>
        </div>
        <TransitionGroup name="x-list" tag="div" class="group-grid">
          <div v-for="g in groupViewList" :key="g.groupId" class="group-card">
            <div class="gc-header">
              <span class="gc-title">{{ g.groupTitle }}</span>
              <span class="gc-count">{{ groupStats[g.groupId]?.total ?? g.count }} 题</span>
            </div>
            <div class="gc-stats">
              <span
                >已做 <strong>{{ groupStats[g.groupId]?.done ?? 0 }}</strong></span
              >
              <span
                >正确率
                <strong>{{
                  groupStats[g.groupId] && groupStats[g.groupId].attempts
                    ? Math.round(
                        (groupStats[g.groupId].correct / groupStats[g.groupId].attempts) * 100,
                      ) + '%'
                    : '--'
                }}</strong></span
              >
              <span
                >错题 <strong>{{ groupStats[g.groupId]?.wrong ?? 0 }}</strong></span
              >
            </div>
            <div class="gc-actions">
              <button
                class="btn btn-accent btn-sm"
                @click="startGroupQuiz(g.groupId, 'sequential')"
              >
                顺序
              </button>
              <button class="btn btn-outline btn-sm" @click="startGroupQuiz(g.groupId, 'random')">
                随机
              </button>
              <button
                class="btn btn-outline btn-sm"
                :disabled="!groupStats[g.groupId]?.total"
                @click="openPaperExport(g)"
              >
                导出试卷
              </button>
              <button
                v-if="groupsWithFillQuestions.has(g.groupId)"
                class="btn btn-outline btn-sm"
                @click="startGroupQuiz(g.groupId, 'sequential', { questionType: 'fill' })"
              >
                填空题
              </button>
              <button
                v-for="scope in groupScopes.get(g.groupId)"
                :key="scope.key"
                class="btn btn-outline btn-sm"
                @click="startGroupQuiz(g.groupId, 'sequential', { scope: scope.key })"
              >
                刷{{ scope.label }}（{{ scope.count }}题）
              </button>
              <ActionMenuButton
                variant="danger"
                size="sm"
                :label="`错题 (${groupStats[g.groupId]?.wrongIds.length ?? 0})`"
                :items="ORDER_ITEMS"
                :disabled="(groupStats[g.groupId]?.wrongIds.length ?? 0) === 0"
                @select="(shuffle) => startGroupQuiz(g.groupId, 'wrong', { shuffle })"
              />
              <ActionMenuButton
                size="sm"
                :label="`未做 (${groupStats[g.groupId]?.untouchedIds.length ?? 0})`"
                :items="ORDER_ITEMS"
                :disabled="(groupStats[g.groupId]?.untouchedIds.length ?? 0) === 0"
                @select="(shuffle) => startGroupQuiz(g.groupId, 'untouched', { shuffle })"
              />
              <button
                class="btn btn-sm"
                :class="confirmingGroupId === g.groupId ? 'btn-confirm' : 'btn-ghost'"
                :disabled="(groupStats[g.groupId]?.done ?? 0) === 0"
                @click="handleResetGroup(g.groupId)"
              >
                <Transition name="fade" mode="out-in">
                  <span :key="confirmingGroupId === g.groupId ? 'confirm' : 'reset'">{{
                    confirmingGroupId === g.groupId ? '确认重置' : '重置'
                  }}</span>
                </Transition>
              </button>
            </div>
          </div>
        </TransitionGroup>
      </section>

      <section class="progress-summary" aria-label="练习进度">
        <div class="summary-item">
          <span>今日目标（跨学科）</span>
          <strong>{{ dailyDone }} / {{ dailyGoal }} 题</strong>
          <Transition name="fade">
            <span v-if="dailyGoalReached">已达成</span>
          </Transition>
        </div>
        <div class="summary-item">
          <span>总进度</span>
          <strong>已做 {{ totals.done }} 题</strong>
          <span>共 {{ totals.total }} 题</span>
        </div>
      </section>

      <div class="stats-row">
        <StatCard label="待复习" :value="reviewDueIds.length" sub="间隔重复到期" />
        <StatCard label="错题数" :value="wrongIds.length" sub="错题重刷优先" />
        <StatCard label="总正确率" :value="totals.attempts ? totals.rate + '%' : '--'" />
        <StatCard
          label="近期正确率"
          :value="totals.done ? recentCorrectRate + '%' : '--'"
          sub="近30题"
        />
      </div>

      <section class="section">
        <h2>掌握程度</h2>
        <!-- 数量为 0 的分段不渲染；数字统一放到色块正下方的标尺里 -->
        <div class="mastery-bar">
          <div
            v-if="mastery.mastered > 0"
            class="seg mastered"
            :style="{ flex: mastery.mastered }"
          />
          <div
            v-if="mastery.learning > 0"
            class="seg learning"
            :style="{ flex: mastery.learning }"
          />
          <div v-if="mastery.weak > 0" class="seg weak" :style="{ flex: mastery.weak }" />
          <div
            v-if="mastery.untouched > 0"
            class="seg untouched"
            :style="{ flex: mastery.untouched }"
          />
        </div>
        <div ref="rulerEl" class="mastery-ruler" :style="{ height: masteryRuler.height + 'px' }">
          <div
            v-for="item in masteryRuler.items"
            :key="item.key"
            class="mr-slot"
            :style="{ flex: item.value }"
          >
            <span class="mr-label" :style="{ top: item.top + 'px' }"
              >{{ item.label }} <strong>{{ item.value }}</strong></span
            >
          </div>
        </div>
      </section>

      <section class="section" v-if="weakTags.length > 0 && !isGroupView">
        <h2>{{ weakSectionTitle }}</h2>
        <TransitionGroup name="x-list" tag="div" class="weak-list">
          <div
            v-for="w in weakTags.slice(0, 6)"
            :key="w.tag"
            class="weak-item"
            role="button"
            tabindex="0"
            :aria-label="`刷${w.tag}`"
            @click="startTagQuiz(w.tag)"
            @keydown.enter="startTagQuiz(w.tag)"
            @keydown.space.prevent="startTagQuiz(w.tag)"
          >
            <div class="weak-info">
              <span class="weak-tag">{{ w.tag }}</span>
              <span class="weak-rate">正确率 {{ w.correctRate }}%</span>
            </div>
            <div class="weak-bar-bg">
              <div
                class="weak-bar"
                :style="{
                  transform: `scaleX(${w.correctRate / 100})`,
                  background:
                    w.correctRate < 50
                      ? 'var(--wrong)'
                      : w.correctRate < 70
                        ? 'var(--warning)'
                        : 'var(--correct)',
                }"
              />
            </div>
            <span class="weak-arrow">&rarr;</span>
          </div>
        </TransitionGroup>
      </section>

      <section class="section" v-if="!isGroupView">
        <h2>{{ tagSectionTitle }}</h2>
        <TransitionGroup name="x-list" tag="div" class="tag-cloud">
          <TagBadge
            v-for="t in visibleTags"
            :key="t.tag"
            :tag="t.tag"
            :clickable="true"
            @click="startTagQuiz(t.tag)"
          />
        </TransitionGroup>
      </section>
    </div>
  </Transition>
</template>
<style scoped>
.home {
  max-width: 900px;
  margin: 0 auto;
}

.home-header {
  margin-bottom: 28px;
}
.title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
h1 {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
  margin-bottom: 4px;
  letter-spacing: 1px;
}
.subtitle {
  color: var(--text-secondary);
  font-size: var(--text-md);
}
.streak-chip {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 2px 8px;
  font-family: var(--font-mono);
  letter-spacing: 0.5px;
}

.resume-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  margin-bottom: 24px;
  border: 1px solid var(--border);
  background: var(--bg-card);
}
.resume-info {
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.resume-title {
  font-weight: 600;
  font-size: var(--text-md);
}
.resume-meta {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}
/* 会话明细两行包一层做淡入淡出，保持纵向排列 */
.resume-meta-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.resume-actions {
  flex-shrink: 0;
  display: flex;
  gap: 8px;
}

.progress-summary {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding-block: 12px;
  margin-bottom: 16px;
  border-block: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: var(--text-base);
  font-variant-numeric: tabular-nums;
}
.summary-item {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.summary-item strong {
  color: var(--text-primary);
}

.stats-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.section {
  margin-bottom: 32px;
}
.section h2 {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: 14px;
  color: var(--text-primary);
}

.mastery-bar {
  display: flex;
  height: 24px;
  overflow: hidden;
  margin-bottom: 8px;
}
.mastery-bar .seg {
  min-width: 0;
  /* 分段按权重挂载，不再对 flex 做补间；出现时淡入即可 */
  animation: fade-up 0.5s var(--ease-brush) both;
}
.mastered {
  background: var(--correct);
}
.learning {
  background: var(--text-secondary);
}
.weak {
  background: var(--warning);
}
.untouched {
  background: var(--border);
}
/* 数字标尺：与 .mastery-bar 同为整宽 flex 行，各槽按相同权重定位，
   所以每个数字正好居中在自己色块正下方；行高由 JS 按需要的行数给出。 */
.mastery-ruler {
  position: relative;
  display: flex;
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.mastery-ruler .mr-slot {
  position: relative;
  min-width: 0;
}
.mastery-ruler .mr-label {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  line-height: 18px;
  white-space: nowrap;
}
.mastery-ruler strong {
  color: var(--text-primary);
  font-weight: 600;
}

.quick-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.weak-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* 列表过渡的离开项绝对定位，锚定在这个容器里 */
  position: relative;
}
.weak-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 14px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  cursor: pointer;
  transition:
    border-color 0.22s var(--ease-ink),
    background 0.22s var(--ease-ink),
    transform 0.22s var(--ease-ink);
}
.weak-item:hover {
  border-color: var(--accent);
  background: var(--bg-hover);
  transform: translateX(4px);
}
.weak-info {
  min-width: 140px;
  display: flex;
  flex-direction: column;
}
.weak-tag {
  font-weight: 600;
  font-size: var(--text-md);
}
.weak-rate {
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.weak-bar-bg {
  flex: 1;
  height: 4px;
  background: var(--bg-hover);
  overflow: hidden;
}
.weak-bar {
  height: 100%;
  width: 100%;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease-brush);
}
.weak-arrow {
  color: var(--text-muted);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  position: relative;
}

.section-hint {
  color: var(--text-muted);
  font-size: var(--text-base);
  margin-bottom: 16px;
  line-height: 1.6;
}
.full-set-desc {
  color: var(--text-muted);
  font-size: var(--text-base);
  margin: 0;
}

/* ---- Sub-bank cards ---- */
.subbank-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
}
.subbank-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-left: 3px solid var(--border);
  cursor: pointer;
  transition:
    border-color 0.25s var(--ease-ink),
    border-left-color 0.25s var(--ease-ink),
    background 0.25s var(--ease-ink),
    transform 0.25s var(--ease-ink);
}
.subbank-card:hover {
  border-color: var(--accent);
  border-left-color: var(--accent);
  background: var(--bg-hover);
  transform: translateX(6px);
}
.sb-icon {
  font-family: var(--font-display);
  font-size: var(--text-stat);
  font-weight: 700;
  color: var(--text-on-accent);
  background: var(--accent);
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sb-body {
  flex: 1;
  min-width: 0;
}
.sb-title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}
.sb-desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin: 0 0 4px;
}
.sb-meta {
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.sb-arrow {
  font-size: var(--text-xl);
  color: var(--accent);
  flex-shrink: 0;
  transition: transform 0.25s var(--ease-brush);
}
.subbank-card:hover .sb-arrow {
  transform: translateX(4px);
}

/* ---- Full-set bar ---- */
.full-set-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 20px;
  margin-bottom: 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
}
.full-set-info {
  min-width: 0;
}
.full-set-info h2 {
  margin-bottom: 4px;
}
.full-set-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

/* ---- Back row ---- */
.subbank-back-row {
  margin-bottom: 12px;
}
.back-btn {
  font-size: var(--text-base);
  padding: 4px 10px;
  transition: opacity 0.15s var(--ease-ink);
}
.back-btn:hover {
  opacity: 0.7;
}

/* ---- Transition ---- */
.sb-fade-enter-active {
  transition:
    opacity 0.24s var(--ease-page),
    transform 0.28s var(--ease-page);
}
.sb-fade-leave-active {
  transition:
    opacity 0.14s var(--ease-ink),
    transform 0.16s var(--ease-ink);
}
.sb-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.sb-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.group-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 12px;
  position: relative;
}
.group-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition:
    border-color 0.22s var(--ease-ink),
    transform 0.22s var(--ease-ink);
}
.group-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.gc-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}
.gc-title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}
.gc-count {
  flex-shrink: 0;
  font-size: var(--text-base);
  color: var(--text-muted);
}
.gc-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: var(--text-base);
  color: var(--text-secondary);
}
.gc-stats strong {
  color: var(--text-primary);
  font-weight: 600;
}
.gc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.btn-confirm {
  background: var(--wrong);
  color: var(--text-on-accent);
  border-color: var(--wrong);
}
.btn-confirm:hover {
  opacity: 0.85;
}

.grammar-entry-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 18px 22px;
  margin-bottom: 32px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  cursor: pointer;
  transition:
    border-color 0.22s var(--ease-ink),
    background 0.22s var(--ease-ink),
    transform 0.22s var(--ease-ink);
}
.grammar-entry-card:hover {
  border-color: var(--accent);
  background: var(--bg-hover);
  transform: translateX(4px);
}
.ge-arrow {
  font-size: var(--text-xl);
  color: var(--accent);
  flex-shrink: 0;
  transition: transform 0.25s var(--ease-brush);
}
.grammar-entry-card:hover .ge-arrow {
  transform: translateX(3px);
}
.ge-icon {
  font-family: var(--font-display);
  font-size: var(--text-stat);
  font-weight: 700;
  color: var(--text-on-accent);
  background: var(--accent);
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 1px;
}
.ge-body {
  flex: 1;
  min-width: 0;
}
.ge-title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}
.ge-sub {
  font-size: var(--text-base);
  color: var(--text-secondary);
}

/* 错误状态 */
.home-error {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}
.error-box {
  text-align: center;
  padding: 48px 32px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  max-width: 400px;
}
.error-box h2 {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  margin-bottom: 12px;
}
.error-box p {
  font-size: var(--text-md);
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}

/* 窄屏收紧顶部留白：题单是课程页的首要操作，第一张题单卡必须落在首屏内 */
@media (max-width: 640px) {
  .home-header {
    margin-bottom: 12px;
  }
  .resume-banner {
    padding: 8px 14px;
    margin-bottom: 16px;
  }
  .section {
    margin-bottom: 20px;
  }
  .section h2 {
    margin-bottom: 10px;
  }
}
</style>

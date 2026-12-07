import { SELF_CORRECT, isSelfAssessmentVerdict } from './selfAssessment'
import { ref, computed, onMounted, onUnmounted, watch, type Ref } from 'vue'
import {
  useRoute,
  useRouter,
  onBeforeRouteLeave,
  onBeforeRouteUpdate,
  type RouteLocationRaw,
} from 'vue-router'
import {
  loadQuestionBank,
  shuffleArray,
  filterVisibleQuestions,
} from '../question-bank/questionRepository'
import { recordAttempt, updateTagStats, db, createSession, setBookmark } from '../../db/database'
import { finishRound } from '../../services/sync/syncService'
import {
  generateSessionId,
  saveActiveSession,
  loadActiveSession,
  clearActiveSession,
  isSessionInProgress,
  paperKeyFromEntryKey,
  type ActiveSession,
} from './sessionResume'
import { useCategoryStore } from '../../stores/category'
import { useHiddenSite } from '../../composables/useHiddenSite'
import { stripMarkdown } from '../../utils/renderMarkdown'
import { routeEntryKey } from '../../utils/routeEntry'
import { optionSignature, mapAnswer } from './sessionAnswers'
import { truncate } from '../../utils/text'
import { useAI } from '../../composables/useAI'
import {
  hasCompleteFillAnswer,
  isMultiAnswerCorrect,
  isFillAnswerCorrect,
  toggleMultiSelect,
} from './multiAnswer'
import { CATEGORIES } from '../../config/categories'
import { findScopeFilter } from '../../config/scopeFilters'
import type { Question, QuizMode, Category } from '../../types/question'

export type QuizCellStatus = 'correct' | 'wrong' | 'draft' | 'unanswered'

/**
 * 答题会话状态机：从 QuizPage 原样迁移的会话、恢复与计时逻辑。
 * 行为约束：多选键盘切换语义（handleKeyboardSelect + toggleMultiSelect）、
 * 整轮结束的 finishRound 接线、会话恢复与计时逻辑均保持一致。
 * @param options.dialogOpen 导出弹窗等模态打开时暂停键盘快捷键（与原 showPaperExport 判断一致）
 */
export function useQuizSession(options?: { dialogOpen?: Ref<boolean> }) {
  const route = useRoute()
  const router = useRouter()
  const categoryStore = useCategoryStore()
  const activeCategory = ref<Category>('japanese2')
  const { isUnlocked } = useHiddenSite()
  const { initAI } = useAI()

  const questions = ref<Question[]>([])
  const paperExportTitle = computed(() => {
    const category = CATEGORIES.find((item) => item.key === activeCategory.value)
    const first = questions.value[0]
    if (first && questions.value.every((question) => question.groupId === first.groupId)) {
      return first.groupTitle || category?.long || '练习试卷'
    }
    return category?.long || '练习试卷'
  })
  const currentIndex = ref(0)
  const selectedKey = ref('')
  const submitted = ref(false)
  const sessionId = ref('')
  const correctCount = ref(0)
  const wrongList = ref<string[]>([])
  const mode = ref('')
  const poolMode = ref<QuizMode>('sequential')
  const modeLabels: Record<string, string> = {
    sequential: '顺序练习',
    random: '随机练习',
    weakness: '弱点突破',
    exam: '模拟考试',
    review: '待复习',
    wrong: '错题练习',
    untouched: '未做题练习',
    tag: '按标签练习',
  }
  const startTime = ref(0)
  const finished = ref(false)
  const bookmarked = ref(false)
  const bookmarkCache = ref<Set<string>>(new Set())
  const startedAt = ref('')
  const lastActivityAt = ref('')
  let restoredEntry: string | undefined
  const reselectIds = ref(new Set<string>())
  const elapsedTime = ref(0)
  const timerInterval = ref<ReturnType<typeof setInterval> | null>(null)
  const isExamMode = ref(false)
  const wrongRedo = ref(false)
  const examTimeLimit = ref(60 * 60) // 默认 60 分钟（秒）
  const examEndTime = ref(0) // 考试结束时的 Date.now() 目标值
  const remainingTime = ref(0)
  const examTimerInterval = ref<ReturnType<typeof setInterval> | null>(null)
  const history = ref<Array<{ questionId: string; selectedKey: string; isCorrect: boolean }>>([])
  const drafts = ref<Map<number, string>>(new Map())
  const showLeaveConfirm = ref(false)
  const showExplanation = ref(false)
  const loadError = ref('')
  const loading = ref(true)
  let pendingNavigation: RouteLocationRaw | null = null
  let skipLeaveGuard = false

  function statusOf(i: number): QuizCellStatus {
    const h = history.value[i]
    if (h) return h.isCorrect ? 'correct' : 'wrong'
    return drafts.value.has(i) ? 'draft' : 'unanswered'
  }

  const currentQuestion = computed(() => questions.value[currentIndex.value] || null)
  const progress = computed(() => ({
    current: currentIndex.value + (submitted.value ? 1 : 0),
    total: questions.value.length,
    correct: correctCount.value,
    answered: history.value.length,
  }))
  const formattedTime = computed(() => {
    const mins = Math.floor(elapsedTime.value / 60)
    const secs = elapsedTime.value % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  })

  const wrongQuestions = computed(() => {
    const idSet = new Set(wrongList.value)
    return questions.value
      .filter((q) => idSet.has(q.id))
      .map((q) => ({
        id: q.id,
        stem: truncate(stripMarkdown(q.stem), 80),
        answerKey: q.answerKey,
        selectedKey: history.value.find((h) => h.questionId === q.id)?.selectedKey || '',
      }))
  })
  // 根据进入刷题页的 query 算出入口签名，唯一标识"刷的是哪一批题"。
  // 直接刷新（URL 不带 resume=1）时用它匹配存盘会话，避免被初始状态覆盖。
  function computeEntryKey(): string {
    const q = route.query
    const parts = [
      (q.category as string) || activeCategory.value,
      (q.mode as string) || 'sequential',
      (q.group as string) || '',
      (q.groups as string) || '',
      (q.tag as string) || '',
      (q.ids as string) || '',
      q.shuffle === '1' ? '1' : '',
      q.questionType || '',
      q.source ||
        (q.redo === '1'
          ? 'wrong-redo'
          : q.ids && ['wrong', 'untouched'].includes(String(q.mode))
            ? q.mode
            : ''),
      (q.scope as string) || '',
    ]
    return parts.join('|')
  }

  // 这次刷的是哪份试卷（学科 + 子题库/题单 + 标签），决定记录存到哪一条、和谁互不干扰。
  function computePaperKey(): string {
    return (route.query.paper as string) || paperKeyFromEntryKey(computeEntryKey())
  }

  function snapshot(submittedNow: boolean): ActiveSession {
    saveCurrentDraft()
    const draftsById: Record<string, string> = {}
    const optionSignatures: Record<string, string> = {}
    for (const [i, q] of questions.value.entries()) {
      const draft = drafts.value.get(i)
      const signature = (draft || history.value[i]?.selectedKey) && optionSignature(q)
      if (signature) optionSignatures[q.id] = signature
      if (draft) draftsById[q.id] = mapAnswer(q, draft, 'original')
    }

    return {
      sessionId: sessionId.value,
      mode: mode.value,
      questionIds: questions.value.map((q) => q.id),
      totalQuestions: questions.value.length,
      currentIndex: currentIndex.value,
      submitted: submittedNow,
      correctCount: correctCount.value,
      wrongList: [...wrongList.value],
      startedAt: startedAt.value,
      history: history.value
        .map((h, i) => {
          const q = questions.value[i]
          return { ...h, selectedKey: q ? mapAnswer(q, h.selectedKey, 'original') : '' }
        })
        .filter(Boolean),
      elapsedSeconds: elapsedTime.value,
      draftsById,
      optionSignatures,
      lastActivityAt: lastActivityAt.value || undefined,
      reselectIds: [...reselectIds.value],
      entryKey: restoredEntry || computeEntryKey(),
      paperKey: computePaperKey(),
      wrongRedo: wrongRedo.value,
    }
  }

  function startTimer() {
    stopTimer()
    timerInterval.value = setInterval(() => {
      if (!finished.value) elapsedTime.value++
    }, 1000)
  }

  function stopTimer() {
    if (timerInterval.value) {
      clearInterval(timerInterval.value)
      timerInterval.value = null
    }
  }

  function startExamTimer() {
    if (!isExamMode.value) return
    examEndTime.value = Date.now() + examTimeLimit.value * 1000
    const tick = () => {
      const diff = Math.max(0, Math.round((examEndTime.value - Date.now()) / 1000))
      remainingTime.value = diff
      if (diff <= 0) {
        stopExamTimer()
        handleExamTimeUp()
      }
    }
    tick()
    examTimerInterval.value = setInterval(tick, 1000)
  }

  function stopExamTimer() {
    if (examTimerInterval.value) {
      clearInterval(examTimerInterval.value)
      examTimerInterval.value = null
    }
  }

  async function handleExamTimeUp() {
    // 时间到，自动完成考试
    finished.value = true
    stopTimer()
    stopExamTimer()
    // 持久化 session 数据到数据库
    await db.sessions.put(
      createSession({
        mode: mode.value,
        totalQuestions: questions.value.length,
        correctCount: correctCount.value,
        wrongCount: wrongList.value.length,
        startedAt: startedAt.value,
      }),
    )
    // 只清掉这份试卷的记录，别的试卷的进度保留
    await clearActiveSession(computePaperKey())
    // 整轮结束立即同步一轮
    void finishRound()
  }

  const formattedRemainingTime = computed(() => {
    const mins = Math.floor(remainingTime.value / 60)
    const secs = remainingTime.value % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  })

  // 把 query 解析成 { mode, pool, display, shuffle }，避免在 onMounted 里反复覆盖 mode.value
  function resolveMode(all: Question[]): {
    poolMode: QuizMode
    displayMode: string
    pool: Question[]
    shuffle: boolean
  } {
    const tag = route.query.tag as string | undefined
    const groupFilter = route.query.group as string | undefined
    const groupsParam = route.query.groups as string | undefined
    const idsParam = route.query.ids as string | undefined
    const modeParam = route.query.mode as string | undefined
    const shuffle = route.query.shuffle === '1'
    const questionTypeFilter = route.query.questionType as string | undefined
    // 范围筛选：非法的 key 直接忽略，保证旧链接不挂
    const scopeFilter = findScopeFilter(
      activeCategory.value,
      route.query.scope as string | undefined,
    )
    const scopePrefix = scopeFilter ? `${scopeFilter.label} · ` : ''

    let pool: Question[]
    if (groupsParam) {
      const groupSet = new Set(groupsParam.split(','))
      pool = all.filter((q) => groupSet.has(q.groupId))
    } else if (groupFilter) {
      pool = all.filter((q) => q.groupId === groupFilter)
    } else {
      pool = [...all]
    }
    if (scopeFilter) {
      const scopeSet = new Set(scopeFilter.questionIds)
      pool = pool.filter((q) => scopeSet.has(q.id))
    }
    if (idsParam) {
      const idSet = new Set(idsParam.split(','))
      pool = pool.filter((q) => idSet.has(q.id))
    }
    if (questionTypeFilter) {
      pool = pool.filter((q) => q.questionType === questionTypeFilter)
    }

    if (tag) {
      return {
        poolMode: 'tag',
        displayMode: `${scopePrefix}tag: ${tag}`,
        pool: pool.filter((q) => q.tags.includes(tag) || q.grammarPoints.includes(tag)),
        shuffle: false,
      }
    }

    if (idsParam && !computePaperKey()) {
      return { poolMode: 'sequential', displayMode: '单题练习', pool, shuffle: false }
    }

    const poolMode: QuizMode = idsParam
      ? modeParam === 'untouched'
        ? 'untouched'
        : 'wrong'
      : modeParam === 'untouched'
        ? 'untouched'
        : (modeParam as QuizMode) || 'sequential'

    const isFilteredMode = poolMode === 'untouched' || poolMode === 'wrong'
    const suffix = shuffle && isFilteredMode ? ' · 随机' : ''
    const actionLabel = isFilteredMode ? (poolMode === 'untouched' ? '未做' : '错题') : poolMode

    const questionTypeLabel =
      questionTypeFilter === 'judgement'
        ? '判断题'
        : questionTypeFilter === 'multi'
          ? '多选题'
          : questionTypeFilter === 'single'
            ? '单选题'
            : questionTypeFilter === 'fill'
              ? '填空题'
              : ''
    const typeSuffix = questionTypeLabel ? ` · ${questionTypeLabel}` : ''

    let displayMode: string
    if (groupsParam) {
      displayMode = `${scopePrefix}套题 · ${actionLabel}${suffix}${typeSuffix}`
    } else if (groupFilter) {
      const groupTitle = all.find((q) => q.groupId === groupFilter)?.groupTitle || groupFilter
      displayMode = `${scopePrefix}${groupTitle} · ${actionLabel}${suffix}${typeSuffix}`
    } else {
      displayMode = `${scopePrefix}${actionLabel}${suffix}${typeSuffix}`
    }

    return { poolMode, displayMode, pool, shuffle }
  }

  /**
   * 尝试恢复已中断的答题会话（返回 true 表示已恢复，无需新建）
   */
  async function tryRestoreSession(all: Question[]): Promise<boolean> {
    // preload bookmark status so the watch on currentQuestion doesn't hit IndexedDB
    const allStats = await db.questionStats.toArray()
    bookmarkCache.value = new Set(allStats.filter((s) => s.isBookmarked).map((s) => s.questionId))

    const saved = await loadActiveSession(computePaperKey())
    const wantsFresh = route.query.fresh === '1'
    wrongRedo.value = route.query.redo === '1'
    if ((!wantsFresh || route.query.resume === '1') && isSessionInProgress(saved)) {
      const map = new Map(all.map((q) => [q.id, q] as const))
      const restored = saved.questionIds.map((id) => map.get(id)).filter((q): q is Question => !!q)
      const nextIds = new Set(saved.questionIds.slice(saved.currentIndex + Number(saved.submitted)))
      const nextIndex = restored.findIndex((q) => nextIds.has(q.id))
      if (nextIndex < 0) return false
      questions.value = restored
      currentIndex.value = nextIndex
      reselectIds.value = new Set(saved.reselectIds)
      sessionId.value = saved.sessionId
      mode.value = saved.mode
      correctCount.value = saved.correctCount
      wrongList.value = [...saved.wrongList]
      startedAt.value = saved.startedAt
      submitted.value = false
      startTime.value = Date.now()
      elapsedTime.value = saved.elapsedSeconds || 0
      wrongRedo.value = saved.wrongRedo || false
      lastActivityAt.value = saved.lastActivityAt || ''
      restoredEntry = saved.entryKey
      const positions = new Map(saved.questionIds.map((id, i) => [id, i]))
      const historyById = new Map(
        (saved.history || []).filter(Boolean).map((h) => [h.questionId, h]),
      )
      function restore(q: Question, value: string) {
        if (!value) return ''
        const signature = optionSignature(q)
        if (!signature) return value
        const valid = saved!.optionSignatures
          ? saved!.optionSignatures[q.id] === signature
          : !q.options.some((option) => option.originalKey)
        const answer = valid ? mapAnswer(q, value, 'display') : ''
        if (!answer) reselectIds.value.add(q.id)
        return answer
      }
      history.value = []
      drafts.value.clear()
      questions.value.forEach((q, i) => {
        const previous = historyById.get(q.id)
        if (previous)
          history.value[i] = { ...previous, selectedKey: restore(q, previous.selectedKey) }
        const draft = saved.draftsById?.[q.id] ?? saved.drafts?.[positions.get(q.id) ?? -1]
        const answer = restore(q, draft || '')
        if (answer) drafts.value.set(i, answer)
      })
      selectedKey.value =
        drafts.value.get(currentIndex.value) ?? history.value[currentIndex.value]?.selectedKey ?? ''
      return true
    }

    // 用完一次性标记后，刷新页面时按当前练习范围自动恢复。
    if (wantsFresh) {
      const { fresh: _fresh, ...rest } = route.query
      router.replace({ path: route.path, query: rest })
    }

    return false
  }

  /**
   * 根据 URL 参数解析模式并启动新会话
   */
  async function startNewSession(all: Question[]) {
    const resolved = resolveMode(all)
    poolMode.value = resolved.poolMode
    mode.value = resolved.displayMode

    let finalPool = resolved.pool
    if (resolved.poolMode === 'random') {
      finalPool = shuffleArray(resolved.pool)
    } else if (resolved.poolMode === 'weakness') {
      const stats = await db.questionStats.toArray()
      const validIds = new Set(all.map((q) => q.id))
      const weakIds = stats
        .filter((s) => validIds.has(s.questionId) && s.masteryLevel <= 2)
        .map((s) => s.questionId)
      const weakSet = new Set(weakIds)
      const priorityQuestions = weakIds
        .map((id) => all.find((q) => q.id === id))
        .filter((q): q is Question => !!q)
      const remaining = shuffleArray(all.filter((q) => !weakSet.has(q.id)))
      finalPool = [...priorityQuestions, ...remaining]
    } else if (resolved.poolMode === 'exam') {
      finalPool = shuffleArray([...all])
      isExamMode.value = true
    } else if (
      (resolved.poolMode === 'untouched' || resolved.poolMode === 'wrong') &&
      resolved.shuffle
    ) {
      finalPool = shuffleArray(resolved.pool)
    }
    questions.value = finalPool
    if (finalPool.length === 0) return

    sessionId.value = generateSessionId()
    startTime.value = Date.now()
    startedAt.value = new Date().toISOString()
    await saveActiveSession(snapshot(false))
  }

  /**
   * 会话初始化：挂载时执行一次；入口参数变化（换试卷/只刷错题/前后退）时原地重建。
   * App 层不再强行重挂载组件，所以这里先回到与初次挂载一致的干净状态再走原流程。
   * 用序号丢弃被新一轮初始化取代的旧流程，避免快速连点切参时状态错乱。
   */
  let listenersAttached = false
  let initSeq = 0

  async function initialize() {
    const seq = ++initSeq
    stopTimer()
    stopExamTimer()
    questions.value = []
    currentIndex.value = 0
    selectedKey.value = ''
    submitted.value = false
    sessionId.value = ''
    correctCount.value = 0
    wrongList.value = []
    mode.value = ''
    poolMode.value = 'sequential'
    startTime.value = 0
    finished.value = false
    bookmarked.value = false
    bookmarkCache.value = new Set()
    startedAt.value = ''
    lastActivityAt.value = ''
    restoredEntry = undefined
    reselectIds.value = new Set()
    elapsedTime.value = 0
    isExamMode.value = false
    wrongRedo.value = false
    examEndTime.value = 0
    remainingTime.value = 0
    history.value = []
    drafts.value = new Map()
    showLeaveConfirm.value = false
    showExplanation.value = false
    loadError.value = ''
    loading.value = true
    pendingNavigation = null
    // 已确认过的那次导航至此已经完成，放开离开守卫（原来靠重挂载顺带重置）
    skipLeaveGuard = false
    try {
      const storedCategory = await categoryStore.loadActiveCategory()
      if (seq !== initSeq) return
      await initAI()
      if (seq !== initSeq) return
      const paperCategory = String(route.query.paper || '').split('|')[0]
      const requested = paperCategory || route.query.category
      const cat = CATEGORIES.find((item) => item.key === requested)?.key || storedCategory
      activeCategory.value = cat
      if (cat !== storedCategory && computePaperKey()) await categoryStore.setActiveCategory(cat)
      if (seq !== initSeq) return
      // 表站未解锁时剔除里站题（requireUnlock subBank 的 groupOrder）。里站入口设了 subBank 后 isUnlocked 必为 true，no-op。
      const all = filterVisibleQuestions(await loadQuestionBank(cat), isUnlocked.value)
      if (seq !== initSeq) return

      // 尝试恢复会话，若已恢复则无需新建
      const resumed = await tryRestoreSession(all)
      if (seq !== initSeq) return
      if (!resumed) {
        await startNewSession(all)
        if (seq !== initSeq) return
      }

      if (questions.value.length === 0) return

      // 监听器只挂一次，原地重建时不再重复添加（卸载时统一移除）
      if (!listenersAttached) {
        window.addEventListener('keydown', onKeydown)
        window.addEventListener('beforeunload', onBeforeUnload)
        listenersAttached = true
      }
      startTimer()
      if (isExamMode.value) {
        startExamTimer()
      }
    } catch (e) {
      if (seq !== initSeq) return
      loadError.value = e instanceof Error ? e.message : '加载题库失败，请返回首页重试'
    } finally {
      if (seq === initSeq) loading.value = false
    }
  }

  onMounted(() => {
    void initialize()
  })

  // 同页入口参数变了（只刷错题/重做错题/换试卷/前后退）就原地重建会话。
  // fresh 是一次性标记，routeEntryKey 已排除，组件自己抹掉它时不会误触发。
  watch(
    () => routeEntryKey(route.query),
    (next, prev) => {
      if (next !== prev) void initialize()
    },
  )

  function handleSelect(key: string) {
    if (submitted.value) return
    if (currentQuestion.value?.selfAssessment && !isSelfAssessmentVerdict(key)) return
    // QuestionCard already computed the correct toggled/new value
    selectedKey.value = key
    if (currentQuestion.value) reselectIds.value.delete(currentQuestion.value.id)
    lastActivityAt.value = new Date().toISOString()
    const state = snapshot(false)
    void saveActiveSession(state).catch(console.error)
  }

  // 键盘选题：多选题按切换语义（与鼠标点击一致），单选题直接选中
  function handleKeyboardSelect(key: string) {
    if (currentQuestion.value?.multiAnswer) handleSelect(toggleMultiSelect(selectedKey.value, key))
    else handleSelect(key)
  }

  async function handleSubmit() {
    if (!selectedKey.value || !currentQuestion.value) return
    if (submitted.value) return
    if (currentQuestion.value.selfAssessment && !isSelfAssessmentVerdict(selectedKey.value)) return
    const q = currentQuestion.value
    if (q.fillSlots && !hasCompleteFillAnswer(selectedKey.value, q.fillSlots.length)) return
    submitted.value = true

    let isCorrect: boolean
    if (q.selfAssessment) {
      isCorrect = selectedKey.value === SELF_CORRECT
    } else if (q.questionType === 'fill') {
      isCorrect = isFillAnswerCorrect(selectedKey.value, q.answerText, q.fillSlots)
    } else if (q.multiAnswer) {
      isCorrect = isMultiAnswerCorrect(selectedKey.value, q.answerKey)
    } else {
      isCorrect = selectedKey.value === q.answerKey
    }

    // 「回去改」的再提交：history[currentIndex] 已存在 —— 用差值更新 correctCount/wrongList，
    // 避免一道题被双重计入。原 history 项被替换。
    const existing = history.value[currentIndex.value]
    if (existing) {
      if (existing.isCorrect !== isCorrect) {
        if (isCorrect) {
          correctCount.value++
          const idx = wrongList.value.indexOf(q.id)
          if (idx >= 0) wrongList.value.splice(idx, 1)
        } else {
          correctCount.value = Math.max(0, correctCount.value - 1)
          if (!wrongList.value.includes(q.id)) wrongList.value.push(q.id)
        }
      }
      history.value[currentIndex.value] = {
        questionId: q.id,
        selectedKey: selectedKey.value,
        isCorrect,
      }
    } else {
      if (isCorrect) correctCount.value++
      else wrongList.value.push(q.id)
      history.value[currentIndex.value] = {
        questionId: q.id,
        selectedKey: selectedKey.value,
        isCorrect,
      }
    }
    drafts.value.delete(currentIndex.value)
    lastActivityAt.value = new Date().toISOString()
    const saving = saveActiveSession(snapshot(true)).catch(console.error)

    const elapsedMs = Date.now() - startTime.value
    startTime.value = Date.now()

    try {
      await recordAttempt(
        {
          questionId: q.id,
          category: q.category,
          sessionId: sessionId.value,
          selectedKey: selectedKey.value,
          correctKey: q.answerKey,
          isCorrect,
          elapsedMs,
          mode: mode.value,
          createdAt: new Date().toISOString(),
        },
        { wrongRedo: wrongRedo.value },
      )

      await updateTagStats(q.tags, isCorrect)

      await db.sessions.put(
        createSession({
          mode: mode.value,
          totalQuestions: questions.value.length,
          correctCount: correctCount.value,
          wrongCount: wrongList.value.length,
          startedAt: startedAt.value || new Date().toISOString(),
        }),
      )

      await saving
    } catch (e) {
      console.error('保存答题记录失败:', e)
      // 不影响用户继续答题，只记录错误
    }
  }

  function saveCurrentDraft() {
    if (!submitted.value && selectedKey.value) {
      drafts.value.set(currentIndex.value, selectedKey.value)
    } else {
      drafts.value.delete(currentIndex.value)
    }
  }

  function jumpTo(i: number) {
    if (i === currentIndex.value || i < 0 || i >= questions.value.length) return
    saveCurrentDraft()
    currentIndex.value = i
    const h = history.value[i]
    submitted.value = false
    selectedKey.value = drafts.value.get(i) ?? h?.selectedKey ?? ''
    startTime.value = Date.now()
    void saveActiveSession(snapshot(false)).catch(console.error)
  }

  function handleNext() {
    if (currentIndex.value >= questions.value.length - 1) {
      finished.value = true
      stopTimer()
      clearActiveSession(computePaperKey())
      // 整轮结束立即同步一轮
      void finishRound()
      return
    }
    jumpTo(currentIndex.value + 1)
  }

  function handlePrev() {
    if (currentIndex.value <= 0) return
    jumpTo(currentIndex.value - 1)
  }

  function handleSwipePrev() {
    if (currentIndex.value <= 0) return
    handlePrev()
  }

  function handleSwipeNext() {
    if (currentIndex.value >= questions.value.length - 1) return
    handleNext()
  }

  async function handleBookmark() {
    const q = currentQuestion.value
    if (!q) return
    const next = !bookmarked.value
    bookmarked.value = next
    if (next) {
      bookmarkCache.value.add(q.id)
    } else {
      bookmarkCache.value.delete(q.id)
    }
    await setBookmark(q.id, next)
  }

  watch(currentQuestion, (q) => {
    if (!q) {
      bookmarked.value = false
      return
    }
    bookmarked.value = bookmarkCache.value.has(q.id)
  })

  function onKeydown(e: KeyboardEvent) {
    // 导出弹窗、离开确认弹窗打开时，快捷键暂停，避免在弹窗背后误触
    if (finished.value || options?.dialogOpen?.value || showLeaveConfirm.value) return
    if (e.isComposing || (e.target instanceof HTMLElement && e.target.closest('input, select')))
      return
    if (!submitted.value && currentQuestion.value?.questionType === 'fill') {
      if (e.key === 'Enter' && selectedKey.value) handleSubmit()
    } else if (!submitted.value) {
      // 选项数量不限（A–Z / 1–9）：只接受当前题目真实存在的选项键
      const validKeys = currentQuestion.value?.options.map((o) => o.key) ?? []
      const k = e.key.toUpperCase()
      if (/^[A-Z]$/.test(k) && validKeys.includes(k)) {
        handleKeyboardSelect(k)
      } else if (/^[1-9]$/.test(e.key)) {
        const opt = currentQuestion.value?.options[Number(e.key) - 1]
        if (opt) handleKeyboardSelect(opt.key)
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const keys = currentQuestion.value?.options.map((o) => o.key) || []
        const idx = keys.indexOf(selectedKey.value)
        const next =
          e.key === 'ArrowDown'
            ? keys[Math.min(idx + 1, keys.length - 1)]
            : keys[Math.max(idx - 1, 0)]
        if (next) handleKeyboardSelect(next)
      }
      if (e.key === 'Enter' && selectedKey.value) handleSubmit()
    } else {
      if (e.key === 'Enter' || e.key === 'n' || e.key === 'N') handleNext()
      if ((e.key === 'P' || e.key === 'p') && currentIndex.value > 0) handlePrev()
      if (e.key === 'e' || e.key === 'E') showExplanation.value = !showExplanation.value
    }
    // 书签快捷键（任何时候可用）
    if (e.key === 'b' || e.key === 'B') {
      e.preventDefault()
      handleBookmark()
    }
  }

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('beforeunload', onBeforeUnload)
    stopTimer()
    stopExamTimer()
  })

  async function restart() {
    stopTimer()
    stopExamTimer()
    currentIndex.value = 0
    selectedKey.value = ''
    submitted.value = false
    correctCount.value = 0
    wrongList.value = []
    finished.value = false
    sessionId.value = generateSessionId()
    startedAt.value = new Date().toISOString()
    questions.value = shuffleArray(questions.value)
    history.value = []
    drafts.value.clear()
    elapsedTime.value = 0
    // 重置考试模式状态
    if (isExamMode.value) {
      examEndTime.value = Date.now() + examTimeLimit.value * 1000
    }
    await saveActiveSession(snapshot(false))
    startTimer()
    if (isExamMode.value) {
      startExamTimer()
    }
  }

  function goHome() {
    router.push('/home')
  }

  /** 结算页「只刷错题」：跳转参数与原内联写法一致 */
  function goPracticeWrong() {
    router.push({
      path: '/quiz',
      query: { category: activeCategory.value, source: 'wrong', ids: wrongList.value.join(',') },
    })
  }

  /** 结算页「重做错题」：跳转参数与原内联写法一致 */
  function goRedoWrong() {
    router.push({
      path: '/quiz',
      query: {
        category: activeCategory.value,
        source: 'wrong-redo',
        ids: wrongList.value.join(','),
        redo: '1',
        fresh: '1',
      },
    })
  }

  // 答题离开确认：防止意外关闭/刷新
  function onBeforeUnload(e: BeforeUnloadEvent) {
    if (finished.value || questions.value.length === 0) return
    e.preventDefault()
    return (e.returnValue = '')
  }

  // 路由离开确认：自定义弹窗
  // 注意：不能用 next() 异步回调模式，在 Vue Router 4 中异步调用 next() 不可靠。
  // 改用 return false 取消导航 + 手动 router.push() 的模式。
  const confirmNavigation: Parameters<typeof onBeforeRouteLeave>[0] = (to) => {
    if (skipLeaveGuard || finished.value || questions.value.length === 0) {
      return true
    }
    pendingNavigation = { path: to.path, query: to.query, hash: to.hash }
    showLeaveConfirm.value = true
    return false
  }
  onBeforeRouteLeave(confirmNavigation)
  onBeforeRouteUpdate((to, from) => {
    if (routeEntryKey(to.query) !== routeEntryKey(from.query))
      return confirmNavigation(to, from, () => {})
  })

  async function confirmLeave() {
    showLeaveConfirm.value = false
    if (pendingNavigation) {
      const target = pendingNavigation
      pendingNavigation = null
      try {
        await saveActiveSession(snapshot(submitted.value))
      } catch (error) {
        console.error(error)
        showLeaveConfirm.value = true
        pendingNavigation = target
        return
      }
      skipLeaveGuard = true
      router.push(target)
    }
  }

  function cancelLeave() {
    showLeaveConfirm.value = false
    pendingNavigation = null
  }

  const practiceLabel = computed(() => {
    if (mode.value.startsWith('tag: ')) return `按标签练习（${mode.value.slice(5)}）`

    const parts = mode.value.split(' · ')
    if (parts.length > 1 && parts[0] === currentQuestion.value?.groupTitle) parts.shift()
    return parts.map((part) => modeLabels[part] ?? part).join(' · ')
  })

  return {
    activeCategory,
    questions,
    paperExportTitle,
    currentIndex,
    selectedKey,
    submitted,
    correctCount,
    wrongList,
    finished,
    bookmarked,
    reselectIds,
    elapsedTime,
    isExamMode,
    remainingTime,
    showLeaveConfirm,
    showExplanation,
    loadError,
    loading,
    statusOf,
    currentQuestion,
    progress,
    formattedTime,
    wrongQuestions,
    formattedRemainingTime,
    practiceLabel,
    handleSelect,
    handleSubmit,
    jumpTo,
    handleNext,
    handlePrev,
    handleSwipePrev,
    handleSwipeNext,
    handleBookmark,
    restart,
    goHome,
    goPracticeWrong,
    goRedoWrong,
    confirmLeave,
    cancelLeave,
    // 供面板与键盘逻辑复用的内部能力（模板不直接使用）
    handleKeyboardSelect,
  }
}

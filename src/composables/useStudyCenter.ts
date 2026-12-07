/**
 * 个人学习中心的数据聚合入口：一次拉取，多处共享。
 */
import { computed, ref } from 'vue'
import { loadCatalog } from '../features/question-bank/questionCatalog'
import {
  buildCourseProgress,
  buildQuestionCourseMap,
  entryNameOf,
  studiedCourseIds,
  type CourseProgress,
} from '../features/study-center/courseProgress'
import {
  buildGlobalBuckets,
  buildHeatmap,
  buildStudyOverview,
  buildWeeklyReport,
  loadStudyCenterData,
  type GlobalBuckets,
  type HeatmapDay,
  type StudyOverview,
  type WeeklyReport,
} from '../features/study-center/studyStatistics'
import {
  loadActiveSessions,
  pruneInactiveSessions,
  sessionModeLabel,
} from '../features/quiz/sessionResume'
import type { ActiveSession } from '../types/question'
import type { Attempt, QuestionStats } from '../types/question'
import { useHiddenSite } from './useHiddenSite'

export interface ContinueItem {
  key: string
  category: string
  label: string
  index: number
  total: number
  lastActivityAt: string
}

export function useStudyCenter() {
  const { isUnlocked } = useHiddenSite()
  const loading = ref(true)
  const error = ref('')
  const stats = ref<QuestionStats[]>([])
  const attempts = ref<Attempt[]>([])
  const dailyDone = ref(0)
  const courses = ref<CourseProgress[]>([])
  const sessions = ref<Record<string, ActiveSession>>({})
  const questionCourse = ref(new Map<string, string>())

  const overview = ref<StudyOverview | null>(null)
  const heatmap = ref<HeatmapDay[]>([])
  const weekly = ref<WeeklyReport | null>(null)
  const buckets = ref<GlobalBuckets | null>(null)

  const studiedIds = computed(() =>
    studiedCourseIds(courses.value, questionCourse.value, stats.value),
  )

  const continueList = computed<ContinueItem[]>(() => {
    const list: ContinueItem[] = []
    for (const [key, session] of Object.entries(sessions.value)) {
      const nextIndex = session.currentIndex + Number(session.submitted) + 1
      if (nextIndex > session.totalQuestions) continue
      const category = key.split('|')[0] || session.entryKey?.split('|')[0] || ''
      const courseId = [...questionCourse.value.values()].find(() => false) ?? ''
      void courseId
      list.push({
        key,
        category,
        label: sessionModeLabel(session.mode),
        index: Math.min(nextIndex, session.totalQuestions),
        total: session.totalQuestions,
        lastActivityAt: session.lastActivityAt || session.startedAt,
      })
    }
    return list.sort((a, b) => (a.lastActivityAt < b.lastActivityAt ? 1 : -1)).slice(0, 3)
  })

  async function refresh() {
    loading.value = true
    error.value = ''
    try {
      const [banks, center, active] = await Promise.all([
        loadCatalog(),
        loadStudyCenterData(12),
        pruneInactiveSessions().catch(() => loadActiveSessions()),
      ])
      stats.value = center.stats
      attempts.value = center.attempts
      dailyDone.value = center.dailyDone
      sessions.value = active
      const map = buildQuestionCourseMap(banks, isUnlocked.value)
      questionCourse.value = map
      courses.value = buildCourseProgress(banks, center.stats, isUnlocked.value)
      overview.value = await buildStudyOverview(center.stats, center.attempts, center.dailyDone)
      heatmap.value = buildHeatmap(center.attempts, 12)
      weekly.value = buildWeeklyReport(center.attempts, map, (id) => entryNameOf(id))
      buckets.value = buildGlobalBuckets(center.stats, center.attempts, map, (id) =>
        entryNameOf(id),
      )
    } catch (e) {
      error.value = e instanceof Error ? e.message : '学习数据加载失败，请重试'
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    stats,
    attempts,
    dailyDone,
    courses,
    sessions,
    questionCourse,
    overview,
    heatmap,
    weekly,
    buckets,
    studiedIds,
    continueList,
    refresh,
  }
}

/**
 * 个人档案与我的课程的组合式入口：页面订阅、事务更新。
 */
import { ref } from 'vue'
import type { MyCourse, StudyPreferences, StudyProfile } from '../types/study'
import {
  joinMyCourse,
  leaveMyCourse,
  loadMyCourses,
  loadStudyPreferences,
  loadStudyProfile,
  saveStudyPreferences,
  saveStudyProfile,
  toggleArchiveMyCourse,
  togglePinMyCourse,
  updateMyCourse,
  visibleMyCourses,
} from '../features/study-center/studyRepository'
import { computed } from 'vue'

export function useStudyProfile() {
  const profile = ref<StudyProfile | null>(null)
  const courses = ref<MyCourse[]>([])
  const preferences = ref<StudyPreferences | null>(null)
  const loading = ref(true)

  const visibleCourses = computed(() => visibleMyCourses(courses.value))
  const courseIdSet = computed(() => new Set(visibleCourses.value.map((c) => c.courseId)))

  async function refresh() {
    loading.value = true
    try {
      const [p, c, pref] = await Promise.all([
        loadStudyProfile(),
        loadMyCourses(),
        loadStudyPreferences(),
      ])
      profile.value = p
      courses.value = c
      preferences.value = pref
    } finally {
      loading.value = false
    }
  }

  async function saveProfile(patch: Partial<StudyProfile>) {
    profile.value = await saveStudyProfile(patch)
  }

  async function savePreferences(patch: Partial<StudyPreferences>) {
    preferences.value = await saveStudyPreferences(patch)
  }

  async function join(courseId: string) {
    courses.value = await joinMyCourse(courseId)
  }

  async function leave(courseId: string) {
    courses.value = await leaveMyCourse(courseId)
  }

  async function togglePin(courseId: string) {
    courses.value = await togglePinMyCourse(courseId)
  }

  async function toggleArchive(courseId: string) {
    courses.value = await toggleArchiveMyCourse(courseId)
  }

  async function updateCourse(
    courseId: string,
    patch: Partial<
      Pick<MyCourse, 'pinned' | 'archived' | 'examDate' | 'targetAccuracy' | 'sortOrder'>
    >,
  ) {
    courses.value = await updateMyCourse(courseId, patch)
  }

  function isJoined(courseId: string): boolean {
    return courseIdSet.value.has(courseId)
  }

  return {
    profile,
    courses,
    preferences,
    loading,
    visibleCourses,
    refresh,
    saveProfile,
    savePreferences,
    join,
    leave,
    togglePin,
    toggleArchive,
    updateCourse,
    isJoined,
  }
}

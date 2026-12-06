/**
 * 个人学习中心的数据读写：档案、我的课程、展示偏好。
 *
 * 全部存放在设置表的独立键中，读写经 getSetting/setSetting，
 * 白名单键的变更会自动打脏并参与同步。
 */
import { db, getSetting, setSetting } from '../../db/database'
import { STORAGE_KEYS } from '../../constants/index'
import type { MyCourse, StudyPreferences, StudyProfile } from '../../types/study'
import { createDefaultStudyPreferences, createDefaultStudyProfile } from '../../types/study'

export async function loadStudyProfile(): Promise<StudyProfile> {
  const fallback = createDefaultStudyProfile()
  const stored = await getSetting(STORAGE_KEYS.STUDY_PROFILE, fallback)
  if (!stored || typeof stored !== 'object') return fallback
  return {
    ...fallback,
    ...stored,
    nickname: stored.nickname || fallback.nickname,
    avatar: stored.avatar || fallback.avatar,
    timezone: stored.timezone || fallback.timezone,
  }
}

export async function saveStudyProfile(patch: Partial<StudyProfile>): Promise<StudyProfile> {
  const current = await loadStudyProfile()
  const now = new Date().toISOString()
  const next: StudyProfile = { ...current, ...patch, updatedAt: now }
  if (!next.createdAt) next.createdAt = now
  await setSetting(STORAGE_KEYS.STUDY_PROFILE, next)
  return next
}

export async function loadStudyPreferences(): Promise<StudyPreferences> {
  const fallback = createDefaultStudyPreferences()
  const stored = await getSetting(STORAGE_KEYS.STUDY_PREFERENCES, fallback)
  if (!stored || typeof stored !== 'object') return fallback
  return { ...fallback, ...stored }
}

export async function saveStudyPreferences(
  patch: Partial<StudyPreferences>,
): Promise<StudyPreferences> {
  const current = await loadStudyPreferences()
  const next = { ...current, ...patch }
  await setSetting(STORAGE_KEYS.STUDY_PREFERENCES, next)
  return next
}

export async function loadMyCourses(): Promise<MyCourse[]> {
  const stored = await getSetting(STORAGE_KEYS.MY_COURSES, [] as MyCourse[])
  if (!Array.isArray(stored)) return []
  return stored.filter((item) => item && typeof item.courseId === 'string')
}

/** 未删除的课程，按置顶、排序、加入时间排列 */
export function visibleMyCourses(courses: MyCourse[]): MyCourse[] {
  return courses
    .filter((c) => !c.deleted)
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder
      return a.addedAt < b.addedAt ? -1 : 1
    })
}

async function writeMyCourses(next: MyCourse[]): Promise<MyCourse[]> {
  await setSetting(STORAGE_KEYS.MY_COURSES, next)
  return next
}

async function updateMyCourses(updater: (courses: MyCourse[]) => MyCourse[]): Promise<MyCourse[]> {
  return db.transaction('rw', db.settings, async () => {
    const current = await loadMyCourses()
    return writeMyCourses(updater(current))
  })
}

function nextSortOrder(courses: MyCourse[]): number {
  return courses.reduce((max, c) => Math.max(max, c.sortOrder ?? 0), 0) + 1
}

/** 加入课程：已存在（含已删除）则恢复并更新时间，不重复插入 */
export async function joinMyCourse(courseId: string): Promise<MyCourse[]> {
  const now = new Date().toISOString()
  return updateMyCourses((courses) => {
    const existing = courses.find((c) => c.courseId === courseId)
    if (existing) {
      return courses.map((c) =>
        c.courseId === courseId
          ? { ...c, deleted: false, updatedAt: now, addedAt: c.addedAt || now }
          : c,
      )
    }
    return [
      ...courses,
      {
        courseId,
        pinned: false,
        archived: false,
        sortOrder: nextSortOrder(courses),
        addedAt: now,
        updatedAt: now,
      },
    ]
  })
}

/** 移除课程：保留删除标记用于跨设备传播，不直接删行 */
export async function leaveMyCourse(courseId: string): Promise<MyCourse[]> {
  const now = new Date().toISOString()
  return updateMyCourses((courses) =>
    courses.map((c) => (c.courseId === courseId ? { ...c, deleted: true, updatedAt: now } : c)),
  )
}

export async function updateMyCourse(
  courseId: string,
  patch: Partial<
    Pick<MyCourse, 'pinned' | 'archived' | 'examDate' | 'targetAccuracy' | 'sortOrder'>
  >,
): Promise<MyCourse[]> {
  const now = new Date().toISOString()
  return updateMyCourses((courses) =>
    courses.map((c) =>
      c.courseId === courseId ? { ...c, ...patch, deleted: false, updatedAt: now } : c,
    ),
  )
}

/** 置顶切换：取消其他课程的排序冲突由展示层按规则重排 */
export async function togglePinMyCourse(courseId: string): Promise<MyCourse[]> {
  const courses = await loadMyCourses()
  const target = courses.find((c) => c.courseId === courseId)
  if (!target) return courses
  return updateMyCourse(courseId, { pinned: !target.pinned })
}

/** 归档切换 */
export async function toggleArchiveMyCourse(courseId: string): Promise<MyCourse[]> {
  const courses = await loadMyCourses()
  const target = courses.find((c) => c.courseId === courseId)
  if (!target) return courses
  return updateMyCourse(courseId, { archived: !target.archived })
}

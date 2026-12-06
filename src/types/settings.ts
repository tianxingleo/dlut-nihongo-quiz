/**
 * 设置键 → 值类型的映射
 *
 * 用于 getSetting<T>() / setSetting() 的类型约束。
 * 新增设置项时在此添加键值对即可。
 */
import type { Category } from './question'
import type { AIConfig } from './ai'
import type { MyCourse, StudyPreferences, StudyProfile } from './study'

export interface SettingsMap {
  activeCategory: Category
  darkMode: boolean
  dailyGoal: number
  /** 旧版全站单条会话记录，仅用于迁移读取，迁移后置空 */
  activeSession: import('./question').ActiveSession | null
  /** 按「学科 + 子题库/题单」分开存的会话记录表：paperKey → 未完成的会话 */
  activeSessions: Record<string, import('./question').ActiveSession>
  aiConfig: AIConfig | null
  aiEnabled: boolean
  furiganaEnabled: boolean
  /** 个人学习中心：本地档案 */
  studyProfile: StudyProfile
  /** 个人学习中心：我的课程列表 */
  myCourses: MyCourse[]
  /** 个人学习中心：展示偏好 */
  studyPreferences: StudyPreferences
}

/** 所有合法的设置键名 */
export type SettingsKey = keyof SettingsMap

/**
 * 个人学习中心的数据类型：本地优先，无需注册。
 *
 * 三个对象都存放在设置表的独立键中，随加密同步通道跨设备同步。
 * 派生统计（答题数、正确率、覆盖率、连击天数等）一律本地计算，不在此持久化。
 */

/** 本地个人档案：昵称与偏好均为选填，开箱即用 */
export interface StudyProfile {
  nickname: string
  /** 内置头像配置：渐变序号或首字母标识，不依赖第三方服务 */
  avatar: string
  grade?: string
  major?: string
  timezone: string
  createdAt: string
  updatedAt: string
}

/** 我的课程：一门课程对应课程清单中的一个入口标识 */
export interface MyCourse {
  /** 课程标识，对应课程清单的入口键 */
  courseId: string
  pinned: boolean
  archived: boolean
  /** 考试日期：本地日期键 YYYY-MM-DD */
  examDate?: string
  targetAccuracy?: number
  sortOrder: number
  addedAt: string
  updatedAt: string
  /** 删除标记：用于跨设备传播移除操作 */
  deleted?: boolean
}

/** 个人中心展示偏好：只影响本机展示细节 */
export interface StudyPreferences {
  reviewEnabled: boolean
  showAchievements: boolean
  showHeatmap: boolean
  weekStartsOn: 0 | 1
}

export function createDefaultStudyProfile(now: string = new Date().toISOString()): StudyProfile {
  return {
    nickname: 'DLUTer',
    avatar: 'ink-1',
    grade: '',
    major: '',
    timezone: 'Asia/Shanghai',
    createdAt: now,
    updatedAt: now,
  }
}

export function createDefaultStudyPreferences(): StudyPreferences {
  return {
    reviewEnabled: true,
    showAchievements: false,
    showHeatmap: true,
    weekStartsOn: 1,
  }
}

/**
 * 课程类别：年级下面的一层，决定首页目录的第二层和侧栏课程树的二层分组。
 *
 *   培养阶段（`./stages.ts`，年级 / 选修与通识课）
 *     └ 课程类别（本文件）
 *         └ 软件 / 硬件（`TRACKS`，只有专业课再分方向）
 *             └ 课程（`./entries.ts` 的一项）
 *
 * 每门课在课程清单里用 `kind`（和专业课的 `track`）登记，首页与侧栏都按它分组。
 * 这一层云盘目录里没有，所以新增课程时要明确写上：非通识阶段的课必须填 `kind`，
 * 专业课必须填 `track`（`entries.test.ts` 会检查）。
 */

export type CourseKind = 'major' | 'basic' | 'language' | 'ideology'
export type Track = 'software' | 'hardware'

export interface CourseKindMeta {
  key: CourseKind
  /** 站上显示的类别名 */
  name: string
  /** 图标字 */
  icon: string
}

export interface TrackMeta {
  key: Track
  /** 站上显示的方向名 */
  name: string
  /** 图标字 */
  icon: string
}

/** 顺序即首页目录与侧栏里的顺序 */
export const COURSE_KINDS: CourseKindMeta[] = [
  { key: 'major', name: '专业课', icon: '专' },
  { key: 'basic', name: '基础课', icon: '基' },
  { key: 'language', name: '语言课', icon: '语' },
  { key: 'ideology', name: '思政课', icon: '思' },
]

/** 专业课的方向，顺序即显示顺序 */
export const TRACKS: TrackMeta[] = [
  { key: 'software', name: '软件', icon: '软' },
  { key: 'hardware', name: '硬件', icon: '硬' },
]

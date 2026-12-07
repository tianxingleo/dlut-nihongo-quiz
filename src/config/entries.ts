/**
 * 课程清单：站上每一门课程的**唯一登记处**。
 *
 * 数据源是 `./manifest.json`（声明式清单），运行时配置由
 * `scripts/build/generate-config.ts` 生成到 `./generated/`，
 * 本文件只保留类型定义并重导出生成物。新增课程只改清单，
 * 再跑生成器；不要在这里手加条目。
 *
 * 站上的课程结构，与大工云盘 `/00课程资料` 的「培养阶段 → 课程」两级目录对应
 * （阶段定义见 `./stages.ts`，课程类别见 `./courseKinds.ts`，
 * 逐门课的对照见 `docs/course-classification.md`）：
 *
 *   培养阶段（`stage`，首页目录的第一层 = 侧栏顶层分组）
 *     └ 课程类别（`kind`；通识课不填，直接挂在阶段下）
 *         └ 课程（清单的一项 = 一个入口，路由 `/<key>`）
 *             ├ 题库（`papers`，可以有多份；`groups` 是课程页里的文件夹分组）
 *             └ 笔记页（`notes`，静态路由）
 *
 * 目录最多两层：专业课的 `track`（软件 / 硬件）不做分组，
 * 只在首页课程卡上以角标展示，方便同类课程里一眼区分方向。
 *
 * 约定（清单校验与 `entries.test.ts` 会检查）：
 *   - 一门课 = 一个入口，只属于一个阶段；清单按阶段、类别成段排列。
 *   - 阶段不是通识的课必须填 `kind`，首页目录和侧栏按它分组，漏填的课在目录里没地方放；
 *     专业课还必须填 `track`（软件 / 硬件），只做课程卡角标展示，不分组。
 *   - `papers` 的顺序就是课程页与侧栏里题库的顺序；一个分类只能属于一个入口。
 *   - 课程名与云盘里的课程目录名保持一致。同一门课的软国版与通用版并成一个入口，
 *     软国版的题库排在前面。
 *   - 侧栏课程树（`./courseTree.ts`）由课程清单自动生成，不需要另外维护。
 */

import type { Category } from '../types/question'
import type { CourseKind, Track } from './courseKinds'
import type { Stage } from './stages'

/** 课程页里的文件夹分组（题库多的时候按分组先选一层） */
export interface EntryGroup {
  key: string
  name: string
  papers: Category[]
}

/** 挂在课程下的笔记页（`src/content/*.md` 对应的静态路由） */
export interface EntryNote {
  label: string
  route: string
  icon?: string
  /** 只在暗阁解锁后出现（与题库的隐藏题组同一个开关） */
  requireUnlock?: boolean
}

export interface EntryMeta {
  /** 入口 key，同时就是路由路径 `/<key>`；只用小写字母、数字、连字符 */
  key: string
  /** 课程名（与云盘里的课程目录名一致，如「计算机组成与结构（软国）」） */
  name: string
  /** 课程图标字 */
  icon: string
  /** 课程卡副标题；不填则由首页自动生成（多份题库写份数，单份题库用该题库的说明） */
  desc?: string
  /** 所属培养阶段，见 `./stages.ts` */
  stage: Stage
  /** 课程类别，见 `./courseKinds.ts`；通识课（`stage: 'general'`）不填 */
  kind?: CourseKind
  /** 专业课的软件 / 硬件方向；只有 `kind: 'major'` 的课要填 */
  track?: Track
  /** 该课程下的题库，**顺序即卡片顺序** */
  papers: Category[]
  groups?: EntryGroup[]
  notes?: EntryNote[]
}

/** 点课程卡要去的地方：课程页 / 笔记页的路由，或直达某个题库 */
export type EntryTarget = string | { path: string; query: { category: Category } }

export {
  ENTRIES,
  findEntry,
  entryDir,
  entryOfCategory,
  visibleNotes,
  entryHasContent,
  entryTarget,
} from './generated/entries.generated'

/**
 * 培养阶段：课程的一级分类，决定首页目录的第一层和侧栏课程树的顶层分组。
 *
 * 与大工云盘 `/00课程资料` 的编号目录对应：
 *
 *   | key         | 站上显示     | 网盘目录                 |
 *   | ----------- | ------------ | ------------------------ |
 *   | freshman    | 大一         | 01大一基础必修课程       |
 *   | sophomore   | 大二         | 02大二基础必修课程       |
 *   | junior      | 大三         | 03大三基础必修课程       |
 *   | general     | 选修与通识课 | 00公共基础通识课程       |
 *
 * 顺序即首页目录与侧栏的顺序：按年级找课的人最多，所以年级在前、通识课放最后
 * （网盘是按 00–03 编号的，通识排在 00）。
 *
 * 站点的课程结构是：**年级 → 课程类别 → 软件 / 硬件 → 课程 → 题库 / 笔记**
 * （类别见 `./courseKinds.ts`）。每门课程（`./entries.ts` 的一项）归属且只归属一个阶段；
 * 侧栏课程树（`./courseTree.ts`）的顶层分组就是这里列出的阶段，
 * 没有课程的阶段不显示。
 *
 * 课程归哪个阶段跟网盘目录的编号走（`entries.test.ts` 逐门课对着云盘目录核对）；
 * 军事理论网盘在 00 与 01 下各有一份，站上归大一。
 */

export type Stage = 'general' | 'freshman' | 'sophomore' | 'junior'

export interface StageMeta {
  key: Stage
  /** 站上显示的阶段名 */
  name: string
  /** 图标字 */
  icon: string
  /** 对应的网盘目录名 */
  source: string
}

export const STAGES: StageMeta[] = [
  { key: 'freshman', name: '大一', icon: '一', source: '01大一基础必修课程' },
  { key: 'sophomore', name: '大二', icon: '二', source: '02大二基础必修课程' },
  { key: 'junior', name: '大三', icon: '三', source: '03大三基础必修课程' },
  { key: 'general', name: '选修与通识课', icon: '通', source: '00公共基础通识课程' },
]

export function stageOf(key: Stage): StageMeta {
  return STAGES.find((stage) => stage.key === key)!
}

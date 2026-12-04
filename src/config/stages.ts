/**
 * 培养阶段：课程的一级分类，决定首页的分区和侧栏课程树的顶层分组。
 *
 * 与大工云盘 `/00课程资料` 的编号目录一一对应：
 *
 *   | key         | 站上显示       | 网盘目录                 |
 *   | ----------- | -------------- | ------------------------ |
 *   | general     | 公共基础通识   | 00公共基础通识课程       |
 *   | freshman    | 大一基础必修   | 01大一基础必修课程       |
 *   | sophomore   | 大二基础必修   | 02大二基础必修课程       |
 *   | junior      | 大三基础必修   | 03大三基础必修课程       |
 *
 * 站点的课程结构是三级：**培养阶段 → 课程 → 题库 / 笔记**。
 * 每门课程（`./entries.ts` 的一项）必须归属且只归属一个阶段；
 * 侧栏课程树（`./courseTree.ts`）的顶层分组就是这里列出的阶段，顺序也以此为准。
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
  { key: 'general', name: '公共基础通识', icon: '通', source: '00公共基础通识课程' },
  { key: 'freshman', name: '大一基础必修', icon: '一', source: '01大一基础必修课程' },
  { key: 'sophomore', name: '大二基础必修', icon: '二', source: '02大二基础必修课程' },
  { key: 'junior', name: '大三基础必修', icon: '三', source: '03大三基础必修课程' },
]

export function stageOf(key: Stage): StageMeta {
  return STAGES.find((stage) => stage.key === key)!
}

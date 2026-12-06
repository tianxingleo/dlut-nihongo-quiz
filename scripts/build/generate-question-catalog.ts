import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { CATEGORIES, isHiddenQuestionGroup } from '../../src/config/categories'
import type { Question } from '../../src/types/question'

/** 搜索分片条目：只保留搜索排序与结果展示必需的字段。 */
type SearchShardEntry = {
  id: string
  groupTitle: string
  /** 仅当题目属于隐藏题组时写入，加载时缺省为 false */
  hidden?: boolean
  stem: string
  headword?: string
  tags?: string[]
  grammarPoints?: string[]
  translation?: string
}

type CatalogGroup = {
  groupId: string
  groupTitle: string
  hidden: boolean
  ids: string[]
}

/**
 * 构建期产物：
 * - `question-catalog.json`：按题组归并的轻量目录（课程标识 + 题组标题 + 题目标识），供首页进度与历史回跳使用
 * - `search/<category>.json`：按课程分片的搜索索引，搜索时按需加载
 * - `search/<category>.explanations.json`：按课程分片的解析，勾选“同时搜索解析”时按需加载
 */
export function generateQuestionCatalog(): Record<string, string> {
  const ids = new Set<string>()
  const files: Record<string, string> = {}
  const catalog = CATEGORIES.map(({ key: category, bankFile }) => {
    const questions: Question[] = JSON.parse(readFileSync(resolve('public', bankFile), 'utf8'))
    const groups = new Map<string, CatalogGroup>()
    const shard: SearchShardEntry[] = []
    const explanations: Record<string, string> = {}
    for (const q of questions) {
      if (!q.id || ids.has(q.id)) throw new Error(`重复或缺失的题目 ID：${bankFile} / ${q.id}`)
      if (q.category && q.category !== category)
        throw new Error(`题目归属错误：${q.id} / ${q.category} / ${category}`)
      ids.add(q.id)
      const hidden = isHiddenQuestionGroup(category, q.groupId)
      let group = groups.get(q.groupId)
      if (!group) {
        group = { groupId: q.groupId, groupTitle: q.groupTitle, hidden, ids: [] }
        groups.set(q.groupId, group)
      }
      group.ids.push(q.id)
      const entry: SearchShardEntry = { id: q.id, groupTitle: q.groupTitle, stem: q.stem }
      if (hidden) entry.hidden = true
      if (q.headword) entry.headword = q.headword
      if (q.tags?.length) entry.tags = q.tags
      if (q.grammarPoints?.length) entry.grammarPoints = q.grammarPoints
      if (q.translation) entry.translation = q.translation
      shard.push(entry)
      if (q.explanation) explanations[q.id] = q.explanation
    }
    files[`search/${category}.json`] = JSON.stringify(shard)
    files[`search/${category}.explanations.json`] = JSON.stringify(explanations)
    return { category, groups: [...groups.values()] }
  })
  files['question-catalog.json'] = JSON.stringify(catalog)
  return files
}

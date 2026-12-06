/**
 * 题库分类标识。联合类型的成员由课程清单（src/config/manifest.json）生成，
 * 不要在这里手加：往清单里加一份题库，再跑生成器即可。
 * 本文件其余接口（题目、作答、统计等）与清单无关，照常手写维护。
 */
export type { Category } from '../config/generated/category-types.generated'
import type { Category } from '../config/generated/category-types.generated'
export interface SubBankMeta {
  key: string
  name: string
  desc: string
  groupOrder: string[]
  requireUnlock?: boolean
  groupViewTitle?: string
  groupViewHint?: string
}

export interface Question {
  id: string
  category: Category
  groupId: string
  groupTitle: string
  numberInGroup: number
  stem: string
  options: { key: string; text: string; originalKey?: string }[]
  answerKey: string
  answerText: string
  translation: string
  explanation: string
  grammarPoints: string[]
  tags: string[]
  source: {
    file: string
    group: string
    position: number
    pages?: number[]
    originalNumbers?: string[]
  }
  status: 'ready' | 'needs_review'
  answerProvenance?: 'none' | 'printed' | 'handwritten' | 'generated'
  /** 解析的来源：卷面印的 / AI 生成的 / 没有（S3 产出） */
  explanationSource?: 'printed' | 'generated' | 'none'
  reviewNotes?: string[]
  sourceNotes?: string[]
  subType?: 'kana-to-kanji' | 'kanji-to-kana'
  headword?: string
  multiAnswer?: boolean
  questionType?: 'single' | 'multi' | 'judgement' | 'fill'
  fillSlots?: { answers: string[]; options?: { key: string; text: string }[] }[]
  /** Subjective mathematics: reveal reference, then record the learner's own assessment. */
  selfAssessment?: boolean
  /** 答案争议提示（status=needs_review 时由题库生成器写入，前端在题目/解析处展示） */
  answerNote?: string
}

export interface Attempt {
  category?: Category
  id?: number
  /** 跨设备唯一标识：v4 起新建记录自动生成，老数据由迁移补齐 */
  uuid: string
  /** 最近一次写入时间：同步合并的比较口径 */
  updatedAt: string
  questionId: string
  sessionId: string
  selectedKey: string
  correctKey: string
  isCorrect: boolean
  elapsedMs: number
  mode: string
  createdAt: string
}

export interface QuestionStats {
  questionId: string
  /** 最近一次写入时间：同步合并的比较口径 */
  updatedAt: string
  attemptCount: number
  correctCount: number
  wrongCount: number
  lastSelectedKey: string
  lastCorrect: boolean
  lastAttemptAt: string
  masteryLevel: number
  reviewDueAt: string
  isBookmarked: boolean
}

export interface TagStats {
  tag: string
  /** 最近一次写入时间：同步合并的比较口径 */
  updatedAt: string
  attemptCount: number
  correctCount: number
  wrongCount: number
}

export interface Session {
  id?: number
  /** 跨设备唯一标识：v4 起新建记录自动生成，老数据由迁移补齐 */
  uuid: string
  /** 最近一次写入时间：同步合并的比较口径 */
  updatedAt: string
  mode: string
  totalQuestions: number
  correctCount: number
  wrongCount: number
  startedAt: string
  finishedAt?: string
  tagFilter?: string
}

export type QuizMode = 'sequential' | 'random' | 'wrong' | 'untouched' | 'tag' | 'weakness' | 'exam'

/** 中断的答题会话快照，用于会话恢复 */
export interface ActiveSession {
  sessionId: string
  mode: string
  questionIds: string[]
  totalQuestions: number
  currentIndex: number
  submitted: boolean
  correctCount: number
  wrongList: string[]
  startedAt: string
  history?: Array<{ questionId: string; selectedKey: string; isCorrect: boolean }>
  elapsedSeconds?: number
  drafts?: Record<number, string>
  draftsById?: Record<string, string>
  optionSignatures?: Record<string, string>
  lastActivityAt?: string
  reselectIds?: string[]
  // 进入刷题页的入口签名（category/mode/group 等 query 的拼接）。
  // 直接刷新页面（无 resume=1）时，用它判断存盘会话是否属于当前入口，从而自动恢复进度。
  entryKey?: string
  // 这条记录属于哪份试卷（学科 + 子题库/题单 + 标签）。不同试卷的记录分开存，互不覆盖。
  paperKey?: string
  // 重做错题模式：答对时立即清零 wrongCount、提升 masteryLevel
  wrongRedo?: boolean
}

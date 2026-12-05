export type Category =
  | 'japanese1-midterm'
  | 'japanese1-final'
  | 'japanese2'
  | 'jp1-mid24'
  | 'japanese3'
  | 'japanese3-final-vocabulary'
  | 'japanese3-homework'
  | 'japanese3-workbook'
  | 'japanese3-classroom-words'
  | 'japanese3-classroom-grammar'
  | 'history'
  | 'party'
  | 'military'
  | 'computer-2021-final'
  | 'computer-2024-final'
  | 'computer-c-exam'
  | 'computer-midterms'
  | 'computer-2026-midterm'
  | 'principles-of-marxism-1'
  | 'marxism-1'
  | 'marxism-2'
  | 'marxism-3'
  | 'marxism-6'
  | 'marxism-5'
  | 'marxism-7'
  | 'jp-3'
  | 'jp-3-2024'
  | 'japanese3-n3'
  | 'jp-3-2022'
  | 'math-1'
  | 'math-2'
  | 'calculus1-1'
  | 'math-2018-midterm'
  | '2019-a-7'
  | 'calculus1-8'
  | 'calculus1-9'
  | 'creativity'
  | 'sophomore-network-ruanguo'
  | 'sophomore-se-ruanguo'
  | 'sophomore-mathphys-ruanguo'
  | 'sophomore-numerical-ruanguo'
  | 'sophomore-discrete-ruanguo'
  | 'sophomore-db-ruanguo'
  | 'sophomore-arch-ruanguo'
  | 'sophomore-os-ruanguo'
  | 'sophomore-prob-ruanguo'
  | 'sophomore-ds'
  | 'sophomore-db'
  | 'sophomore-os'
  | 'sophomore-java'
  | 'sophomore-physics-ruanguo'
  | 'sophomore-network'
  | 'sophomore-arch'
  | 'sophomore-math-cs'
  | 'sophomore-ic-env'
  | 'sophomore-japanese-ruanguo'
  | 'sophomore-solid'
  | 'sophomore-microfab'
  | 'sophomore-mao'
  | 'ai-basics'
  | 'sophomore-digital'
  | 'sophomore-analog'
  | 'sophomore-semiconductor'
  | 'sophomore-prob'
  | 'sophomore-thermo'
  | 'sophomore-discrete-2'
  | 'sophomore-physics-a2'
  | 'general-video'
  | 'general-econ'
  | 'junior-se'
  | 'junior-compiler'
  | 'junior-xi-thought'
  | 'junior-ic-packaging'
  | 'junior-adv-stats'
  | 'freshman-physics-a1'
  | 'freshman-circuit'
  | 'freshman-discrete-1'
  | 'freshman-linear-algebra'
  | 'freshman-complex-function'
  | 'freshman-ai-intro'
  | 'freshman-smart-hardware'
  | 'freshman-analog-digital'
  | 'freshman-digital-ruanguo'
  | 'freshman-chemistry'
  | 'freshman-english-1'
  | 'freshman-english-2'
  | 'freshman-thermology'
  | 'freshman-ic-intro'
  | 'freshman-c-programming'
  | 'junior-protocol-stack'
  | 'junior-semiconductor-device'
  | 'general-cosmos'
  | 'general-pop-music'
  | 'general-art-philosophy'
  | 'general-software-testing'
  | 'general-analog-ic'
  | 'general-digital-ic'
  | 'general-power-device'
  | 'general-ai'
  | 'general-computational-intelligence'
  | 'general-advanced-ds'
  | 'general-distributed-system'
  | 'general-lingshui-integral-field'
  | 'general-lingshui-discrete'
  | 'general-lingshui-ds'
  | 'general-lingshui-logic'
  | 'general-lingshui-compiler'
  | 'general-lingshui-network'
  | 'general-lingshui-arch'
  | 'general-lingshui-physics-exp'
  | 'japanese1-workbook'
  | 'calculus1-final'
  | 'calculus1-midterm-supp'
  | 'calculus2-midterm'
  | 'calculus2-final'
  | 'calculus2-exercise'
  | 'calculus2-mooc'
  | 'general-lingshui-circuit-analog'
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
  attemptCount: number
  correctCount: number
  wrongCount: number
}

export interface Session {
  id?: number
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

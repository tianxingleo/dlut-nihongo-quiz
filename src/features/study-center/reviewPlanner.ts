/**
 * 本地复习计划生成器：基础均摊算法，不调用模型、不消耗接口额度。
 *
 * 输入剩余新题、待复习错题与剩余天数，输出每日新题与错题配比。
 * 正式使用时会预留考前缓冲日，并随完成情况动态调整。
 */

export interface ReviewPlanInput {
  untouchedCount: number
  dueReviewCount: number
  totalWrongCount: number
  daysLeft: number
  /** 考前预留的整轮复习天数 */
  bufferDays?: number
}

export interface ReviewPlan {
  daysLeft: number
  effectiveDays: number
  dailyTotal: number
  dailyNew: number
  dailyReview: number
  /** 折算出的单日题量是否超出可完成范围（>200 题/天） */
  overloaded: boolean
  suggestion: string
}

export function buildReviewPlan(input: ReviewPlanInput): ReviewPlan {
  const bufferDays = Math.max(0, input.bufferDays ?? 1)
  const daysLeft = Math.max(0, input.daysLeft)
  const effectiveDays = Math.max(1, daysLeft - bufferDays)
  const untouched = Math.max(0, input.untouchedCount)
  const reviewPool = Math.max(
    0,
    Math.max(input.dueReviewCount, 0) +
      Math.max(input.totalWrongCount - input.dueReviewCount, 0) * 0.3,
  )
  const dailyNew = Math.ceil(untouched / effectiveDays)
  const dailyReview = Math.ceil(reviewPool / effectiveDays)
  const dailyTotal = dailyNew + dailyReview
  // 单日 200 题是可完成上限的经验值：超过就不再当“建议”说，而是提醒缩圈
  const overloaded = dailyTotal > 200 && (untouched > 0 || reviewPool > 0)
  const suggestion =
    daysLeft === 0
      ? '今天就是考试日，建议只做轻量回顾，保持状态。'
      : overloaded
        ? `按当前剩余天数折算，每天要做 ${dailyTotal} 题，已超出单日可完成范围，建议先圈定本次考试的课程，或延长复习周期。`
        : untouched === 0 && input.dueReviewCount === 0
          ? '新题与到期复习均已完成，可以按薄弱知识点做巩固练习。'
          : `建议每天完成 ${dailyTotal} 题，其中新题 ${dailyNew} 道、复习 ${dailyReview} 道。`
  return { daysLeft, effectiveDays, dailyTotal, dailyNew, dailyReview, overloaded, suggestion }
}

/** 单门课程的考试建议：剩余未练题均摊到剩余天数 */
export function dailyNewForExam(untouchedCount: number, daysLeft: number): number {
  if (untouchedCount <= 0) return 0
  if (daysLeft <= 0) return untouchedCount
  return Math.ceil(untouchedCount / daysLeft)
}

/**
 * 个人学习中心的日期工具：统一使用本地日期键，避免与连击统计口径不一致。
 */

export function toLocalDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function startOfLocalDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

export function parseLocalDateKey(key: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key)
  if (!m) return null
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return Number.isNaN(d.getTime()) ? null : d
}

/** 两个本地日期键相差的自然日数（end - start） */
export function diffLocalDays(startKey: string, endKey: string): number | null {
  const start = parseLocalDateKey(startKey)
  const end = parseLocalDateKey(endKey)
  if (!start || !end) return null
  return Math.round(
    (startOfLocalDay(end).getTime() - startOfLocalDay(start).getTime()) / 86_400_000,
  )
}

/** 距考试剩余天数：今天考试返回 0，已过返回负数 */
export function daysUntilExam(examDate: string, now: Date = new Date()): number | null {
  return diffLocalDays(toLocalDateKey(now), examDate)
}

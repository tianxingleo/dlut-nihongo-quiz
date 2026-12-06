import type { LocationQuery } from 'vue-router'

/**
 * 路由入口签名：把 query 里「换了一批题」的入口参数归一化成一个稳定字符串。
 *
 * 用途是判断「刷的是不是同一批题」：刷题页用它监听入口参数变化后原地重建会话，
 * 同路径导航的离开确认守卫也用它区分"换了一批题"和"只是抹掉一次性标记"。
 *
 * `fresh` 只是"开新一轮"的一次性标记：会话初始化后会自己把它从 URL 抹掉
 * （见 useQuizSession 的 tryRestoreSession），若把它算进签名，那次 replace 又会
 * 触发一次多余的重建，所以这里刻意排除。
 */
export function routeEntryKey(query: LocationQuery): string {
  const entries = Object.entries(query)
    .filter(([key]) => key !== 'fresh')
    .map(([key, value]) => [
      key,
      Array.isArray(value) ? value.join(',') : ((value ?? '') as string),
    ])
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  return JSON.stringify(entries)
}

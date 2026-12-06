/**
 * 类型安全的设置访问
 *
 * 状态本体已收敛到 pinia（见 ../stores/settings.ts），这里保留旧的 useSettings
 * 接口：首次挂载时加载一次，后续共享同一份状态。既有调用方无需改动。
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '../stores/settings'

export function useSettings() {
  const store = useSettingsStore()
  const { darkMode, dailyGoal } = storeToRefs(store)

  // 仅首次调用时加载，后续共享同一份状态
  onMounted(async () => {
    await store.ensureLoaded()
  })

  return {
    darkMode,
    dailyGoal,
    toggleDark: store.toggleDark,
    saveDailyGoal: store.saveDailyGoal,
    applyTheme: store.applyTheme,
    loadSettings: store.loadSettings,
  }
}

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { STORAGE_KEYS } from '../constants'

/**
 * 暗阁解锁状态：行为与原来的裸模块 useHiddenSite 完全一致，
 * 状态收敛到 pinia，旧的 useHiddenSite 保留为兼容层。
 */
export const useHiddenSiteStore = defineStore('hiddenSite', () => {
  const storageKey = STORAGE_KEYS.HIDDEN_SITE_UNLOCKED

  // 初始化时从 sessionStorage 恢复状态（刷新后保持解锁，但关闭标签页后清除）
  const isUnlocked = ref(sessionStorage.getItem(storageKey) === 'true')
  const unlockProgress = ref(0)

  let pressTimer: ReturnType<typeof setInterval> | null = null

  function startLongPress() {
    if (isUnlocked.value) return
    unlockProgress.value = 0
    pressTimer = setInterval(() => {
      unlockProgress.value += 2
      if (unlockProgress.value >= 100) {
        unlockProgress.value = 100
        cancelLongPress()
        isUnlocked.value = true
        // 持久化到 sessionStorage（刷新后保持，关闭标签页后清除）
        sessionStorage.setItem(storageKey, 'true')
      }
    }, 100)
  }

  function cancelLongPress() {
    if (pressTimer) {
      clearInterval(pressTimer)
      pressTimer = null
    }
    if (unlockProgress.value < 100) {
      unlockProgress.value = 0
    }
  }

  function lock() {
    isUnlocked.value = false
    sessionStorage.removeItem(storageKey)
  }

  return {
    isUnlocked,
    unlockProgress,
    startLongPress,
    cancelLongPress,
    lock,
  }
})

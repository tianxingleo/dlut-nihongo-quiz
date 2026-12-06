import { storeToRefs } from 'pinia'
import { useHiddenSiteStore } from '../stores/hiddenSite'

/**
 * 兼容层：状态本体已收敛到 pinia（见 ../stores/hiddenSite.ts），
 * 对外接口保持不变，既有调用方无需改动。
 */
export function useHiddenSite() {
  const store = useHiddenSiteStore()
  const { isUnlocked, unlockProgress } = storeToRefs(store)

  return {
    isUnlocked,
    unlockProgress,
    startLongPress: store.startLongPress,
    cancelLongPress: store.cancelLongPress,
    lock: store.lock,
  }
}

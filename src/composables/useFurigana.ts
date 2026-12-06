/**
 * 日语假名注音 composable
 * 状态本体已收敛到 pinia（见 ../stores/furigana.ts），对外接口保持不变，
 * 既有调用方无需改动。
 */
import { storeToRefs } from 'pinia'
import { useFuriganaStore } from '../stores/furigana'

export function useFurigana() {
  const store = useFuriganaStore()
  const { furiganaEnabled, isLoading, isReady, error } = storeToRefs(store)

  // 首次使用时恢复状态（异步，不阻塞组件初始化）
  void store.restoreState()

  return {
    // 状态
    furiganaEnabled,
    isLoading,
    isReady,
    error,

    // 方法
    preload: store.preload,
    toggle: store.toggle,
    processHtml: store.processHtml,
    enable: store.enable,
    disable: store.disable,
  }
}

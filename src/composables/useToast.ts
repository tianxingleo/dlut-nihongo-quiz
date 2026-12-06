import { storeToRefs } from 'pinia'
import { useToastStore } from '../stores/toast'

export type { Toast } from '../stores/toast'

/**
 * 兼容层：状态本体已收敛到 pinia（见 ../stores/toast.ts），
 * 对外接口保持不变，既有调用方无需改动。
 */
export function useToast() {
  const store = useToastStore()
  const { toasts } = storeToRefs(store)

  return { toasts, showToast: store.showToast, removeToast: store.removeToast }
}

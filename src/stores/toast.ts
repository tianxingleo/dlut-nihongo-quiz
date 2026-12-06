import { defineStore } from 'pinia'
import { ref } from 'vue'

/** 轻提醒：行为与原来的裸模块 useToast 完全一致，状态收敛到 pinia。 */
export interface Toast {
  id: number
  message: string
  type: 'info' | 'success' | 'error'
  duration: number
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<Toast[]>([])
  let nextId = 0

  function showToast(message: string, type: Toast['type'] = 'info', duration = 2500) {
    const id = nextId++
    toasts.value.push({ id, message, type, duration })
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration)
    }
  }

  function removeToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { toasts, showToast, removeToast }
})

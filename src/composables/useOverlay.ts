import { nextTick, onUnmounted, watch, type Ref } from 'vue'

/**
 * 弹层通用行为：打开时锁住背景滚动、把焦点移入弹层、按 Esc 关闭；
 * 关闭时恢复滚动、把焦点还给触发元素。抽屉、确认弹窗、表单弹窗共用。
 *
 * 注意：调用方不要再自己监听 Esc，否则会关两次（幂等但多余）。
 */
export function useOverlay(
  visible: Ref<boolean>,
  options: {
    /** 弹层面板元素（焦点范围） */
    panel: Ref<HTMLElement | undefined>
    /** 触发元素（关闭后焦点回到这里；不传则回到打开前的位置） */
    trigger?: Ref<HTMLElement | null>
    /** 打开时优先聚焦的元素（不传则聚焦面板内第一个可聚焦元素） */
    initialFocus?: { value: { focus(): void } | null }
    /** 关闭回调 */
    onClose: () => void
  },
) {
  const FOCUSABLE =
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
  let savedActive: HTMLElement | null = null

  function focusables(): HTMLElement[] {
    const root = options.panel.value
    if (!root) return []
    return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    )
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation()
      options.onClose()
      return
    }
    // 焦点困在弹层里：首尾循环
    if (e.key !== 'Tab') return
    const items = focusables()
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  watch(visible, (open) => {
    if (open) {
      savedActive = document.activeElement instanceof HTMLElement ? document.activeElement : null
      lockScroll()
      document.addEventListener('keydown', onKeydown, true)
      void nextTick(() => {
        const preferred = options.initialFocus?.value
        if (preferred instanceof Node && options.panel.value?.contains(preferred)) {
          preferred.focus()
          return
        }
        const items = focusables()
        if (items.length) items[0].focus()
        else options.panel.value?.focus()
      })
    } else {
      document.removeEventListener('keydown', onKeydown, true)
      unlockScroll()
      const back = options.trigger?.value ?? savedActive
      if (back && document.contains(back)) back.focus()
      else (document.activeElement as HTMLElement | null)?.blur?.()
      savedActive = null
    }
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', onKeydown, true)
    if (visible.value) unlockScroll()
  })
}

// 背景滚动锁：计数器防止多层弹层时提前解锁
let lockCount = 0
let savedOverflow = ''

function lockScroll() {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount++
}

function unlockScroll() {
  if (typeof document === 'undefined') return
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) document.body.style.overflow = savedOverflow
}

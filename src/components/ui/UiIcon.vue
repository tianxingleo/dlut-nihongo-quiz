<script setup lang="ts">
/**
 * 线性图标：全站唯一的图标来源，替代字符符号（→ ✕ ⌕ ✓之类）。
 * 直角线条，与墨彩的几何语言一致；颜色跟随文字（currentColor）。
 * 掌握度星星与状态 ✓/✗ 仍用文字（小尺寸下比描边图形清晰）。
 */

export type IconName =
  | 'search'
  | 'close'
  | 'chat'
  | 'check'
  | 'cross'
  | 'caret'
  | 'grid'
  | 'chevron-down'
  | 'arrow-right'
  | 'arrow-left'
  | 'spark'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 14 })

const bodies: Record<IconName, string> = {
  search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>',
  close: '<path d="M4 4l8 8M12 4l-8 8"/>',
  chat: '<path d="M2.5 3h11v7h-6.2L4.5 12.8v-2.8H2.5z"/>',
  check: '<path d="M3 8.5l3.2 3.2L13 5"/>',
  cross: '<path d="M4 4l8 8M12 4l-8 8"/>',
  caret: '<path d="M6 3.5 10.5 8 6 12.5z" fill="currentColor" stroke="none"/>',
  grid: '<rect x="2.5" y="2.5" width="11" height="11"/><path d="M2.5 8h11M8 2.5v11"/>',
  'chevron-down': '<path d="M4 6.5 8 10.5 12 6.5"/>',
  'arrow-right': '<path d="M2.5 8h10M9 4.5 12.5 8 9 11.5"/>',
  'arrow-left': '<path d="M13.5 8h-10M7 4.5 3.5 8 7 11.5"/>',
  spark: '<path d="M8 2l1.6 4.4L14 8l-4.4 1.6L8 14l-1.6-4.4L2 8l4.4-1.6z"/>',
}
</script>

<template>
  <svg
    class="ui-icon"
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="square"
    aria-hidden="true"
  >
    <!-- eslint-disable-next-line vue/no-v-html -->
    <g v-html="bodies[name]" />
  </svg>
</template>

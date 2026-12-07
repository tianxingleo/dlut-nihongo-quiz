<script setup lang="ts">
import { ref, toRef } from 'vue'
import { useOverlay } from '../../composables/useOverlay'

/**
 * 通用弹层：确认弹窗、表单弹窗共用。
 * 遮罩点击、Esc 关闭、焦点移入 / 归还、背景滚动锁定都在里面。
 * 原生 dialog（导出试卷）与大号 AI 弹窗不走这里。
 */
const props = defineProps<{
  visible: boolean
  /** 无障碍名称 */
  label: string
}>()

const emit = defineEmits<{
  close: []
}>()

const panel = ref<HTMLElement>()
useOverlay(toRef(props, 'visible'), {
  panel,
  onClose: () => emit('close'),
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="ui-modal-backdrop" @click.self="emit('close')">
        <div ref="panel" class="ui-modal" role="dialog" aria-modal="true" :aria-label="label">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
/* 弹层渲染在 body 下，样式不能 scoped */
.ui-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background: var(--overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.ui-modal {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 28px 32px;
  max-width: 400px;
  width: 100%;
}
.modal-fade-enter-active {
  transition: opacity var(--dur-base) var(--ease-ink);
}
.modal-fade-leave-active {
  transition: opacity var(--dur-fast) var(--ease-ink);
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
/* 面板随遮罩上浮：进入慢、离开快 */
.modal-fade-enter-active .ui-modal {
  transition:
    opacity var(--dur-slow) var(--ease-page),
    transform var(--dur-slow) var(--ease-page);
}
.modal-fade-leave-active .ui-modal {
  transition:
    opacity var(--dur-fast) var(--ease-ink),
    transform var(--dur-fast) var(--ease-ink);
}
.modal-fade-enter-from .ui-modal,
.modal-fade-leave-to .ui-modal {
  opacity: 0;
  transform: translateY(12px);
}
</style>

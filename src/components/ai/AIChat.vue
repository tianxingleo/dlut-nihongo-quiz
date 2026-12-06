<script setup lang="ts">
import { computed } from 'vue'
import { useAI } from '../../composables/useAI'
import AIChatPanel from './AIChatPanel.vue'
import type { ChatPanelMessage } from './AIChatPanel.vue'

const props = defineProps<{
  visible: boolean
  context?: {
    questionId?: string
    category?: string
  }
}>()

const emit = defineEmits<{
  close: []
}>()

const { isLoading, currentResponse, error, conversationHistory, chat, clearHistory, clearError } =
  useAI()

// 合并历史消息和当前响应
const displayMessages = computed<ChatPanelMessage[]>(() => {
  const messages: ChatPanelMessage[] = [
    ...conversationHistory.value.map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
  ]

  // 如果正在生成响应，添加当前流式内容
  if (isLoading.value && currentResponse.value) {
    messages.push({
      role: 'assistant',
      content: currentResponse.value,
      isStreaming: true,
    })
  }

  return messages
})

function handleClose() {
  emit('close')
}

async function handleSend(message: string) {
  clearError()

  try {
    await chat(message, props.context)
  } catch {
    // 错误已在组合函数中处理
  }
}

function handleClear() {
  clearHistory()
}

function handleDismissError() {
  clearError()
}
</script>

<template>
  <AIChatPanel
    :visible="visible"
    title="AI 问答助手"
    :messages="displayMessages"
    :is-loading="isLoading"
    :error="error"
    welcome-title="你好！我是 AI 学习助手，可以帮你解答学习中的问题。"
    welcome-hint="你可以问我关于题目、知识点或学习方法的问题。"
    @close="handleClose"
    @send="handleSend"
    @clear="handleClear"
    @dismiss-error="handleDismissError"
  />
</template>

/**
 * AI 功能 composable - 提供响应式的 AI 状态管理
 * 状态本体已收敛到 pinia（见 ../stores/ai.ts），对外接口保持不变，
 * 既有调用方无需改动。
 */
import { readonly } from 'vue'
import { storeToRefs } from 'pinia'
import { useAIStore } from '../stores/ai'

export function useAI() {
  const store = useAIStore()
  const { aiEnabled, aiConfig, isLoading, currentResponse, error, conversationHistory } =
    storeToRefs(store)

  return {
    // 状态
    aiEnabled: readonly(aiEnabled),
    aiConfig: readonly(aiConfig),
    isLoading: readonly(isLoading),
    currentResponse: readonly(currentResponse),
    error: readonly(error),
    conversationHistory: readonly(conversationHistory),

    // 方法
    initAI: store.initAI,
    saveAIConfig: store.saveAIConfig,
    toggleAI: store.toggleAI,
    testConnection: store.testConnection,
    explainQuestion: store.explainQuestion,
    chat: store.chat,
    clearHistory: store.clearHistory,
    clearError: store.clearError,
  }
}

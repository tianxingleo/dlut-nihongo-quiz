/** * 笔记 AI 聊天组件 - 专门用于笔记页面的AI问答 * 支持选中文字作为上下文，提供更精准的解答 */
<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useAI } from '../../composables/useAI'
import AIChatPanel from './AIChatPanel.vue'
import type { ChatPanelMessage } from './AIChatPanel.vue'
import type { TextSelection } from '../../composables/useTextSelection'

const props = defineProps<{
  visible: boolean
  /** 笔记标题 */
  noteTitle?: string
  /** 选中的文字上下文 */
  selection?: TextSelection | null
  /** 初始提问模式：explain=解释选中文字, ask=自由问答 */
  mode?: 'explain' | 'ask'
}>()

const emit = defineEmits<{
  close: []
}>()

const {
  aiEnabled,
  isLoading,
  currentResponse,
  error,
  conversationHistory,
  chat,
  clearHistory,
  clearError,
} = useAI()

const hasAutoAsked = ref(false)
/** 内部保存的选中内容，避免被外部清除影响 */
const savedSelection = ref<TextSelection | null>(null)
/** 本地错误提示（用于 AI 未配置等情况） */
const localError = ref<string | null>(null)

/** 构建笔记上下文信息 */
function buildNoteContext(): string {
  const parts: string[] = []
  const sel = savedSelection.value

  if (props.noteTitle) {
    parts.push(`笔记标题：${props.noteTitle}`)
  }

  if (sel) {
    // 优先使用章节标题，帮助 AI 理解上下文
    if (sel.sectionTitle) {
      parts.push(`所在章节：${sel.sectionTitle}`)
    }

    parts.push(`用户选中的文字：「${sel.text}」`)

    if (sel.contextBefore) {
      parts.push(`选中文字前面的内容：${sel.contextBefore}`)
    }

    if (sel.contextAfter) {
      parts.push(`选中文字后面的内容：${sel.contextAfter}`)
    }
  }

  return parts.join('\n')
}

/** 构建初始提问 */
function buildInitialQuestion(): string {
  const sel = savedSelection.value
  if (!sel) return ''

  const context = buildNoteContext()

  if (props.mode === 'explain') {
    return `请解释以下内容的含义和用法：

${context}

请提供：
1. 详细的解释和说明
2. 相关的知识点或背景
3. 如果是外文，请提供翻译和语法分析
4. 如果是公式或定理，请提供推导或证明思路
5. 相关的例子或应用场景`
  }

  return `我在阅读笔记时遇到了以下内容，请帮我理解：

${context}

请详细解释这部分内容。`
}

/** 合并历史消息和当前响应 */
const displayMessages = computed<ChatPanelMessage[]>(() => {
  const messages: ChatPanelMessage[] = []

  // 如果有选中文字，显示上下文提示
  if (savedSelection.value && conversationHistory.value.length > 0) {
    messages.push({
      role: 'user',
      content: `选中内容：「${savedSelection.value.text}」`,
      isContext: true,
    })
  }

  // 添加历史消息
  messages.push(
    ...conversationHistory.value.map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })),
  )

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

/** 欢迎区次文案：解释模式下提示正在解释选中内容 */
const welcomeHint = computed(() =>
  savedSelection.value ? '正在为你解释选中的内容...' : '你可以问我任何关于笔记的问题。',
)

/** 输入框占位文案：有选中内容时提示继续提问 */
const inputPlaceholder = computed(() =>
  savedSelection.value ? '继续提问...' : '输入你的问题... (Enter 发送，Shift+Enter 换行)',
)

/** 合并本地错误与请求错误，底座统一展示 */
const displayError = computed(() => localError.value || error.value)

/** 等待首字时显示加载块 */
const showLoadingBlock = computed(() => isLoading.value && !currentResponse.value)

// 打开时自动提问
watch(
  () => props.visible,
  async (val) => {
    if (val) {
      // 保存选中内容，避免被外部清除
      savedSelection.value = props.selection || null

      // 只有 AI 已配置且是解释模式时才自动提问
      if (
        aiEnabled.value &&
        savedSelection.value &&
        props.mode === 'explain' &&
        !hasAutoAsked.value
      ) {
        hasAutoAsked.value = true
        const question = buildInitialQuestion()
        if (question) {
          try {
            await chat(question, { category: 'notes' })
          } catch {
            // 错误已在组合函数中处理
          }
        }
      }
    }
  },
)

// 重置 autoAsk 状态
watch(
  () => props.selection,
  () => {
    hasAutoAsked.value = false
  },
)

function handleClose() {
  emit('close')
}

function dismissError() {
  localError.value = null
  clearError()
}

async function handleSend(message: string) {
  if (!message || isLoading.value) return

  // 检查 AI 是否配置
  if (!aiEnabled.value) {
    localError.value =
      '⚠️ AI 功能未配置。请先在设置页面配置 AI API，然后启用 AI 功能后即可使用笔记 AI 助手。'
    return
  }

  localError.value = null
  clearError()

  // 构建包含笔记上下文的完整消息
  let fullMessage = message
  const noteContext = buildNoteContext()
  if (noteContext && conversationHistory.value.length === 0) {
    fullMessage = `笔记上下文：\n${noteContext}\n\n用户问题：${message}`
  }

  try {
    await chat(fullMessage, { category: 'notes' })
  } catch {
    // 错误已在组合函数中处理
  }
}

function handleClear() {
  clearHistory()
  hasAutoAsked.value = false
}
</script>

<template>
  <AIChatPanel
    :visible="visible"
    title="笔记 AI 助手"
    title-icon="✦"
    :messages="displayMessages"
    :is-loading="isLoading"
    :error="displayError"
    welcome-icon="✦"
    welcome-title="我是笔记 AI 助手，可以帮你理解笔记中的内容。"
    :welcome-hint="welcomeHint"
    :input-placeholder="inputPlaceholder"
    :show-loading-block="showLoadingBlock"
    @close="handleClose"
    @send="handleSend"
    @clear="handleClear"
    @dismiss-error="dismissError"
  >
    <!-- 选中文字预览 -->
    <template #below-header>
      <div v-if="savedSelection" class="selection-preview">
        <div class="preview-label">选中内容</div>
        <div class="preview-text">{{ savedSelection.text }}</div>
      </div>
    </template>

    <!-- 快捷提问 -->
    <template #welcome-actions="{ send }">
      <div v-if="!savedSelection" class="quick-questions">
        <button class="quick-btn" @click="send('请总结这部分笔记的核心要点')">总结要点</button>
        <button class="quick-btn" @click="send('请用更简单的语言解释这部分内容')">简化解释</button>
        <button class="quick-btn" @click="send('请提供这部分内容的练习题')">生成练习</button>
      </div>
    </template>
  </AIChatPanel>
</template>

<style scoped>
/* 选中文字预览 */
.selection-preview {
  padding: 10px 20px;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.preview-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin-bottom: 4px;
}

.preview-text {
  font-size: var(--text-base);
  color: var(--text-primary);
  line-height: 1.5;
  max-height: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* 快捷提问按钮 */
.quick-questions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-top: 20px;
}

.quick-btn {
  padding: 8px 16px;
  background: var(--bg);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: var(--text-base);
  cursor: pointer;
  transition:
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink);
  font-family: inherit;
}

.quick-btn:hover {
  background: var(--accent);
  color: var(--text-on-accent);
  border-color: var(--accent);
}

@media (max-width: 480px) {
  .quick-questions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

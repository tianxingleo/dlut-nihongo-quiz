<script setup lang="ts">
import UiIcon from '../ui/UiIcon.vue'
import { ref, toRef, watch, nextTick } from 'vue'
import { useOverlay } from '../../composables/useOverlay'
import { renderMarkdown } from '../../utils/renderMarkdown'

/** 聊天面板展示用的消息 */
export interface ChatPanelMessage {
  role: 'user' | 'assistant'
  content: string
  /** 是否正在流式输出（显示输入指示器） */
  isStreaming?: boolean
  /** 是否为上下文提示（虚线样式） */
  isContext?: boolean
}

const props = withDefaults(
  defineProps<{
    visible: boolean
    /** 弹窗标题 */
    title: string
    /** 标题前的图标字，不传则不显示 */
    titleIcon?: string
    /** 要展示的消息列表（含流式消息，由调用方组装） */
    messages: ChatPanelMessage[]
    /** 是否正在生成 */
    isLoading: boolean
    /** 错误信息，为空则不显示 */
    error?: string | null
    /** 欢迎区图标 */
    welcomeIcon?: string
    /** 欢迎区主文案 */
    welcomeTitle: string
    /** 欢迎区次文案 */
    welcomeHint: string
    /** 输入框占位文案 */
    inputPlaceholder?: string
    /** 发送按钮文案 */
    sendLabel?: string
    /** 生成中的按钮文案 */
    loadingLabel?: string
    /** 是否显示“等待首字”加载块 */
    showLoadingBlock?: boolean
    /** 加载块文案 */
    loadingBlockText?: string
  }>(),
  {
    titleIcon: '',
    error: null,
    welcomeIcon: 'AI',
    inputPlaceholder: '输入你的问题... (Enter 发送，Shift+Enter 换行)',
    sendLabel: '发送',
    loadingLabel: '生成中...',
    showLoadingBlock: false,
    loadingBlockText: '正在分析中...',
  },
)

const emit = defineEmits<{
  close: []
  /** 用户发送消息（已去除首尾空白，空消息与生成中不会触发） */
  send: [message: string]
  clear: []
  /** 关闭错误提示 */
  'dismiss-error': []
}>()

const userInput = ref('')
const responseContainer = ref<HTMLDivElement | null>(null)
const inputRef = ref<HTMLTextAreaElement | null>(null)
const isNearBottom = ref(true)

/** 判断滚动容器是否在底部附近（80px 容差） */
function checkNearBottom() {
  const el = responseContainer.value
  if (!el) return
  isNearBottom.value = el.scrollHeight - el.scrollTop - el.clientHeight < 80
}

/** 格式化消息文本 */
function formatMessage(text: string): string {
  return renderMarkdown(text)
}

// 流式传输时，仅当用户在底部附近才自动跟随滚动
watch(
  () => props.messages,
  async () => {
    await nextTick()
    if (responseContainer.value && isNearBottom.value) {
      responseContainer.value.scrollTop = responseContainer.value.scrollHeight
    }
  },
  { deep: true },
)

// 打开时聚焦输入框、Esc 关闭、背景滚动锁定走通用逻辑
const panel = ref<HTMLElement>()
useOverlay(toRef(props, 'visible'), {
  panel,
  initialFocus: inputRef,
  onClose: () => handleClose(),
})

function handleClose() {
  emit('close')
}

/**
 * 发送消息，preset 供快捷提问等场景直接传入文本。
 * 用 typeof 守卫，避免把点击事件对象误当成文本。
 */
function handleSend(preset?: string) {
  const raw = typeof preset === 'string' ? preset : userInput.value
  const message = raw.trim()
  if (!message || props.isLoading) return

  userInput.value = ''
  isNearBottom.value = true
  emit('send', message)
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

function handleClear() {
  emit('clear')
}

function handleDismissError() {
  emit('dismiss-error')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="ai-overlay" @click.self="handleClose">
        <div ref="panel" class="ai-chat-modal" role="dialog" aria-modal="true" :aria-label="title">
          <div class="ai-header">
            <div class="header-title">
              <span v-if="titleIcon" class="ai-icon">{{ titleIcon }}</span>
              <h3>{{ title }}</h3>
            </div>
            <div class="header-actions">
              <button class="clear-btn" @click="handleClear" title="清空对话">清空</button>
              <button class="close-btn" @click="handleClose">
                <UiIcon name="close" :size="12" />
              </button>
            </div>
          </div>

          <!-- 标题栏下方扩展区（如选中文字预览），由调用方通过插槽提供 -->
          <slot name="below-header" />

          <div class="ai-messages" ref="responseContainer" @scroll="checkNearBottom">
            <!-- 欢迎消息 -->
            <Transition name="fade">
              <div v-if="messages.length === 0" class="welcome-message">
                <div class="welcome-icon">{{ welcomeIcon }}</div>
                <p>{{ welcomeTitle }}</p>
                <p class="hint">{{ welcomeHint }}</p>

                <!-- 欢迎区快捷操作（如快捷提问），调用方通过 send 触发发送 -->
                <slot name="welcome-actions" :send="handleSend" />
              </div>
            </Transition>

            <!-- 消息列表：只有追加与清空两种变更，按下标做键足够 -->
            <TransitionGroup name="x-list" tag="div" class="ai-message-list">
              <div
                v-for="(msg, index) in messages"
                :key="index"
                :class="['message', msg.role, { 'is-context': msg.isContext }]"
              >
                <div class="message-avatar">
                  {{ msg.role === 'user' ? '你' : 'AI' }}
                </div>
                <div class="message-content">
                  <div class="message-text markdown-body" v-html="formatMessage(msg.content)" />
                  <div v-if="msg.isStreaming" class="typing-indicator">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </TransitionGroup>

            <!-- 加载状态（等待首字时） -->
            <Transition name="fade">
              <div v-if="showLoadingBlock" class="loading-message">
                <div class="loading-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <p>{{ loadingBlockText }}</p>
              </div>
            </Transition>

            <!-- 错误状态 -->
            <Transition name="rise">
              <div v-if="error" class="error-message">
                <p>{{ error }}</p>
                <button class="btn btn-outline" @click="handleDismissError">关闭</button>
              </div>
            </Transition>
          </div>

          <div class="ai-input-area">
            <textarea
              ref="inputRef"
              v-model="userInput"
              :placeholder="inputPlaceholder"
              rows="2"
              :disabled="isLoading"
              @keydown="handleKeydown"
            />
            <button
              class="btn btn-accent"
              :disabled="!userInput.trim() || isLoading"
              @click="handleSend()"
            >
              <span v-if="isLoading" class="ui-spinner" aria-hidden="true" />{{
                isLoading ? loadingLabel : sendLabel
              }}
            </button>
          </div>

          <div class="ai-footer">
            <span class="ai-note">AI 回答仅供参考，请结合教材和老师讲解综合判断</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ai-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background: var(--overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ai-chat-modal {
  background: var(--bg-card);
  border: 1px solid var(--border);
  width: 100%;
  max-width: 700px;
  height: 80vh;
  max-height: 700px;
  display: flex;
  flex-direction: column;
}

.ai-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
}

.header-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ai-icon {
  font-size: var(--text-xl);
  color: var(--accent);
}

.ai-header h3 {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  margin: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.clear-btn {
  background: none;
  border: 1px solid var(--border);
  padding: 4px 12px;
  font-size: var(--text-sm);
  color: var(--text-muted);
  cursor: pointer;
  transition:
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink);
  font-family: inherit;
}

.clear-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.close-btn {
  background: none;
  border: none;
  font-size: var(--text-stat);
  color: var(--text-muted);
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

.close-btn:hover {
  color: var(--text-primary);
}

.ai-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.welcome-message {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-muted);
}

.welcome-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 16px;
  background: var(--accent);
  color: var(--text-on-accent);
  font-weight: 700;
  font-size: var(--text-xl);
  display: flex;
  align-items: center;
  justify-content: center;
}

.welcome-message p {
  margin: 8px 0;
}

.welcome-message .hint {
  font-size: var(--text-base);
}

.message {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.message.user {
  flex-direction: row-reverse;
}

.message.is-context {
  opacity: 0.8;
  margin-bottom: 12px;
}

.message.is-context .message-text {
  background: var(--bg);
  border-style: dashed;
  font-size: var(--text-base);
}

.message-avatar {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-sm);
  font-weight: 600;
  border: 1px solid var(--border);
}

.message.user .message-avatar {
  background: var(--accent);
  color: var(--text-on-accent);
  border-color: var(--accent);
}

.message.assistant .message-avatar {
  background: var(--bg-hover);
  color: var(--text-secondary);
}

.message-content {
  max-width: 80%;
  min-width: 0;
}

.message.user .message-content {
  text-align: right;
}

.message-text {
  font-size: var(--text-md);
  line-height: 1.7;
  padding: 12px 16px;
  border: 1px solid var(--border);
  word-break: break-word;
}

.message.user .message-text {
  background: var(--accent);
  color: var(--text-on-accent);
  border-color: var(--accent);
}

.message.assistant .message-text {
  background: var(--bg-card);
  color: var(--text-primary);
}

.message-text :deep(strong) {
  font-weight: 600;
}

.message-text :deep(em) {
  font-style: italic;
}

.message-text :deep(code) {
  font-family: var(--font-mono);
  font-size: var(--text-base);
  padding: 2px 6px;
  background: var(--bg-hover);
  border: 1px solid var(--border);
}

.message.user .message-text :deep(code) {
  background: color-mix(in srgb, var(--text-on-accent) 20%, transparent);
  border-color: color-mix(in srgb, var(--text-on-accent) 30%, transparent);
}

.message-text :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0;
  font-size: var(--text-base);
}

.message-text :deep(th),
.message-text :deep(td) {
  border: 1px solid var(--border);
  padding: 6px 10px;
  text-align: left;
}

.message-text :deep(th) {
  background: var(--bg-hover);
  font-weight: 600;
}

.message-text :deep(tr:nth-child(even)) {
  background: var(--bg-hover);
}

.message.user .message-text :deep(th),
.message.user .message-text :deep(td) {
  border-color: color-mix(in srgb, var(--text-on-accent) 30%, transparent);
}

.message.user .message-text :deep(th) {
  background: color-mix(in srgb, var(--text-on-accent) 15%, transparent);
}

.message.user .message-text :deep(tr:nth-child(even)) {
  background: color-mix(in srgb, var(--text-on-accent) 10%, transparent);
}

.message-text :deep(ul),
.message-text :deep(ol) {
  padding-left: 20px;
  margin: 6px 0;
}

.message-text :deep(li) {
  margin: 3px 0;
}

.message-text :deep(pre) {
  background: var(--bg-hover);
  border: 1px solid var(--border);
  padding: 10px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: var(--text-base);
  margin: 8px 0;
}

.message-text :deep(pre code) {
  background: none;
  border: none;
  padding: 0;
}

/* 加载状态 */
.loading-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px;
  color: var(--text-muted);
}

.loading-dots {
  display: flex;
  gap: 6px;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: var(--radius-full);
  animation: bounce 1.4s infinite ease-in-out;
}

.loading-dots span:nth-child(1) {
  animation-delay: -0.32s;
}

.loading-dots span:nth-child(2) {
  animation-delay: -0.16s;
}

.typing-indicator {
  display: inline-flex;
  gap: 4px;
  padding: 8px 0;
}

.typing-indicator span {
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: var(--radius-full);
  animation: bounce 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes bounce {
  0%,
  80%,
  100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}

.error-message {
  text-align: center;
  padding: 16px;
  color: var(--wrong);
}

.error-message p {
  margin-bottom: 12px;
}

.ai-input-area {
  display: flex;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--border);
}

.ai-input-area textarea {
  flex: 1;
  padding: 10px 14px;
  font-size: var(--text-md);
  line-height: 1.5;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  resize: none;
  font-family: inherit;
}

.ai-input-area textarea:focus {
  outline: none;
  border-color: var(--accent);
}

.ai-input-area textarea:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 发送按钮走全局 .btn / .btn-accent */

.ai-footer {
  padding: 8px 20px;
  border-top: 1px solid var(--border);
}

.ai-note {
  font-size: var(--text-sm);
  color: var(--text-muted);
}

/* 模态框动画：遮罩淡入淡出，面板上浮 */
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

.modal-fade-enter-active .ai-chat-modal {
  transition:
    opacity var(--dur-slow) var(--ease-page),
    transform var(--dur-slow) var(--ease-page);
}
.modal-fade-leave-active .ai-chat-modal {
  transition:
    opacity var(--dur-fast) var(--ease-ink),
    transform var(--dur-fast) var(--ease-ink);
}
.modal-fade-enter-from .ai-chat-modal,
.modal-fade-leave-to .ai-chat-modal {
  opacity: 0;
  transform: translateY(12px);
}

/* 消息列表过渡的离开项绝对定位，锚定在这个容器里 */
.ai-message-list {
  position: relative;
}

@media (max-width: 480px) {
  .ai-overlay {
    padding: 0;
  }

  .ai-chat-modal {
    height: 100vh;
    max-height: 100vh;
    border: none;
  }

  .message-content {
    max-width: 90%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-dots span,
  .typing-indicator span {
    animation: none;
  }
}
</style>

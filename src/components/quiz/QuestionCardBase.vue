<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { Question } from '../../types/question'
import { UI } from '../../constants'
import {
  isMultiAnswerCorrect,
  isFillAnswerCorrect,
  hasCompleteFillAnswer,
} from '../../features/quiz/multiAnswer'
import { renderExplanation } from '../../utils/renderExplanation'
import { renderMarkdown } from '../../utils/renderMarkdown'
import { highlightUnderlines } from '../../utils/highlightUnderlines'
import {
  questionNeedsRichMarkdown,
  renderQuestionMarkdown,
  renderQuestionMarkdownInline,
} from '../../utils/renderQuestionMarkdown'
import { useAI } from '../../composables/useAI'
import TagBadge from '../ui/TagBadge.vue'
import AIExplanation from '../ai/AIExplanation.vue'
import AIChat from '../ai/AIChat.vue'
import { SELF_CORRECT } from '../../features/quiz/selfAssessment'
import type { AIExplanationRequest } from '../../types/ai'

const props = defineProps<{
  question: Question
  selectedKey: string
  submitted: boolean
  questionIndex: number
  totalQuestions: number
  bookmarked: boolean
  showExplanation?: boolean
  category?: string
}>()

const emit = defineEmits<{
  select: [key: string]
  submit: []
  next: []
  prev: []
  bookmark: []
  'swipe-prev': []
  'swipe-next': []
  'update:showExplanation': [value: boolean]
}>()

const { aiEnabled } = useAI()
const showAIExplanation = ref(false)
const showAIChat = ref(false)
const aiExplanationRequest = ref<AIExplanationRequest | null>(null)

/**
 * 题干/选项/答案/解析是否需要 KaTeX（公式）或代码块富渲染。
 * 与原 QuestionCard 一致：题目级判断，分类命中放行，未知分类按内容兜底。
 */
const technicalQuestion = computed(() => questionNeedsRichMarkdown(props.question))
const renderContent = (text: string) =>
  technicalQuestion.value ? renderQuestionMarkdown(text) : renderMarkdown(text)
const renderedAnswer = computed(() =>
  technicalQuestion.value ? renderQuestionMarkdownInline(props.question.answerText) : '',
)
const renderedTranslation = computed(() =>
  technicalQuestion.value ? renderQuestionMarkdown(props.question.translation) : '',
)
const isFillQuestion = computed(() => props.question.questionType === 'fill')

const showExplanation = ref(props.showExplanation ?? false)
const shareStatus = ref<'' | 'copied' | 'unsupported'>('')
const shareTimer = ref<ReturnType<typeof setTimeout> | null>(null)

onUnmounted(() => {
  if (shareTimer.value) clearTimeout(shareTimer.value)
})

// 同步父组件的 showExplanation prop 变化
watch(
  () => props.showExplanation,
  (val) => {
    if (val !== undefined) showExplanation.value = val
  },
  { immediate: true },
)

const dragOffset = ref(0)
const dragActive = ref(false)
let dragStartX = 0
let dragStartY = 0
let dragPointer: number | null = null
let dragHorizontal: boolean | null = null

// 响应式 isMobile，窗口缩放时自动更新
const isMobile = ref(
  typeof window !== 'undefined' ? window.matchMedia('(max-width: 480px)').matches : false,
)
let mql: MediaQueryList | null = null
let mqlHandler: ((e: MediaQueryListEvent) => void) | null = null
onMounted(() => {
  mql = window.matchMedia('(max-width: 480px)')
  mqlHandler = (e: MediaQueryListEvent) => {
    isMobile.value = e.matches
  }
  mql.addEventListener('change', mqlHandler)
})
onUnmounted(() => {
  if (mql && mqlHandler) mql.removeEventListener('change', mqlHandler)
})

/** 检查鼠标点击位置是否在可选择文字的元素上（题干、选项文本、解析等） */
function isOnSelectableText(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const el = target.closest(
    '.q-stem, .q-stem *, .opt-text, .opt-text *, .q-explanation, .q-explanation *, p, span, li',
  )
  if (!el) return false
  const cs = window.getComputedStyle(el)
  return cs.userSelect !== 'none'
}

function onPointerDown(e: PointerEvent) {
  if (props.submitted) return
  if (e.target instanceof HTMLElement && e.target.closest('input, select')) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  // 鼠标点击可选择文字区域时，跳过拖拽手势，让浏览器处理文字选择
  if (e.pointerType === 'mouse' && isOnSelectableText(e.target)) return
  dragStartX = e.clientX
  dragStartY = e.clientY
  dragPointer = e.pointerId
  dragHorizontal = null
  dragOffset.value = 0
  dragActive.value = false
}

function onPointerMove(e: PointerEvent) {
  if (dragPointer !== e.pointerId) return
  const dx = e.clientX - dragStartX
  const dy = e.clientY - dragStartY
  if (dragHorizontal === null) {
    if (Math.abs(dx) < UI.DRAG_LOCK && Math.abs(dy) < UI.DRAG_LOCK) return
    dragHorizontal = Math.abs(dx) > Math.abs(dy)
    if (dragHorizontal) {
      dragActive.value = true
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } else {
      dragPointer = null
      return
    }
  }
  if (!dragHorizontal) return
  dragOffset.value = dx
}

function onPointerUp(e: PointerEvent) {
  if (dragPointer !== e.pointerId) return
  const wasActive = dragActive.value
  const offset = dragOffset.value
  dragPointer = null
  dragActive.value = false
  dragOffset.value = 0
  if (!wasActive) return
  const threshold = isMobile.value ? UI.SWIPE_THRESHOLD_MOBILE : UI.SWIPE_THRESHOLD
  if (Math.abs(offset) < threshold) return
  if (offset > 0) emit('swipe-prev')
  else emit('swipe-next')
}

async function handleShare() {
  const query = new URLSearchParams({ category: props.question.category, ids: props.question.id })
  const url = `${location.origin}${import.meta.env.BASE_URL}quiz?${query}`
  try {
    if (navigator.share) {
      await navigator.share({ title: '题库 · 单题', text: props.question.stem.slice(0, 80), url })
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
      shareStatus.value = 'copied'
      shareTimer.value = setTimeout(() => {
        shareStatus.value = ''
      }, 1500)
    } else {
      shareStatus.value = 'unsupported'
      shareTimer.value = setTimeout(() => {
        shareStatus.value = ''
      }, 2000)
    }
  } catch {
    // 用户取消 share 不算错误
  }
}

function selectAll() {
  if (props.submitted) return
  const allKeys = props.question.options.map((o) => o.key).join('')
  emit('select', allKeys)
}

function clearSelection() {
  if (props.submitted) return
  emit('select', '')
}

function toggleExplanation() {
  showExplanation.value = !showExplanation.value
  emit('update:showExplanation', showExplanation.value)
}

function openAIExplanation() {
  const q = props.question
  aiExplanationRequest.value = {
    questionId: q.id,
    stem: q.stem,
    options: q.options,
    answerKey: q.answerKey,
    answerText: q.answerText,
    explanation: q.explanation,
    category: props.category || 'japanese2',
    userSelectedKey: props.selectedKey || undefined,
    isCorrect: props.selectedKey ? isCorrectOverall.value : undefined,
  }
  showAIExplanation.value = true
}

function openAIChat() {
  showAIChat.value = true
}

const canSubmit = computed(() => {
  if (props.question.fillSlots) {
    return hasCompleteFillAnswer(props.selectedKey, props.question.fillSlots.length)
  }
  if (isFillQuestion.value) {
    // 填空输入框已下沉到子组件，底座以回传的 selectedKey 判断可提交性；
    // 子组件输入时即时上报（trim 后），与原本地输入框的判断等价。
    return props.selectedKey.trim().length > 0
  }
  return props.selectedKey.length > 0
})
// 题干里的下划线标记（`<u>…</u>` = 卷面真正划住的字；`____` = 空栏）在题干里上色显示。
// 只处理题干：选项与解析保持原样（用户要求"仅仅是正题题干中的部分"）。
const renderedStem = computed(() => {
  const { category, stem } = props.question
  const content =
    category === 'japanese3-n3'
      ? stem.replace(/\]\(\.\/n3\//g, `](${import.meta.env.BASE_URL}n3/`)
      : stem
  return highlightUnderlines(renderContent(content))
})

const isCorrectOverall = computed(() => {
  if (props.question.selfAssessment) return props.selectedKey === SELF_CORRECT
  if (isFillQuestion.value) {
    return isFillAnswerCorrect(
      props.selectedKey,
      props.question.answerText,
      props.question.fillSlots,
    )
  }
  if (props.question.multiAnswer) {
    return isMultiAnswerCorrect(props.selectedKey, props.question.answerKey)
  }
  return props.selectedKey === props.question.answerKey
})

const subTypeLabel = computed(() => {
  if (props.question.questionType === 'multi') return '多选'
  if (props.question.questionType === 'judgement') return '判断'
  if (props.question.questionType === 'single') return '单选'
  if (props.question.subType === 'kana-to-kanji') return '选汉字'
  if (props.question.subType === 'kanji-to-kana') return '选假名'
  return ''
})

const tagsSectionTitle = computed(() =>
  props.question.subType === 'kana-to-kanji' || props.question.subType === 'kanji-to-kana'
    ? '标签'
    : '考点',
)

const cardStyle = computed(() => ({
  transform: dragOffset.value ? `translateX(${dragOffset.value}px)` : '',
}))
const dragOpacity = computed(() => {
  if (!dragActive.value) return 1
  return Math.max(0.45, 1 - Math.abs(dragOffset.value) / 320)
})
</script>

<template>
  <div
    class="question-card"
    :class="{ dragging: dragActive }"
    :style="[{ opacity: dragOpacity }, cardStyle]"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div class="q-header">
      <span class="q-id">{{ question.id }}</span>
      <span class="q-group">{{ question.groupTitle }}</span>
      <span v-if="subTypeLabel" class="q-sub">{{ subTypeLabel }}</span>
    </div>

    <div class="q-stem" v-html="renderedStem" />
    <div v-if="question.status === 'needs_review'" class="q-review-note">
      ⚠ {{ question.answerNote || '答案存在争议，待核对' }}
    </div>
    <div v-if="question.multiAnswer" class="q-hint">
      多选，请勾选所有正确选项
      <span v-if="!submitted" class="q-hint-actions">
        <button class="hint-btn" @click="selectAll">全选</button>
        <button class="hint-btn" @click="clearSelection">清除</button>
      </span>
    </div>
    <div v-if="question.selfAssessment" class="q-hint">请先在纸上作答，再对照参考解答自评。</div>
    <div v-else-if="question.fillSlots?.[0]?.options" class="q-hint">请选择每空的答案</div>
    <div v-else-if="isFillQuestion" class="q-hint">填空题，请输入答案</div>

    <!-- 题型作答区由上层按题型注入 -->
    <slot name="answer" />

    <!-- 交卷前后主操作与成绩条在同一位置互换 -->
    <Transition name="fade" mode="out-in">
      <div v-if="!submitted" key="pre" class="q-actions q-primary-actions">
        <button v-if="questionIndex > 0" class="btn btn-ghost" @click="emit('prev')">上一题</button>
        <button
          v-if="!question.selfAssessment"
          class="btn btn-accent btn-submit"
          :disabled="!canSubmit"
          @click="emit('submit')"
        >
          提交答案
        </button>
      </div>
      <div v-else key="post" class="q-result">
        <div class="result-line" :class="isCorrectOverall ? 'correct' : 'wrong'">
          <span class="result-badge">{{
            question.selfAssessment
              ? isCorrectOverall
                ? '自评：答对了'
                : '自评：还需练习'
              : isCorrectOverall
                ? '正确'
                : '错误'
          }}</span>
          <template v-if="isFillQuestion">
            答案：<strong v-if="technicalQuestion" v-html="renderedAnswer" />
            <strong v-else>{{ question.answerText }}</strong>
            <span v-if="!isCorrectOverall && !question.selfAssessment" class="your-answer"
              >（你的答案：{{ selectedKey }}）</span
            >
          </template>
          <template v-else>
            答案：<strong
              >{{ question.answerKey
              }}<template v-if="question.answerText"
                >.
                <span v-if="technicalQuestion" v-html="renderedAnswer" />
                <span v-else>{{ question.answerText }}</span>
              </template></strong
            >
          </template>
        </div>
      </div>
    </Transition>

    <Transition name="fade">
      <div v-if="submitted" class="q-actions q-explanation-toggle">
        <button
          class="btn btn-outline"
          :aria-expanded="showExplanation"
          aria-controls="explanation-panel"
          @click="toggleExplanation"
        >
          {{ showExplanation ? '收起解析' : '查看解析' }}
        </button>
      </div>
    </Transition>

    <Transition name="fold">
      <div v-if="submitted && showExplanation">
        <div id="explanation-panel" class="q-explanation" tabindex="0">
          <div v-if="question.status === 'needs_review'" class="exp-section q-review-exp">
            <h4>答案待核对</h4>
            <p>
              {{
                question.answerNote ||
                '本题答案存在争议，练习采用的答案来自题库文档的认定答案，请以课程或教师口径为准。'
              }}
            </p>
          </div>
          <div v-if="question.headword" class="exp-section">
            <h4>词条</h4>
            <p>{{ question.headword }}</p>
          </div>
          <div v-if="question.translation" class="exp-section">
            <h4>中文翻译</h4>
            <div v-if="technicalQuestion" class="exp-text" v-html="renderedTranslation" />
            <p v-else>{{ question.translation }}</p>
          </div>
          <div class="exp-section">
            <h4>解析</h4>
            <div
              class="exp-text"
              v-html="
                technicalQuestion
                  ? renderContent(question.explanation)
                  : renderExplanation(question.explanation)
              "
            />
          </div>
          <div v-if="question.tags.length > 0" class="exp-section">
            <h4>{{ tagsSectionTitle }}</h4>
            <div class="tag-list">
              <TagBadge v-for="t in question.tags" :key="t" :tag="t" />
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <Transition name="fade">
      <div v-if="submitted" class="q-actions q-primary-actions">
        <button class="btn btn-accent btn-submit" @click="emit('next')">
          {{ questionIndex >= totalQuestions - 1 ? '完成' : '下一题' }}
        </button>
        <button v-if="questionIndex > 0" class="btn btn-ghost" @click="emit('prev')">
          上一题（可修改）
        </button>
      </div>
    </Transition>
    <Transition name="fade">
      <div v-if="submitted" class="q-actions q-secondary-actions">
        <button
          class="btn btn-ghost"
          :class="{ 'bookmark-active': bookmarked }"
          @click="emit('bookmark')"
        >
          {{ bookmarked ? '已收藏' : '收藏' }}
        </button>
        <button class="btn btn-ghost" :title="`分享本题（复制链接）`" @click="handleShare">
          <Transition name="fade" mode="out-in">
            <span :key="shareStatus">{{
              shareStatus === 'copied'
                ? '已复制'
                : shareStatus === 'unsupported'
                  ? '不支持'
                  : '分享'
            }}</span>
          </Transition>
        </button>
        <button
          v-if="aiEnabled"
          class="btn btn-ghost ai-btn"
          title="AI 详细解析"
          @click="openAIExplanation"
        >
          AI 解析
        </button>
        <button v-if="aiEnabled" class="btn btn-ghost ai-btn" title="AI 问答" @click="openAIChat">
          AI 问答
        </button>
      </div>
    </Transition>

    <div class="swipe-hint" aria-hidden="true">
      <span class="swipe-arrow prev">‹</span>
      <span class="swipe-label">左右滑动 / 拖拽题号 切换题目</span>
      <span class="swipe-arrow next">›</span>
    </div>

    <!-- AI 解析弹窗 -->
    <AIExplanation
      :request="aiExplanationRequest"
      :visible="showAIExplanation"
      @close="showAIExplanation = false"
    />

    <!-- AI 问答弹窗 -->
    <AIChat
      :visible="showAIChat"
      :context="{ questionId: question.id, category: category }"
      @close="showAIChat = false"
    />
  </div>
</template>

<style scoped>
.q-stem :deep(pre),
.exp-text :deep(pre) {
  overflow-x: auto;
  white-space: pre;
  padding: 12px;
  background: var(--bg-hover);
}
.q-stem :deep(table),
.exp-text :deep(table) {
  display: block;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
}
.q-stem :deep(th),
.q-stem :deep(td),
.exp-text :deep(th),
.exp-text :deep(td) {
  border: 1px solid var(--border);
  padding: 6px 10px;
}
.q-stem :deep(.katex-display) {
  overflow-x: auto;
  overflow-y: hidden;
}

.question-card {
  /* 题面用纯系统字体（见令牌注释），正文其他位置仍走远端思源黑体。 */
  font-family: var(--font-body-system);
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 28px;
  max-width: 720px;
  margin: 0 auto;
  touch-action: pan-y;
  /* 拖拽松手后弹回原位；拖拽中由 .dragging 关掉过渡，保证跟手 */
  transition:
    transform 0.25s var(--ease-drawer),
    opacity 0.18s var(--ease-ink);
  /* 切题时整卡按键重挂，挂载播一次进入（backwards：播完不占位，不影响拖拽行内位移） */
  animation: q-in 0.3s var(--ease-page) backwards;
}
@keyframes q-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
.question-card.dragging {
  transition: none;
  cursor: grabbing;
  touch-action: none;
}
.question-card.dragging :where(.opt-btn, .btn, button) {
  pointer-events: none;
}

/* Header */
.q-header {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  font-size: var(--text-base);
  align-items: center;
}
.q-id {
  color: var(--accent);
  font-weight: 600;
  font-family: var(--font-mono);
}
.q-group {
  color: var(--text-secondary);
}
.q-sub {
  padding: 1px 8px;
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: var(--text-xs);
}

/* Stem */
.q-stem {
  font-size: var(--text-xl);
  line-height: 1.7;
  color: var(--text-primary);
  margin-bottom: 14px;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: break-word;
}
.q-stem :deep(img) {
  max-width: 100%;
  height: auto;
}
.exp-text :deep(img),
.q-explanation :deep(img) {
  max-width: 100%;
  height: auto;
}
.q-stem :deep(strong) {
  font-weight: 700;
  color: var(--text-primary);
}
.q-stem :deep(p) {
  margin: 0;
}
.q-stem :deep(p + p) {
  margin-top: 0.4em;
}
.q-stem :deep(p.reading-prompt) {
  margin-block: 1.25em 0.5em;
  font-size: 1.06em;
  font-weight: 700;
  line-height: 1.6;
}
/* 卷面上被下划线划住的文字（OCR 用 <u> 标出）：题干里上色 + 加粗下划线。
   用户要求：只标正题题干里被划住的那部分，别整句标。 */
.q-stem :deep(u),
.q-stem :deep(.u-mark) {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  font-weight: 600;
}
/* 填空/排序题的空栏（`____`）：不上真下划线，改用底色块，和"划住的词"区分开 */
.q-stem :deep(.u-blank) {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  padding: 0 2px;
  letter-spacing: 0.06em;
}
.q-hint {
  font-size: var(--text-base);
  color: var(--text-muted);
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
/* 答案存在争议（needs_review）的轻量提示：查看题目时展示 */
.q-review-note {
  font-size: var(--text-base);
  color: var(--warning);
  border-left: 3px solid var(--warning);
  padding: 2px 0 2px 10px;
  margin: 4px 0 14px;
}
.q-hint-actions {
  display: flex;
  gap: 4px;
}
.hint-btn {
  padding: 2px 8px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition:
    border-color 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink);
}
.hint-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Actions */
.q-actions {
  display: flex;
  gap: 8px;
  margin-top: 22px;
  flex-wrap: wrap;
}
/* 窄屏主操作吸底：长解析中途也能点提交/下一题；
   负 bottom 抵掉题卡内边距，让条底与视口底对齐 */
@media (max-width: 640px) {
  .q-primary-actions {
    position: sticky;
    bottom: -28px;
    z-index: var(--z-raised);
    background: var(--bg-card);
    border-top: 1px solid var(--border);
    padding-top: 12px;
    padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
  }
  .q-primary-actions .btn-accent {
    flex: 1;
  }
}
@media (max-width: 480px) {
  .q-primary-actions {
    bottom: -18px;
    padding-bottom: calc(18px + env(safe-area-inset-bottom, 0px));
  }
}
.q-explanation-toggle,
.q-secondary-actions {
  margin-top: 12px;
}
.q-secondary-actions .btn {
  color: var(--text-secondary);
}
.q-secondary-actions .bookmark-active {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-hover);
}
.btn-submit {
  padding: 9px 22px;
}
.bookmark-active {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: var(--bg-hover);
  transition:
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink),
    background 0.18s var(--ease-ink);
}

/* Result */
.q-result {
  margin-top: 18px;
}
.result-line {
  font-size: var(--text-lg);
  padding: 10px 14px;
  border-left: 3px solid;
  /* 交卷挂载时上浮进入 */
  animation: fade-up 0.45s var(--ease-page) both;
}
.result-line.correct {
  border-left-color: var(--correct);
  background: color-mix(in srgb, var(--correct) 10%, transparent);
  color: var(--correct);
}
.result-line.wrong {
  border-left-color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 8%, transparent);
  color: var(--wrong);
}
.result-badge {
  font-weight: 600;
  margin-right: 4px;
}

/* Explanation — 收展走全局 fold 过渡 */
.q-explanation {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}
.exp-section {
  margin-bottom: 14px;
}
/* 答案待核对警示块（解析面板内）：与题干处的 q-review-note 呼应 */
.q-review-exp h4,
.q-review-exp p {
  color: var(--warning);
}
.q-review-exp p {
  font-size: var(--text-md);
  line-height: 1.7;
}
.exp-section h4 {
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin-bottom: 4px;
  font-weight: 600;
}
.exp-text {
  font-size: var(--text-md);
  color: var(--text-secondary);
  line-height: 1.75;
  max-height: 420px;
  overflow-y: auto;
}
.tag-list {
  display: flex;
  flex-wrap: wrap;
}

@media (max-width: 480px) {
  .question-card {
    padding: 18px 14px;
  }
  .q-header {
    flex-wrap: wrap;
    gap: 6px 10px;
    font-size: var(--text-sm);
  }
  .q-stem {
    font-size: var(--text-lg);
  }
  .q-actions {
    gap: 6px;
  }
  .q-actions .btn,
  .btn-submit {
    padding: 8px 14px;
    font-size: var(--text-base);
  }
  .result-line {
    font-size: var(--text-md);
  }
}

.swipe-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  padding-top: 12px;
  font-size: var(--text-xs);
  color: var(--text-muted);
  letter-spacing: 0.04em;
  user-select: none;
}
.swipe-arrow {
  font-size: var(--text-md);
  line-height: 1;
  opacity: 0.6;
  font-family: var(--font-mono);
}
.swipe-label {
  opacity: 0.7;
}

@media (max-width: 480px) {
  .swipe-hint {
    margin-top: 14px;
  }
}

/* 在精确指针设备（鼠标）上隐藏滑动提示 */
@media (pointer: fine) {
  .swipe-hint {
    display: none;
  }
}

/* AI 按钮样式 */
.ai-btn {
  color: var(--accent);
  border-color: var(--accent);
  position: relative;
}

.ai-btn::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 2px;
  height: 12px;
  background: var(--accent);
  opacity: 0.5;
}

.ai-btn:hover {
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}
.your-answer {
  display: block;
  margin-top: 4px;
  font-size: var(--text-md);
  color: var(--text-secondary);
}
</style>

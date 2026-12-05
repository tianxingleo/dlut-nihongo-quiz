<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import type { Question } from '../../types/question'
import { UI } from '../../constants'
import {
  toggleMultiSelect,
  isMultiAnswerCorrect,
  isFillAnswerCorrect,
  hasCompleteFillAnswer,
  FILL_SLOT_SEPARATOR,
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
import { SELF_CORRECT, SELF_WRONG } from '../../features/quiz/selfAssessment'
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

// 填空题相关
const fillAnswer = ref(props.selectedKey)
const slotValues = computed(() => props.selectedKey.split(FILL_SLOT_SEPARATOR))
/**
 * 题干/选项/答案/解析是否需要 KaTeX（公式）或代码块富渲染。
 * 模板里 5 处 `v-if="technicalQuestion"` 判的都是"要不要走 renderQuestionMarkdown"。
 * 用题目级判断：分类命中放行，未知分类按内容兜底，避免整卷公式显示成 LaTeX 源码。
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
const referenceVisible = ref(false)
watch(
  () => props.question.id,
  () => {
    referenceVisible.value = false
  },
)
function assess(correct: boolean) {
  if (!referenceVisible.value || props.submitted) return
  emit('select', correct ? SELF_CORRECT : SELF_WRONG)
  emit('submit')
}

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
  const url = `${location.origin}${location.pathname}#/quiz?${query}`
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

function handleSelect(key: string) {
  if (props.submitted) return
  if (props.question.multiAnswer) {
    emit('select', toggleMultiSelect(props.selectedKey, key))
  } else {
    emit('select', key)
  }
}

function handleFillInput() {
  if (props.submitted) return
  emit('select', fillAnswer.value.trim())
}

function updateFillSlot(index: number, event: Event) {
  if (props.submitted || (event as InputEvent).isComposing) return
  const slots = props.question.fillSlots ?? []
  const value = (event.target as HTMLInputElement | HTMLSelectElement).value.replaceAll(
    FILL_SLOT_SEPARATOR,
    '/',
  )
  const answers = slots.map((_, i) => (i === index ? value : (slotValues.value[i] ?? '')))
  emit('select', answers.some((answer) => answer.trim()) ? answers.join(FILL_SLOT_SEPARATOR) : '')
}

function submitFillOnEnter(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229 || !canSubmit.value) return
  emit('submit')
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

const optionLabels = UI.OPTION_LABELS

function isSelected(key: string) {
  return props.selectedKey.includes(key)
}
function isCorrectOption(key: string) {
  if (props.question.multiAnswer) {
    return (
      props.submitted && props.question.answerKey.includes(key) && props.selectedKey.includes(key)
    )
  }
  return props.submitted && key === props.question.answerKey
}
function isWrongOption(key: string) {
  if (props.question.multiAnswer) {
    return (
      props.submitted && props.selectedKey.includes(key) && !props.question.answerKey.includes(key)
    )
  }
  return props.submitted && props.selectedKey === key && key !== props.question.answerKey
}
function isMissedOption(key: string) {
  if (!props.question.multiAnswer) return false
  return (
    props.submitted && props.question.answerKey.includes(key) && !props.selectedKey.includes(key)
  )
}

const canSubmit = computed(() => {
  if (props.question.fillSlots) {
    return hasCompleteFillAnswer(props.selectedKey, props.question.fillSlots.length)
  }
  if (isFillQuestion.value) {
    return fillAnswer.value.trim().length > 0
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
      <span class="q-sub" v-if="subTypeLabel">{{ subTypeLabel }}</span>
    </div>

    <div class="q-stem" v-html="renderedStem" />
    <div class="q-review-note" v-if="question.status === 'needs_review'">
      ⚠ {{ question.answerNote || '答案存在争议，待核对' }}
    </div>
    <div class="q-hint" v-if="question.multiAnswer">
      多选，请勾选所有正确选项
      <span class="q-hint-actions" v-if="!submitted">
        <button class="hint-btn" @click="selectAll">全选</button>
        <button class="hint-btn" @click="clearSelection">清除</button>
      </span>
    </div>
    <div class="q-hint" v-if="question.selfAssessment">请先在纸上作答，再对照参考解答自评。</div>
    <div class="q-hint" v-else-if="question.fillSlots?.[0]?.options">请选择每空的答案</div>
    <div class="q-hint" v-else-if="isFillQuestion">填空题，请输入答案</div>

    <!-- 填空题输入框 -->
    <div v-if="question.fillSlots" class="fill-input-container fill-slots">
      <label v-for="(slot, index) in question.fillSlots" :key="index" class="fill-slot">
        第{{ index + 1 }}空
        <select
          v-if="slot.options"
          class="fill-input"
          :value="slotValues[index] ?? ''"
          :disabled="submitted"
          @change="updateFillSlot(index, $event)"
        >
          <option value="" disabled>请选择</option>
          <option v-for="option in slot.options" :key="option.key" :value="option.text">
            {{ option.key }}. {{ option.text }}
          </option>
        </select>
        <input
          v-else
          type="text"
          class="fill-input"
          :value="slotValues[index] ?? ''"
          :disabled="submitted"
          @input="updateFillSlot(index, $event)"
          @compositionend="updateFillSlot(index, $event)"
          @keydown.enter="submitFillOnEnter"
        />
      </label>
    </div>
    <div v-else-if="isFillQuestion && !question.selfAssessment" class="fill-input-container">
      <input
        v-model="fillAnswer"
        type="text"
        class="fill-input"
        placeholder="请输入答案..."
        aria-label="填空题答案输入"
        :disabled="submitted"
        @input="handleFillInput"
        @keydown.enter="submitFillOnEnter"
      />
    </div>

    <!-- 选择题选项 -->
    <div
      v-else
      class="q-options"
      :role="question.multiAnswer ? 'group' : 'radiogroup'"
      :aria-label="question.multiAnswer ? '多选选项（可多选）' : '单选选项'"
    >
      <button
        v-for="(opt, i) in question.options"
        :key="opt.key"
        :role="question.multiAnswer ? 'checkbox' : 'radio'"
        :aria-checked="isSelected(opt.key)"
        :class="[
          'opt-btn',
          {
            selected: isSelected(opt.key),
            correct: isCorrectOption(opt.key),
            wrong: isWrongOption(opt.key),
            missed: isMissedOption(opt.key),
            multi: !!question.multiAnswer,
          },
        ]"
        @click="handleSelect(opt.key)"
        :disabled="submitted"
      >
        <span class="opt-key">{{ optionLabels[i] }}</span>
        <span v-if="technicalQuestion" class="opt-text" v-html="renderContent(opt.text)" />
        <span v-else class="opt-text">{{ opt.text }}</span>
        <span v-if="isCorrectOption(opt.key)" class="opt-icon c" aria-hidden="true">&#10003;</span>
        <span v-if="isWrongOption(opt.key)" class="opt-icon w" aria-hidden="true">&#10007;</span>
        <span v-if="isMissedOption(opt.key)" class="opt-icon m" aria-hidden="true">&middot;</span>
      </button>
    </div>

    <div v-if="question.selfAssessment && !submitted" class="self-assessment">
      <button
        v-if="!referenceVisible"
        class="btn btn-accent btn-submit"
        @click="referenceVisible = true"
      >
        查看参考解答
      </button>
      <template v-else>
        <div
          class="q-explanation"
          v-html="renderContent(question.answerText + '\n\n' + question.explanation)"
        />
        <div class="q-actions">
          <button class="btn btn-accent btn-submit" @click="assess(true)">自评：答对了</button>
          <button class="btn btn-ghost" @click="assess(false)">自评：还需练习</button>
        </div>
      </template>
    </div>
    <div class="q-actions" v-if="!submitted">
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
    <div class="q-result" v-if="submitted">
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

    <div
      id="explanation-panel"
      class="q-explanation"
      v-if="submitted && showExplanation"
      tabindex="0"
    >
      <div class="exp-section q-review-exp" v-if="question.status === 'needs_review'">
        <h4>答案待核对</h4>
        <p>
          {{
            question.answerNote ||
            '本题答案存在争议，练习采用的答案来自题库文档的认定答案，请以课程或教师口径为准。'
          }}
        </p>
      </div>
      <div class="exp-section" v-if="question.headword">
        <h4>词条</h4>
        <p>{{ question.headword }}</p>
      </div>
      <div class="exp-section" v-if="question.translation">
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
      <div class="exp-section" v-if="question.tags.length > 0">
        <h4>{{ tagsSectionTitle }}</h4>
        <div class="tag-list">
          <TagBadge v-for="t in question.tags" :key="t" :tag="t" />
        </div>
      </div>
    </div>

    <div class="q-actions" v-if="submitted">
      <button class="btn btn-accent btn-submit" @click="emit('next')">
        {{ questionIndex >= totalQuestions - 1 ? '完成' : '下一题' }}
      </button>
      <button v-if="questionIndex > 0" class="btn btn-ghost" @click="emit('prev')">
        上一题（可修改）
      </button>
    </div>
    <div v-if="submitted" class="q-actions q-secondary-actions">
      <button
        class="btn btn-ghost"
        :class="{ 'bookmark-active': bookmarked }"
        @click="emit('bookmark')"
      >
        {{ bookmarked ? '已收藏' : '收藏' }}
      </button>
      <button class="btn btn-ghost" :title="`分享本题（复制链接）`" @click="handleShare">
        {{
          shareStatus === 'copied' ? '已复制' : shareStatus === 'unsupported' ? '不支持' : '分享'
        }}
      </button>
      <button
        v-if="aiEnabled"
        class="btn btn-ghost ai-btn"
        @click="openAIExplanation"
        title="AI 详细解析"
      >
        AI 解析
      </button>
      <button v-if="aiEnabled" class="btn btn-ghost ai-btn" @click="openAIChat" title="AI 问答">
        AI 问答
      </button>
    </div>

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
.q-stem :deep(.katex-display),
.opt-text :deep(.katex-display) {
  overflow-x: auto;
  overflow-y: hidden;
}
.opt-text :deep(p) {
  margin: 0;
}

.question-card {
  /* 生僻字可能在切题时才触发字体下载，用系统字体避免题面显示后换字形。 */
  --font-body: 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
  font-family: var(--font-body);
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 28px;
  max-width: 720px;
  margin: 0 auto;
  touch-action: pan-y;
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
  font-size: 13px;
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
  font-size: 11px;
}

/* Stem */
.q-stem {
  font-size: 18px;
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
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
/* 答案存在争议（needs_review）的轻量提示：查看题目时展示 */
.q-review-note {
  font-size: 13px;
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
  font-size: 12px;
  cursor: pointer;
  transition:
    border-color 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink);
}
.hint-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Options */
.q-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.opt-btn {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  cursor: pointer;
  transition:
    border-color 0.18s var(--ease-ink),
    border-left-color 0.18s var(--ease-ink),
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    transform 0.18s var(--ease-ink);
  text-align: left;
  font-size: 15px;
  color: var(--text-primary);
  border-left: 3px solid transparent;
}
.opt-btn:hover:not(:disabled) {
  background: var(--bg-hover);
  border-color: var(--accent);
}
.opt-btn:active:not(:disabled) {
  transform: scale(0.985);
}
.opt-btn.selected {
  border-left-color: var(--accent);
  background: var(--bg-hover);
}
.opt-btn.correct {
  border-left-color: var(--correct);
  background: color-mix(in srgb, var(--correct) 10%, transparent);
}
.opt-btn.wrong {
  border-left-color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 8%, transparent);
}
.opt-btn.missed {
  border-left-color: var(--warning);
  background: color-mix(in srgb, var(--warning) 10%, transparent);
  border-left-style: dashed;
}
.opt-key {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
  flex-shrink: 0;
  color: var(--text-muted);
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  transition:
    border-color 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    background 0.18s var(--ease-ink);
}
.opt-btn.selected .opt-key {
  border-color: var(--accent);
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}
.opt-btn.multi .opt-key {
  border-radius: 0;
}
.opt-text {
  flex: 1;
  overflow-wrap: break-word;
  word-break: break-word;
  min-width: 0;
}
.opt-icon {
  font-weight: 700;
  font-size: 15px;
  min-width: 20px;
  text-align: center;
}
.opt-icon.c {
  color: var(--correct);
}
.opt-icon.w {
  color: var(--wrong);
}
.opt-icon.m {
  color: var(--warning);
  font-size: 20px;
}

/* Actions */
.q-actions {
  display: flex;
  gap: 8px;
  margin-top: 22px;
  flex-wrap: wrap;
}
.q-explanation-toggle,
.q-secondary-actions {
  margin-top: 12px;
}
.q-secondary-actions .btn {
  color: var(--text-secondary);
}
.q-secondary-actions .bookmark-active {
  color: var(--warning);
}
.btn-submit {
  padding: 9px 22px;
}
.bookmark-active {
  color: var(--warning);
  border-color: var(--warning);
  background: color-mix(in srgb, var(--warning) 10%, transparent);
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
  font-size: 15px;
  padding: 10px 14px;
  border-left: 3px solid;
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

/* Explanation */
.q-explanation {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
  animation: ink-reveal 0.35s var(--ease-page) both;
  transform-origin: top center;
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
  font-size: 14px;
  line-height: 1.7;
}
.exp-section h4 {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 4px;
  font-weight: 600;
}
.exp-text {
  font-size: 14px;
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
    font-size: 12px;
  }
  .q-stem {
    font-size: 16px;
  }
  .opt-btn {
    padding: 10px 12px;
    gap: 10px;
    font-size: 14px;
  }
  .q-actions {
    gap: 6px;
  }
  .q-actions .btn,
  .btn-submit {
    padding: 8px 14px;
    font-size: 13px;
  }
  .result-line {
    font-size: 14px;
  }
}

.swipe-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  padding-top: 12px;
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.04em;
  user-select: none;
}
.swipe-arrow {
  font-size: 14px;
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

/* 填空题输入框 */
.fill-input-container {
  margin: 16px 0;
}
.fill-slots {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr));
  gap: 12px;
}
.fill-slot {
  display: grid;
  gap: 4px;
}
.fill-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size: 16px;
  transition:
    border-color 0.18s var(--ease-ink),
    box-shadow 0.18s var(--ease-ink);
}
.fill-input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 20%, transparent);
}
.fill-input:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.fill-input::placeholder {
  color: var(--text-muted);
}
.your-answer {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  color: var(--text-secondary);
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Question } from '../../types/question'
import { FILL_SLOT_SEPARATOR, hasCompleteFillAnswer } from '../../features/quiz/multiAnswer'

const props = defineProps<{
  question: Question
  selectedKey: string
  submitted: boolean
  /** 交卷后的整题判定：上层算好传下来，输入框据此上色 */
  verdict?: 'correct' | 'wrong' | null
}>()

const emit = defineEmits<{
  select: [key: string]
  submit: []
}>()

// 单空填空沿用原逻辑：本地输入框状态，输入时同步上报父组件
const fillAnswer = ref(props.selectedKey)
const slotValues = computed(() => props.selectedKey.split(FILL_SLOT_SEPARATOR))

// 回车提交用的本地可提交判断，与原 QuestionCard.canSubmit 的填空分支一致
const canSubmitLocal = computed(() => {
  if (props.question.fillSlots) {
    return hasCompleteFillAnswer(props.selectedKey, props.question.fillSlots.length)
  }
  return fillAnswer.value.trim().length > 0
})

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
  if (event.isComposing || event.keyCode === 229 || !canSubmitLocal.value) return
  emit('submit')
}
</script>

<template>
  <div v-if="question.fillSlots" class="fill-input-container fill-slots">
    <label v-for="(slot, index) in question.fillSlots" :key="index" class="fill-slot">
      第{{ index + 1 }}空
      <select
        v-if="slot.options"
        class="fill-input"
        :class="props.verdict ? `verdict-${props.verdict}` : ''"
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
        :class="props.verdict ? `verdict-${props.verdict}` : ''"
        :value="slotValues[index] ?? ''"
        :disabled="submitted"
        @input="updateFillSlot(index, $event)"
        @compositionend="updateFillSlot(index, $event)"
        @keydown.enter="submitFillOnEnter"
      />
    </label>
  </div>
  <div v-else class="fill-input-container">
    <input
      v-model="fillAnswer"
      type="text"
      class="fill-input"
      :class="props.verdict ? `verdict-${props.verdict}` : ''"
      placeholder="请输入答案..."
      aria-label="填空题答案输入"
      :disabled="submitted"
      @input="handleFillInput"
      @keydown.enter="submitFillOnEnter"
    />
  </div>
</template>

<style scoped>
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
  font-size: var(--text-lg);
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
/* 交卷判定：答对绿描边，答错红描边 + 抖一下（类名只在交卷那一刻挂上） */
.fill-input.verdict-correct {
  border-color: var(--correct);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--correct) 18%, transparent);
}
.fill-input.verdict-wrong {
  border-color: var(--wrong);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--wrong) 16%, transparent);
  animation: shake-x 0.3s var(--ease-ink);
}
</style>

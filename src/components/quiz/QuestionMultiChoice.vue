<script setup lang="ts">
import UiIcon from '../ui/UiIcon.vue'
import { computed } from 'vue'
import type { Question } from '../../types/question'
import { UI } from '../../constants'
import { toggleMultiSelect } from '../../features/quiz/multiAnswer'
import { renderMarkdown } from '../../utils/renderMarkdown'
import {
  questionNeedsRichMarkdown,
  renderQuestionMarkdown,
} from '../../utils/renderQuestionMarkdown'

const props = defineProps<{
  question: Question
  selectedKey: string
  submitted: boolean
}>()

const emit = defineEmits<{
  select: [key: string]
}>()

const technicalQuestion = computed(() => questionNeedsRichMarkdown(props.question))
const renderContent = (text: string) =>
  technicalQuestion.value ? renderQuestionMarkdown(text) : renderMarkdown(text)

const optionLabels = UI.OPTION_LABELS

function isSelected(key: string) {
  return props.selectedKey.includes(key)
}
function isCorrectOption(key: string) {
  return (
    props.submitted && props.question.answerKey.includes(key) && props.selectedKey.includes(key)
  )
}
function isWrongOption(key: string) {
  return (
    props.submitted && props.selectedKey.includes(key) && !props.question.answerKey.includes(key)
  )
}
function isMissedOption(key: string) {
  return (
    props.submitted && props.question.answerKey.includes(key) && !props.selectedKey.includes(key)
  )
}

function handleSelect(key: string) {
  if (props.submitted) return
  emit('select', toggleMultiSelect(props.selectedKey, key))
}
</script>

<template>
  <div class="q-options" role="group" aria-label="多选选项（可多选）">
    <button
      v-for="(opt, i) in question.options"
      :key="opt.key"
      role="checkbox"
      :aria-checked="isSelected(opt.key)"
      :class="[
        'opt-btn',
        {
          selected: isSelected(opt.key),
          correct: isCorrectOption(opt.key),
          wrong: isWrongOption(opt.key),
          missed: isMissedOption(opt.key),
          multi: true,
        },
      ]"
      :disabled="submitted"
      @click="handleSelect(opt.key)"
    >
      <span class="opt-key">{{ optionLabels[i] }}</span>
      <span v-if="technicalQuestion" class="opt-text" v-html="renderContent(opt.text)" />
      <span v-else class="opt-text">{{ opt.text }}</span>
      <Transition name="pop">
        <span v-if="isCorrectOption(opt.key)" class="opt-icon c" aria-hidden="true"
          ><UiIcon name="check"
        /></span>
      </Transition>
      <Transition name="pop">
        <span v-if="isWrongOption(opt.key)" class="opt-icon w" aria-hidden="true"
          ><UiIcon name="cross"
        /></span>
      </Transition>
      <Transition name="pop">
        <span v-if="isMissedOption(opt.key)" class="opt-icon m" aria-hidden="true">&middot;</span>
      </Transition>
    </button>
  </div>
</template>

<style scoped>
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
  font-size: var(--text-lg);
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
  /* 选定时落印：类名加上去的那一刻播一次 */
  animation: opt-stamp var(--dur-slow) var(--ease-stamp);
}
.opt-btn.correct {
  border-left-color: var(--correct);
  background: color-mix(in srgb, var(--correct) 10%, transparent);
}
.opt-btn.wrong {
  border-left-color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 8%, transparent);
  /* 交卷才挂错选类，抖动只在判错那一刻播一次 */
  animation: shake-x 0.3s var(--ease-ink);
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
  font-size: var(--text-sm);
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
.opt-text :deep(p) {
  margin: 0;
}
.opt-text :deep(.katex-display) {
  overflow-x: auto;
  overflow-y: hidden;
}
.opt-icon {
  font-weight: 700;
  font-size: var(--text-lg);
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
  font-size: var(--text-xl);
}

@media (max-width: 480px) {
  .opt-btn {
    padding: 10px 12px;
    gap: 10px;
    font-size: var(--text-md);
  }
}
</style>

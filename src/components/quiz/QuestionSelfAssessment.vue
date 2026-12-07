<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Question } from '../../types/question'
import { renderMarkdown } from '../../utils/renderMarkdown'
import {
  questionNeedsRichMarkdown,
  renderQuestionMarkdown,
} from '../../utils/renderQuestionMarkdown'
import { SELF_CORRECT, SELF_WRONG } from '../../features/quiz/selfAssessment'

const props = defineProps<{
  question: Question
  selectedKey: string
  submitted: boolean
}>()

const emit = defineEmits<{
  select: [key: string]
  submit: []
}>()

const technicalQuestion = computed(() => questionNeedsRichMarkdown(props.question))
const renderContent = (text: string) =>
  technicalQuestion.value ? renderQuestionMarkdown(text) : renderMarkdown(text)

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
</script>

<template>
  <div v-if="!submitted" class="self-assessment">
    <Transition name="fade" mode="out-in">
      <button
        v-if="!referenceVisible"
        key="cta"
        class="btn btn-accent btn-submit"
        @click="referenceVisible = true"
      >
        查看参考解答
      </button>
      <div v-else key="ref">
        <Transition name="fold">
          <div v-if="referenceVisible">
            <div
              class="q-explanation"
              v-html="renderContent(question.answerText + '\n\n' + question.explanation)"
            />
          </div>
        </Transition>
        <div class="q-actions">
          <button class="btn btn-accent btn-submit" @click="assess(true)">自评：答对了</button>
          <button class="btn btn-ghost" @click="assess(false)">自评：还需练习</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* 自评参考解答沿用题目卡片的解析容器样式，保证拆分前后视觉一致。
   收展走全局 fold 过渡 */
.q-explanation {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}
.q-explanation :deep(img) {
  max-width: 100%;
  height: auto;
}
.q-explanation :deep(pre) {
  overflow-x: auto;
  white-space: pre;
  padding: 12px;
  background: var(--bg-hover);
}
.q-explanation :deep(table) {
  display: block;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
}
.q-explanation :deep(th),
.q-explanation :deep(td) {
  border: 1px solid var(--border);
  padding: 6px 10px;
}
.q-actions {
  display: flex;
  gap: 8px;
  margin-top: 22px;
  flex-wrap: wrap;
}
.btn-submit {
  padding: 9px 22px;
}

@media (max-width: 480px) {
  .q-actions {
    gap: 6px;
  }
  .q-actions .btn,
  .btn-submit {
    padding: 8px 14px;
    font-size: var(--text-base);
  }
}
</style>

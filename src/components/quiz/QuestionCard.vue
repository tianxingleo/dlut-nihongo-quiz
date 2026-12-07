<script setup lang="ts">
import { computed } from 'vue'
import type { Question } from '../../types/question'
import QuestionCardBase from './QuestionCardBase.vue'
import QuestionSingleChoice from './QuestionSingleChoice.vue'
import QuestionMultiChoice from './QuestionMultiChoice.vue'
import QuestionJudgement from './QuestionJudgement.vue'
import QuestionFill from './QuestionFill.vue'
import QuestionSelfAssessment from './QuestionSelfAssessment.vue'
import { isFillAnswerCorrect } from '../../features/quiz/multiAnswer'

// 对外接口与拆分前完全一致：调用方（QuizPage）零改动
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

type AnswerKind = 'self' | 'fill' | 'multi' | 'judgement' | 'single'

/** 作答区分发：自评 > 填空（含多空）> 多选 > 判断 > 单选（默认选择题） */
const answerKind = computed<AnswerKind>(() => {
  const q = props.question
  if (q.selfAssessment) return 'self'
  if (q.fillSlots || q.questionType === 'fill') return 'fill'
  if (q.multiAnswer || q.questionType === 'multi') return 'multi'
  if (q.questionType === 'judgement') return 'judgement'
  return 'single'
})

/** 填空交卷判定：与底座的 isCorrectOverall 同口径，判定时输入框上色 */
const fillVerdict = computed<'correct' | 'wrong' | null>(() => {
  if (answerKind.value !== 'fill' || !props.submitted) return null
  return isFillAnswerCorrect(props.selectedKey, props.question.answerText, props.question.fillSlots)
    ? 'correct'
    : 'wrong'
})
</script>

<template>
  <QuestionCardBase
    :question="question"
    :selected-key="selectedKey"
    :submitted="submitted"
    :question-index="questionIndex"
    :total-questions="totalQuestions"
    :bookmarked="bookmarked"
    :show-explanation="showExplanation"
    :category="category"
    @select="emit('select', $event)"
    @submit="emit('submit')"
    @next="emit('next')"
    @prev="emit('prev')"
    @bookmark="emit('bookmark')"
    @swipe-prev="emit('swipe-prev')"
    @swipe-next="emit('swipe-next')"
    @update:show-explanation="emit('update:showExplanation', $event)"
  >
    <template #answer>
      <QuestionSelfAssessment
        v-if="answerKind === 'self'"
        :question="question"
        :selected-key="selectedKey"
        :submitted="submitted"
        @select="emit('select', $event)"
        @submit="emit('submit')"
      />
      <QuestionFill
        v-else-if="answerKind === 'fill'"
        :question="question"
        :selected-key="selectedKey"
        :submitted="submitted"
        :verdict="fillVerdict"
        @select="emit('select', $event)"
        @submit="emit('submit')"
      />
      <QuestionMultiChoice
        v-else-if="answerKind === 'multi'"
        :question="question"
        :selected-key="selectedKey"
        :submitted="submitted"
        @select="emit('select', $event)"
      />
      <QuestionJudgement
        v-else-if="answerKind === 'judgement'"
        :question="question"
        :selected-key="selectedKey"
        :submitted="submitted"
        @select="emit('select', $event)"
      />
      <QuestionSingleChoice
        v-else
        :question="question"
        :selected-key="selectedKey"
        :submitted="submitted"
        @select="emit('select', $event)"
      />
    </template>
  </QuestionCardBase>
</template>

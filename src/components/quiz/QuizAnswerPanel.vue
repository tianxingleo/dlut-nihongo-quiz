<script setup lang="ts">
import type { Question, Category } from '../../types/question'
import QuestionCard from './QuestionCard.vue'
import QuestionNavigator from './QuestionNavigator.vue'
import ProgressBar from '../ui/ProgressBar.vue'

export interface QuizProgress {
  current: number
  total: number
  correct: number
  answered: number
}

type CellStatus = 'correct' | 'wrong' | 'draft' | 'unanswered'

defineProps<{
  progress: QuizProgress
  currentIndex: number
  total: number
  statusOf: (index: number) => CellStatus
  practiceLabel: string
  formattedTime: string
  isExamMode: boolean
  remainingTime: number
  formattedRemainingTime: string
  reselectNotice: boolean
  question: Question
  selectedKey: string
  submitted: boolean
  questionIndex: number
  totalQuestions: number
  bookmarked: boolean
  showExplanation: boolean
  category: Category
}>()

const emit = defineEmits<{
  jump: [index: number]
  select: [key: string]
  submit: []
  next: []
  prev: []
  bookmark: []
  'swipe-prev': []
  'swipe-next': []
  'update:showExplanation': [value: boolean]
  'open-paper-export': []
}>()
</script>

<template>
  <div class="quiz-answer-panel">
    <ProgressBar
      :current="progress.current"
      :total="progress.total"
      :correct="progress.correct"
      :answered="progress.answered"
      :current-index="currentIndex"
      @scrub="emit('jump', $event)"
    />
    <QuestionNavigator
      :current-index="currentIndex"
      :total="total"
      :status-of="statusOf"
      @jump="emit('jump', $event)"
    />
    <div class="quiz-info">
      <span>{{ practiceLabel }}</span>
      <span class="timer">{{ formattedTime }}</span>
      <Transition name="fade">
        <span v-if="isExamMode" class="exam-timer" :class="{ 'time-warning': remainingTime < 300 }">
          剩余时间: {{ formattedRemainingTime }}
        </span>
      </Transition>
      <span class="shortcut-hint">
        A–Z / 1–9 选择，Enter 提交或下一题，N 下一题，P 上一题，B 收藏，E 解析
      </span>
      <button v-if="!isExamMode" class="btn btn-outline btn-sm" @click="emit('open-paper-export')">
        导出试卷
      </button>
    </div>
    <!-- Sticky exam timer for long questions -->
    <Transition name="fade">
      <div
        v-if="isExamMode"
        class="sticky-exam-timer"
        :class="{ 'time-warning': remainingTime < 300 }"
      >
        剩余时间: {{ formattedRemainingTime }}
      </div>
    </Transition>
    <Transition name="fade">
      <p v-if="reselectNotice" role="status">原选项无法恢复，请重新选择。</p>
    </Transition>
    <QuestionCard
      :key="question.id"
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
    />
  </div>
</template>

<style scoped>
.quiz-info {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-sm);
  color: var(--text-muted);
  margin: 8px 0 18px;
  flex-wrap: wrap;
  gap: 4px 12px;
}

.exam-timer {
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--accent);
  padding: 2px 8px;
  border: 1px solid var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.exam-timer.time-warning {
  color: var(--wrong);
  border-color: var(--wrong);
  background: color-mix(in srgb, var(--wrong) 10%, transparent);
  animation: pulse 1s ease-in-out infinite;
}

.sticky-exam-timer {
  position: fixed;
  /* 落在吸顶工作台条下方：工作台占顶栏下约 90px，50px 会被它盖住 */
  top: 148px;
  right: 20px;
  z-index: var(--z-float);
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: var(--text-md);
  color: var(--accent);
  padding: 6px 12px;
  border: 1px solid var(--accent);
  background: var(--bg-card);
  box-shadow: var(--shadow-float);
  display: none;
}

.sticky-exam-timer.time-warning {
  color: var(--wrong);
  border-color: var(--wrong);
  animation: pulse 1s ease-in-out infinite;
}

@media (max-width: 640px) {
  .sticky-exam-timer {
    display: block;
    right: 12px;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.timer {
  font-family: var(--font-mono);
  color: var(--text-secondary);
}

@media (max-width: 480px) {
  .quiz-info {
    font-size: var(--text-xs);
  }
  .quiz-info .shortcut-hint {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .exam-timer.time-warning,
  .sticky-exam-timer.time-warning {
    animation: none;
  }
}
</style>

<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'
import { useQuizSession } from '../features/quiz/useQuizSession'
import QuizAnswerPanel from '../components/quiz/QuizAnswerPanel.vue'
import QuizResultPanel from '../components/quiz/QuizResultPanel.vue'
import PageSkeleton from '../components/ui/PageSkeleton.vue'
import UiModal from '../components/ui/UiModal.vue'

const PaperExportDialog = defineAsyncComponent(
  () => import('../components/quiz/PaperExportDialog.vue'),
)

// 导出弹窗打开时暂停键盘快捷键（与拆分前的 showPaperExport 判断一致）
const showPaperExport = ref(false)

const {
  activeCategory,
  questions,
  paperExportTitle,
  currentIndex,
  selectedKey,
  submitted,
  correctCount,
  wrongList,
  finished,
  bookmarked,
  reselectIds,
  isExamMode,
  remainingTime,
  showLeaveConfirm,
  showExplanation,
  loadError,
  loading,
  statusOf,
  currentQuestion,
  progress,
  formattedTime,
  wrongQuestions,
  formattedRemainingTime,
  practiceLabel,
  handleSelect,
  handleSubmit,
  jumpTo,
  handleNext,
  handlePrev,
  handleSwipePrev,
  handleSwipeNext,
  handleBookmark,
  restart,
  goHome,
  goPracticeWrong,
  goRedoWrong,
  confirmLeave,
  cancelLeave,
} = useQuizSession({ dialogOpen: showPaperExport })
</script>
<template>
  <div class="quiz-page">
    <PaperExportDialog
      v-if="showPaperExport"
      :source="{ title: paperExportTitle, questions }"
      @close="showPaperExport = false"
    />
    <Transition name="fade" mode="out-in">
      <QuizAnswerPanel
        v-if="!finished && currentQuestion"
        key="answer"
        :progress="progress"
        :current-index="currentIndex"
        :total="questions.length"
        :status-of="statusOf"
        :practice-label="practiceLabel"
        :formatted-time="formattedTime"
        :is-exam-mode="isExamMode"
        :remaining-time="remainingTime"
        :formatted-remaining-time="formattedRemainingTime"
        :reselect-notice="currentQuestion ? reselectIds.has(currentQuestion.id) : false"
        :question="currentQuestion"
        :selected-key="selectedKey"
        :submitted="submitted"
        :question-index="currentIndex"
        :total-questions="questions.length"
        :bookmarked="bookmarked"
        :show-explanation="showExplanation"
        :category="activeCategory"
        @jump="jumpTo"
        @select="handleSelect"
        @submit="handleSubmit"
        @next="handleNext"
        @prev="handlePrev"
        @bookmark="handleBookmark"
        @swipe-prev="handleSwipePrev"
        @swipe-next="handleSwipeNext"
        @update:show-explanation="showExplanation = $event"
        @open-paper-export="showPaperExport = true"
      />

      <QuizResultPanel
        v-else-if="finished"
        key="result"
        :correct-count="correctCount"
        :total="questions.length"
        :wrong-count="wrongList.length"
        :wrong-questions="wrongQuestions"
        @restart="restart"
        @go-home="goHome"
        @open-paper-export="showPaperExport = true"
        @practice-wrong="goPracticeWrong"
        @redo-wrong="goRedoWrong"
      />

      <div v-else-if="loadError" key="error" class="quiz-error">
        <div class="error-box">
          <h2>加载失败</h2>
          <p>{{ loadError }}</p>
          <RouterLink class="btn btn-accent" to="/">返回课程列表</RouterLink>
        </div>
      </div>

      <div v-else-if="loading" key="loading" class="ui-empty"><PageSkeleton type="detail" /></div>
      <div v-else key="empty" class="ui-empty" role="status">
        <h2>暂无符合条件的题目</h2>
        <p>请返回题库，选择其他题组或练习方式。</p>
        <button class="btn btn-accent" @click="goHome">返回题库</button>
      </div>
    </Transition>

    <!-- 离开确认弹窗 -->
    <UiModal :visible="showLeaveConfirm" label="确认离开" @close="cancelLeave">
      <h3>确认离开？</h3>
      <p>答题进度已自动保存，但本轮答题数据可能不完整。</p>
      <div class="modal-actions">
        <button class="btn btn-outline" @click="cancelLeave">继续答题</button>
        <button class="btn btn-accent" @click="confirmLeave">确认离开</button>
      </div>
    </UiModal>
  </div>
</template>
<style scoped>
.quiz-page {
  max-width: 760px;
  margin: 0 auto;
}

/* .btn / .btn-accent / .btn-outline 样式已由全局 style.css 提供 */
/* 空状态走全局 .ui-empty */

/* 错误状态 */
.quiz-error {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}
.quiz-error .error-box {
  text-align: center;
  padding: 48px 32px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  max-width: 400px;
}
.quiz-error .error-box h2 {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 600;
  margin-bottom: 12px;
}
.quiz-error .error-box p {
  font-size: var(--text-md);
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}

@media (max-width: 480px) {
  .quiz-page {
    padding: 0 8px;
  }
}

/* 离开确认弹窗的内容排版（弹层容器走 UiModal，全局样式） */
:global(.ui-modal h3) {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: 700;
  margin-bottom: 12px;
}
:global(.ui-modal p) {
  font-size: var(--text-md);
  color: var(--text-secondary);
  margin-bottom: 24px;
  line-height: 1.6;
}
:global(.modal-actions) {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
</style>

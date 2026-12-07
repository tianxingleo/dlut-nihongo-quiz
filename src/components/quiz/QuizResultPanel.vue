<script setup lang="ts">
import { computed } from 'vue'

export interface WrongQuestionItem {
  id: string
  stem: string
  answerKey: string
  selectedKey: string
}

const props = defineProps<{
  correctCount: number
  total: number
  wrongCount: number
  wrongQuestions: WrongQuestionItem[]
}>()

// 结算百分比按分数区间着色，与统计页表格同一套语义，不再永远朱红
const pct = computed(() =>
  props.total > 0 ? Math.round((props.correctCount / props.total) * 100) : 0,
)
const pctClass = computed(() => (pct.value >= 70 ? 'good' : pct.value >= 40 ? 'warn' : 'bad'))

const emit = defineEmits<{
  restart: []
  'go-home': []
  'open-paper-export': []
  'practice-wrong': []
  'redo-wrong': []
}>()
</script>

<template>
  <div class="finish-page" aria-live="polite">
    <h2>本轮完成</h2>
    <div class="finish-stat">
      <span class="finish-pct" :class="pctClass">{{ pct }}%</span>
      <span class="finish-label">正确率</span>
    </div>
    <div class="finish-details">
      <p>正确 {{ correctCount }} / {{ total }} 题</p>
      <p v-if="wrongCount > 0">错误 {{ wrongCount }} 题</p>
    </div>
    <div class="finish-actions">
      <button class="btn btn-accent" @click="emit('restart')">再来一轮</button>
      <button class="btn btn-outline" @click="emit('go-home')">返回首页</button>
      <button class="btn btn-outline" @click="emit('open-paper-export')">导出试卷</button>
      <button v-if="wrongCount > 0" class="btn btn-outline" @click="emit('practice-wrong')">
        只刷错题
      </button>
      <button v-if="wrongCount > 0" class="btn btn-outline" @click="emit('redo-wrong')">
        重做错题
      </button>
    </div>

    <!-- 错题回顾：整块上浮进入，条目逐级跟进 -->
    <Transition name="rise">
      <div v-if="wrongQuestions.length > 0" class="wrong-review">
        <h3>错题回顾</h3>
        <TransitionGroup name="x-list" tag="div" class="wrong-list">
          <div
            v-for="(wq, i) in wrongQuestions"
            :key="wq.id"
            class="wrong-item"
            :style="{ transitionDelay: `${Math.min(i * 40, 400)}ms` }"
          >
            <span class="wrong-id">{{ wq.id }}</span>
            <span class="wrong-stem">{{ wq.stem }}</span>
            <span class="wrong-keys">
              <span class="wk-selected">{{ wq.selectedKey }}</span>
              <span class="wk-arrow">→</span>
              <span class="wk-correct">{{ wq.answerKey }}</span>
            </span>
          </div>
        </TransitionGroup>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.finish-page {
  text-align: center;
  padding: 80px 20px;
}
.finish-page h2 {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
  margin-bottom: 24px;
  animation: fade-down 0.45s var(--ease-page) both;
  animation-delay: 0.05s;
}
.finish-stat {
  margin-bottom: 16px;
  animation: fade-up 0.5s var(--ease-brush) both;
  animation-delay: 0.15s;
}
.finish-pct {
  font-family: var(--font-display);
  font-size: var(--text-giant);
  font-weight: 700;
  display: block;
  line-height: 1;
}
.finish-pct.good {
  color: var(--correct);
}
.finish-pct.warn {
  color: var(--warning);
}
.finish-pct.bad {
  color: var(--wrong);
}
.finish-label {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  display: block;
  margin-top: 8px;
}
.finish-details {
  margin-bottom: 32px;
  font-size: var(--text-lg);
  color: var(--text-secondary);
  animation: fade-up 0.5s var(--ease-brush) both;
  animation-delay: 0.22s;
}
.finish-details p {
  margin: 4px 0;
}
.finish-actions {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  animation: fade-up 0.5s var(--ease-brush) both;
  animation-delay: 0.29s;
}

/* 错题回顾 */
.wrong-review {
  margin-top: 48px;
  text-align: left;
  animation: fade-up 0.5s var(--ease-brush) both;
  animation-delay: 0.35s;
}
.wrong-review h3 {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  margin-bottom: 16px;
  letter-spacing: 1px;
}
.wrong-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 320px;
  overflow-y: auto;
  /* 列表过渡的离开项绝对定位，锚定在这个容器里 */
  position: relative;
}
.wrong-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  font-size: var(--text-base);
}
.wrong-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--accent);
  font-weight: 600;
  flex-shrink: 0;
  min-width: 80px;
}
.wrong-stem {
  flex: 1;
  min-width: 0;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wrong-keys {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}
.wk-selected {
  color: var(--wrong);
  font-weight: 600;
}
.wk-arrow {
  color: var(--text-muted);
}
.wk-correct {
  color: var(--correct);
  font-weight: 600;
}

@media (max-width: 480px) {
  .finish-page {
    padding: 48px 16px;
  }
  .finish-page h2 {
    font-size: var(--text-xl);
  }
  .finish-details {
    font-size: var(--text-md);
  }
  .finish-actions .btn {
    padding: 8px 16px;
    font-size: var(--text-base);
  }
}
</style>

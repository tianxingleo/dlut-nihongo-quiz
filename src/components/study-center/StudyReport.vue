<script setup lang="ts">
import { computed } from 'vue'
import type { WeeklyReport } from '../../features/study-center/studyStatistics'

const props = defineProps<{ report: WeeklyReport | null }>()

const maxCount = computed(() =>
  Math.max(...(props.report?.dailyCounts.map((d) => d.count) ?? [0]), 1),
)
</script>
<template>
  <section class="report-card">
    <header class="card-header">
      <h2>学习周报</h2>
      <span class="hint">本地规则生成</span>
    </header>
    <div v-if="!report || report.weekAttempts === 0" class="empty-hint">
      本周还没有学习记录，完成一次练习后即可生成周报。
    </div>
    <div v-else>
      <div class="report-nums">
        <div class="num-item">
          <span class="num">{{ report.weekAttempts }}</span>
          <span class="lbl">本周答题</span>
          <span v-if="report.attemptDeltaRate !== null" class="delta">
            较上周 {{ report.attemptDeltaRate >= 0 ? '+' : '' }}{{ report.attemptDeltaRate }}%
          </span>
        </div>
        <div class="num-item">
          <span class="num"
            >{{ report.weekAccuracy ?? '—'
            }}<small v-if="report.weekAccuracy !== null">%</small></span
          >
          <span class="lbl">本周正确率</span>
          <span v-if="report.accuracyDeltaPoints !== null" class="delta">
            {{ report.accuracyDeltaPoints >= 0 ? '+' : ''
            }}{{ report.accuracyDeltaPoints }} 个百分点
          </span>
        </div>
      </div>
      <div class="bars">
        <div v-for="d in report.dailyCounts" :key="d.date" class="bar-item">
          <div class="bar-track">
            <div
              class="bar-fill"
              :style="{ height: Math.round((d.count / maxCount) * 100) + '%' }"
            />
          </div>
          <span class="bar-label">{{ d.weekday.slice(1) }}</span>
          <span class="bar-count">{{ d.count }}</span>
        </div>
      </div>
      <div v-if="report.courseShare.length" class="share">
        <h3>学习时间分布</h3>
        <div v-for="c in report.courseShare" :key="c.courseId" class="share-row">
          <span class="share-name">{{ c.name }}</span>
          <div class="mini-bar"><div :style="{ width: c.rate + '%' }" /></div>
          <span class="share-rate">{{ c.rate }}%</span>
        </div>
      </div>
      <p class="summary">{{ report.summary }}</p>
    </div>
  </section>
</template>
<style scoped>
.report-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
}
.card-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 12px;
}
.card-header h2 {
  font-size: 16px;
  margin: 0;
}
.hint {
  font-size: 12px;
  color: var(--text-muted);
}
.empty-hint {
  color: var(--text-secondary);
  font-size: 14px;
  padding: 8px 0;
}
.report-nums {
  display: flex;
  gap: 16px;
}
.num-item {
  flex: 1;
  border: 1px solid var(--border);
  padding: 12px;
}
.num {
  font-family: var(--font-display);
  font-size: 26px;
  color: var(--accent);
}
.num small {
  font-size: 14px;
}
.lbl {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}
.delta {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}
.bars {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  margin-top: 16px;
}
.bar-item {
  text-align: center;
}
.bar-track {
  height: 72px;
  background: var(--bg-hover);
  display: flex;
  align-items: flex-end;
}
.bar-fill {
  width: 100%;
  background: var(--accent);
  min-height: 2px;
}
.bar-label {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 6px;
}
.bar-count {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
}
.share {
  margin-top: 16px;
}
.share h3 {
  font-size: 14px;
  margin: 0 0 8px;
}
.share-row {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 6px;
  font-size: 13px;
}
.share-name {
  width: 96px;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mini-bar {
  flex: 1;
  height: 4px;
  background: var(--bg-hover);
}
.mini-bar > div {
  height: 100%;
  background: var(--accent);
}
.share-rate {
  width: 40px;
  text-align: right;
  color: var(--text-secondary);
  font-size: 12px;
}
.summary {
  margin: 12px 0 0;
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>

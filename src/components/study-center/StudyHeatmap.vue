<script setup lang="ts">
import { computed } from 'vue'
import type { HeatmapDay } from '../../features/study-center/studyStatistics'

const props = defineProps<{ days: HeatmapDay[]; activeDays: number }>()

const weeks = computed(() => {
  const result: HeatmapDay[][] = []
  for (let i = 0; i < props.days.length; i += 7) {
    result.push(props.days.slice(i, i + 7))
  }
  return result
})
</script>
<template>
  <section class="heatmap-card">
    <header class="card-header">
      <h2>学习足迹</h2>
      <span class="hint">最近 12 周 · 本年度已学习 {{ activeDays }} 天</span>
    </header>
    <div v-if="!days.length" class="empty-hint">暂无学习记录，开始第一次练习后这里会点亮。</div>
    <div v-else class="heatmap-weeks">
      <div v-for="(week, i) in weeks" :key="i" class="heatmap-week">
        <span
          v-for="d in week"
          :key="d.date"
          class="cell"
          :class="`level-${d.level}`"
          :title="`${d.date} · ${d.count} 题`"
        />
      </div>
    </div>
    <div class="legend">
      <span>少</span
      ><span class="legend-cells"
        ><i class="cell level-0" /><i class="cell level-1" /><i class="cell level-2" /><i
          class="cell level-3" /></span
      ><span>多</span>
    </div>
  </section>
</template>
<style scoped>
.heatmap-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
}
.card-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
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
  padding: 12px 0;
}
.heatmap-weeks {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 4px;
}
.heatmap-week {
  display: grid;
  grid-template-rows: repeat(7, 1fr);
  gap: 4px;
}
.cell {
  aspect-ratio: 1;
  min-width: 10px;
  background: var(--bg-hover);
  border: 1px solid var(--border);
}
.cell.level-1 {
  background: rgba(74, 222, 128, 0.35);
}
.cell.level-2 {
  background: rgba(74, 222, 128, 0.65);
}
.cell.level-3 {
  background: rgba(34, 197, 94, 0.95);
}
.legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 12px;
}
.legend-cells {
  display: flex;
  gap: 3px;
}
.legend-cells .cell {
  width: 12px;
  height: 12px;
  min-width: 12px;
}
@media (max-width: 480px) {
  .heatmap-weeks {
    grid-template-columns: repeat(6, 1fr);
  }
}
</style>

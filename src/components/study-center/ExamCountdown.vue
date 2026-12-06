<script setup lang="ts">
import { computed } from 'vue'
import type { MyCourse } from '../../types/study'
import type { CourseProgress } from '../../features/study-center/courseProgress'
import { daysUntilExam } from '../../utils/studyDates'
import { dailyNewForExam } from '../../features/study-center/reviewPlanner'

const props = defineProps<{ courses: MyCourse[]; progress: CourseProgress[] }>()

const exams = computed(() => {
  const map = new Map(props.progress.map((p) => [p.courseId, p]))
  return props.courses
    .filter((c) => !c.deleted && !c.archived && c.examDate)
    .map((c) => {
      const p = map.get(c.courseId)
      const days = daysUntilExam(c.examDate as string)
      const untouched = Math.max(0, (p?.total ?? 0) - (p?.done ?? 0))
      return {
        courseId: c.courseId,
        name: p?.name || c.courseId,
        examDate: c.examDate as string,
        days,
        untouched,
        daily: days === null ? 0 : dailyNewForExam(untouched, days),
      }
    })
    .filter((e) => e.days !== null && e.days >= 0)
    .sort((a, b) => (a.days as number) - (b.days as number))
    .slice(0, 3)
})
</script>
<template>
  <section class="exam-card">
    <header class="card-header">
      <h2>考试倒计时</h2>
      <span class="hint">本地提醒</span>
    </header>
    <div v-if="!exams.length" class="empty-hint">
      还没有设置考试日期，在我的课程中为每门课填上考试时间即可。
    </div>
    <div v-else class="exam-list">
      <div v-for="e in exams" :key="e.courseId" class="exam-item">
        <div class="days">
          <span class="num">{{ e.days }}</span
          ><span class="lbl">天后</span>
        </div>
        <div class="exam-body">
          <h3>{{ e.name }}</h3>
          <p>{{ e.examDate }} · 剩余 {{ e.untouched }} 道未练习</p>
          <p v-if="e.untouched > 0" class="suggest">建议每天至少练习 {{ e.daily }} 道新题</p>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.exam-card {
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
}
.exam-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.exam-item {
  display: flex;
  gap: 12px;
  border: 1px solid var(--border);
  padding: 12px;
}
.days {
  min-width: 64px;
  text-align: center;
  border-right: 1px solid var(--border);
  padding-right: 12px;
}
.days .num {
  display: block;
  font-family: var(--font-display);
  font-size: 28px;
  color: var(--accent);
  line-height: 1;
}
.days .lbl {
  font-size: 12px;
  color: var(--text-secondary);
}
.exam-body h3 {
  margin: 0;
  font-size: 14px;
}
.exam-body p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--text-secondary);
}
.exam-body .suggest {
  color: var(--text-muted);
}
</style>

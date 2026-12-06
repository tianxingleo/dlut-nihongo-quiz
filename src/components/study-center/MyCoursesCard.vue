<script setup lang="ts">
import { computed } from 'vue'
import type { MyCourse } from '../../types/study'
import type { CourseProgress } from '../../features/study-center/courseProgress'
import { daysUntilExam } from '../../utils/studyDates'
import { dailyNewForExam } from '../../features/study-center/reviewPlanner'

const props = defineProps<{
  courses: MyCourse[]
  progress: CourseProgress[]
  showArchived: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-pin', id: string): void
  (e: 'toggle-archive', id: string): void
  (e: 'remove', id: string): void
  (e: 'exam-date', id: string, date: string): void
}>()

const progressMap = computed(() => new Map(props.progress.map((p) => [p.courseId, p])))

const list = computed(() => props.courses.filter((c) => (props.showArchived ? true : !c.archived)))

function examText(course: MyCourse): string {
  if (!course.examDate) return '未设置考试日期'
  const days = daysUntilExam(course.examDate)
  if (days === null) return '考试日期格式不正确'
  if (days < 0) return `考试已结束 ${Math.abs(days)} 天`
  if (days === 0) return '今天考试'
  return `距考试 ${days} 天`
}

function suggestText(courseId: string, examDate?: string): string {
  const p = progressMap.value.get(courseId)
  if (!p || !examDate) return ''
  const days = daysUntilExam(examDate)
  if (days === null || days < 0) return ''
  const untouched = Math.max(0, p.total - p.done)
  if (untouched === 0) return '全部题目已刷完，保持复习节奏即可'
  return `剩余 ${untouched} 道未练，建议每天至少 ${dailyNewForExam(untouched, days)} 道`
}

function coverage(courseId: string): number {
  const p = progressMap.value.get(courseId)
  if (!p || p.total === 0) return 0
  return Math.min(100, Math.round((p.done / p.total) * 100))
}
</script>
<template>
  <section class="courses-card">
    <header class="card-header">
      <h2>我的课程</h2>
      <RouterLink class="btn btn-ghost btn-sm" to="/">添加课程</RouterLink>
    </header>
    <div v-if="!list.length" class="empty">
      <p>还没有加入课程，去课程广场挑选本学期的课程吧。</p>
      <RouterLink class="btn btn-accent btn-sm" to="/">去课程广场</RouterLink>
    </div>
    <div v-else class="course-list">
      <article
        v-for="c in list"
        :key="c.courseId"
        class="course-item"
        :class="{ archived: c.archived }"
      >
        <div class="course-main">
          <div class="course-title">
            <span class="course-icon" aria-hidden="true">{{
              progressMap.get(c.courseId)?.icon || '学'
            }}</span>
            <div>
              <h3>{{ progressMap.get(c.courseId)?.name || c.courseId }}</h3>
              <p class="exam">{{ examText(c) }}</p>
            </div>
            <span v-if="c.pinned" class="tag">置顶</span>
          </div>
          <div class="course-progress">
            <div class="mini-bar"><div :style="{ width: coverage(c.courseId) + '%' }" /></div>
            <span class="progress-text">
              {{ coverage(c.courseId) }}% · 已练习 {{ progressMap.get(c.courseId)?.done ?? 0 }} /
              {{ progressMap.get(c.courseId)?.total ?? 0 }} 题
            </span>
          </div>
          <p v-if="suggestText(c.courseId, c.examDate)" class="suggest">
            {{ suggestText(c.courseId, c.examDate) }}
          </p>
          <div class="course-actions">
            <label class="exam-input">
              考试日期
              <input
                type="date"
                :value="c.examDate || ''"
                @change="emit('exam-date', c.courseId, ($event.target as HTMLInputElement).value)"
              />
            </label>
            <button class="btn btn-ghost btn-sm" @click="emit('toggle-pin', c.courseId)">
              {{ c.pinned ? '取消置顶' : '置顶' }}
            </button>
            <button class="btn btn-ghost btn-sm" @click="emit('toggle-archive', c.courseId)">
              {{ c.archived ? '取消归档' : '归档' }}
            </button>
            <button class="btn btn-ghost btn-sm danger" @click="emit('remove', c.courseId)">
              移除
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
<style scoped>
.courses-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.card-header h2 {
  font-size: 16px;
  margin: 0;
}
.empty {
  text-align: center;
  padding: 24px 12px;
  color: var(--text-secondary);
}
.course-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.course-item {
  border: 1px solid var(--border);
  padding: 14px;
}
.course-item.archived {
  opacity: 0.72;
}
.course-title {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.course-title h3 {
  margin: 0;
  font-size: 15px;
}
.exam {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--text-secondary);
}
.course-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-hover);
  border: 1px solid var(--border);
  flex-shrink: 0;
}
.tag {
  margin-left: auto;
  font-size: 12px;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 1px 6px;
}
.course-progress {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-top: 10px;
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
.progress-text {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
}
.suggest {
  font-size: 12px;
  color: var(--text-muted);
  margin: 8px 0 0;
}
.course-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 10px;
}
.exam-input {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 12px;
  color: var(--text-secondary);
}
.exam-input input {
  font-size: 12px;
  padding: 4px 6px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
}
.danger {
  color: var(--wrong);
}
</style>

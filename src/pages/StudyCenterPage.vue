<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import PageSkeleton from '../components/ui/PageSkeleton.vue'
import StatCard from '../components/ui/StatCard.vue'
import ProfileHeader from '../components/study-center/ProfileHeader.vue'
import SyncStatusCard from '../components/study-center/SyncStatusCard.vue'
import MyCoursesCard from '../components/study-center/MyCoursesCard.vue'
import ExamCountdown from '../components/study-center/ExamCountdown.vue'
import StudyHeatmap from '../components/study-center/StudyHeatmap.vue'
import StudyReport from '../components/study-center/StudyReport.vue'
import { useStudyCenter } from '../composables/useStudyCenter'
import { useStudyProfile } from '../composables/useStudyProfile'
import { useSettingsStore } from '../stores/settings'
import { useSync } from '../composables/useSync'
import { entryNameOf } from '../features/study-center/courseProgress'
import { buildReviewPlan } from '../features/study-center/reviewPlanner'
import { daysUntilExam } from '../utils/studyDates'
import { useToast } from '../composables/useToast'

const router = useRouter()
const center = useStudyCenter()
const profileState = useStudyProfile()
const settingsStore = useSettingsStore()
const { dailyGoal } = storeToRefs(settingsStore)
const sync = useSync()
const { showToast } = useToast()

const showArchived = ref(false)
const editingProfile = ref(false)
const profileForm = ref({ nickname: '', grade: '', major: '', avatar: 'ink-1' })
const avatarOptions = ['ink-1', 'ink-2', 'ink-3', 'ink-4']

const loading = computed(() => center.loading.value || profileState.loading.value)
const error = computed(() => center.error.value)

const myProgressMap = computed(() => new Map(center.courses.value.map((c) => [c.courseId, c])))

const myCourseProgress = computed(() =>
  profileState.visibleCourses.value.map((c) => myProgressMap.value.get(c.courseId)).filter(Boolean),
)

const untouchedInMine = computed(() =>
  myCourseProgress.value.reduce((sum, p) => sum + Math.max(0, (p?.total ?? 0) - (p?.done ?? 0)), 0),
)

const nearestExamDays = computed(() => {
  const days = profileState.visibleCourses.value
    .filter((c) => !c.archived && c.examDate)
    .map((c) => daysUntilExam(c.examDate as string))
    .filter((d): d is number => d !== null && d >= 0)
  return days.length ? Math.min(...days) : 14
})

const reviewPlan = computed(() =>
  buildReviewPlan({
    untouchedCount: untouchedInMine.value || totalUntouched.value,
    dueReviewCount: center.overview.value?.dueReview ?? 0,
    totalWrongCount: center.overview.value?.wrongTotal ?? 0,
    daysLeft: nearestExamDays.value,
  }),
)

const totalUntouched = computed(() =>
  center.courses.value.reduce((sum, c) => sum + Math.max(0, c.total - c.done), 0),
)

const goalRemaining = computed(() => Math.max(0, dailyGoal.value - center.dailyDone.value))
const goalText = computed(() =>
  goalRemaining.value === 0
    ? '今日目标已达成，继续保持'
    : `再完成 ${goalRemaining.value} 题，即可达成今日目标`,
)

const categoryCourseName = computed(() => {
  const map = new Map<string, string>()
  for (const c of center.courses.value) {
    for (const paper of c.papers) map.set(paper, c.name)
  }
  return map
})

function continueLabel(item: { category: string; label: string }): string {
  const course =
    categoryCourseName.value.get(item.category) || entryNameOf(item.category, item.category)
  return `${course} · ${item.label}`
}

function courseFirstCategory(courseId: string): string {
  return myProgressMap.value.get(courseId)?.papers[0] ?? ''
}

function goWrong(courseId: string) {
  const category = courseFirstCategory(courseId)
  router.push(category ? { path: '/wrong', query: { category } } : '/wrong')
}

function goBookmarks(courseId: string) {
  const category = courseFirstCategory(courseId)
  router.push(category ? { path: '/bookmarks', query: { category } } : '/bookmarks')
}

function goCourse(courseId: string) {
  router.push(`/course/${courseId}`)
}

function openProfileEditor() {
  const p = profileState.profile.value
  profileForm.value = {
    nickname: p?.nickname || 'DLUTer',
    grade: p?.grade || '',
    major: p?.major || '',
    avatar: p?.avatar || 'ink-1',
  }
  editingProfile.value = true
}

async function saveProfileEditor() {
  const nickname = profileForm.value.nickname.trim() || 'DLUTer'
  await profileState.saveProfile({
    nickname: nickname.slice(0, 20),
    grade: profileForm.value.grade.trim(),
    major: profileForm.value.major.trim(),
    avatar: profileForm.value.avatar,
  })
  editingProfile.value = false
  showToast('档案已保存', 'success')
}

async function refreshAll() {
  await Promise.all([center.refresh(), profileState.refresh(), settingsStore.ensureLoaded()])
}

async function handleExamDate(courseId: string, date: string) {
  await profileState.updateCourse(courseId, { examDate: date || undefined })
}

onMounted(refreshAll)
watch(
  () => sync.lastSyncAt.value,
  () => {
    void center.refresh()
    void profileState.refresh()
  },
)
</script>
<template>
  <div v-if="loading" class="study-page study-loading">
    <PageSkeleton type="list" />
  </div>
  <div v-else-if="error" class="study-page">
    <div class="empty">
      <p style="color: var(--wrong); margin-bottom: 12px">{{ error }}</p>
      <button class="btn btn-accent btn-sm" @click="refreshAll">重试</button>
    </div>
  </div>
  <div v-else class="study-page">
    <ProfileHeader :profile="profileState.profile.value" @edit="openProfileEditor" />
    <div class="study-top"><SyncStatusCard /></div>

    <div class="study-grid">
      <div class="study-main">
        <section class="card">
          <header class="card-header"><h2>继续学习</h2></header>
          <div v-if="!center.continueList.value.length" class="empty-hint">
            暂无未完成的练习，去课程广场开始一次新的练习吧。
          </div>
          <div v-else class="continue-list">
            <div v-for="item in center.continueList.value" :key="item.key" class="continue-item">
              <div class="continue-body">
                <h3>{{ continueLabel(item) }}</h3>
                <p>已完成 {{ item.index - 1 }} / {{ item.total }} 题</p>
                <div class="mini-bar">
                  <div
                    :style="{ width: Math.round(((item.index - 1) / item.total) * 100) + '%' }"
                  />
                </div>
              </div>
              <RouterLink
                class="btn btn-accent btn-sm"
                :to="{
                  path: '/quiz',
                  query: { resume: '1', category: item.category, paper: item.key },
                }"
              >
                继续上次练习
              </RouterLink>
            </div>
          </div>
        </section>

        <section class="card">
          <header class="card-header">
            <h2>今日复习</h2>
            <span class="hint">根据学习记录生成</span>
          </header>
          <div class="review-grid">
            <button class="review-item" @click="router.push('/wrong')">
              <span class="review-num">{{ center.overview.value?.dueReview ?? 0 }}</span>
              <span class="review-title">到期错题复习</span>
              <span class="review-sub"
                >{{ center.buckets.value?.wrongByCourse.length ?? 0 }} 门课程需要复习</span
              >
            </button>
            <button class="review-item" @click="router.push('/analysis')">
              <span class="review-num">{{ center.overview.value?.wrongTotal ?? 0 }}</span>
              <span class="review-title">薄弱知识点专练</span>
              <span class="review-sub">优先巩固高频错题</span>
            </button>
            <button class="review-item" @click="router.push('/')">
              <span class="review-num">{{ untouchedInMine || totalUntouched }}</span>
              <span class="review-title">新题探索</span>
              <span class="review-sub">来自你关注的课程</span>
            </button>
          </div>
          <div class="plan-box">
            <h3>复习计划生成器</h3>
            <p class="plan-meta">
              剩余未刷 {{ untouchedInMine || totalUntouched }} 道 · 待复习
              {{ center.overview.value?.dueReview ?? 0 }} 道 · 剩余 {{ reviewPlan.daysLeft }} 天
            </p>
            <p class="plan-daily">
              建议每日 <strong>{{ reviewPlan.dailyTotal }}</strong> 题/天
              <span>新题 {{ reviewPlan.dailyNew }} 道 · 错题 {{ reviewPlan.dailyReview }} 道</span>
            </p>
            <p class="plan-suggest">{{ reviewPlan.suggestion }}</p>
          </div>
        </section>

        <MyCoursesCard
          :courses="profileState.visibleCourses.value"
          :progress="center.courses.value"
          :show-archived="showArchived"
          @toggle-pin="profileState.togglePin"
          @toggle-archive="profileState.toggleArchive"
          @remove="profileState.leave"
          @exam-date="handleExamDate"
        />
        <label class="archived-toggle">
          <input type="checkbox" v-model="showArchived" /> 显示已归档课程
        </label>

        <ExamCountdown :courses="profileState.courses.value" :progress="center.courses.value" />
      </div>

      <div class="study-side">
        <section class="card goal-card">
          <header class="card-header"><h2>今日学习目标</h2></header>
          <p class="goal-nums">
            <strong>{{ center.dailyDone.value }}</strong> / {{ dailyGoal }} 题
          </p>
          <div class="mini-bar">
            <div
              :style="{
                width:
                  Math.min(
                    100,
                    Math.round((center.dailyDone.value / Math.max(1, dailyGoal)) * 100),
                  ) + '%',
              }"
            />
          </div>
          <p class="goal-text">{{ goalText }}</p>
          <RouterLink class="btn btn-ghost btn-sm" to="/settings">调整目标</RouterLink>
        </section>

        <section class="overview-grid">
          <StatCard
            label="累计答题"
            :value="(center.overview.value?.totalAttempts ?? 0).toLocaleString()"
            sub="题"
          />
          <StatCard label="累计正确率" :value="center.overview.value?.accuracy ?? 0" sub="%" />
          <StatCard label="累计学习" :value="center.overview.value?.studyHours ?? 0" sub="小时" />
          <StatCard label="连续学习" :value="center.overview.value?.streakDays ?? 0" sub="天" />
        </section>

        <StudyHeatmap
          :days="center.heatmap.value"
          :active-days="center.overview.value?.activeDaysThisYear ?? 0"
        />

        <StudyReport :report="center.weekly.value" />

        <section class="card">
          <header class="card-header"><h2>全局错题与收藏</h2></header>
          <div class="global-nums">
            <button class="global-item" @click="router.push('/wrong')">
              <span class="num">{{ center.overview.value?.wrongTotal ?? 0 }}</span>
              <span class="lbl">全部待巩固错题</span>
              <span class="sub">今日到期 {{ center.overview.value?.dueReview ?? 0 }} 道</span>
            </button>
            <button class="global-item" @click="router.push('/bookmarks')">
              <span class="num">{{ center.overview.value?.bookmarkTotal ?? 0 }}</span>
              <span class="lbl">全部收藏</span>
              <span class="sub"
                >来自 {{ center.buckets.value?.bookmarkByCourse.length ?? 0 }} 门课程</span
              >
            </button>
          </div>
          <div v-if="center.buckets.value?.wrongByCourse.length" class="bucket-list">
            <h3>错题分布</h3>
            <button
              v-for="b in center.buckets.value?.wrongByCourse.slice(0, 5)"
              :key="b.courseId"
              class="bucket-row"
              @click="goWrong(b.courseId)"
            >
              <span>{{ b.name }}</span
              ><span>{{ b.count }} 道</span>
            </button>
          </div>
          <div v-if="center.buckets.value?.bookmarkByCourse.length" class="bucket-list">
            <h3>收藏分布</h3>
            <button
              v-for="b in center.buckets.value?.bookmarkByCourse.slice(0, 5)"
              :key="b.courseId"
              class="bucket-row"
              @click="goBookmarks(b.courseId)"
            >
              <span>{{ b.name }}</span
              ><span>{{ b.count }} 道</span>
            </button>
          </div>
          <div class="global-links">
            <button class="btn btn-ghost btn-sm" @click="router.push('/history')">学习历史</button>
            <button
              v-for="b in center.buckets.value?.wrongByCourse.slice(0, 1) ?? []"
              :key="b.courseId"
              class="btn btn-ghost btn-sm"
              @click="goCourse(b.courseId)"
            >
              进入{{ b.name }}
            </button>
          </div>
        </section>
      </div>
    </div>

    <div v-if="editingProfile" class="dialog-backdrop" @click.self="editingProfile = false">
      <div class="dialog" role="dialog" aria-label="编辑档案">
        <h2>编辑档案</h2>
        <label
          >昵称<input v-model="profileForm.nickname" maxlength="20" placeholder="DLUTer"
        /></label>
        <label
          >年级<input v-model="profileForm.grade" maxlength="20" placeholder="例如：大二"
        /></label>
        <label
          >专业方向<input v-model="profileForm.major" maxlength="30" placeholder="例如：软件工程"
        /></label>
        <div class="avatar-row">
          <span>头像</span>
          <div class="avatar-options">
            <button
              v-for="a in avatarOptions"
              :key="a"
              class="avatar-option"
              :class="{ active: profileForm.avatar === a }"
              :data-avatar="a"
              @click="profileForm.avatar = a"
            >
              {{ (profileForm.nickname || '学').slice(0, 1) }}
            </button>
          </div>
        </div>
        <div class="dialog-actions">
          <button class="btn btn-ghost" @click="editingProfile = false">取消</button>
          <button class="btn btn-accent" @click="saveProfileEditor">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.study-page {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.study-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.study-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 16px;
  align-items: start;
}
.study-main,
.study-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}
.card {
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
.empty,
.empty-hint {
  color: var(--text-secondary);
  font-size: 14px;
}
.empty {
  text-align: center;
  padding: 60px 20px;
  background: var(--bg-card);
  border: 1px solid var(--border);
}
.continue-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.continue-item {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  border: 1px solid var(--border);
  padding: 12px;
}
.continue-body {
  flex: 1;
  min-width: 0;
}
.continue-body h3 {
  margin: 0;
  font-size: 14px;
}
.continue-body p {
  margin: 4px 0 8px;
  font-size: 12px;
  color: var(--text-secondary);
}
.mini-bar {
  height: 4px;
  background: var(--bg-hover);
}
.mini-bar > div {
  height: 100%;
  background: var(--accent);
}
.review-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.review-item {
  border: 1px solid var(--border);
  background: var(--bg-card);
  padding: 12px;
  text-align: left;
  cursor: pointer;
  color: var(--text-primary);
}
.review-item:hover {
  border-color: var(--accent);
}
.review-num {
  display: block;
  font-family: var(--font-display);
  font-size: 24px;
  color: var(--accent);
}
.review-title {
  display: block;
  font-size: 13px;
  margin-top: 4px;
}
.review-sub {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 2px;
}
.plan-box {
  margin-top: 12px;
  border: 1px solid var(--border);
  padding: 12px;
  background: var(--bg-hover);
}
.plan-box h3 {
  margin: 0;
  font-size: 14px;
}
.plan-meta {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 6px 0;
}
.plan-daily {
  font-size: 14px;
  margin: 0;
}
.plan-daily strong {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--accent);
}
.plan-daily span {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
}
.plan-suggest {
  font-size: 12px;
  color: var(--text-muted);
  margin: 6px 0 0;
}
.archived-toggle {
  font-size: 13px;
  color: var(--text-secondary);
  display: flex;
  gap: 6px;
  align-items: center;
}
.goal-card .goal-nums {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 8px;
}
.goal-card .goal-nums strong {
  font-family: var(--font-display);
  font-size: 34px;
  color: var(--accent);
}
.goal-text {
  font-size: 13px;
  color: var(--text-secondary);
}
.overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.global-nums {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.global-item {
  border: 1px solid var(--border);
  background: var(--bg-card);
  padding: 12px;
  text-align: left;
  cursor: pointer;
  color: var(--text-primary);
}
.global-item:hover {
  border-color: var(--accent);
}
.global-item .num {
  display: block;
  font-family: var(--font-display);
  font-size: 26px;
  color: var(--accent);
}
.global-item .lbl {
  display: block;
  font-size: 13px;
  margin-top: 2px;
}
.global-item .sub {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
}
.bucket-list h3 {
  font-size: 14px;
  margin: 14px 0 8px;
}
.bucket-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  border: 1px solid var(--border);
  background: var(--bg-card);
  padding: 8px 10px;
  margin-bottom: 6px;
  font-size: 13px;
  cursor: pointer;
  color: var(--text-primary);
}
.bucket-row:hover {
  border-color: var(--accent);
}
.global-links {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}
.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 60;
  padding: 16px;
}
.dialog {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dialog h2 {
  margin: 0;
  font-size: 16px;
}
.dialog label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: var(--text-secondary);
}
.dialog input {
  padding: 8px 10px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size: 14px;
}
.avatar-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}
.avatar-options {
  display: flex;
  gap: 8px;
}
.avatar-option {
  width: 44px;
  height: 44px;
  border: 2px solid transparent;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
}
.avatar-option[data-avatar='ink-1'] {
  background: linear-gradient(135deg, #a3382b, #d4836e);
}
.avatar-option[data-avatar='ink-2'] {
  background: linear-gradient(135deg, #2d6a4f, #74c69d);
}
.avatar-option[data-avatar='ink-3'] {
  background: linear-gradient(135deg, #34495e, #7fb3d5);
}
.avatar-option[data-avatar='ink-4'] {
  background: linear-gradient(135deg, #7d5a29, #d4a020);
}
.avatar-option.active {
  border-color: var(--text-primary);
}
.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
@media (max-width: 960px) {
  .study-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 640px) {
  .study-page {
    padding: 0 2px;
  }
  .review-grid {
    grid-template-columns: 1fr;
  }
  .overview-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 480px) {
  .card {
    padding: 16px;
  }
  .continue-item {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>

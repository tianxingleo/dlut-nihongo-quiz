<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCategoryStore } from '../stores/category'
import { getRelevantData } from '../features/question-bank/questionAggregate'
import { getQuestionById } from '../features/question-bank/questionRepository'
import { isWrong } from '../features/review/reviewScheduler'
import { clearWrongCount } from '../db/database'
import { CATEGORIES } from '../config/categories'
import { useHiddenSite } from '../composables/useHiddenSite'
import { truncate } from '../utils/text'
import PageSkeleton from '../components/ui/PageSkeleton.vue'
import { stripMarkdown } from '../utils/renderMarkdown'
import type { QuestionStats } from '../types/question'

const router = useRouter()
const route = useRoute()
const categoryStore = useCategoryStore()
const { activeCategory } = storeToRefs(categoryStore)
const { isUnlocked } = useHiddenSite()
const wrongItems = ref<{ questionId: string; stats: QuestionStats; stem: string; group: string }[]>(
  [],
)
const filter = ref<'all' | 'recent' | 'most-wrong'>('all')
const currentPage = ref(1)
const pageSize = ref(20)
const confirmingId = ref<string | null>(null)
const loading = ref(true)
const error = ref('')
let confirmTimeout: ReturnType<typeof setTimeout> | null = null

async function refreshList() {
  loading.value = true
  error.value = ''
  try {
    const { stats } = await getRelevantData(activeCategory.value, undefined, {
      isUnlocked: isUnlocked.value,
    })
    wrongItems.value = stats.filter(isWrong).map((s) => {
      const q = getQuestionById(s.questionId)
      return {
        questionId: s.questionId,
        stats: s,
        stem: q?.stem || '',
        group: q?.groupTitle || '',
      }
    })
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载错题数据失败，请刷新页面重试'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await categoryStore.loadActiveCategory()
  // 直达链接（?category=）优先：与题库页保持一致，先对齐激活学科再加载
  const queried = CATEGORIES.find((item) => item.key === route.query.category)
  if (queried && queried.key !== activeCategory.value) {
    await categoryStore.setActiveCategory(queried.key)
  }
  await refreshList()
})

onUnmounted(() => {
  if (confirmTimeout) {
    clearTimeout(confirmTimeout)
    confirmTimeout = null
  }
})

// 不再依赖重挂载：同页切参 / 前后退导致 ?category= 变化时对齐激活学科
watch(
  () => route.query.category,
  async (category) => {
    const found = CATEGORIES.find((item) => item.key === category)
    if (found && found.key !== activeCategory.value) {
      await categoryStore.setActiveCategory(found.key)
    }
  },
)

watch([activeCategory, isUnlocked], () => {
  // 切学科后页码与二次确认态必须重置，否则会落在新数据的空页上
  currentPage.value = 1
  confirmingId.value = null
  refreshList()
})
watch(filter, () => {
  currentPage.value = 1
})

const filteredItems = computed(() => {
  let items = [...wrongItems.value]
  if (filter.value === 'most-wrong') items.sort((a, b) => b.stats.wrongCount - a.stats.wrongCount)
  if (filter.value === 'recent')
    items.sort(
      (a, b) =>
        new Date(b.stats.lastAttemptAt).getTime() - new Date(a.stats.lastAttemptAt).getTime(),
    )
  return items
})

const totalPages = computed(() => Math.ceil(filteredItems.value.length / pageSize.value))

const pagedItems = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredItems.value.slice(start, start + pageSize.value)
})

function goReview(ids: string[]) {
  router.push({
    path: '/quiz',
    query: { category: activeCategory.value, source: 'wrong', ids: ids.join(',') },
  })
}

async function clearWrong(questionId: string) {
  await clearWrongCount(questionId)
  await refreshList()
}

function handleClearWrong(questionId: string) {
  if (confirmingId.value === questionId) {
    if (confirmTimeout) clearTimeout(confirmTimeout)
    confirmTimeout = null
    confirmingId.value = null
    clearWrong(questionId)
  } else {
    confirmingId.value = questionId
    if (confirmTimeout) clearTimeout(confirmTimeout)
    confirmTimeout = setTimeout(() => {
      confirmingId.value = null
    }, 3000)
  }
}
</script>
<template>
  <div class="wrong-page">
    <header class="page-header">
      <h1>错题本</h1>
    </header>

    <Transition name="fade" mode="out-in">
      <div v-if="loading" key="loading" class="ui-empty"><PageSkeleton type="list" /></div>
      <div v-else-if="error" key="error" class="ui-empty">
        <p style="color: var(--wrong); margin-bottom: 12px">{{ error }}</p>
        <button class="btn btn-accent btn-sm" @click="refreshList">重试</button>
      </div>
      <template v-else>
        <div class="toolbar">
          <div class="ui-tabs">
            <button :class="{ active: filter === 'all' }" @click="filter = 'all'">全部</button>
            <button :class="{ active: filter === 'recent' }" @click="filter = 'recent'">
              最近
            </button>
            <button :class="{ active: filter === 'most-wrong' }" @click="filter = 'most-wrong'">
              最多错
            </button>
          </div>
          <button
            class="btn btn-accent"
            @click="goReview(filteredItems.map((i) => i.questionId))"
            :disabled="filteredItems.length === 0"
          >
            一键重刷全部错题
          </button>
        </div>

        <Transition name="fade" mode="out-in">
          <div v-if="filteredItems.length === 0" key="empty" class="ui-empty">
            暂无错题，继续保持
          </div>
          <TransitionGroup v-else key="list" name="x-list" tag="div" class="wrong-list">
            <div v-for="item in pagedItems" :key="item.questionId" class="wrong-item">
              <div class="wi-main">
                <span class="wi-id">{{ item.questionId }}</span>
                <span class="wi-stem">{{ truncate(stripMarkdown(item.stem), 50) }}</span>
                <span class="wi-group">{{ item.group }}</span>
              </div>
              <div class="wi-stats">
                <span class="badge wrong">错 {{ item.stats.wrongCount }} 次</span>
                <span class="badge rate"
                  >正确率
                  {{
                    item.stats.attemptCount
                      ? Math.round((item.stats.correctCount / item.stats.attemptCount) * 100)
                      : 0
                  }}%</span
                >
                <span class="badge level"
                  >掌握 {{ '★'.repeat(Math.min(item.stats.masteryLevel, 5))
                  }}{{ '☆'.repeat(Math.max(0, 5 - item.stats.masteryLevel)) }}</span
                >
              </div>
              <div class="wi-actions">
                <button class="btn btn-outline btn-sm" @click="goReview([item.questionId])">
                  刷这题
                </button>
                <button
                  class="btn btn-sm"
                  :class="confirmingId === item.questionId ? 'btn-confirm' : 'btn-outline'"
                  @click="handleClearWrong(item.questionId)"
                >
                  <Transition name="fade" mode="out-in">
                    <span :key="confirmingId === item.questionId ? 'confirm' : 'mark'">{{
                      confirmingId === item.questionId ? '确认' : '标记已掌握'
                    }}</span>
                  </Transition>
                </button>
              </div>
            </div>
          </TransitionGroup>
        </Transition>

        <Transition name="fade">
          <div v-if="filteredItems.length > pageSize" class="pagination">
            <button
              class="btn btn-outline btn-sm"
              :disabled="currentPage <= 1"
              @click="currentPage--"
            >
              上一页
            </button>
            <Transition name="fade" mode="out-in">
              <span :key="currentPage" class="page-info"
                >第 {{ currentPage }}/{{ totalPages }} 页</span
              >
            </Transition>
            <button
              class="btn btn-outline btn-sm"
              :disabled="currentPage >= totalPages"
              @click="currentPage++"
            >
              下一页
            </button>
          </div>
        </Transition>
      </template>
    </Transition>
  </div>
</template>
<style scoped>
.wrong-page {
  max-width: 860px;
  margin: 0 auto;
}
.page-header {
  margin-bottom: 24px;
}
h1 {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: 700;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  gap: 12px;
  flex-wrap: wrap;
}

/* 标签页与空状态走全局 .ui-tabs / .ui-empty */

.wrong-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  /* 列表过渡的离开项绝对定位，锚定在这个容器里 */
  position: relative;
}
.wrong-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  flex-wrap: wrap;
}
.wi-main {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 200px;
}
.wi-id {
  font-weight: 600;
  color: var(--accent);
  font-size: var(--text-base);
  font-family: var(--font-mono);
}
.wi-stem {
  font-size: var(--text-md);
  color: var(--text-primary);
}
.wi-group {
  font-size: var(--text-sm);
  color: var(--text-muted);
}
.wi-stats {
  display: flex;
  gap: 6px;
}
.badge {
  padding: 2px 8px;
  border: 1px solid var(--border);
  font-size: var(--text-xs);
  font-weight: 500;
}
.badge.wrong {
  border-color: color-mix(in srgb, var(--wrong) 30%, transparent);
  color: var(--wrong);
}
.badge.rate {
  border-color: color-mix(in srgb, var(--warning) 30%, transparent);
  color: var(--warning);
}
.badge.level {
  border-color: var(--border);
  color: var(--text-secondary);
}
.wi-actions {
  display: flex;
  gap: 6px;
}

/* .btn / .btn-accent / .btn-outline / .btn-sm 样式已由全局 style.css 提供 */

.btn-confirm {
  background: var(--wrong);
  color: var(--text-on-accent);
  border-color: var(--wrong);
}
.btn-confirm:hover {
  opacity: 0.85;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
  padding: 16px 0;
}
.page-info {
  font-size: var(--text-base);
  color: var(--text-secondary);
}
</style>

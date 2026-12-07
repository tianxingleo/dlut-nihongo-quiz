<script setup lang="ts">
import UiIcon from '../ui/UiIcon.vue'
import { ref, watch, toRef, onUnmounted } from 'vue'
import { searchCatalog } from '../../features/question-bank/questionCatalog'
import { useOverlay } from '../../composables/useOverlay'
import { useHiddenSite } from '../../composables/useHiddenSite'
import { useActiveCategory } from '../../stores/categoryStore'
import { getCategoryMeta } from '../../config/categories'
import { UI } from '../../constants'
import { escapeHtml } from '../../utils/html'
import { truncate } from '../../utils/text'
import { stripMarkdown } from '../../utils/renderMarkdown'
import type { Question } from '../../types/question'

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  close: []
  navigate: [questionId: string, category: Question['category']]
}>()

const keyword = ref('')
const results = ref<Awaited<ReturnType<typeof searchCatalog>>['results']>([])
const loading = ref(false)
const partial = ref(false)
const includeExplanations = ref(false)
const { isUnlocked } = useHiddenSite()
let revision = 0
const panel = ref<HTMLElement>()
const inputRef = ref<HTMLInputElement | null>(null)
const scopeAll = ref(true)
const activeCategory = useActiveCategory()
let debounceTimer: ReturnType<typeof setTimeout> | null = null

function doSearch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  const request = ++revision
  const val = keyword.value.trim()
  results.value = []
  partial.value = false
  loading.value = Boolean(val && props.visible)
  if (!loading.value) return
  debounceTimer = setTimeout(async () => {
    try {
      const data = await searchCatalog(val, {
        unlocked: isUnlocked.value,
        category: scopeAll.value ? undefined : activeCategory.value,
        includeExplanations: includeExplanations.value,
      })
      if (revision !== request) return
      results.value = data.results
      partial.value = data.partial
    } catch {
      if (revision === request) partial.value = true
    } finally {
      if (revision === request) loading.value = false
    }
  }, UI.SEARCH_DEBOUNCE_MS)
}

/* Esc 关闭、焦点陷阱与归还、背景滚动锁走统一行为；打开时优先聚焦搜索框 */
useOverlay(toRef(props, 'visible'), {
  panel,
  initialFocus: inputRef,
  onClose: () => emit('close'),
})

watch([keyword, scopeAll, includeExplanations, isUnlocked, activeCategory], doSearch)

watch(
  () => props.visible,
  (v) => {
    // 打开时的聚焦交给 useOverlay；关闭时清掉关键词，下次打开是干净的
    if (!v) {
      keyword.value = ''
      doSearch()
    }
  },
)

onUnmounted(() => {
  revision++
  if (debounceTimer) clearTimeout(debounceTimer)
})

function onBackdropClick(e: MouseEvent) {
  if ((e.target as HTMLElement).classList.contains('search-backdrop')) {
    emit('close')
  }
}

const scopeLabel = () => (scopeAll.value ? '全库' : getCategoryMeta(activeCategory.value).short)

function highlightMatch(text: string, kw: string): string {
  if (!kw.trim()) return escapeHtml(text)
  const escaped = escapeHtml(text)
  const kwEscaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return escaped.replace(new RegExp(`(${kwEscaped})`, 'gi'), '<mark>$1</mark>')
}
</script>
<template>
  <Transition name="search">
    <div v-if="visible" class="search-backdrop" @click="onBackdropClick">
      <div ref="panel" class="search-panel" role="dialog" aria-modal="true" aria-label="搜索题目">
        <div class="search-input-wrap">
          <span class="search-icon"><UiIcon name="search" :size="18" /></span>
          <input
            ref="inputRef"
            v-model="keyword"
            class="search-input"
            placeholder="搜索题目…"
            aria-label="搜索题目"
            autocomplete="off"
            spellcheck="false"
          />
          <button
            class="search-scope-btn"
            :class="{ active: scopeAll }"
            :title="
              scopeAll
                ? '当前在搜全部可见题库，点击只搜当前学科'
                : '当前只搜 ' + scopeLabel() + '，点击切到全库'
            "
            @click="scopeAll = !scopeAll"
          >
            {{ scopeAll ? '全库' : scopeLabel() }}
          </button>
          <button class="search-close-btn" aria-label="关闭搜索" @click="emit('close')">
            <UiIcon name="close" :size="12" />
          </button>
        </div>
        <label class="search-options"
          ><input v-model="includeExplanations" type="checkbox" /> 同时搜索解析</label
        >
        <TransitionGroup name="fade" tag="div" class="search-body">
          <div v-if="loading" key="loading" class="search-empty" role="status">搜索索引加载中…</div>
          <div v-if="partial" key="partial" class="search-empty" role="status">
            索引暂不可用，仅搜索已缓存内容
          </div>
          <TransitionGroup
            v-if="results.length > 0"
            key="results"
            name="x-list"
            tag="div"
            class="search-results"
            aria-label="搜索结果"
            aria-live="polite"
            aria-atomic="true"
          >
            <button
              v-for="q in results"
              type="button"
              :key="q.id"
              class="search-result-item"
              :aria-label="`${q.groupTitle}：${q.stem.slice(0, 60)}`"
              @click="emit('navigate', q.id, q.category)"
            >
              <span class="sr-id">{{ q.id }}</span>
              <span class="sr-content">
                <span class="sr-group">{{ q.groupTitle }}</span>
                <span
                  class="sr-stem"
                  v-html="highlightMatch(truncate(stripMarkdown(q.stem), 60), keyword)"
                ></span>
              </span>
            </button>
          </TransitionGroup>
          <div v-else-if="!loading && !partial && keyword.trim()" key="empty" class="search-empty">
            未找到相关题目
          </div>
          <div v-else-if="!keyword.trim()" key="hint" class="search-hint">输入关键词搜索题目</div>
        </TransitionGroup>
      </div>
    </div>
  </Transition>
</template>
<style scoped>
.search-backdrop {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  z-index: var(--z-search);
  display: flex;
  justify-content: center;
  padding-top: 80px;
}

.search-options {
  padding: 0 16px 12px;
}
.search-result-item {
  width: 100%;
  text-align: left;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 0;
}
.search-panel {
  width: 100%;
  max-width: 560px;
  max-height: 70vh;
  background: var(--bg-card);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-float);
  align-self: flex-start;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
}

.search-icon {
  font-size: var(--text-xl);
  color: var(--text-muted);
  flex-shrink: 0;
  line-height: 1;
}

.search-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: var(--text-lg);
  color: var(--text-primary);
  font-family: var(--font-body);
  outline: none;
}

.search-input::placeholder {
  color: var(--text-muted);
}

/* 输入框去掉了默认轮廓，键盘焦点改用朱红下划线标示 */
.search-input:focus-visible {
  outline: none;
  box-shadow: inset 0 -2px 0 var(--accent);
}

/* 浮层进出：遮罩淡入淡出，面板从上方落下 */
.search-enter-active {
  transition: opacity var(--dur-base) var(--ease-ink);
}
.search-leave-active {
  transition: opacity var(--dur-fast) var(--ease-ink);
}
.search-enter-from,
.search-leave-to {
  opacity: 0;
}
.search-enter-active .search-panel {
  transition:
    opacity var(--dur-slow) var(--ease-page),
    transform var(--dur-slow) var(--ease-page);
}
.search-leave-active .search-panel {
  transition:
    opacity var(--dur-fast) var(--ease-ink),
    transform var(--dur-fast) var(--ease-ink);
}
.search-enter-from .search-panel,
.search-leave-to .search-panel {
  opacity: 0;
  transform: translateY(-14px);
}

.search-close-btn {
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: var(--text-md);
  padding: 4px;
  cursor: pointer;
  flex-shrink: 0;
  line-height: 1;
}

.search-close-btn:hover {
  color: var(--text-primary);
}

.search-scope-btn {
  background: var(--bg-hover);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: var(--text-sm);
  font-family: var(--font-body);
  padding: 4px 10px;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background 0.18s var(--ease-ink),
    color 0.18s var(--ease-ink),
    border-color 0.18s var(--ease-ink);
  min-width: 56px;
}

.search-scope-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.search-scope-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--text-on-accent);
}

.search-body {
  flex: 1;
  overflow-y: auto;
  min-height: 80px;
}

.search-results {
  display: flex;
  flex-direction: column;
  /* 列表离开项绝对定位，锚定在这个容器里 */
  position: relative;
}

.search-result-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid var(--bg-hover);
  transition: background 0.1s var(--ease-ink);
}

.search-result-item:hover {
  background: var(--bg-hover);
}

.search-result-item:last-child {
  border-bottom: none;
}

.sr-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--accent);
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: 80px;
}

.sr-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.sr-group {
  font-size: var(--text-xs);
  color: var(--text-muted);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.sr-stem {
  font-size: var(--text-md);
  color: var(--text-primary);
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sr-stem :deep(mark) {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  color: var(--accent);
  padding: 0 1px;
}

.search-empty,
.search-hint {
  text-align: center;
  padding: 48px 20px;
  color: var(--text-muted);
  font-size: var(--text-md);
}
</style>

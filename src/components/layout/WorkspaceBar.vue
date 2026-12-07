<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ENTRIES } from '../../config/entries'
import type { EntryMeta, EntryNote } from '../../config/entries'
import { STAGES } from '../../config/stages'
import type { Category } from '../../types/question'

/** 工作台 Tab 的键：概览 / 刷题 / 错题 / 收藏 / 笔记 / 统计 */
export type WorkspaceTabKey = 'overview' | 'quiz' | 'wrong' | 'bookmarks' | 'notes' | 'stats'

const props = defineProps<{
  /** 当前课程 */
  entry: EntryMeta
  /** 当前上下文试卷（Tab 跳转的目标试卷） */
  category: Category
  /** 面包屑里的阶段名（如「大二」） */
  stageName: string
  /** 面包屑第三段的试卷短名；单题库课程不传 */
  paperLabel?: string
  /** 当前命中的 Tab；课程页、历史页等不命中任何 Tab 时传空串 */
  activeTab: WorkspaceTabKey | ''
  /** 本课程可见的笔记（决定「笔记」Tab 是否可用） */
  notes: EntryNote[]
}>()

const emit = defineEmits<{
  (e: 'switch-course', entryKey: string): void
}>()

/** 快速切换器的选项：按阶段分组，组内按课程清单顺序 */
const courseGroups = computed(() =>
  STAGES.map((stage) => ({
    ...stage,
    courses: ENTRIES.filter((entry) => entry.stage === stage.key),
  })).filter((group) => group.courses.length > 0),
)

const tabs: { key: WorkspaceTabKey; label: string }[] = [
  { key: 'overview', label: '概览' },
  { key: 'quiz', label: '刷题' },
  { key: 'wrong', label: '错题' },
  { key: 'bookmarks', label: '收藏' },
  { key: 'notes', label: '笔记' },
  { key: 'stats', label: '统计' },
]

/** 没有笔记的课程：笔记 Tab 置灰而不是藏起来，Tab 顺序保持稳定 */
function isTabDisabled(tab: WorkspaceTabKey): boolean {
  return tab === 'notes' && props.notes.length === 0
}

/**
 * Tab 的直达地址：各目标页都会从 ?category 对齐激活学科，
 * 所以这里用真链接即可，不用先切 store 再跳转。
 */
function tabTarget(tab: WorkspaceTabKey): string | { path: string; query: { category: Category } } {
  if (tab === 'notes') {
    return props.notes.length === 1 ? props.notes[0].route : `/course/${props.entry.key}`
  }
  const path =
    tab === 'overview'
      ? '/home'
      : tab === 'quiz'
        ? '/quiz'
        : tab === 'wrong'
          ? '/wrong'
          : tab === 'bookmarks'
            ? '/bookmarks'
            : '/analysis'
  return { path, query: { category: props.category } }
}

function onSwitchCourse(event: Event) {
  const key = (event.target as HTMLSelectElement).value
  if (key && key !== props.entry.key)
    emit('switch-course', key)
    // 切走之后把选择框弹回当前课程，避免框里停留的不是实际上下文
  ;(event.target as HTMLSelectElement).value = props.entry.key
}
</script>

<template>
  <div class="workspace-bar">
    <div class="workspace-top">
      <TransitionGroup name="fade" tag="nav" class="workspace-crumbs" aria-label="课程面包屑">
        <RouterLink key="home" class="crumb-link" to="/">课程广场</RouterLink>
        <span key="sep1" class="crumb-sep" aria-hidden="true">/</span>
        <span :key="`stage-${stageName}`" class="crumb-stage">{{ stageName }}</span>
        <span key="sep2" class="crumb-sep" aria-hidden="true">/</span>
        <RouterLink
          :key="`course-${entry.key}`"
          class="crumb-link crumb-course"
          :to="`/course/${entry.key}`"
        >
          {{ entry.name }}
        </RouterLink>
        <span v-if="paperLabel" key="sep3" class="crumb-sep" aria-hidden="true">/</span>
        <span
          v-if="paperLabel"
          :key="`paper-${paperLabel}`"
          class="crumb-paper"
          aria-current="page"
          >{{ paperLabel }}</span
        >
      </TransitionGroup>
      <label class="workspace-switcher">
        <span class="switcher-label">切换课程</span>
        <select
          class="switcher-select"
          :value="entry.key"
          aria-label="快速切换课程"
          @change="onSwitchCourse"
        >
          <optgroup v-for="group in courseGroups" :key="group.key" :label="group.name">
            <option v-for="course in group.courses" :key="course.key" :value="course.key">
              {{ course.name }}
            </option>
          </optgroup>
        </select>
      </label>
    </div>
    <nav class="workspace-tabs" aria-label="学科工作台">
      <template v-for="tab in tabs" :key="tab.key">
        <span
          v-if="isTabDisabled(tab.key)"
          class="workspace-tab"
          aria-disabled="true"
          title="本课程暂无笔记"
        >
          {{ tab.label }}
        </span>
        <RouterLink
          v-else
          class="workspace-tab"
          :class="{ active: tab.key === activeTab }"
          :to="tabTarget(tab.key)"
          :aria-current="tab.key === activeTab ? 'page' : undefined"
        >
          {{ tab.label }}
        </RouterLink>
      </template>
    </nav>
  </div>
</template>

<style scoped>
.workspace-bar {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 44px;
  z-index: var(--z-bar);
}

.workspace-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  max-width: var(--container);
  margin: 0 auto;
  padding: 8px 24px 0;
}

.workspace-crumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: wrap;
  font-size: var(--text-base);
  line-height: 1.6;
}

.crumb-link {
  color: var(--text-secondary);
  text-decoration: none;
  white-space: nowrap;
}

.crumb-link:hover {
  color: var(--accent);
}

.crumb-course {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--text-md);
  color: var(--text-primary);
}

.crumb-sep {
  color: var(--border);
  user-select: none;
}

.crumb-stage {
  color: var(--text-muted);
  white-space: nowrap;
}

.crumb-paper {
  color: var(--accent);
  font-weight: 500;
  overflow-wrap: anywhere;
}

.workspace-switcher {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.switcher-label {
  font-size: var(--text-sm);
  color: var(--text-muted);
  white-space: nowrap;
}

.switcher-select {
  max-width: min(280px, 52vw);
  padding: 4px 8px;
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--text-primary);
  background: var(--bg-card);
  border: 1px solid var(--border);
  cursor: pointer;
}

.switcher-select:hover {
  border-color: var(--accent);
}

.workspace-tabs {
  display: flex;
  gap: 2px;
  max-width: var(--container);
  margin: 0 auto;
  padding: 2px 24px 0;
  overflow-x: auto;
}

.workspace-tab {
  padding: 8px 12px 10px;
  font-family: inherit;
  font-size: var(--text-md);
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  text-decoration: none;
  transition:
    color 0.18s var(--ease-ink),
    border-color 0.22s var(--ease-brush);
}

.workspace-tab:hover:not([aria-disabled='true']) {
  color: var(--text-primary);
  border-bottom-color: var(--border);
}

.workspace-tab.active {
  color: var(--accent);
  font-weight: 500;
  border-bottom-color: var(--accent);
}

.workspace-tab[aria-disabled='true'] {
  color: var(--text-muted);
  opacity: 0.55;
  cursor: not-allowed;
}

@media (max-width: 640px) {
  .workspace-top {
    padding: 8px 12px 0;
  }

  .workspace-tabs {
    padding: 2px 12px 0;
  }

  .switcher-label {
    display: none;
  }

  /* 窄屏压缩：切换器收进抽屉课程树，面包屑只留课程（+试卷），
     把首屏让给题单（课程页第一张题单卡必须在首屏内）。 */
  .workspace-switcher {
    display: none;
  }

  .workspace-crumbs > .crumb-link:first-child,
  .workspace-crumbs > .crumb-sep,
  .workspace-crumbs > .crumb-stage {
    display: none;
  }

  .workspace-crumbs > .crumb-paper::before {
    content: '/';
    margin-right: 6px;
    color: var(--border);
  }

  .workspace-tab {
    padding: 6px 10px 8px;
  }
}
</style>

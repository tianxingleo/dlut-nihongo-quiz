<script setup lang="ts">
import { computed } from 'vue'
import type { StudyProfile } from '../../types/study'

const props = defineProps<{ profile: StudyProfile | null }>()

const emit = defineEmits<{ (e: 'edit'): void }>()

const initial = computed(() => (props.profile?.nickname || '学').slice(0, 1))
const meta = computed(() => {
  const parts = [props.profile?.grade, props.profile?.major].filter(Boolean)
  const suffix = parts.length ? parts.join(' · ') : '学习档案 · 仅个人可见'
  return props.profile?.grade || props.profile?.major
    ? `${suffix} · 仅个人可见`
    : '学习档案 · 仅个人可见'
})
</script>
<template>
  <section class="ui-card profile-layout">
    <div class="avatar" :data-avatar="profile?.avatar || 'ink-1'" aria-hidden="true">
      {{ initial }}
    </div>
    <div class="profile-body">
      <h1 class="nickname">{{ profile?.nickname || 'DLUTer' }}</h1>
      <p class="meta">{{ meta }}</p>
      <p class="slogan">每一次练习，都在积累进步。</p>
    </div>
    <button class="btn btn-ghost btn-sm" @click="emit('edit')">编辑档案</button>
  </section>
</template>
<style scoped>
/* 容器走全局 .ui-card，这里只留横向布局 */
.profile-layout {
  display: flex;
  gap: 16px;
  align-items: center;
}
.avatar {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: var(--text-stat);
  color: var(--text-on-image);
  background: var(--accent);
  flex-shrink: 0;
}
.avatar[data-avatar='ink-2'] {
  background: var(--correct);
}
.avatar[data-avatar='ink-3'] {
  background: var(--text-primary);
}
.avatar[data-avatar='ink-4'] {
  background: var(--warning);
}
.profile-body {
  flex: 1;
  min-width: 0;
}
.nickname {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  margin: 0;
}
.meta {
  color: var(--text-secondary);
  font-size: var(--text-base);
  margin: 4px 0;
}
.slogan {
  color: var(--text-muted);
  font-size: var(--text-base);
  margin: 0;
}
</style>

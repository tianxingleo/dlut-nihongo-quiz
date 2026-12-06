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
  <section class="profile-card">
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
.profile-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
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
  font-size: 24px;
  color: #fff;
  background: linear-gradient(135deg, #a3382b, #d4836e);
  flex-shrink: 0;
}
.avatar[data-avatar='ink-2'] {
  background: linear-gradient(135deg, #2d6a4f, #74c69d);
}
.avatar[data-avatar='ink-3'] {
  background: linear-gradient(135deg, #34495e, #7fb3d5);
}
.avatar[data-avatar='ink-4'] {
  background: linear-gradient(135deg, #7d5a29, #d4a020);
}
.profile-body {
  flex: 1;
  min-width: 0;
}
.nickname {
  font-family: var(--font-display);
  font-size: 22px;
  margin: 0;
}
.meta {
  color: var(--text-secondary);
  font-size: 13px;
  margin: 4px 0;
}
.slogan {
  color: var(--text-muted);
  font-size: 13px;
  margin: 0;
}
@media (max-width: 480px) {
  .profile-card {
    padding: 16px;
  }
}
</style>

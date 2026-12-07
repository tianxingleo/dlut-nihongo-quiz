<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import MarkdownNotesPage from '../components/notes/MarkdownNotesPage.vue'
import NotFoundPage from './NotFoundPage.vue'
import { getNoteConfig } from '../config/notes'

const route = useRoute()

const slug = computed(() => String(route.params.slug ?? ''))
const config = computed(() => getNoteConfig(slug.value))
const source = ref<string | null>(null)

// 仅日语类笔记（lang === 'ja'）启用假名注音开关与注音逻辑
const isJapanese = computed(() => config.value?.lang === 'ja')

// 按 slug 按需加载正文；slug 变化时重新加载并用 key 强制重渲染
// （MarkdownNotesPage 只在挂载时渲染一次 source）
watch(
  slug,
  async (value, _oldValue, onCleanup) => {
    let cancelled = false
    onCleanup(() => {
      cancelled = true
    })
    source.value = null
    const note = getNoteConfig(value)
    if (!note) return
    const text = await note.load()
    if (!cancelled) source.value = text
  },
  { immediate: true },
)
</script>
<template>
  <MarkdownNotesPage
    v-if="config && source !== null"
    :key="slug"
    :title="config.title"
    :chip="config.chip ?? ''"
    :source="source"
    :enable-katex="config.enableKatex ?? false"
    :footer-note="config.footerNote ?? ''"
    :enable-furigana="isJapanese"
  />
  <div v-else-if="config" class="notes-loading">笔记加载中…</div>
  <NotFoundPage v-else />
</template>
<style scoped>
.notes-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  color: var(--text-secondary);
  font-size: var(--text-md);
}
</style>

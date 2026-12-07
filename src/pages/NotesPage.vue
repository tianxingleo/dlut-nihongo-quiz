<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import MarkdownNotesPage from '../components/notes/MarkdownNotesPage.vue'
import NotFoundPage from './NotFoundPage.vue'
import PageSkeleton from '../components/ui/PageSkeleton.vue'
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
  <Transition name="fade" mode="out-in">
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
    <div v-else-if="config" key="loading" class="notes-loading">
      <PageSkeleton type="list" />
    </div>
    <NotFoundPage v-else key="missing" />
  </Transition>
</template>
<style scoped>
.notes-loading {
  min-height: 40vh;
  padding: 16px 0;
}
</style>

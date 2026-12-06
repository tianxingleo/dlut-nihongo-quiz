import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getSetting, setSetting } from '../db/database'
import { STORAGE_KEYS } from '../constants/index'
import type { Category } from '../types/question'

/**
 * 学科上下文：当前激活的试卷（跨页共享）与子题库选择（页内选择）。
 * 原来的裸模块 ref 已收敛到这里；旧的 categoryStore.ts 只保留兼容导出。
 */

// 旧值 word/grammar 在 v0.4 合并到 japanese2 后已废弃，自动迁移到 japanese2。
function migrateLegacy(value: string | undefined): Category {
  if (value === 'word' || value === 'grammar') return 'japanese2'
  return (value as Category) || 'japanese2'
}

export const useCategoryStore = defineStore('category', () => {
  const activeCategory = ref<Category>('japanese2')
  const activeSubBankKey = ref<string | null>(null)
  let loadPromise: Promise<Category> | null = null

  async function loadActiveCategory(): Promise<Category> {
    // 用 promise 缓存防止并发调用时重复读取 IndexedDB
    if (!loadPromise) {
      loadPromise = (async () => {
        const stored = await getSetting(STORAGE_KEYS.ACTIVE_CATEGORY, 'japanese2' as Category)
        activeCategory.value = migrateLegacy(stored)
        return activeCategory.value
      })()
    }
    return loadPromise
  }

  async function setActiveCategory(cat: Category): Promise<void> {
    activeCategory.value = cat
    activeSubBankKey.value = null
    await setSetting(STORAGE_KEYS.ACTIVE_CATEGORY, cat)
  }

  function setActiveSubBankKey(key: string | null): void {
    activeSubBankKey.value = key
  }

  return {
    activeCategory,
    activeSubBankKey,
    loadActiveCategory,
    setActiveCategory,
    setActiveSubBankKey,
  }
})

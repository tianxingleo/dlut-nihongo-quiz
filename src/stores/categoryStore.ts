import { storeToRefs } from 'pinia'
import type { Ref } from 'vue'
import { useCategoryStore } from './category'
import type { Category } from '../types/question'

/**
 * 兼容层：状态本体已收敛到 pinia（见 ./category.ts 的 useCategoryStore），
 * 这里保留旧的函数式导出，保证既有调用方（尤其是不在本轮改造范围内的文件）无需改动。
 * 新代码请直接使用 useCategoryStore。
 */

export async function loadActiveCategory(): Promise<Category> {
  return useCategoryStore().loadActiveCategory()
}

export async function setActiveCategory(cat: Category): Promise<void> {
  return useCategoryStore().setActiveCategory(cat)
}

export function getActiveCategory(): Category {
  return useCategoryStore().activeCategory
}

export function useActiveCategory(): Ref<Category> {
  return storeToRefs(useCategoryStore()).activeCategory
}

export function getActiveSubBankKey(): string | null {
  return useCategoryStore().activeSubBankKey
}

export function setActiveSubBankKey(key: string | null): void {
  useCategoryStore().setActiveSubBankKey(key)
}

export function useActiveSubBankKey(): Ref<string | null> {
  return storeToRefs(useCategoryStore()).activeSubBankKey
}

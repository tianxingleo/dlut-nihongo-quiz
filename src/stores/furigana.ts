import { defineStore } from 'pinia'
import { ref } from 'vue'
import { initFurigana, addFurigana } from '../utils/furigana'
import { getSetting, setSetting } from '../db/database'
import { STORAGE_KEYS } from '../constants'

/**
 * 日语假名注音：行为与原来的裸模块 useFurigana 完全一致，状态收敛到 pinia。
 */
export const useFuriganaStore = defineStore('furigana', () => {
  const furiganaEnabled = ref(false)
  const isLoading = ref(false)
  const isReady = ref(false)
  const error = ref<string | null>(null)

  /** 旧版 localStorage 键：仅用于一次性迁移，读到就搬入 IndexedDB 并清除 */
  const LEGACY_LOCAL_STORAGE_KEY = 'furigana-enabled'

  // 状态恢复只做一次（异步，用 Promise 去重并发调用）
  let restorePromise: Promise<void> | null = null

  /**
   * 恢复注音开关状态：优先做旧 localStorage 值的一次性迁移，
   * 无旧值则从 IndexedDB（db.settings）读取。
   */
  function restoreState(): Promise<void> {
    if (restorePromise) return restorePromise
    restorePromise = (async () => {
      // 一次性迁移：旧键有值就搬过去，然后清掉旧键
      try {
        const legacy = localStorage.getItem(LEGACY_LOCAL_STORAGE_KEY)
        if (legacy !== null) {
          const enabled = legacy === 'true'
          furiganaEnabled.value = enabled
          try {
            await setSetting(STORAGE_KEYS.FURIGANA_ENABLED, enabled)
          } catch {
            console.warn('注音状态迁移写入失败，将使用内存中的值')
          }
          localStorage.removeItem(LEGACY_LOCAL_STORAGE_KEY)
          return
        }
      } catch {
        console.warn('localStorage 不可用，跳过旧注音状态迁移')
      }
      // 常规路径：从 IndexedDB 读取
      try {
        furiganaEnabled.value = await getSetting(STORAGE_KEYS.FURIGANA_ENABLED, false)
      } catch {
        console.warn('注音状态读取失败，已使用默认值')
        furiganaEnabled.value = false
      }
    })()
    return restorePromise
  }

  /** 保存状态到 IndexedDB（db.settings） */
  async function saveState(enabled: boolean): Promise<void> {
    try {
      await setSetting(STORAGE_KEYS.FURIGANA_ENABLED, enabled)
    } catch {
      console.warn('注音状态无法持久化到本地数据库')
    }
  }

  /** 预加载 kuroshiro 字典 */
  async function preload() {
    if (isReady.value) return
    if (isLoading.value) return

    isLoading.value = true
    error.value = null

    try {
      await initFurigana()
      isReady.value = true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load furigana'
      console.error('Failed to preload furigana:', err)
    } finally {
      isLoading.value = false
    }
  }

  /** 切换注音开关 */
  async function toggle() {
    // 如果要启用注音但尚未加载字典，先加载
    if (!furiganaEnabled.value && !isReady.value) {
      await preload()
    }

    furiganaEnabled.value = !furiganaEnabled.value
    await saveState(furiganaEnabled.value)
  }

  /**
   * 为 HTML 添加注音
   * @param html 原始 HTML 字符串
   * @returns 添加注音后的 HTML，如果注音未启用则返回原始 HTML
   */
  async function processHtml(html: string): Promise<string> {
    if (!furiganaEnabled.value) {
      return html
    }

    if (!isReady.value) {
      await preload()
    }

    if (!isReady.value) {
      // 加载失败，返回原始 HTML
      return html
    }

    return addFurigana(html)
  }

  /** 启用注音 */
  async function enable() {
    if (furiganaEnabled.value) return

    if (!isReady.value) {
      await preload()
    }

    furiganaEnabled.value = true
    await saveState(true)
  }

  /** 禁用注音 */
  function disable() {
    furiganaEnabled.value = false
    // 保持同步签名，后台持久化
    void saveState(false)
  }

  return {
    furiganaEnabled,
    isLoading,
    isReady,
    error,
    restoreState,
    preload,
    toggle,
    processHtml,
    enable,
    disable,
  }
})

/**
 * 云端同步的组合式入口：把服务层状态镜像为响应式数据，供设置页使用。
 *
 * 模块级单例：多次调用共享同一份状态；首次调用时惰性初始化服务。
 */
import { computed, reactive, readonly } from 'vue'
import type { SyncResult, SyncResultStatus } from '../services/sync/syncService'
import {
  checkRemoteOnStartup,
  connect,
  disconnect,
  finishRound,
  getSyncStateSnapshot,
  initSync,
  markLocalChanged,
  resumeWithPassword,
  setAutoSync,
  subscribeSyncState,
  syncNow,
} from '../services/sync/syncService'
import type { ConnectOptions } from '../services/sync/syncService'
import type { SyncStateSnapshot } from '../types/sync'

const snapshot = reactive<SyncStateSnapshot>(getSyncStateSnapshot())
let subscribed = false

function ensureInitialized(): void {
  if (!subscribed) {
    subscribed = true
    subscribeSyncState((next) => {
      Object.assign(snapshot, next)
    })
  }
  initSync()
}

export type SyncActionStatus = SyncResultStatus

export function useSync() {
  ensureInitialized()

  const connected = computed(() => snapshot.connected)
  const syncing = computed(() => snapshot.syncing)
  const pendingCount = computed(() => snapshot.pendingCount)
  const lastSyncAt = computed(() => snapshot.lastSyncAt)
  const lastError = computed(() => snapshot.lastError)
  const deviceId = computed(() => snapshot.deviceId)
  const deviceName = computed(() => snapshot.deviceName)
  const gistId = computed(() => snapshot.gistId)
  const autoSync = computed(() => snapshot.autoSync)
  const recordCounts = computed(() => snapshot.recordCounts)
  const needsPassword = computed(() => snapshot.needsPassword)

  /** 上次同步时间的本地化展示，无记录时返回 null */
  const lastSyncText = computed(() => {
    if (!snapshot.lastSyncAt) return null
    const date = new Date(snapshot.lastSyncAt)
    if (Number.isNaN(date.getTime())) return snapshot.lastSyncAt
    return date.toLocaleString('zh-CN', { hour12: false })
  })

  async function connectAndSync(options: ConnectOptions): Promise<SyncResult> {
    try {
      await connect(options)
      return { status: 'ok', uploaded: false, downloadedDevices: 0 }
    } catch (e) {
      return {
        status: 'error',
        uploaded: false,
        downloadedDevices: 0,
        message: e instanceof Error ? e.message : '连接失败',
      }
    }
  }

  return {
    state: readonly(snapshot),
    connected,
    syncing,
    pendingCount,
    lastSyncAt,
    lastSyncText,
    lastError,
    deviceId,
    deviceName,
    gistId,
    autoSync,
    recordCounts,
    needsPassword,
    connectAndSync,
    disconnect,
    resumeWithPassword,
    refreshNow: (reason = 'manual') => syncNow({ reason }),
    setAutoSync,
    markLocalChanged,
    finishRound,
    checkRemoteOnStartup,
  }
}

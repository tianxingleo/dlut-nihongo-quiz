/**
 * 跨设备同步（GitHub Gist 方案）的共享类型。
 *
 * 第一阶段只定接口与纯逻辑，不依赖 Dexie；
 * 数据库读写由第二阶段的适配器实现接入。
 */
import type { Attempt, QuestionStats, Session, TagStats } from './question'

/** 同步载荷版本号：写入与合并双方共同识别，不一致时拒绝合并 */
export const SYNC_PAYLOAD_VERSION = 1

/** 同步专用 gist 的描述，老用户靠它找回 gist（取最新一条） */
export const SYNC_GIST_DESCRIPTION = 'DLUT Quiz Sync'

/** 清单文件名：gist 内唯一共享文件，记录各设备文件的版本 */
export const SYNC_MANIFEST_FILENAME = 'manifest.json'

/** 单设备数据文件名：每设备独占一个文件，避免两设备同时写同一文件互相覆盖 */
export function syncDeviceFilename(deviceId: string): string {
  return `device-${deviceId}.json`
}

/**
 * 分片文件名：加密信封超过阈值时按 ASCII 切片存多个文件。
 * 密文本身是 base64，逐字符切分即按字节切分，重组后整体解密一次。
 */
export function syncDevicePartFilename(deviceId: string, index: number): string {
  return `device-${deviceId}.part${index}.json`
}

/** 设置表内同步内部键的前缀：脏标记等，不参与同步与备份 */
export const SYNC_INTERNAL_KEY_PREFIX = 'sync.'

/** 答题记录的同步形态：uuid 与 updatedAt 由数据库 v4 迁移保证，合并时仍兼容缺失 */
export type SyncAttempt = Attempt

/**
 * 每题统计的同步形态。
 * deleted 为墓碑标记，用于把"重置/删除"传播到其他设备；
 * 本机墓碑存在独立的墓碑表中，导出时合成为这种形态参与合并。
 */
export interface SyncQuestionStats extends QuestionStats {
  deleted?: boolean
}

/** 标签统计的同步形态，墓碑语义同上 */
export interface SyncTagStats extends TagStats {
  deleted?: boolean
}

/** 会话的同步形态：uuid 与 updatedAt 由数据库 v4 迁移保证 */
export type SyncSession = Session

/** 设置项的同步形态：value 沿用设置表的 JSON 字符串格式 */
export interface SyncSettingEntry {
  key: string
  value: string
  updatedAt?: string
}

/** 本机设备信息，随每次上传写入载荷与清单 */
export interface DeviceInfo {
  /** 稳定设备标识，断开重连后保持不变，避免云端留下孤儿文件 */
  id: string
  name: string
  createdAt: string
  lastSyncAt?: string
}

/** 单个设备上传到 gist 的完整载荷（加密前形态） */
export interface DevicePayload {
  version: number
  device: DeviceInfo
  exportedAt: string
  attempts: SyncAttempt[]
  questionStats: SyncQuestionStats[]
  tagStats: SyncTagStats[]
  sessions: SyncSession[]
  settings: SyncSettingEntry[]
}

/** 多设备合并结果：纯数据，由适配器负责落库 */
export interface MergedSyncData {
  attempts: SyncAttempt[]
  questionStats: SyncQuestionStats[]
  tagStats: SyncTagStats[]
  sessions: SyncSession[]
  settings: SyncSettingEntry[]
}

/** 清单中单个设备的版本条目 */
export interface ManifestDeviceEntry {
  deviceId: string
  deviceName?: string
  fileName: string
  /** 该设备文件最近一次上传时间，用于判断云端是否有新数据 */
  updatedAt: string
  recordCount?: number
  /** 分片数：缺失或 1 表示单文件，大于 1 时按分片文件名读取 */
  parts?: number
}

/** gist 内 manifest.json 的内容：明文，只含版本元数据，不含学习数据 */
export interface SyncManifest {
  version: number
  devices: Record<string, ManifestDeviceEntry>
}

/** 各表记录数，用于设置页展示 */
export interface SyncRecordCounts {
  attempts: number
  questions: number
  tags: number
  sessions: number
}

/** 落库结果统计 */
export interface SyncImportResult {
  attemptsAdded: number
  statsUpdated: number
  tagsUpdated: number
  sessionsAdded: number
  settingsUpdated: number
}

/**
 * 允许同步的设置键白名单：只含展示偏好与个人学习偏好。
 * 注意 aiConfig（含接口密钥）与任何凭据类键一律不在此列。
 */
export const SYNC_SETTINGS_WHITELIST: readonly string[] = [
  'darkMode',
  'dailyGoal',
  'furiganaEnabled',
  'activeCategory',
  'studyProfile',
  'myCourses',
  'studyPreferences',
]

/** 显式禁同步的设置键：即使未来被误加入白名单也要拦截 */
export const SYNC_SETTINGS_BLOCKLIST: readonly string[] = ['aiConfig']

/** 凭据类键的兜底匹配：命中则拒绝同步，防止密钥泄露到云端 */
export const SYNC_SETTINGS_FORBIDDEN_PATTERN =
  /(token|apikey|api[_-]?key|secret|password|credential)/i

/** 同步错误码：网络/鉴权/限流/解密等统一收敛到这里，转成中文友好文案 */
export type SyncErrorCode =
  | 'auth'
  | 'forbidden'
  | 'not-found'
  | 'rate-limited'
  | 'network'
  | 'decrypt-failed'
  | 'invalid-payload'
  | 'payload-too-large'
  | 'store-missing'
  | 'aborted'
  | 'unknown'

export class SyncError extends Error {
  readonly code: SyncErrorCode
  /** 限流时建议等待的毫秒数（按服务端返回的重置时间折算） */
  readonly retryAfterMs?: number

  constructor(code: SyncErrorCode, message: string, retryAfterMs?: number) {
    super(message)
    this.name = 'SyncError'
    this.code = code
    this.retryAfterMs = retryAfterMs
  }
}

/** 同步状态快照：服务层维护，组合式函数镜像为响应式数据 */
export interface SyncStateSnapshot {
  connected: boolean
  syncing: boolean
  pendingCount: number
  lastSyncAt: string | null
  lastError: string | null
  deviceId: string | null
  deviceName: string | null
  gistId: string | null
  autoSync: boolean
  recordCounts: SyncRecordCounts | null
  /** 已连接但缺少解密密码（刷新页面后常见），需用户重新输入 */
  needsPassword: boolean
}

export function createInitialSyncState(): SyncStateSnapshot {
  return {
    connected: false,
    syncing: false,
    pendingCount: 0,
    lastSyncAt: null,
    lastError: null,
    deviceId: null,
    deviceName: null,
    gistId: null,
    autoSync: true,
    recordCounts: null,
    needsPassword: false,
  }
}

/**
 * 本地存储适配器：同步服务与数据库之间的唯一胶水。
 *
 * 第一阶段只定接口，不提供 Dexie 实现（第二阶段随 uuid/updatedAt 迁移一起落地）；
 * 服务层在适配器缺失时退化为"只传云端文件、不读写本地库"，不断连、不报错打断用户。
 */
export interface SyncStoreAdapter {
  /** 实现名称，便于日志与排查，如 dexie-v1 */
  readonly name: string
  /** 导出本地全量数据（加密前形态） */
  exportPayload(device: DeviceInfo): Promise<DevicePayload>
  /** 把合并结果落库，返回各表变更统计 */
  importPayload(merged: MergedSyncData): Promise<SyncImportResult>
  /** 本地是否有未同步的变更 */
  isDirty(): Promise<boolean>
  /** 标记本地已变更，等待批量同步 */
  markDirty(reason?: string): Promise<void>
  /** 一次同步成功后清除脏标记 */
  clearDirty(): Promise<void>
  /** 待同步条数估计（脏标记存在时返回近似值，用于状态展示） */
  getPendingCount(): Promise<number>
  /** 各表记录数，用于设置页展示 */
  getRecordCounts(): Promise<SyncRecordCounts>
}

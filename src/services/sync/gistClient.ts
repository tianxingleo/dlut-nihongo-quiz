/**
 * GitHub Gist 接口封装：建 gist / 读 gist / 改 gist / 列出自己的 gist。
 *
 * 约束说明：
 * - 所有请求一律 cache: no-store，绝不让浏览器或中间层缓存带鉴权请求。
 *   站内 Service Worker（public/sw.js）只处理同站 GET 请求，api.github.com 的
 *   跨域请求根本不会被拦截；raw 文件回退同样走跨域直连，无需改动 sw.js。
 * - 单文件超 1MB 时接口返回 truncated 标记，此时经 raw_url 读取完整内容。
 */
import { SyncError } from '../../types/sync'

export const GITHUB_API_BASE = 'https://api.github.com'
const API_VERSION = '2022-11-28'

export interface GistFileInput {
  content: string
}

export interface GistFile {
  filename: string
  content?: string
  truncated?: boolean
  raw_url?: string
}

export interface GistResponse {
  id: string
  description: string | null
  files: Record<string, GistFile>
  updated_at: string
}

export interface GistListItem {
  id: string
  description: string | null
  updated_at: string
}

function authHeaders(token: string): Record<string, string> {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': API_VERSION,
  }
}

/** 从限流响应头折算建议等待毫秒数 */
function retryAfterMsOf(res: Response): number | undefined {
  const reset = res.headers.get('x-ratelimit-reset')
  if (reset) {
    const waitMs = Number(reset) * 1000 - Date.now()
    if (Number.isFinite(waitMs) && waitMs > 0) return waitMs
  }
  const retryAfter = res.headers.get('retry-after')
  if (retryAfter) {
    const seconds = Number(retryAfter)
    if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000
  }
  return undefined
}

function isRateLimited(res: Response): boolean {
  if (res.status === 429) return true
  return res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0'
}

async function toSyncError(res: Response, action: string): Promise<SyncError> {
  if (isRateLimited(res)) {
    return new SyncError(
      'rate-limited',
      'GitHub 接口限流，稍后会自动重试，本次已保留本地数据',
      retryAfterMsOf(res),
    )
  }
  switch (res.status) {
    case 401:
      return new SyncError('auth', 'Token 无效或已过期，请在设置页重新填写后连接')
    case 403:
      return new SyncError('forbidden', 'Token 权限不足，需要勾选 gist 权限后重新生成')
    case 404:
      return new SyncError('not-found', '找不到该同步记录，可能已被删除，可断开后重新连接')
    case 422:
      return new SyncError('invalid-payload', '同步数据被服务端拒绝，请重试或重新连接')
    default:
      return new SyncError('unknown', `同步${action}失败（${res.status}），本地数据不受影响`)
  }
}

async function gistFetch(url: string, init: RequestInit, action: string): Promise<Response> {
  let res: Response
  try {
    res = await fetch(url, { ...init, cache: 'no-store' })
  } catch {
    throw new SyncError('network', '连不上 GitHub，已保留本地数据，网络恢复后会自动重试')
  }
  if (!res.ok) {
    throw await toSyncError(res, action)
  }
  return res
}

/** 首次使用：新建私有 gist。注意 public 必须为 false。 */
export async function createSyncGist(
  token: string,
  description: string,
  files: Record<string, GistFileInput>,
): Promise<GistResponse> {
  const res = await gistFetch(
    `${GITHUB_API_BASE}/gists`,
    {
      method: 'POST',
      headers: { ...authHeaders(token), 'Content-Type': 'application/json' },
      body: JSON.stringify({ description, public: false, files }),
    },
    '创建云端记录',
  )
  return (await res.json()) as GistResponse
}

/** 读取 gist 全量文件：truncated 文件自动经 raw_url 取回完整内容 */
export async function getGist(token: string, gistId: string): Promise<GistResponse> {
  const res = await gistFetch(
    `${GITHUB_API_BASE}/gists/${gistId}`,
    { method: 'GET', headers: authHeaders(token) },
    '读取云端记录',
  )
  const gist = (await res.json()) as GistResponse
  await resolveTruncatedFiles(gist)
  return gist
}

/**
 * 截断回退：raw 地址本身即访问凭证，不带鉴权头直连，
 * 既避开跨域预检，又不把 Token 暴露给第二个域名。
 */
async function resolveTruncatedFiles(gist: GistResponse): Promise<void> {
  const truncated = Object.values(gist.files ?? {}).filter((f) => f.truncated && f.raw_url)
  if (truncated.length === 0) return
  await Promise.all(
    truncated.map(async (file) => {
      let text: string
      try {
        const res = await fetch(file.raw_url as string, { method: 'GET', cache: 'no-store' })
        if (!res.ok) {
          throw new SyncError('network', '云端大文件读取失败，已保留本地数据')
        }
        text = await res.text()
      } catch (e) {
        if (e instanceof SyncError) throw e
        throw new SyncError('network', '连不上 GitHub，已保留本地数据，网络恢复后会自动重试')
      }
      file.content = text
      file.truncated = false
    }),
  )
}

export interface PatchGistOptions {
  /** 页面关闭前的尽力同步：允许请求在页面卸载后继续发送 */
  keepalive?: boolean
}

/** 只改自己设备的文件与清单，不碰其他设备文件；值为 null 表示删除该文件 */
export async function patchGist(
  token: string,
  gistId: string,
  files: Record<string, GistFileInput | null>,
  options: PatchGistOptions = {},
): Promise<GistResponse> {
  const res = await gistFetch(
    `${GITHUB_API_BASE}/gists/${gistId}`,
    {
      method: 'PATCH',
      headers: { ...authHeaders(token), 'Content-Type': 'application/json' },
      body: JSON.stringify({ files }),
      keepalive: options.keepalive,
    },
    '上传云端记录',
  )
  return (await res.json()) as GistResponse
}

/** 列出自己的 gist（最多 100 条，同步场景足够） */
export async function listOwnGists(token: string): Promise<GistListItem[]> {
  const res = await gistFetch(
    `${GITHUB_API_BASE}/gists?per_page=100`,
    { method: 'GET', headers: authHeaders(token) },
    '查找云端记录',
  )
  return (await res.json()) as GistListItem[]
}

/** 老用户找回：在自己的 gist 里按描述匹配，取最近更新的一条 */
export async function findSyncGist(token: string, description: string): Promise<string | null> {
  const gists = await listOwnGists(token)
  const matched = gists
    .filter((g) => (g.description ?? '').trim() === description)
    .sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1))
  return matched[0]?.id ?? null
}

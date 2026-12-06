import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { SyncError } from '../../types/sync'
import { createSyncGist, getGist, patchGist, findSyncGist, GITHUB_API_BASE } from './gistClient'

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}

describe('gist 接口封装', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('建 gist：POST 私有请求并携带鉴权头与 no-store', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 'g1', files: {}, updated_at: 't' }))
    await createSyncGist('tok', 'DLUT Quiz Sync', { 'manifest.json': { content: '{}' } })

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${GITHUB_API_BASE}/gists`)
    expect(init.method).toBe('POST')
    expect(init.cache).toBe('no-store')
    const headers = init.headers as Record<string, string>
    expect(headers.Authorization).toBe('Bearer tok')
    const body = JSON.parse(init.body as string) as Record<string, unknown>
    expect(body.public).toBe(false)
    expect(body.description).toBe('DLUT Quiz Sync')
  })

  it('读 gist：GET 请求同样带鉴权与 no-store', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ id: 'g1', description: 'x', files: {}, updated_at: 't' }),
    )
    const gist = await getGist('tok', 'g1')
    expect(gist.id).toBe('g1')
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${GITHUB_API_BASE}/gists/g1`)
    expect(init.method).toBe('GET')
    expect(init.cache).toBe('no-store')
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer tok')
  })

  it('改 gist：PATCH 只提交指定文件', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 'g1', files: {}, updated_at: 't2' }))
    await patchGist('tok', 'g1', { 'device-a.json': { content: 'enc' } })
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${GITHUB_API_BASE}/gists/g1`)
    expect(init.method).toBe('PATCH')
    expect(JSON.parse(init.body as string)).toEqual({
      files: { 'device-a.json': { content: 'enc' } },
    })
  })

  it('改 gist：null 值透传用于删除残留分片', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ id: 'g1', files: {}, updated_at: 't2' }))
    await patchGist('tok', 'g1', {
      'device-a.json': { content: 'enc' },
      'device-a.part0.json': null,
    })
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(JSON.parse(init.body as string)).toEqual({
      files: { 'device-a.json': { content: 'enc' }, 'device-a.part0.json': null },
    })
  })

  it('截断文件经 raw_url 回退读取完整内容（不带鉴权头）', async () => {
    fetchMock
      .mockResolvedValueOnce(
        jsonResponse({
          id: 'g1',
          description: 'x',
          updated_at: 't',
          files: {
            'device-a.json': {
              filename: 'device-a.json',
              truncated: true,
              raw_url: 'https://example.invalid/raw/device-a',
              content: '前半段',
            },
          },
        }),
      )
      .mockResolvedValueOnce(new Response('完整内容'))
    const gist = await getGist('tok', 'g1')
    expect(fetchMock).toHaveBeenCalledTimes(2)
    const [rawUrl, rawInit] = fetchMock.mock.calls[1] as [string, RequestInit]
    expect(rawUrl).toBe('https://example.invalid/raw/device-a')
    expect(rawInit.cache).toBe('no-store')
    expect(rawInit.headers).toBeUndefined()
    expect(gist.files['device-a.json'].content).toBe('完整内容')
    expect(gist.files['device-a.json'].truncated).toBe(false)
  })

  it('未截断时不发起第二次请求', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        id: 'g1',
        description: 'x',
        updated_at: 't',
        files: { 'manifest.json': { filename: 'manifest.json', content: '{}' } },
      }),
    )
    await getGist('tok', 'g1')
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('找回：按描述精确匹配并取最近更新的一条', async () => {
    fetchMock.mockResolvedValueOnce(
      jsonResponse([
        { id: 'old', description: 'DLUT Quiz Sync', updated_at: '2026-01-01T00:00:00Z' },
        { id: 'other', description: '随手记', updated_at: '2026-06-01T00:00:00Z' },
        { id: 'new', description: 'DLUT Quiz Sync', updated_at: '2026-12-01T00:00:00Z' },
      ]),
    )
    await expect(findSyncGist('tok', 'DLUT Quiz Sync')).resolves.toBe('new')
  })

  it('找回无匹配时返回 null', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse([]))
    await expect(findSyncGist('tok', 'DLUT Quiz Sync')).resolves.toBeNull()
  })

  it('401 转为鉴权错误，403 限流转为限流错误并给出等待时间', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ message: 'Bad credentials' }, 401))
    const authError = (await getGist('bad', 'g1').catch((e: unknown) => e)) as SyncError
    expect(authError).toBeInstanceOf(SyncError)
    expect(authError.code).toBe('auth')

    const resetSeconds = Math.floor(Date.now() / 1000) + 60
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ message: 'rate limited' }, 403, {
        'x-ratelimit-remaining': '0',
        'x-ratelimit-reset': String(resetSeconds),
      }),
    )
    const rateError = (await getGist('tok', 'g1').catch((e: unknown) => e)) as SyncError
    expect(rateError.code).toBe('rate-limited')
    expect(rateError.retryAfterMs).toBeGreaterThan(0)
  })

  it('网络异常转为网络错误，不断言底层细节', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'))
    const error = (await getGist('tok', 'g1').catch((e: unknown) => e)) as SyncError
    expect(error.code).toBe('network')
  })

  it('404 转为记录缺失错误', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ message: 'Not Found' }, 404))
    const error = (await getGist('tok', 'g1').catch((e: unknown) => e)) as SyncError
    expect(error.code).toBe('not-found')
  })
})

const VERSION = '__SW_CACHE_VERSION__'
const scope = self.registration.scope
const prefix = `quiz:${scope}:`
const shellName = `${prefix}shell:${VERSION}`
const bankName = `${prefix}banks`
const indexName = `${prefix}index:${VERSION}`
const scoped = (path) => new URL(path, scope).href
// 静态资源的响应只取决于同源 URL，预缓存和模块加载的 Origin 请求头可能不同。
const staticMatch = { ignoreVary: true }
const isBank = (url) => new URL(url).pathname.endsWith('-question-bank.json')
// 预缓存只留应用外壳与轻量目录元数据（question-catalog.json 为分组式瘦目录）。
// 题库与搜索分片（search/*.json）严格按需运行时缓存：已访问过的内容离线仍可用。
const assets = [
  'index.html',
  'manifest.json',
  'favicon.svg',
  'question-catalog.json',
  /* __PRECACHE_ASSETS__ */
].map(scoped)

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(shellName).then((cache) => cache.addAll(assets)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      const banks = await caches.open(bankName)
      for (const name of names.filter((name) => name.startsWith('quiz-cache-')).reverse()) {
        const old = await caches.open(name)
        for (const request of await old.keys()) {
          if (!request.url.startsWith(scope) || !isBank(request.url)) continue
          if (await banks.match(request, staticMatch)) continue
          const response = await old.match(request, staticMatch)
          if (response?.ok) await banks.put(request, response)
        }
      }
      await Promise.all(
        names
          .filter(
            (name) =>
              (name.startsWith(prefix + 'shell:') && name !== shellName) ||
              (name.startsWith(prefix + 'index:') && name !== indexName),
          )
          .map((name) => caches.delete(name)),
      )
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting()
})

async function fetchBank(request) {
  const cache = await caches.open(bankName)
  try {
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone()).catch(console.warn)
    return response
  } catch {
    return (
      (await cache.match(request, staticMatch)) ||
      new Response(null, {
        status: 503,
        headers: { 'X-Quiz-Cache-Miss': 'bank' },
      })
    )
  }
}

async function cachedResource(request, name) {
  const cache = await caches.open(name)
  const cached = await cache.match(request, staticMatch)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) await cache.put(request, response.clone()).catch(console.warn)
  return response
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const path = new URL(request.url).pathname
  if (
    (path.startsWith(new URL('n3/', scope).pathname) ||
      path.startsWith(new URL('banks/', scope).pathname)) &&
    path.endsWith('.webp')
  ) {
    event.respondWith(cachedResource(request, shellName))
  } else if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(shellName).then((cache) => cache.match(scoped('index.html'), staticMatch)),
    )
  } else if (isBank(request.url)) {
    event.respondWith(fetchBank(request))
  } else if (/\/search\/[^/]+\.json$/.test(path)) {
    event.respondWith(cachedResource(request, indexName))
  } else if (path.startsWith(new URL('assets/', scope).pathname) || assets.includes(request.url)) {
    event.respondWith(cachedResource(request, shellName))
  }
})

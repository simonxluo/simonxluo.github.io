// Generated as /sw.js by _src/build.mjs. Limit the site-wide registration to blog URLs.
'use strict'
const prefix = 'simon-blog-'
const version = prefix + '8eda8c1ea39e'
const allowed = new Set([
  "/",
  "/projects/",
  "/blog/",
  "/blog/page/2/",
  "/blog/tag/%E7%9F%AD%E7%89%87/",
  "/blog/tag/%E5%8A%A8%E4%BD%9C%E8%AE%BE%E8%AE%A1/",
  "/blog/tag/%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0/",
  "/blog/tag/%E4%B8%AA%E4%BA%BA%E7%AC%94%E8%AE%B0/",
  "/blog/tag/%E7%94%9F%E6%B4%BB/",
  "/blog/tag/%E6%9D%82%E6%96%87/",
  "/blog/tag/nvim/",
  "/blog/tag/vibe%20coding/",
  "/blog/tag/devtools/",
  "/blog/tag/%E6%8A%80%E6%9C%AF/",
  "/blog/tag/Astro/",
  "/blog/tag/TypeScript/",
  "/blog/tag/Go/",
  "/blog/tag/%E8%AE%BE%E8%AE%A1/",
  "/blog/%E5%BC%BA%E5%8C%96%E5%AD%A6%E4%B9%A0_01/",
  "/blog/%E5%86%99%E5%9C%A825%E5%B2%81/",
  "/blog/how2buildwebin2c2g/",
  "/blog/astro-ssg-build-guide/",
  "/blog/go-api-design-patterns/",
  "/blog/swiss-design-web/",
  "/about/",
  "/assets/app.js",
  "/assets/desk.webp",
  "/assets/jieshi.jpg",
  "/assets/main.css",
  "/assets/mark.svg",
  "/assets/rednote.png",
  "/assets/search.json",
  "/assets/shepherd.webp",
  "/assets/spring.webp"
])
const pending = new Map()
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== version) await caches.delete(name)
  }
  await self.clients.claim()
})()))

function cacheKey(url) {
  const u = new URL(url)
  if (u.origin !== location.origin) return null
  u.pathname = u.pathname.replace(/\/index\.html$/, '/')
  if (!allowed.has(u.pathname)) return null
  u.hash = ''
  if (u.pathname.endsWith('/')) u.search = ''
  else if (u.search && !/^\?v=[a-f0-9]{12}$/.test(u.search)) return null
  return u.href
}

// Share one fetch when a click arrives during a prefetch.
function load(cache, key, request) {
  if (!pending.has(key)) {
    const response = (async () => {
      const res = await fetch(request)
      if (res.status === 200 && !res.redirected) {
        try { await cache.put(key, res.clone()) } catch { /* Storage is optional. */ }
      }
      return res
    })().finally(() => pending.delete(key))
    pending.set(key, response)
  }
  return pending.get(key).then(res => res.clone())
}
async function visit(key, request) {
  const cache = await caches.open(version)
  const saved = await cache.match(key)
  // File URLs are versioned. Refresh documents on explicit reload or after 10 minutes.
  if (saved) {
    const modified = Date.parse(saved.headers.get('date'))
    const refresh = ['no-cache', 'reload'].includes(request.cache)
    if (!key.endsWith('/') || (!refresh && Date.now() - modified < 600000)) return saved
  }
  try {
    const res = await load(cache, key, request)
    return res.status >= 500 && saved ? saved : res
  } catch (err) {
    if (saved) return saved
    throw err
  }
}

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || request.headers.has('range')) return
  const key = cacheKey(request.url)
  if (key) event.respondWith(visit(key, request).catch(() => fetch(request)))
})
self.addEventListener('message', event => {
  if (event.data?.type !== 'blog-prime' || !Array.isArray(event.data.urls)) return
  event.waitUntil(Promise.allSettled(event.data.urls.slice(0,12).map(async url => {
    const key = cacheKey(url)
    if (key) await visit(key, new Request(url, {cache:'force-cache', priority:'low'}))
  })))
})

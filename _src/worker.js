// Generated as /sw.js by _src/build.mjs. Limit the site-wide registration to blog URLs.
'use strict'
const prefix = 'simon-blog-'
const version = prefix + '__REVISION__'
const allowed = new Set(__PATHS__)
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

const VERSION = 'v1'
const SHELL = `mcaquest-shell-${VERSION}`
const DOCS = `mcaquest-docs-${VERSION}`
const ASSETS = `mcaquest-assets-${VERSION}`
const KEEP = new Set([SHELL, DOCS, ASSETS])

const SHELL_URLS = [
  '/',
  '/manifest.webmanifest',
  '/favicon-32.png',
  '/favicon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png'
]

const DOC_LIMIT = 80
const ASSET_LIMIT = 160

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL).then(cache => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('mcaquest-') && !KEEP.has(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

async function trim(cacheName, limit) {
  const cache = await caches.open(cacheName)
  const keys = await cache.keys()
  if (keys.length > limit) await Promise.all(keys.slice(0, keys.length - limit).map(k => cache.delete(k)))
}

async function navigate(request) {
  const cache = await caches.open(DOCS)
  try {
    const response = await fetch(request)
    if (response.ok) {
      cache.put(request, response.clone()).then(() => trim(DOCS, DOC_LIMIT))
    }
    return response
  } catch {
    return (await cache.match(request)) || (await caches.match('/')) || Response.error()
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS)
  const hit = await cache.match(request)
  if (hit) return hit
  const response = await fetch(request)
  if (response.ok || response.type === 'opaque') {
    cache.put(request, response.clone()).then(() => trim(ASSETS, ASSET_LIMIT))
  }
  return response
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(ASSETS)
  const hit = await cache.match(request)
  const network = fetch(request).then(response => {
    if (response.ok || response.type === 'opaque') {
      cache.put(request, response.clone()).then(() => trim(ASSETS, ASSET_LIMIT))
    }
    return response
  }).catch(() => null)
  return hit || (await network) || Response.error()
}

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (request.mode === 'navigate') {
    event.respondWith(navigate(request))
    return
  }
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/assets/')) event.respondWith(cacheFirst(request))
    else if (url.pathname !== '/sw.js') event.respondWith(staleWhileRevalidate(request))
    return
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request))
  }
})
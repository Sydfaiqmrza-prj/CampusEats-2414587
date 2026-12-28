const CACHE_NAME = 'campuseats-shell-v1'
const SHELL_FILES = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(SHELL_FILES)

      try {
        const res = await fetch('/index.html', { cache: 'no-store' })
        if (res.ok) {
          const html = await res.text()
          const assetMatches = [...html.matchAll(/\/assets\/[^"'\s)]+/g)].map((m) => m[0])
          const uniqueAssets = [...new Set(assetMatches)]
          await Promise.all(
            uniqueAssets.map((url) =>
              cache.add(url).catch(() => null),
            ),
          )
        }
      } catch {
        // Ignore if offline during install
      }
    }),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

function isSameOriginSafeRequest(request) {
  if (request.method !== 'GET') return false
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return false
  if (request.url.startsWith('//')) return false
  return true
}

self.addEventListener('fetch', (event) => {
  if (!isSameOriginSafeRequest(event.request)) return

  const isNavigation =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document'

  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy)
          })
          return response
        })
        .catch(() =>
          caches
            .match(event.request, { ignoreVary: true })
            .then((cached) => cached || caches.match('/index.html', { ignoreVary: true })),
        ),
    )
    return
  }

  event.respondWith(
    caches.match(event.request, { ignoreVary: true }).then((cached) => {
      if (cached) return cached

      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy)
          })
        }
        return response
      })
    }),
  )
})
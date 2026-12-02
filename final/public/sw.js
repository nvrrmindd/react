/*
 * Service worker for SkillShift.
 *
 * Caches:
 *   final-shell-<VERSION>  app shell: index.html, manifest, icons + every built JS/CSS file
 *                          (the list is read from Vite's asset-manifest.json on install)
 *   final-data-<VERSION>   careers data (api/careers.json) — NETWORK-FIRST
 *   final-static-<VERSION> other same-origin files — CACHE-FIRST
 *
 * Cache invalidation: change VERSION on every deploy -> on activate old caches are deleted.
 * Firebase / Google requests are never cached (Firestore has its own offline cache).
 */
const VERSION = 'v3'
const SHELL = 'final-shell-' + VERSION
const DATA = 'final-data-' + VERSION
const STATIC = 'final-static-' + VERSION

const SHELL_FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'api/careers.json']

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL)
      await cache.addAll(SHELL_FILES.map((url) => new Request(url, { cache: 'reload' })))
      // pre-cache all built chunks (lazy pages too) listed in the Vite manifest
      const res = await fetch('asset-manifest.json', { cache: 'reload' })
      if (res.ok) {
        const manifest = await res.json()
        const files = new Set()
        for (const entry of Object.values(manifest)) {
          files.add(entry.file)
          entry.css?.forEach((f) => files.add(f))
          entry.assets?.forEach((f) => files.add(f))
        }
        await cache.addAll([...files])
      }
      // copy careers.json into the data cache too
      const data = await caches.open(DATA)
      await data.put('api/careers.json', await cache.match('api/careers.json'))
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('final-') && !k.endsWith('-' + VERSION)).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'update') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return // Firebase etc. -> browser default

  if (request.mode === 'navigate') event.respondWith(appShell(request))
  else if (url.pathname.endsWith('/api/careers.json')) event.respondWith(networkFirst(request))
  else event.respondWith(cacheFirst(request))
})

/** SPA navigation: try network, offline -> cached index.html (React Router shows the right page). */
async function appShell(request) {
  try {
    return await fetch(request)
  } catch {
    return (await caches.match('index.html', { cacheName: SHELL })) || Response.error()
  }
}

/** Network-first: fresh data when online, cached copy when offline. */
async function networkFirst(request) {
  const cache = await caches.open(DATA)
  try {
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone())
    return response
  } catch {
    return (await cache.match(request, { ignoreSearch: true })) || Response.error()
  }
}

/** Cache-first: built files never change (hashed names), so cache is always right. */
async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) {
    const cache = await caches.open(STATIC)
    await cache.put(request, response.clone())
  }
  return response
}

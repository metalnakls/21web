const base="/21web/",version="48d46b594c97c6a4",assets=["assets/Review-Ovhqthqo.css","assets/Review-hW9813AD.js","assets/index-BZYwGtJE.js","assets/main-2q3CuDRn.js","assets/register-DVWU7oIC.js","assets/style-BSfJJfUB.js","assets/style-pHH9lpi9.css"]
const prefix = '21-shell:'+base+':'
const cacheName = prefix+version
const paths = new Set([base,...assets.map(path=>base+path)])
const paper = new Set(['/paper','/paper/','/paper.css','/paper-grain.svg','/ribbon.png'])
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache = await caches.open(cacheName)
  await cache.addAll([...paths])
  if (base === '/') await Promise.allSettled([...paper].map(path=>cache.add(path)))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const name of await caches.keys()) if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const {request} = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (!paths.has(url.pathname) && !(base === '/' && paper.has(url.pathname))) return
  event.respondWith((async()=>{
    const cache = await caches.open(cacheName)
    const response = await cache.match(url.pathname)
    return response || fetch(request)
  })())
})

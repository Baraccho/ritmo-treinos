const CACHE='ritmo-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>event.respondWith(caches.match(event.request).then(cached=>{
  if(cached)return cached;
  return fetch(event.request).then(response=>{
    const url=new URL(event.request.url);
    const cacheable=url.origin===self.location.origin||url.hostname==='raw.githubusercontent.com';
    if(cacheable&&(response.ok||response.type==='opaque'))caches.open(CACHE).then(cache=>cache.put(event.request,response.clone())).catch(()=>{});
    return response;
  });
})));

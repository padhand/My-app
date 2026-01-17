const CACHE_NAME='MyApp-v1';
const ASSETS = ['./','./index.html','./manifest.json','./icons/icon-192x192.png','./icons/icon-512x512.png','./index.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(c=>{if(c!==CACHE_NAME)return caches.delete(c)}))))});
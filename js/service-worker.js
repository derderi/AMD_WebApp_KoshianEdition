
const CACHE_NAME = 'amd-koshian-v1';
const ASSETS = ['./','./index.html','./css/style.css','./js/main.js','./manifest.json'];
self.addEventListener('install', evt=>{ evt.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', evt=>{ evt.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', evt=>{ const url = new URL(evt.request.url); if(evt.request.destination==='image' || url.pathname.match(/\.jpg$|\.png$|\.gif$|\.svg$/)){ evt.respondWith(fetch(evt.request).then(res=>{ const copy=res.clone(); caches.open(CACHE_NAME).then(c=>c.put(evt.request,copy)); return res; }).catch(()=>caches.match(evt.request))); return; } evt.respondWith(caches.match(evt.request).then(r=>r||fetch(evt.request))); });

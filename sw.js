const CACHE='italy-trip-v1';
const APP=['./','index.html','app2.js','style2.css','data.json','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','vault/manifest.json','vault/details.bin','vault/sit-shuttle.bin','vault/flixbus.bin','vault/italo.bin','trip.kml','trip.ics'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}return response}).catch(()=>caches.match(request)))});

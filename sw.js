const CACHE='jane-files-v2';
const FILES=['./','./index.html','./style.css','./game.js','./manifest.json','./assets/jane.jpg','./assets/lisbon.jpg','./assets/cho.jpg','./assets/rigsby.jpg','./assets/vanpelt.jpg','./assets/redjohn.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request))));

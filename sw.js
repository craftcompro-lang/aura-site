/* Service worker minimal : permet l'installation comme app, et garde le site en cache pour un lancement plus rapide */
var C = "aura-v1";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(n){ return n !== C; }).map(function(n){ return caches.delete(n); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  /* réseau d'abord, cache en secours */
  e.respondWith(fetch(e.request).then(function(r){ var c = r.clone(); caches.open(C).then(function(cache){ cache.put(e.request, c); }); return r; }).catch(function(){ return caches.match(e.request); }));
});

// À chaque modification du site, change ce numéro (v3 -> v4...) : c'est ce qui déclenche la mise à jour sur les téléphones.
const CACHE = "muscu-v4";
const FILES = ["./", "index.html", "extras.js", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// Réseau d'abord (toujours la dernière version dès qu'il y a du réseau).
// Si le réseau est absent ou trop lent (3 s, salle de sport), on sert la copie en cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const net = fetch(e.request.url, { cache: "no-cache" }).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  });
  const wait = new Promise(res => setTimeout(() => res(null), 3000));
  e.respondWith(
    Promise.race([net.catch(() => null), wait]).then(r =>
      r || caches.match(e.request).then(m => m || caches.match("./")).then(m => m || net)
    )
  );
  e.waitUntil(net.catch(() => {}));
});

/* image2saw hors connexion.
   La page tient en un seul fichier : on en garde une copie dans le téléphone. À chaque ouverture, on demande d'abord
   la version en ligne (pour avoir toujours la dernière) ; sans réseau, ou si le réseau ne répond pas en 4 secondes,
   on sert la copie. Seuls les fichiers du site sont gardés ; le compteur (GoatCounter) n'est jamais mis en cache et
   échoue simplement hors connexion. */
const CACHE = "image2saw-v1", CORE = ["./", "./index.html", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;   /* le compteur et tout le reste : sans nous */
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const net = await Promise.race([fetch(r), new Promise((_, no) => setTimeout(() => no(new Error("lent")), 4000))]);
      if (net && net.ok) c.put(r, net.clone());
      return net;
    } catch (err) {
      const hit = await c.match(r, { ignoreSearch: true }) || (r.mode === "navigate" ? await c.match("./") : null);
      if (hit) return hit;
      throw err;
    }
  })());
});

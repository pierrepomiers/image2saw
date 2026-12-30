/* image2saw hors connexion.
   La page tient en un seul fichier : on en garde une copie dans le téléphone. À chaque ouverture, on demande d'abord
   la version en ligne, toujours revalidée auprès du serveur (pour avoir la dernière). Sans réseau, ou si le réseau ne
   répond pas en 4 secondes, on sert la copie ; mais la version en ligne, si elle finit par arriver, remplace quand
   même la copie, et la page est prévenue (message « image2saw-update ») pour proposer de recharger. Sans cela, sur un
   réseau mobile lent (la page pèse ~0,5 Mo), la copie ne se mettait jamais à jour et l'on retombait sur une version
   ancienne. Seuls les fichiers du site sont gardés ; le compteur (GoatCounter) n'est jamais mis en cache et échoue
   simplement hors connexion. */
const CACHE = "image2saw-v2", CORE = ["./", "./index.html", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const tell = async () => { for (const cl of await self.clients.matchAll({ type: "window" })) cl.postMessage({ type: "image2saw-update" }); };
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;   /* le compteur et tout le reste : sans nous */
  if (r.headers.has("range") || /\/(oeuvres?|atelier)(\/|$)/.test(u.pathname)) return;   /* une vidéo est lue par morceaux (réponses 206), qu'un cache ne sait pas garder */
  const nav = r.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    let late = false;
    /* la version en ligne : gardée dès qu'elle arrive, même après les 4 secondes */
    const net = fetch(nav ? new Request(r, { cache: "no-cache" }) : r).then(async res => {
      if (res && res.ok) { await c.put(r, res.clone()); if (late && nav) tell(); }
      return res;
    });
    e.waitUntil(net.catch(() => {}));
    try {
      return await Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error("lent")), 4000))]);
    } catch (err) {
      late = true;
      const hit = await c.match(r, { ignoreSearch: true }) || (nav ? await c.match("./") : null);
      if (hit) return hit;
      return net;   /* pas de copie : on attend le réseau */
    }
  })());
});

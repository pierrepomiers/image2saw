/* Les œuvres d'image2saw, rangées dans le stockage R2 « oeuvres ».
   modele.html                             le modèle de page, commun à toutes les œuvres ({{TITRE}})
   fiches/<œuvre>.json                     nom, dates, version en ligne, contenu de l'archive
   fichiers/<œuvre>/<version>/oeuvre.*     vidéo et son publics, jamais écrasés : remplacer crée une version
   archives/<œuvre>/<nom>                  original, projet, export, tirage : privés, lus seulement avec la clé */
const ATELIER = "https://pierrepomiers.github.io", ANCIEN = ATELIER + "/image2saw/oeuvres/";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*-\d{8}-\d{4}$/, VERSION = /^\d{13}$/, MEDIA = { "oeuvre.mp4": "video/mp4", "oeuvre.wav": "audio/wav" };
const ARCHIVE = /^(?:original|projet|export|tirage)-[a-z0-9-]{1,60}\.[a-z0-9]{1,5}$/;   /* daté : un ajout ne remplace jamais */
const fiche = s => "fiches/" + s + ".json", html = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const json = (x, status = 200) => Response.json(x, { status, headers: { "Cache-Control": "no-store" } }), non = (status, erreur) => json({ erreur }, status);

async function cleBonne(req, env) {
  const m = /^Bearer (.{20,200})$/.exec(req.headers.get("Authorization") || "");
  if (!m || !env.CLE_ATELIER) return false;
  const h = s => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)), [a, b] = await Promise.all([h(m[1]), h(env.CLE_ATELIER)]);
  return crypto.subtle.timingSafeEqual(a, b);
}
const lire = async (env, s) => { const o = await env.OEUVRES.get(fiche(s)); return o ? { ...(await o.json()), etag: o.etag } : null; };
async function tout(env, prefix) { const r = []; let cursor; do { const l = await env.OEUVRES.list({ prefix, cursor }); r.push(...l.objects); cursor = l.truncated ? l.cursor : undefined; } while (cursor); return r; }

/* Un fichier du stockage, entier ou par morceaux (les iPhone lisent les vidéos par morceaux). */
async function servir(req, env, key, type, cache, nom) {
  let o; try { o = req.method === "HEAD" ? await env.OEUVRES.head(key) : await env.OEUVRES.get(key, { range: req.headers, onlyIf: req.headers }); }
  catch (e) { return new Response(null, { status: 416 }); }
  if (!o) return null;
  const h = new Headers({ "Content-Type": type, "Accept-Ranges": "bytes", "ETag": o.httpEtag, "Cache-Control": cache, "X-Content-Type-Options": "nosniff" });
  if (nom) h.set("Content-Disposition", 'attachment; filename="' + nom + '"');
  if (req.method === "HEAD") { h.set("Content-Length", o.size); return new Response(null, { headers: h }); }
  if (!("body" in o) || !o.body) return new Response(null, { status: req.headers.has("If-Match") || req.headers.has("If-Unmodified-Since") ? 412 : 304, headers: h });
  if (req.headers.has("Range") && o.range) {
    const r = o.range, from = r.suffix != null ? Math.max(0, o.size - r.suffix) : r.offset || 0, len = r.suffix != null ? o.size - from : r.length ?? o.size - from;
    h.set("Content-Range", `bytes ${from}-${from + len - 1}/${o.size}`); h.set("Content-Length", len); return new Response(o.body, { status: 206, headers: h });
  }
  h.set("Content-Length", o.size); return new Response(o.body, { headers: h });
}

async function publique(req, env, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Non", { status: 405 });
  const [, s, f, trop] = url.pathname.split("/");
  if (url.protocol === "http:" && url.hostname === "oeuvres.pierrepomiers.com") { url.protocol = "https:"; return Response.redirect(url.href, 301); }
  if (!SLUG.test(s || "") || trop !== undefined) return new Response("Aucune œuvre à cette adresse.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const w = await lire(env, s);
  if (!w) return Response.redirect(ANCIEN + s + "/" + (f || ""), 302);   /* pas encore déménagée : celle de GitHub */
  if (f === undefined) return Response.redirect(url.origin + "/" + s + "/" + url.search, 301);
  if (f === "" || f === "index.html") { const m = await env.OEUVRES.get("modele.html"); if (!m) return Response.redirect(ANCIEN + s + "/", 302); return new Response(req.method === "HEAD" ? null : (await m.text()).replace("{{TITRE}}", () => html(w.nom)), { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } }); }
  if (!MEDIA[f]) return new Response("Introuvable", { status: 404 });
  return (await servir(req, env, `fichiers/${s}/${w.version}/${f}`, MEDIA[f], "public, max-age=300")) || new Response("Introuvable", { status: 404 });
}

async function atelier(req, env, url) {
  if (!(await cleBonne(req, env))) return non(401, "clé refusée");
  const [, , quoi, s, v, f] = url.pathname.split("/"), M = req.method;
  if (M === "GET" && quoi === "oeuvres") {
    const [fs, as, ms] = await Promise.all([tout(env, "fiches/"), tout(env, "archives/"), tout(env, "fichiers/")]);
    const oeuvres = await Promise.all(fs.map(async o => { const slug = o.key.slice(7, -5), { etag, ...w } = await lire(env, slug); return { slug, ...w, archive: as.filter(a => a.key.startsWith("archives/" + slug + "/")).map(a => ({ nom: a.key.split("/")[2], taille: a.size })) }; }));
    return json({ oeuvres, place: [...fs, ...as, ...ms].reduce((n, o) => n + o.size, 0) });
  }
  if (!SLUG.test(s || "")) return non(400, "adresse invalide");
  if (M === "PUT" && (quoi === "media" || quoi === "archive")) {
    const nom = quoi === "media" ? f : v;
    if (quoi === "media" ? !VERSION.test(v || "") || !MEDIA[nom] : !ARCHIVE.test(nom || "")) return non(400, "nom de fichier invalide");
    if (!req.body || !+req.headers.get("Content-Length")) return non(400, "fichier vide");
    const key = quoi === "media" ? `fichiers/${s}/${v}/${nom}` : `archives/${s}/${nom}`;
    const o = await env.OEUVRES.put(key, req.body, { onlyIf: new Headers({ "If-None-Match": "*" }), httpMetadata: { contentType: MEDIA[nom] || "application/octet-stream" } });
    if (o) return json({ taille: o.size }, 201);
    const d = await env.OEUVRES.head(key); return json({ taille: d ? d.size : 0, deja: true });   /* déjà là : jamais écrasé */
  }
  if (M === "POST" && quoi === "publier") {
    let b; try { b = await req.json(); } catch (e) { return non(400, "demande illisible"); }
    const nom = String(b.nom || "").trim().slice(0, 80); if (!VERSION.test(b.version || "")) return non(400, "version invalide");
    const ok = await Promise.all(Object.keys(MEDIA).map(x => env.OEUVRES.head(`fichiers/${s}/${b.version}/${x}`)));
    if (ok.some((o, i) => !o || o.size !== b.tailles?.[i])) return non(409, "fichiers incomplets");
    const w = await lire(env, s), now = new Date().toISOString();
    if (w && w.version === b.version) return json({ ok: true, deja: true });
    if (w && !b.remplacer) return non(409, "adresse déjà prise");
    if (!w && (b.remplacer || !nom)) return non(404, "œuvre inconnue");
    const x = w ? { nom: w.nom, creee: w.creee, modifiee: now, version: b.version } : { nom, creee: now, version: b.version };
    const o = await env.OEUVRES.put(fiche(s), JSON.stringify(x), { onlyIf: w ? { etagMatches: w.etag } : new Headers({ "If-None-Match": "*" }) });
    return o ? json({ ok: true }) : non(409, "adresse modifiée entre-temps");
  }
  if (M === "GET" && quoi === "archive" && ARCHIVE.test(v || "")) return (await servir(req, env, `archives/${s}/${v}`, "application/octet-stream", "no-store", v)) || non(404, "introuvable");
  return non(404, "inconnu");
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (!url.pathname.startsWith("/_atelier/")) { const p = await publique(req, env, url), q = new Response(p.body, p); q.headers.set("Access-Control-Allow-Origin", ATELIER); return q; }   /* l'atelier relit la page publiée */
      const o = req.headers.get("Origin"), h = { "Access-Control-Allow-Origin": ATELIER, "Vary": "Origin" };
      if (o && o !== ATELIER) return non(403, "origine refusée");
      if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...h, "Access-Control-Allow-Methods": "GET, PUT, POST", "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Max-Age": "86400" } });
      const r = await atelier(req, env, url), c = new Response(r.body, r); for (const k in h) c.headers.set(k, h[k]); return c;
    } catch (e) { console.error(JSON.stringify({ message: "erreur", erreur: String(e && e.message || e), chemin: url.pathname })); return non(500, "erreur du serveur"); }
  }
};

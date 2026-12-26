// Guarda o site no aparelho para abrir sem internet. O worker.js acrescenta no início a lista ARQUIVOS,
// com a versão de cada arquivo: quando algum muda, o navegador baixa a versão nova inteira antes de trocar.
const LISTA = JSON.stringify(ARQUIVOS), CACHE = "anpd-" + [...LISTA].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
const versao = r => (r.headers.get("etag") || "").replace(/^W\//, "");

async function guarda(cache, c, v) {
  const antes = await caches.match(c);
  if (antes && v && versao(antes) === v) return cache.put(c, antes);
  let r;
  for (let i = 0; i < 3; i++) {
    r = await fetch(c + "?v=" + encodeURIComponent(v), { cache: "reload" });
    if (!r.ok) throw new Error(c);
    // Durante uma publicação, um servidor pode ainda devolver o arquivo anterior.
    if (!v || !versao(r) || versao(r) === v) break;
    await new Promise(f => setTimeout(f, 3000));
  }
  return cache.put(c, r);
}
addEventListener("install", e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.entries(ARQUIVOS).map(([c, v]) => guarda(cache, c, v)));
})()));
addEventListener("activate", e => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith("anpd-") && c !== CACHE) await caches.delete(c);
  await clients.claim();
})()));
addEventListener("message", e => { if (e.data === "troca") skipWaiting(); });
// A API nunca passa pela cópia guardada.
addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !(u.pathname in ARQUIVOS)) return;
  e.respondWith((async () => (await (await caches.open(CACHE)).match(u.pathname)) || fetch(e.request))());
});

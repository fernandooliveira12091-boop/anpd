import { api } from "./api.js";

// Monta o sw.js com a lista dos arquivos do site e a versão de cada um, tirada do ETag.
async function semInternet(request, env) {
  const pega = c => env.ASSETS.fetch(new Request(new URL(c, request.url)));
  const html = await (await pega("/")).text(), arquivos = {};
  const nomes = [...html.matchAll(/(?:src="|href="|url\()([\w./-]+\.(?:js|css|woff2|webmanifest|png))/g)].map(x => "/" + x[1]);
  const lista = [...new Set(["/", ...nomes, "/app.js", "/textos-lei.js", "/mapas-icones.js", "/fontes/shantell-sans.woff2", "/pdf/pdf.min.js", "/pdf/pdf.worker.min.js", "/fontes/inter.woff2", "/fontes/space-grotesk.woff2"])].sort();
  const tags = await Promise.all(lista.map(async c => { const r = await pega(c); await r.body?.cancel(); return r.ok ? (r.headers.get("etag") || "").replace(/^W\//, "") : null; }));
  lista.forEach((c, i) => { if (tags[i] !== null) arquivos[c] = tags[i]; });
  const corpo = `const ARQUIVOS = ${JSON.stringify(arquivos)};\n` + await (await pega("/sw.js")).text();
  return new Response(corpo, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache", "x-content-type-options": "nosniff" } });
}

export default {
  async fetch(request, env) {
    const caminho = new URL(request.url).pathname;
    if (caminho === "/api" || caminho.startsWith("/api/")) {
      const rota = caminho.slice(5).split("/").filter(Boolean);
      return api(request, env, rota.length ? rota : [""]);
    }
    if (caminho === "/sw.js") return semInternet(request, env);
    return env.ASSETS.fetch(request);
  }
};

// API de contas e progresso, chamada pelo worker.js nas rotas /api/*.
// Usa DB (banco D1, no wrangler.jsonc) e CONVITE (secret criado no painel, com o código exigido no cadastro).
const GRUPOS = ["q", "c", "d", "r", "e", "g"];
const DIA = 864e5, SESSAO = 30 * DIA, JANELA = 15 * 6e4, MAXIMO = 900000;
const COOKIE = "__Host-anpd";

const TABELAS = [
  `CREATE TABLE IF NOT EXISTS usuarios (id TEXT PRIMARY KEY, usuario TEXT NOT NULL UNIQUE, sal TEXT NOT NULL, senha TEXT NOT NULL, admin INTEGER NOT NULL DEFAULT 0, criado INTEGER NOT NULL, acesso INTEGER NOT NULL, codigo TEXT, codigo_ate INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessoes (token TEXT PRIMARY KEY, usuario_id TEXT NOT NULL, ate INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS sessoes_usuario ON sessoes (usuario_id)`,
  `CREATE TABLE IF NOT EXISTS progresso (usuario_id TEXT NOT NULL, grupo TEXT NOT NULL, dados TEXT NOT NULL, versao INTEGER NOT NULL, PRIMARY KEY (usuario_id, grupo))`,
  `CREATE TABLE IF NOT EXISTS tentativas (chave TEXT PRIMARY KEY, n INTEGER NOT NULL, ate INTEGER NOT NULL)`
];
let pronto;

class Erro extends Error { constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; } }
const json = (corpo, status = 200, cab = {}) => new Response(JSON.stringify(corpo), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cab } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const sha = async t => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)));
const sorteio = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const igual = async (a, b) => { const [x, y] = await Promise.all([sha(String(a)), sha(String(b))]); let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i); return d === 0; };
const cookie = (v, seg) => `${COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${seg}`;

const nome = v => { const u = String(v || "").trim().toLowerCase(); if (!/^[a-z0-9._@+-]{3,60}$/.test(u)) throw new Erro(400, "Use de 3 a 60 letras, números, ponto, traço ou @ no usuário."); return u; };
// O navegador envia uma chave derivada da senha, nunca a senha.
const chave = v => { if (typeof v !== "string" || !/^[0-9a-f]{64}$/.test(v)) throw new Erro(400, "Dados de senha inválidos."); return v; };

async function corpo(req) {
  if (!(req.headers.get("content-type") || "").startsWith("application/json")) throw new Erro(415, "Formato inválido.");
  const t = await req.text();
  if (t.length > MAXIMO + 1000) throw new Erro(413, "Progresso grande demais para salvar.");
  try { const o = JSON.parse(t); if (o && typeof o === "object") return o; } catch {}
  throw new Erro(400, "Pedido inválido.");
}
// Conta a tentativa antes de conferir a senha, para que pedidos simultâneos não escapem do limite.
async function tenta(db, k, max) {
  const agora = Date.now();
  const r = await db.prepare(`INSERT INTO tentativas (chave, n, ate) VALUES (?1, 1, ?2) ON CONFLICT(chave) DO UPDATE SET n = CASE WHEN ate < ?3 THEN 1 ELSE n + 1 END, ate = CASE WHEN ate < ?3 THEN ?2 ELSE ate END RETURNING n`).bind(k, agora + JANELA, agora).first();
  if (r.n > max) throw new Erro(429, "Muitas tentativas. Espere 15 minutos.");
}
async function abre(db, u) {
  const token = sorteio(32), agora = Date.now();
  await db.batch([
    db.prepare("DELETE FROM sessoes WHERE ate < ?").bind(agora),
    db.prepare("DELETE FROM tentativas WHERE ate < ?").bind(agora),
    db.prepare("INSERT INTO sessoes (token, usuario_id, ate) VALUES (?, ?, ?)").bind(await sha(token), u.id, agora + SESSAO),
    db.prepare("UPDATE usuarios SET acesso = ? WHERE id = ?").bind(agora, u.id)
  ]);
  return json({ id: u.id, usuario: u.usuario, admin: !!u.admin }, 200, { "set-cookie": cookie(token, SESSAO / 1000) });
}
async function sessao(req, db) {
  const t = (req.headers.get("cookie") || "").match(new RegExp(COOKIE + "=([0-9a-f]{64})"))?.[1];
  if (!t) throw new Erro(401, "Entre na sua conta.");
  const h = await sha(t);
  const u = await db.prepare("SELECT u.id, u.usuario, u.sal, u.senha, u.admin FROM sessoes s JOIN usuarios u ON u.id = s.usuario_id WHERE s.token = ? AND s.ate > ?").bind(h, Date.now()).first();
  if (!u) throw new Erro(401, "Sua sessão terminou. Entre de novo.");
  return { ...u, token: h };
}
const apaga = (db, id) => db.batch(["DELETE FROM progresso WHERE usuario_id = ?", "DELETE FROM sessoes WHERE usuario_id = ?", "DELETE FROM usuarios WHERE id = ?"].map(s => db.prepare(s).bind(id)));

async function rotas(req, env, rota) {
  const db = env.DB, r = req.method + " " + rota[0], ip = req.headers.get("cf-connecting-ip") || "local";
  if (req.method !== "GET" && req.headers.get("origin") !== new URL(req.url).origin) throw new Erro(403, "Origem não permitida.");

  if (r === "POST cadastro") {
    const b = await corpo(req), usuario = nome(b.usuario), k = chave(b.chave);
    if (!env.CONVITE) throw new Erro(503, "O cadastro ainda não foi liberado: falta configurar o código de convite.");
    await tenta(db, "convite:" + ip, 10);
    if (!await igual(String(b.convite || "").trim(), String(env.CONVITE).trim())) throw new Erro(403, "Código de convite incorreto.");
    const id = crypto.randomUUID(), sal = sorteio(16), agora = Date.now();
    const u = await db.prepare(`INSERT INTO usuarios (id, usuario, sal, senha, admin, criado, acesso) SELECT ?1, ?2, ?3, ?4, NOT EXISTS (SELECT 1 FROM usuarios), ?5, ?5 WHERE true ON CONFLICT(usuario) DO NOTHING RETURNING id, usuario, admin`).bind(id, usuario, sal, await sha(sal + k), agora).first();
    if (!u) throw new Erro(409, "Esse usuário já existe. Escolha outro.");
    return abre(db, u);
  }
  if (r === "POST entrar") {
    const b = await corpo(req), usuario = nome(b.usuario), k = chave(b.chave), limite = "entrar:" + ip + ":" + usuario;
    await tenta(db, "ip:" + ip, 60); await tenta(db, limite, 8);
    const u = await db.prepare("SELECT id, usuario, sal, senha, admin FROM usuarios WHERE usuario = ?").bind(usuario).first();
    const certo = await igual(await sha((u?.sal || "x") + k), u?.senha || "");
    if (!u || !certo) throw new Erro(401, "Usuário ou senha incorretos.");
    await db.prepare("DELETE FROM tentativas WHERE chave = ?").bind(limite).run();
    return abre(db, u);
  }
  if (r === "POST redefinir") {
    const b = await corpo(req), usuario = nome(b.usuario), k = chave(b.chave), cod = await sha(String(b.codigo || "").trim().toUpperCase());
    await tenta(db, "codigo:" + ip, 10);
    const sal = sorteio(16);
    const u = await db.prepare("UPDATE usuarios SET sal = ?1, senha = ?2, codigo = NULL, codigo_ate = NULL WHERE usuario = ?3 AND codigo = ?4 AND codigo_ate > ?5 RETURNING id, usuario, admin").bind(sal, await sha(sal + k), usuario, cod, Date.now()).first();
    if (!u) throw new Erro(403, "Código inválido ou vencido.");
    await db.prepare("DELETE FROM sessoes WHERE usuario_id = ?").bind(u.id).run();
    return abre(db, u);
  }

  const u = await sessao(req, db);
  // Outra conta entrou nesta mesma janela do navegador: não misturar os dados.
  const espera = req.headers.get("x-usuario");
  if (espera && espera !== u.id) throw new Erro(409, "Outra conta entrou neste navegador.", { outra: true });

  if (r === "GET eu") return json({ id: u.id, usuario: u.usuario, admin: !!u.admin });
  if (r === "POST sair") { await db.prepare("DELETE FROM sessoes WHERE token = ?").bind(u.token).run(); return json({ ok: true }, 200, { "set-cookie": cookie("", 0) }); }
  if (r === "GET dados") {
    const { results } = await db.prepare("SELECT grupo, dados, versao FROM progresso WHERE usuario_id = ?").bind(u.id).all();
    return json(Object.fromEntries(results.map(x => [x.grupo, { v: x.versao, d: JSON.parse(x.dados) }])));
  }
  if (r === "PUT dados") {
    const g = rota[1], b = await corpo(req);
    if (!GRUPOS.includes(g) || !b.d || typeof b.d !== "object" || Array.isArray(b.d) || !Number.isInteger(b.v)) throw new Erro(400, "Pedido inválido.");
    const d = JSON.stringify(b.d);
    // Só grava se a versão conhecida pelo aparelho for a atual; senão devolve a atual para juntar.
    const ok = b.v === 0
      ? await db.prepare("INSERT INTO progresso (usuario_id, grupo, dados, versao) VALUES (?, ?, ?, 1) ON CONFLICT DO NOTHING RETURNING versao").bind(u.id, g, d).first()
      : await db.prepare("UPDATE progresso SET dados = ?, versao = versao + 1 WHERE usuario_id = ? AND grupo = ? AND versao = ? RETURNING versao").bind(d, u.id, g, b.v).first();
    if (ok) return json({ v: ok.versao });
    const a = await db.prepare("SELECT dados, versao FROM progresso WHERE usuario_id = ? AND grupo = ?").bind(u.id, g).first();
    return json({ v: a?.versao || 0, d: a ? JSON.parse(a.dados) : {} }, 409);
  }
  if (r === "POST senha" || r === "POST excluir" || r === "POST usuario") {
    const b = await corpo(req), atual = chave(b.atual);
    await tenta(db, "senha:" + u.id, 8);
    if (!await igual(await sha(u.sal + atual), u.senha)) throw new Erro(403, "Senha atual incorreta.");
    if (rota[0] === "excluir") {
      if (u.admin && await db.prepare("SELECT 1 FROM usuarios WHERE id <> ?").bind(u.id).first()) throw new Erro(400, "Você é o administrador. Exclua antes as outras contas.");
      await apaga(db, u.id); return json({ ok: true }, 200, { "set-cookie": cookie("", 0) }); }
    // O usuário entra na derivação da chave: ao trocá-lo, a mesma senha gera outra chave, gravada junto.
    if (rota[0] === "usuario") {
      const novo = nome(b.usuario), s = sorteio(16), senha = await sha(s + chave(b.chave));
      if (novo === u.usuario) throw new Erro(400, "Esse já é o seu usuário.");
      const ok = await db.prepare("UPDATE OR IGNORE usuarios SET usuario = ?, sal = ?, senha = ? WHERE id = ? RETURNING usuario").bind(novo, s, senha, u.id).first();
      if (!ok) throw new Erro(409, "Esse usuário já existe. Escolha outro.");
      await db.prepare("DELETE FROM sessoes WHERE usuario_id = ? AND token <> ?").bind(u.id, u.token).run();
      return json({ usuario: ok.usuario });
    }
    const sal = sorteio(16);
    await db.batch([
      db.prepare("UPDATE usuarios SET sal = ?, senha = ? WHERE id = ?").bind(sal, await sha(sal + chave(b.chave)), u.id),
      db.prepare("DELETE FROM sessoes WHERE usuario_id = ? AND token <> ?").bind(u.id, u.token)
    ]);
    return json({ ok: true });
  }
  if (rota[0] === "admin") {
    if (!u.admin) throw new Erro(403, "Só o administrador pode fazer isso.");
    const a = req.method + " " + rota[1];
    if (a === "GET usuarios") return json((await db.prepare("SELECT id, usuario, admin, criado, acesso FROM usuarios ORDER BY criado").all()).results);
    const b = await corpo(req);
    if (a === "POST codigo") {
      const cod = [...crypto.getRandomValues(new Uint8Array(12))].map(x => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[x % 32]).join("");
      const ok = await db.prepare("UPDATE usuarios SET codigo = ?, codigo_ate = ? WHERE id = ? RETURNING id").bind(await sha(cod), Date.now() + DIA, String(b.id)).first();
      if (!ok) throw new Erro(404, "Usuário não encontrado.");
      return json({ codigo: cod });
    }
    if (a === "POST excluir") { if (b.id === u.id) throw new Erro(400, "Para excluir a sua conta, use a opção no fim da página."); await apaga(db, String(b.id)); return json({ ok: true }); }
  }
  throw new Erro(404, "Endereço não encontrado.");
}

export async function api(request, env, rota) {
  if (!env.DB) return json({ semBanco: true }, 503);
  try {
    pronto ||= env.DB.batch(TABELAS.map(t => env.DB.prepare(t))).catch(e => { pronto = null; throw e; });
    await pronto;
    return await rotas(request, env, rota);
  } catch (e) {
    if (e instanceof Erro) return json({ erro: e.message, ...e.extra }, e.status);
    console.error(e);
    return json({ erro: "O servidor falhou. Tente de novo." }, 500);
  }
}

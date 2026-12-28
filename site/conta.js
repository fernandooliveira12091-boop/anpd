// Entrada, cadastro e conta. Carrega app.js depois de saber quem está usando.
// Sem banco configurado, ou aberto como arquivo local, o site funciona sem login, com progresso só no navegador.
{
const $ = i => document.getElementById(i), main = document.querySelector("main"), esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const abreApp = () => { document.documentElement.classList.remove("espera"); const s = document.createElement("script"); s.src = "app.js"; document.body.append(s); };
async function api(rota, corpo, metodo = corpo ? "POST" : "GET", extra = {}) {
  let r;
  try { r = await fetch("/api/" + rota, { method: metodo, cache: "no-store", credentials: "same-origin", headers: { ...(corpo ? { "content-type": "application/json" } : {}), ...(window.CONTA ? { "x-usuario": CONTA.id } : {}) }, body: corpo && JSON.stringify(corpo), ...extra }); }
  catch (e) { APP.fora(true); throw e; }
  APP.fora(r.status >= 500);
  const j = (r.headers.get("content-type") || "").includes("json") ? await r.json() : null;
  if (r.ok && j) return j;
  if (window.CONTA && (r.status === 401 || j?.outra)) location.reload();
  throw Object.assign(new Error(j?.erro || "O servidor não respondeu. Tente de novo."), { status: r.status, j });
}
// A senha é derivada aqui, no aparelho. O servidor recebe só o resultado.
async function deriva(usuario, senha) {
  const t = new TextEncoder(), k = await crypto.subtle.importKey("raw", t.encode(senha), "PBKDF2", false, ["deriveBits"]);
  const b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: t.encode("anpd27|" + usuario.trim().toLowerCase()), iterations: 600000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
const campo = (id, rotulo, tipo, auto, dica = "") => `<label for="${id}">${rotulo}<input id="${id}" name="${id}" type="${tipo}" autocomplete="${auto}" autocapitalize="none" spellcheck="false" required ${auto === "new-password" ? 'minlength="10"' : ""} maxlength="200">${dica ? `<span class="mut" style="font-weight:400">${dica}</span>` : ""}</label>`;
function liga(form, faz) {
  form.onsubmit = async e => {
    e.preventDefault(); const b = form.querySelector("button[type=submit]"), m = form.querySelector("[role=alert]"), t = b.textContent; b.disabled = true; b.textContent = "Aguarde"; m.textContent = "";
    try { await faz(Object.fromEntries(new FormData(form)), m); } catch (x) { m.textContent = x instanceof TypeError ? "Sem conexão. Confira a internet e tente de novo." : x.message; }
    b.disabled = false; b.textContent = t;
  };
}
const aviso = `<p role="alert" style="font-weight:600;color:var(--no)"></p>`;

function porta(modo = "entrar") {
  document.documentElement.classList.remove("espera"); document.documentElement.classList.add("sem-nav"); for (const s of main.children) s.hidden = s.id !== "v-porta";
  let v = $("v-porta"); if (!v) { v = document.createElement("section"); v.id = "v-porta"; main.append(v); }
  const T = { entrar: ["Entrar", "Seu progresso fica guardado na sua conta."], cadastro: ["Criar conta", "Você precisa do código de convite de quem administra o site."], redefinir: ["Nova senha", "Peça um código ao administrador. Ele vale por 24 horas."] }[modo];
  v.innerHTML = `<div class="hero band"><div style="max-width:460px;margin:auto"><p style="font-weight:600">Estudo ANPD 2027</p><h1 style="margin-top:10px">${T[0]}</h1><p style="margin-top:10px">${T[1]}</p></div></div>
<div class="band"><form class="gap" style="max-width:460px;margin:auto">${campo("usuario", "Usuário", "text", "username", modo === "cadastro" ? "Pode ser um apelido. Não precisa ser e-mail." : "")}
${modo === "redefinir" ? campo("codigo", "Código recebido", "text", "one-time-code") : ""}
${modo === "entrar" ? campo("senha", "Senha", "password", "current-password") : campo("senha", "Senha", "password", "new-password", "Pelo menos 10 caracteres.") + campo("repete", "Repita a senha", "password", "new-password")}
${modo === "cadastro" ? campo("convite", "Código de convite", "text", "off") + `<p class="mut sm">Guardamos seu usuário, a senha de forma protegida, a data do último acesso e seu progresso, inclusive os textos de discursiva. Você pode excluir tudo na tela Conta.</p>` : ""}
${aviso}<button type="submit" class="pri">${T[0]}</button>
<div class="row">${modo !== "entrar" ? `<button type="button" data-m="entrar">Já tenho conta</button>` : `<button type="button" data-m="cadastro">Criar conta</button><button type="button" data-m="redefinir">Esqueci a senha</button>`}</div></form></div>`;
  v.hidden = false; v.querySelectorAll("[data-m]").forEach(b => b.onclick = () => porta(b.dataset.m));
  liga(v.querySelector("form"), async d => {
    if (d.repete !== undefined && d.repete !== d.senha) throw new Error("As senhas não são iguais.");
    const eu = await api(modo, { usuario: d.usuario, chave: await deriva(d.usuario, d.senha), convite: d.convite, codigo: d.codigo });
    // Conta nova começa pela tela de rotina. As outras seguem no plano original até a pessoa mudar os dias e as horas.
    if (modo === "cadastro") { const g = { rot: { v: { novo: 1 }, t: Date.now() } }; try { await api("dados/d", { v: 0, d: g }, "PUT"); } catch { try { localStorage.setItem("anpd27:" + eu.id, JSON.stringify({ d: g })); } catch {} } }
    location.reload();
  });
}

const SOLTO = "anpd27", QUEM = "anpd27-quem";
// Quem usou por último neste aparelho, para abrir sem internet. Sai daqui ao sair da conta ou quando a sessão cai.
const quem = x => { try { if (x === undefined) return JSON.parse(localStorage.getItem(QUEM)); x ? localStorage.setItem(QUEM, JSON.stringify(x)) : localStorage.removeItem(QUEM); } catch { return null; } };
const temLocal = id => { try { return !!localStorage.getItem(SOLTO + ":" + id); } catch { return false; } };
function comeca(eu, dados) {
  const ver = {}, ls = SOLTO + ":" + eu.id;
  window.CONTA = {
    id: eu.id, usuario: eu.usuario, ls, dados: Object.fromEntries(Object.entries(dados).map(([g, x]) => (ver[g] = x.v, [g, x.d]))),
    // Devolve null se gravou ou os dados do servidor se outro aparelho gravou antes.
    async grava(g, d, fim) {
      const c = { v: ver[g] || 0, d };
      try { ver[g] = (await api("dados/" + g, c, "PUT", fim && JSON.stringify(c).length < 60000 ? { keepalive: true } : {})).v; return null; }
      catch (e) { if (e.status === 409 && e.j?.d) { ver[g] = e.j.v; return e.j.d; } throw e; }
    },
    async busca() { const o = await api("dados"); for (const g in o) ver[g] = o[g].v; return Object.fromEntries(Object.entries(o).map(([g, x]) => [g, x.d])); },
    tela: () => tela(eu)
  };
  document.querySelectorAll("[data-conta]").forEach(x => x.hidden = false);
  const s = document.createElement("section"); s.id = "v-conta"; s.hidden = true; main.append(s);
  abreApp();
}
const limpa = ls => { try { localStorage.removeItem(ls); localStorage.removeItem(ls + "-s"); localStorage.removeItem(ls + "-a"); localStorage.removeItem(ls + "-l"); if (ls !== SOLTO) quem(null); } catch {} };
const temSolto = () => { try { const o = JSON.parse(localStorage.getItem(SOLTO)); return !!o && Object.values(o).some(g => g && Object.keys(g).length); } catch { return false; } };

async function tela(eu) {
  const v = $("v-conta");
  v.innerHTML = `<div class="band"><div class="in gap" style="max-width:760px"><h1>Conta de <span id="cnome">${esc(CONTA.nome() || eu.usuario)}</span></h1><p>Seu progresso é salvo na sua conta e aparece em qualquer aparelho em que você entrar.</p>
<div class="row"><button class="pri" id="csair">Sair</button><span id="csm" class="mut" role="status"></span></div>
${temSolto() ? `<div class="box gap" id="csolto"><h3>Há progresso de antes do login neste navegador</h3><p>Se ele for seu, traga para a sua conta. Se for de outra pessoa, deixe como está.</p><div><button id="ctraz">Trazer para a minha conta</button></div></div>` : ""}
${eu.admin ? `<h2>Usuários</h2><p>Você administra o site. Quem esquecer a senha precisa de um código seu. Você não vê a senha nem o progresso de ninguém por aqui.</p><div id="cus"><p class="mut">Carregando.</p></div><p id="cusm" role="status" style="font-weight:600"></p>` : ""}
${CONTA.rotina?.() ? `<h2>Dias e horas de estudo</h2><p>${esc(CONTA.rotina())}</p><div><a class="btn" href="#rotina">${CONTA.rotina().startsWith("Ainda") ? "Montar a rotina" : "Mudar dias e horas"}</a></div>` : ""}
<h2>Aplicativo no celular</h2><div data-passos class="gap" style="gap:10px"></div>
<h2>Seus dados</h2><form id="fn" class="gap">${campo("nome", "Nome", "text", "given-name", "Aparece na tela Hoje e aqui. Deixe em branco para usar o nome do usuário.").replace("required", "").replace('maxlength="200"', 'maxlength="40"').replace('autocapitalize="none"', 'autocapitalize="words"')}${aviso}<div><button type="submit">Salvar nome</button></div></form>
<form id="fu" class="gap">${campo("novo", "Usuário para entrar", "text", "username", "De 3 a 60 letras sem acento, números, ponto, traço ou @.")}${campo("senhau", "Sua senha, para confirmar", "password", "current-password")}${aviso}<div><button type="submit">Trocar usuário</button></div></form>
<h2>Trocar senha</h2><form id="fs" class="gap"><input type="text" name="usuario" autocomplete="username" value="${esc(eu.usuario)}" hidden>${campo("atual", "Senha atual", "password", "current-password")}${campo("nova", "Nova senha", "password", "new-password", "Pelo menos 10 caracteres.")}${aviso}<div><button type="submit">Trocar senha</button></div></form>
<h2>Excluir conta</h2><p>Apaga a conta e todo o progresso. Não dá para desfazer.</p><form id="fx" class="gap">${campo("confirma", "Digite sua senha para confirmar", "password", "current-password")}${aviso}<div><button type="submit" style="border-color:var(--no);color:var(--no)">Excluir minha conta</button></div></form></div></div>`;
  APP.mostra();
  $("csair").onclick = async () => {
    const b = $("csair"); b.disabled = true; $("csm").textContent = "Salvando.";
    try { await CONTA.salvaTudo(); await api("sair", {}); limpa(CONTA.ls); CONTA.fechada = true; location.hash = ""; location.reload(); }
    catch { b.disabled = false; $("csm").textContent = "Não consegui salvar o que falta. Confira a internet e tente de novo."; }
  };
  if ($("ctraz")) $("ctraz").onclick = () => { try { CONTA.traz(JSON.parse(localStorage.getItem(SOLTO))); limpa(SOLTO); $("csolto").innerHTML = "<p>Pronto. O progresso agora está na sua conta.</p>"; } catch { $("csolto").append("Não consegui ler esse progresso."); } };
  $("nome").value = CONTA.nome(); $("novo").value = eu.usuario;
  const bom = (m, t) => { m.style.color = "var(--ok)"; m.textContent = t; };
  liga($("fn"), async (d, m) => { const n = d.nome.replace(/\s+/g, " ").trim(); CONTA.nome(n); $("nome").value = n; $("cnome").textContent = n || eu.usuario; bom(m, "Nome salvo."); });
  // A senha continua a mesma, mas a chave dela muda com o usuário.
  liga($("fu"), async (d, m) => {
    m.style.color = "var(--no)"; const n = d.novo.trim().toLowerCase(); if (n === eu.usuario) throw new Error("Esse já é o seu usuário.");
    eu.usuario = CONTA.usuario = (await api("usuario", { usuario: n, atual: await deriva(eu.usuario, d.senhau), chave: await deriva(n, d.senhau) })).usuario; quem({ id: eu.id, usuario: eu.usuario });
    $("senhau").value = ""; $("novo").value = eu.usuario; $("fs").usuario.value = eu.usuario; $("cnome").textContent = CONTA.nome() || eu.usuario; if (eu.admin) lista(eu);
    bom(m, `Pronto. Agora você entra como ${eu.usuario}, com a mesma senha. Os outros aparelhos foram desconectados.`);
  });
  liga($("fs"), async (d, m) => { await api("senha", { atual: await deriva(eu.usuario, d.atual), chave: await deriva(eu.usuario, d.nova) }); $("fs").reset(); m.style.color = "var(--ok)"; m.textContent = "Senha trocada. Os outros aparelhos foram desconectados."; });
  liga($("fx"), async d => { await api("excluir", { atual: await deriva(eu.usuario, d.confirma) }); limpa(CONTA.ls); CONTA.fechada = true; location.hash = ""; location.reload(); });
  if (eu.admin) lista(eu);
}
async function lista(eu) {
  try {
    const us = await api("admin/usuarios"), dt = t => new Date(t).toLocaleDateString("pt-BR"); if (!$("cus")) return;
    $("cus").innerHTML = us.map(u => `<div class="row" style="justify-content:space-between;padding:12px 0;border-top:1px solid var(--line)"><div><b>${esc(u.usuario)}</b>${u.admin ? " (administrador)" : ""}<div class="mut sm">Desde ${dt(u.criado)}. Último acesso em ${dt(u.acesso)}.</div></div>${u.id === eu.id ? "" : `<div class="row"><button data-cod="${esc(u.id)}" data-u="${esc(u.usuario)}">Gerar código de senha</button><button data-ex="${esc(u.id)}" data-u="${esc(u.usuario)}">Excluir</button></div>`}</div>`).join("");
    $("cus").onclick = async e => {
      const b = e.target.closest("button"); if (!b) return; const m = $("cusm");
      if (b.dataset.ex && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = "Confirmar exclusão"; return; }
      b.disabled = true;
      try {
        if (b.dataset.cod) m.textContent = `Código de ${b.dataset.u}: ${(await api("admin/codigo", { id: b.dataset.cod })).codigo}. Vale por 24 horas e só uma vez.`;
        else { await api("admin/excluir", { id: b.dataset.ex }); m.textContent = `Conta de ${b.dataset.u} excluída.`; return lista(eu); }
      } catch (x) { m.textContent = x.message; }
      b.disabled = false;
    };
  } catch (x) { if ($("cus")) $("cus").textContent = x.message; }
}

(async () => {
  if (!location.protocol.startsWith("http")) return abreApp();
  let r;
  try {
    r = await fetch("/api/eu", { cache: "no-store", signal: AbortSignal.timeout(quem() ? 6000 : 20000) });
    const tipo = r.headers.get("content-type") || "";
    if (!tipo.includes("json")) { if (r.status < 500) { quem({ solto: 1 }); return abreApp(); } throw 0; }
    const j = await r.json();
    if (j.semBanco) { quem({ solto: 1 }); return abreApp(); }
    if (r.status === 401) { quem(null); return porta(); }
    if (!r.ok) throw 0;
    const d = await api("dados", undefined, "GET", { signal: AbortSignal.timeout(20000) }); quem({ id: j.id, usuario: j.usuario }); comeca(j, d);
  } catch {
    const q = quem();
    if (q?.solto) return abreApp();
    if (q?.id && temLocal(q.id)) { comeca(q, {}); return APP.fora(true); }
    document.documentElement.classList.remove("espera"); document.documentElement.classList.add("sem-nav"); for (const s of main.children) s.hidden = true;
    const d = document.createElement("div"); d.className = "band"; d.innerHTML = `<div class="in gap"><h1>Não consegui abrir sua conta</h1><p>Pode ser a internet ou uma falha passageira do servidor. O que você já salvou continua guardado.</p><div><button class="pri">Tentar de novo</button></div></div>`; d.querySelector("button").onclick = () => location.reload(); main.append(d);
  }
})();
}

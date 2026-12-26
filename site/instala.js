// Aplicativo no celular: instalação, uso sem internet e aviso de versão nova.
{
const guarda = "anpd27-app", web = location.protocol.startsWith("http"), solo = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
const barra = document.createElement("div"); barra.id = "barra"; barra.setAttribute("role", "status"); document.body.append(barra);
let fora = web && !navigator.onLine, nova = null, pede = null, offline = false, trocando = false;

function pinta() {
  barra.innerHTML = (nova ? `<div><span>Há uma versão nova do site.</span><button data-app="troca">Atualizar</button></div>` : "")
    + (fora ? `<div><span>${window.CONTA ? "Sem conexão. Seu progresso fica neste aparelho e vai para a conta quando a internet voltar." : "Sem conexão."}</span></div>` : "");
  barra.hidden = !barra.innerHTML;
}
const passos = () => solo ? "<p>Você está usando o aplicativo.</p>"
  : pede ? `<div><button class="pri" data-app="instala">Instalar</button></div>`
  : ios ? "<p>No Safari, toque em <b>Compartilhar</b> e em <b>Adicionar à Tela de Início</b>. Na primeira vez, entre na sua conta de novo pelo aplicativo.</p>"
  : "<p>Abra o menu do navegador e toque em <b>Instalar aplicativo</b> ou <b>Adicionar à tela inicial</b>.</p>";
function mostra() {
  const c = document.getElementById("inst"); let some = false; try { some = !!localStorage.getItem(guarda); } catch {}
  c.hidden = !web || solo || some || !matchMedia("(pointer: coarse)").matches;
  if (!c.hidden) c.innerHTML = `<h3>Instale no celular</h3><p>O site vira um aplicativo e funciona sem internet.</p>${passos()}<div><button data-app="depois">Agora não</button></div>`;
  for (const x of document.querySelectorAll("[data-passos]")) x.innerHTML = passos() + `<p class="mut">${offline ? "Pronto para abrir sem internet neste aparelho." : "Ainda preparando o uso sem internet. Deixe o site aberto por alguns segundos, com conexão."}</p>`;
}
window.APP = { get sem() { return fora; }, fora(x) { if (web && (x || fora)) { fora = x; pinta(); } }, mostra };

document.addEventListener("click", async e => {
  const a = e.target.closest("[data-app]")?.dataset.app;
  if (a === "troca" && nova) { trocando = true; nova.postMessage("troca"); }
  if (a === "depois") { try { localStorage.setItem(guarda, "1"); } catch {} mostra(); }
  if (a === "instala" && pede) { const p = pede; pede = null; await p.prompt(); mostra(); }
});
addEventListener("beforeinstallprompt", e => { e.preventDefault(); pede = e; mostra(); });
addEventListener("appinstalled", () => { try { localStorage.setItem(guarda, "1"); } catch {} pede = null; mostra(); });
addEventListener("offline", () => APP.fora(true)); addEventListener("online", () => { if (!window.CONTA) APP.fora(false); });

if (web && "serviceWorker" in navigator) {
  const sw = navigator.serviceWorker;
  sw.addEventListener("controllerchange", () => { if (trocando) location.reload(); });
  sw.ready.then(() => { offline = true; mostra(); });
  sw.register("/sw.js", { updateViaCache: "none" }).then(r => {
    const olha = () => { if (r.waiting && sw.controller) { nova = r.waiting; pinta(); } };
    olha(); r.addEventListener("updatefound", () => r.installing?.addEventListener("statechange", olha));
    let visto = Date.now(); document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - visto > 36e5) { visto = Date.now(); r.update().catch(() => {}); } });
  }).catch(() => {});
  if (solo) navigator.storage?.persist?.().catch(() => {});
}
pinta(); mostra();
}

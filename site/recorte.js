// Recorta do caderno oficial só as questões pedidas. O PDF é escolhido pela pessoa e fica guardado
// apenas neste navegador (IndexedDB). Nada é enviado ao servidor.
const RECORTE=(()=>{
const abre=()=>new Promise((ok,no)=>{const r=indexedDB.open("anpd-cadernos",1);r.onupgradeneeded=()=>r.result.createObjectStore("pdf");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const op=async(modo,f)=>{const d=await abre();try{return await new Promise((ok,no)=>{const t=d.transaction("pdf",modo),r=f(t.objectStore("pdf"));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
const ids=new Set,docs={};
const pronto=op("readonly",s=>s.getAllKeys()).then(l=>l.forEach(k=>ids.add(k)),()=>{});
let lib;const carrega=()=>lib||(lib=new Promise((ok,no)=>{const s=document.createElement("script");s.src="pdf/pdf.min.js";s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc="pdf/pdf.worker.min.js";ok(pdfjsLib)};s.onerror=()=>{lib=null;s.remove();no(new Error("leitor"))};document.head.append(s)}));

// Linhas de texto na ordem de leitura: página, coluna e altura.
async function linhas(doc,fundo=.96){const L=[];
for(let p=1;p<=doc.numPages;p++){const pg=await doc.getPage(p),v=pg.getViewport({scale:1}),W=v.width,H=v.height,c=await pg.getTextContent(),it=[];
for(const i of c.items){if(!i.str.trim())continue;const[x,y]=v.convertToViewportPoint(i.transform[4],i.transform[5]),h=i.height||Math.hypot(i.transform[2],i.transform[3])||10;if(y<H*.05||y>H*fundo||Math.abs(i.transform[1])>.1)continue;it.push({x,y,w:i.width,h,s:i.str})}
// Uma linha que atravessa o meio da página é faixa ou instrução, não é questão. O vão entre colunas tem cerca de 10 pontos; entre palavras, 3.
const meio=W/2;for(const i of it){const m=it.filter(o=>Math.abs(o.y-i.y)<2.5),e=Math.max(...m.filter(o=>o.x<meio).map(o=>o.x+o.w)),d=Math.min(...m.filter(o=>o.x>=meio-4).map(o=>o.x));i.lg=e>meio+3||e>meio-25&&d<meio+25&&d-e<6}
const larga=i=>i.lg,dir=it.filter(i=>i.x>=meio-4&&i.x<meio+45).length,duas=dir>=3&&it.filter(larga).length<it.length*.5;
for(const col of duas?[0,1]:[0]){const C=it.filter(i=>!duas||(i.x>=meio-4&&!i.lg?1:0)===col).sort((a,b)=>a.y-b.y||a.x-b.x),R=[];
for(const i of C){const u=R.at(-1);if(u&&Math.abs(u.y-i.y)<Math.max(3,i.h*.3))u.i.push(i);else R.push({y:i.y,i:[i]})}
const ls=R.map(r=>{r.i.sort((a,b)=>a.x-b.x);const h=Math.max(...r.i.map(i=>i.h));return{p,col,x:r.i[0].x,x1:Math.max(...r.i.map(i=>i.x+i.w)),y0:r.y-h*.85,y1:r.y+h*.28,s:r.i.map(i=>i.s).join(" ").replace(/\s+/g," ").trim(),x2:r.i.find((i,n)=>n&&i.s.trim())?.x,larga:duas&&r.i.some(larga)}});
const n=ls.filter(l=>!l.larga);if(!ls.length)continue;const xs=(n.length?n:ls).map(l=>l.x).sort((a,b)=>a-b),e=xs[Math.floor(xs.length*.03)],f=Math.max(...(n.length?n:ls).map(l=>l.x1));for(const l of ls){l.r=l.x-e;l.e=e;l.f=duas?Math.min(f,col?W:meio+6):f;L.push(l)}}}
return L}

const CMD=/julgu|judge the/i;
// Acha os números das questões: a sequência crescente mais longa, encostada na margem da coluna.
function numeros(L,de,ate){const C=[];L.forEach((l,j)=>{const m=/^(?:q\s*uest[ãa]o\s*)?0?(\d{1,3})(?=\s|$|_)/i.exec(l.s);if(m&&!l.larga&&Math.abs(l.r)<9&&+m[1]>=de&&+m[1]<=ate)C.push({j,n:+m[1],v:1-(+m[1]-de)*.6,a:null})});
let b=null;for(const c of C){for(const d of C){if(d===c)break;if(d.n<c.n){const v=d.v+1-(c.n-d.n-1)*.6;if(v>=c.v){c.v=v;c.a=d}}}if(!b||c.v>b.v)b=c}
const o={};for(;b;b=b.a)o[b.n]=b.j;return o}

function analisa(L,de,ate,multi){const N=numeros(L,de,ate),ns=Object.keys(N).map(Number).sort((a,b)=>a-b),q={};let ctx=null,longo=null;
const lixo=l=>/^(espaço livre|área livre|rascunho)(?=\s|$)/i.test(l.s),pedaco=(a,b)=>{const o=[];for(let j=a;j<b;j++){const l=L[j],u=o.at(-1);if(lixo(l)||l.larga)continue;if(u&&u.p===l.p&&u.col===l.col){u.y1=l.y1;u.b=j}else o.push({p:l.p,col:l.col,x0:l.e-5,x1:l.f+5,y0:l.y0-3,y1:l.y1,a:j,b:j})}for(const s of o){const n=L[s.b+1];s.y1=Math.min(s.y1+3,n&&n.p===s.p&&n.col===s.col?Math.max(s.y1,n.y0-1):1e4)}return o};
const contexto=(a,b)=>{const t=L.slice(a,b).map(l=>l.s).join(" "),c={id:a,s:pedaco(a,b),n:b-a,t,ate:999};if(multi){const m=/quest(?:ões|ão)[^.]{0,30}?(\d{1,3})\s*(?:a|à|e|até)\s*(\d{1,3})/i.exec(t);if(m)c.ate=+m[2]}if(b-a>=9)longo=c;return c};
if(!ns.length)return q;
const apoioM=(a,b)=>{const i=L.slice(a,b).findIndex(l=>/\b(texto|text|leia)\b/i.test(l.s)),t=L.slice(a,b).map(l=>l.s).join(" ");return i>=0&&/quest|a seguir|abaixo/i.test(t)?a+i:-1};
{let a=N[ns[0]];const b=a;while(a>0&&!L[a-1].larga&&L[a-1].p===L[b].p)a--;if(multi)a=apoioM(a,b);if(a>=0&&a<b)ctx=contexto(a,b)}
ns.forEach((n,k)=>{const a=N[n],b=k<ns.length-1?N[ns[k+1]]:L.length;let c=b;
if(multi){let e=-1;for(let j=a;j<b;j++)if(/^\(?E\)/.test(L[j].s))e=j;if(e>=0){const ie=L[e].x2?L[e].x2-L[e].e:0;c=e+1;while(c<b&&!L[c].larga&&(ie?Math.abs(L[c].r-ie)<=4:L[c].r>5))c++}}
else{const ind=(L[a].x2??L[a+1]?.x??L[a].x+18)-L[a].e;c=a+1;while(c<b&&Math.abs(L[c].r-ind)<=5&&!L[c].larga)c++;const r=L.slice(c,b).map(l=>l.s).join(" ");if(k<ns.length-1&&!CMD.test(r))c=b}
if(ctx&&n>ctx.ate)ctx=null;
const cs=ctx?[ctx]:[];if(ctx&&longo&&longo!==ctx&&ctx.n<9&&/\btexto\b/i.test(ctx.t))cs.unshift(longo);
q[n]={s:pedaco(a,c),t:L.slice(a,c).map(l=>l.s).join(" "),c:cs,p:L[a].p};
if(c<b){if(multi){const i=apoioM(c,b);if(i>=0)ctx=contexto(i,b)}else if(CMD.test(L.slice(c,b).map(l=>l.s).join(" ")))ctx=contexto(c,b)}});return q}

const documento=id=>docs[id]||(docs[id]=(async()=>{const l=await carrega(),b=await op("readonly",s=>s.get(id));if(!b)throw new Error("sem arquivo");const doc=await l.getDocument({data:new Uint8Array(b.slice(0)),isEvalSupported:false}).promise,p=PROVAS.find(x=>x.id===id),t=p.r.replace(/\s/g,"").length;return{doc,q:analisa(await linhas(doc,p.f),p.i,p.i+t-1,p.m)}})().catch(e=>{delete docs[id];throw e}));

// Trecho de página inteira fica num quadro que rola para o lado, para a letra não encolher no celular.
// Desenha uma página por vez e guarda só as duas últimas, para poupar memória no celular.
let fila=Promise.resolve(),pags=[];const DENS=Math.min(2,Math.max(1.5,devicePixelRatio||1));
const pagina=(id,doc,p,esc)=>{const k=id+p+esc,a=pags.find(x=>x.k===k);if(a)return a.c;const c=fila.then(async()=>{const pg=await doc.getPage(p),v=pg.getViewport({scale:esc}),e=document.createElement("canvas");e.width=v.width;e.height=v.height;await pg.render({canvasContext:e.getContext("2d"),viewport:v}).promise;return e});fila=c.catch(()=>{});pags.push({k,c});if(pags.length>2)pags.shift();return c};
async function desenha(id,D,s,txt){const larg=Math.min(680,innerWidth-32),esc=Math.round(Math.min(4,larg*DENS/(s.x1-s.x0))*4)/4,g=await pagina(id,D.doc,s.p,esc),c=document.createElement("canvas"),x=Math.max(0,s.x0*esc),y=Math.max(0,s.y0*esc),w=Math.min(g.width-x,(s.x1-s.x0)*esc),h=Math.min(g.height-y,(s.y1-s.y0)*esc);c.width=w;c.height=h;c.getContext("2d").drawImage(g,x,y,w,h,0,0,w,h);if(txt){c.setAttribute("role","img");c.setAttribute("aria-label",txt)}else c.setAttribute("aria-hidden","true");if(s.x1-s.x0<380)return c;const d=document.createElement("div");d.className="larga";d.tabIndex=0;d.append(c);return d}

// Elemento com o texto de apoio e a questão. `aberto` diz se o apoio já começa aberto.
async function questao(id,n,aberto){const D=await documento(id),q=D.q[n],o=document.createElement("div");o.className="rec";
const inteira=async()=>{const p=q?.p||1;let at=p;const d=document.createElement("div"),r=document.createElement("div");r.className="row";const pinta=async()=>{const v=(await D.doc.getPage(at)).getViewport({scale:1}),c=await desenha(id,D,{p:at,x0:0,y0:0,x1:v.width,y1:v.height},"Página "+at+" do caderno");d.replaceChildren(r,c);m.textContent=`Página ${at} de ${D.doc.numPages}`};const m=document.createElement("span"),bt=(t,k)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{at=Math.min(D.doc.numPages,Math.max(1,at+k));pinta()};return b};r.append(bt("Página anterior",-1),bt("Próxima página",1),m);await pinta();return d};
if(!q){const p=document.createElement("p");p.textContent=`Não consegui separar a questão ${n}. Procure por ela nas páginas do caderno.`;o.append(p,await inteira());return o}
for(const[i,c]of q.c.entries()){const d=document.createElement("details"),s=document.createElement("summary");s.textContent=c.n>=9?"Texto de apoio":"Comando da questão";d.open=aberto(c.id);d.append(s);for(const[j,z]of c.s.entries())d.append(await desenha(id,D,z,j?"":c.t));o.append(d)}
for(const[j,z]of q.s.entries())o.append(await desenha(id,D,z,j?"":q.t));
const d=document.createElement("details"),s=document.createElement("summary");s.textContent="Ver a página inteira";d.append(s);d.ontoggle=async()=>{if(d.open&&d.children.length<2)d.append(await inteira())};o.append(d);return o}

async function salva(id,file){const b=await file.arrayBuffer();if(!/%PDF/.test(new TextDecoder("latin1").decode(b.slice(0,1024))))throw new Error("pdf");await op("readwrite",s=>s.put(b,id));delete docs[id];pags=[];ids.add(id);navigator.storage?.persist?.().catch(()=>{});
let D;try{D=await documento(id)}catch(e){await apaga(id);throw e}const l=REAIS.filter(x=>x.p.id===id),ok=l.filter(x=>D.q[x.n]).length;if(ok<l.length*.5){await apaga(id);throw new Error("outro")}return{ok,n:l.length}}
async function apaga(id){await op("readwrite",s=>s.delete(id));ids.delete(id);delete docs[id];pags=[]}
// Reconhece o caderno pelo nome do arquivo, mesmo com "(1)" ou " 2" no fim.
const limpa=s=>s.toLowerCase().replace(/\.pdf$/,"").replace(/[\s_-]*\(?\d?\)?$/,m=>/[\s(]/.test(m)?"":m).replace(/[^a-z0-9]/g,""),qual=f=>PROVAS.find(p=>limpa(decodeURIComponent(p.u.split("/").pop()))===limpa(f.name));
return{pronto,tem:id=>ids.has(id),n:()=>ids.size,salva,apaga,qual,questao,analisa,documento}})();

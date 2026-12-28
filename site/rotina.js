// Plano montado a partir da rotina de cada usuário. Só vale para contas que gravaram uma rotina em S.d.rot:
// {b: [[dias da semana, início, fim, 1 se a pessoa informou só a quantidade de horas]], s: dia do simulado, i: primeiro dia, p: [um código por dia]}.
// Sem rotina gravada, DIAS e LEITURA continuam como em cronograma.js e leiseca.js.
// Códigos: n folga, o dia do plano pronto, c conteúdo, w revisão da semana, g revisão geral, f temas fracos, s simulado, x descanso, p prova.
// Os números depois da letra são posições no plano pronto.
const ROTINA = (() => {
  const D0 = DIAS.map(d => ({ ...d })), L0 = [...LEITURA], FIM = D0.length - 1;
  const SIMS = D0.filter(d => d.k === "s").map(d => d.i), CORTE = 74;
  const CONTEUDO = D0.filter(d => d.i < CORTE && (!d.k || d.k === "l")).map(d => d.i);
  // Revisão geral, da mais para a menos importante. O dia 113, de leitura leve, fecha sempre o estudo.
  const GERAL = [[74, 75, 76, 77, 78, 79, 81, 82, 83, 84, 88, 89, 90, 91, 92, 93, 94, 95, 99, 100], [80, 85, 86, 96, 98, 109, 110, 111, 112], [97, 102, 103, 104, 105, 106, 107]];
  const DATADA = /inscri|foto|isen|atendimento|local de prova|jurisprud|Separar documento|Dormir|Documento/i;
  const num = d => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - D0[0].d) / 864e5);
  const dia = n => new Date(2026, 11, 24 + n);
  const min = t => { const [h, m] = t.split(":"); return h * 60 + +m; };
  const hora = m => Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : "");
  const blocos = (b, w) => b.filter(x => x[0].includes(w)).map(x => [min(x[1]), min(x[2])]).sort((a, c) => a[0] - c[0]);
  const minutos = (b, w) => blocos(b, w).reduce((s, x) => s + x[1] - x[0], 0);

  // Horário de um pedaço do dia, que começa depois de `ini` minutos de estudo. Quem informou só as horas vê a duração.
  function horario(b, w, ini, dur) {
    const o = [];
    if (b.some(x => x[3] && x[0].includes(w))) return dur < 60 ? dur + " min" : hora(dur);
    for (const [a, z] of blocos(b, w)) {
      const t = z - a;
      if (ini >= t) { ini -= t; continue; }
      const u = Math.min(dur, t - ini);
      if (u > 0) o.push(`${hora(a + ini)} às ${hora(a + ini + u)}`);
      dur -= u; ini = 0; if (dur <= 0) break;
    }
    return o.join(" e ");
  }
  // Divide o dia: discursiva, se houver tempo, depois teoria, revisão espaçada e itens.
  function divide(b, w, disc) {
    const M = minutos(b, w), t = disc && M >= 180 ? 70 : 0, r = M - t, cinco = x => Math.round(x / 5) * 5;
    const v = Math.min(45, Math.max(5, cinco(r * .2))), c = Math.max(5, cinco(r * .32)), a = Math.max(5, r - v - c);
    return { M, a: horario(b, w, 0, a), b: horario(b, w, a, v), c: horario(b, w, a + v, c), w: t ? horario(b, w, a + v + c, t) : "", itens: Math.max(5, Math.min(60, cinco(c / 2.5))) };
  }

  // Lista de dias no formato de cronograma.js, com a leitura de cada um.
  function monta(v) {
    const n0 = num(new Date(v.i + "T00:00")); let ns = 0;
    return v.p.map((c, i) => {
      const t = c[0], u = c.slice(1).split(".").filter(Boolean).map(Number), n = n0 + i, d = dia(n), O = u.map(x => D0[x]);
      if (t === "o") { if (D0[n]?.k === "s") ns++; return { ...D0[n], i, l: L0[n] }; }
      const junta = (l, s) => [...new Set(l.filter(Boolean))].join(s), data = D0[n] && DATADA.test(D0[n].x) ? D0[n].x : "";
      const R = { i, d, m: [], f: "", x: data, k: "", l: "", meu: 1 };
      if (t === "n") return { ...R, k: "n", f: "Folga" };
      if (t === "x" || t === "p") return { ...R, ...D0[t === "x" ? FIM - 1 : FIM], i, d, l: "", meu: 1 };
      if (t === "f") return { ...R, k: "e", f: "Os seus temas mais fracos" };
      const extra = junta([data, ...O.map(o => DATADA.test(o.x) ? "" : o.x)], ". "), m = [...new Set(O.flatMap(o => o.m))];
      if (t === "s") return { ...R, k: "s", f: `Simulado ${++ns} e correção`, x: extra };
      if (t === "w") return { ...R, k: "r", f: "Revisão dos últimos assuntos", m: m.slice(-5) };
      return { ...R, m, x: extra, f: junta(O.map(o => o.f.replace("simulado 6", "último simulado").replace("Páscoa: revisão leve", "Revisão geral: Constituição e poder constituinte")), ". "), k: t === "c" ? "" : O.every(o => o.k === "e") ? "e" : "r", l: junta(u.flatMap(x => (L0[x] || "").split(";")), ";") };
    });
  }

  // Reparte as posições `u`, na ordem, entre os dias. Dia com mais tempo recebe mais; se sobrar dia, `sobra` o preenche.
  function reparte(dias, u, letra, sobra) {
    const o = {}, D = dias.length; if (!D) return o;
    if (u.length >= D) {
      // Um para cada dia; os demais, espalhados conforme o tempo.
      const H = dias.reduce((t, d) => t + d.h, 0), e = u.length - D, p = dias.map(d => Math.max(0, d.h / H * u.length - 1)), P = p.reduce((t, x) => t + x, 0) || 1;
      let ac = 0, dado = 0; const q = p.map((x, j) => { ac += x / P; const n = j === D - 1 ? e : Math.round(ac * e); const r = 1 + n - dado; dado = n; return r; });
      let k = 0; dias.forEach((d, j) => { o[d.n] = letra + u.slice(k, k += q[j]).join("."); });
    } else {
      let k = 0, ult = 0; const vagos = D - u.length;
      dias.forEach((d, j) => {
        if (Math.floor((j + 1) * vagos / D) > Math.floor(j * vagos / D) && k) { o[d.n] = sobra(u.slice(Math.max(ult, k - 5), k)); ult = k; }
        else if (k < u.length) o[d.n] = letra + u[k++]; else o[d.n] = sobra(u.slice(-4));
      });
    }
    return o;
  }

  // Gera os dias de `ini` até a prova. `antes` são os códigos já vividos, que não mudam; `feitos`, as posições já estudadas.
  function gera({ b, s, i }, antes = [], i0 = i, feitos = []) {
    const n0 = num(new Date(i + "T00:00")), sem = [0, 1, 2, 3, 4, 5, 6].reduce((t, w) => t + minutos(b, w), 0), ja = new Set(feitos);
    let livres = []; for (let n = n0; n < FIM - 1; n++) { const h = minutos(b, dia(n).getDay()); if (h) livres.push({ n, h }); }
    const total = livres.length, cod = {}, tam = FIM - n0;
    // Simulados: de 2 a 6, conforme as horas da semana, no dia escolhido e o último até 7 dias antes da prova.
    const datas = livres.filter(d => dia(d.n).getDay() === s && d.n <= FIM - 7).map(d => d.n), H = sem / 60;
    const quer = H >= 24 ? [0, 1, 2, 3, 4, 5] : H >= 18 ? [1, 2, 3, 4, 5] : H >= 12 ? [1, 3, 4, 5] : H >= 8 ? [1, 3, 5] : [2, 5];
    for (const q of [...quer].reverse()) {
      const alvo = n0 + (SIMS[q] / FIM) * tam, c = datas.filter(n => !cod[n] && !Object.keys(cod).some(z => +z <= n));
      if (!c.length || datas.length < 2 && q !== 5) continue;
      const m = q === 5 ? c.at(-1) : c.reduce((a, n) => Math.abs(n - alvo) < Math.abs(a - alvo) ? n : a);
      if (m - n0 >= 6) cod[m] = "s" + SIMS[q];
    }
    const sims = Object.keys(cod).length; livres = livres.filter(d => !cod[d.n]);
    const ultimo = livres.length > 1 ? livres.pop() : null; if (ultimo) cod[ultimo.n] = "g113";
    const cont = CONTEUDO.filter(u => !ja.has(u)), T = livres.reduce((t, d) => t + d.h, 0);
    // Dois terços do tempo para o conteúdo; até três quartos se ficar menos de 1h30 por assunto.
    const parte = cont.length / CONTEUDO.length * (T * .66 / (cont.length || 1) < 90 ? .75 : .66);
    let ac = 0, c = 0; while (c < livres.length && ac < T * parte - 1) ac += livres[c++].h;
    if (cont.length && !c && livres.length) { c = 1; ac = livres[0].h; }
    Object.assign(cod, reparte(livres.slice(0, c), cont, "c", x => "w" + x.join(".")));
    const rev = livres.slice(c), cabe = rev.length * Math.max(1, Math.min(3, Math.ceil(GERAL[0].length / (rev.length || 1)))), ger = [];
    for (const l of GERAL) for (const u of l) if (ger.length < cabe && !ja.has(u) && (u !== 109 || sims)) ger.push(u);
    Object.assign(cod, reparte(rev, ger.sort((x, y) => x - y), "g", () => "f"));
    const p = [...antes]; for (let n = n0; n <= FIM; n++) p.push(n === FIM ? "p" : n === FIM - 1 ? "x" : cod[n] || "n");
    return { v: { b, s, i: i0, p }, semana: sem, dias: total, sims, assuntos: cont.length, porAssunto: cont.length ? ac / cont.length : 0, fimConteudo: c ? livres[c - 1].n : null };
  }
  function erro({ b, s, i }) {
    if (!b.length || b.every(x => !x[0].length)) return "Marque pelo menos um dia e um horário.";
    for (const x of b) {
      if (!x[0].length) return "Há um horário sem dia marcado. Marque os dias ou remova o horário.";
      if (!/^\d\d:\d\d$/.test(x[1]) || !/^\d\d:\d\d$/.test(x[2])) return "Preencha o começo e o fim de cada horário.";
      if (min(x[2]) - min(x[1]) < 20) return "Cada horário precisa de pelo menos 20 minutos e terminar no mesmo dia.";
    }
    for (const w of [0, 1, 2, 3, 4, 5, 6]) { const l = blocos(b, w); if (l.some((x, j) => j && x[0] < l[j - 1][1])) return "Dois horários do mesmo dia se sobrepõem."; }
    if (!/^\d{4}-\d\d-\d\d$/.test(i) || num(new Date(i + "T00:00")) > FIM - 7) return "Escolha uma data de início até 11 de abril de 2027.";
    if (!minutos(b, s)) return "Escolha para o simulado um dia em que você estuda.";
    return "";
  }
  // Troca o conteúdo de DIAS e LEITURA, que o resto do site usa. Sem rotina, volta ao plano pronto.
  function aplica(v) {
    const D = v?.p ? monta(v) : D0.map(d => ({ ...d }));
    DIAS.splice(0, DIAS.length, ...D); LEITURA.splice(0, LEITURA.length, ...(v?.p ? D.map(d => d.l) : L0));
  }
  return { gera, monta, aplica, erro, divide, minutos, hora, horario, num, dia, FIM, CONTEUDO };
})();

/* Motor d'exercicis interactius amb autocorrecció.
   Cada pestanya es defineix amb registrar({...}) — vegeu README.md. */
const TEMES = [];
function registrar(tema) { TEMES.push(tema); }

/* ---------- Analitzador d'expressions (per corregir) ---------- */
function analitza(text) {
  let s = String(text).trim().toLowerCase()
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/[−–—]/g, "-").replace(/[×·]/g, "*").replace(/[÷:]/g, "/")
    .replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/\s+/g, "");
  if (!s) throw new Error("buit");
  let i = 0;
  const vars = new Set();
  const peek = () => s[i];
  function expr() {
    let v = term();
    while (peek() === "+" || peek() === "-") {
      const op = s[i++], d = term(), e = v;
      v = op === "+" ? (E) => e(E) + d(E) : (E) => e(E) - d(E);
    }
    return v;
  }
  function term() {
    let v = unari();
    for (;;) {
      const c = peek();
      if (c === "*" || c === "/") {
        i++; const d = unari(), e = v;
        v = c === "*" ? (E) => e(E) * d(E) : (E) => e(E) / d(E);
      } else if (c !== undefined && (c === "(" || /[a-z0-9.]/.test(c))) {
        const d = potencia(), e = v;           // multiplicació implícita
        v = (E) => e(E) * d(E);
      } else return v;
    }
  }
  function unari() {
    if (peek() === "-") { i++; const v = unari(); return (E) => -v(E); }
    if (peek() === "+") { i++; return unari(); }
    return potencia();
  }
  function potencia() {
    const b = atom();
    if (peek() === "^") {
      i++; const e = unari();
      return (E) => Math.pow(b(E), e(E));
    }
    return b;
  }
  function atom() {
    const c = peek();
    if (c === "(") {
      i++; const v = expr();
      if (peek() !== ")") throw new Error("parèntesi");
      i++; return v;
    }
    if (c !== undefined && /[0-9.]/.test(c)) {
      const m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(i));
      if (!m) throw new Error("número");
      i += m[0].length; const n = parseFloat(m[0]);
      return () => n;
    }
    if (c !== undefined && /[a-z]/.test(c)) {
      const m = /^(sqrt|pi|abs)/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        if (m[0] === "pi") return () => Math.PI;
        if (peek() !== "(") throw new Error("funció");
        const a = atom();
        return m[0] === "sqrt" ? (E) => Math.sqrt(a(E)) : (E) => Math.abs(a(E));
      }
      i++; const nom = c; vars.add(nom);
      return (E) => E[nom];
    }
    throw new Error("sintaxi");
  }
  const f = expr();
  if (i < s.length) throw new Error("sintaxi");
  return { f, vars: [...vars] };
}

const iguals = (a, b, tol = 1e-6) =>
  Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

function valor(text) {
  const t = String(text).trim().toLowerCase().replace(/^[a-z]\s*=\s*/, "");
  const { f, vars } = analitza(t);
  if (vars.length) throw new Error("variable");
  return f({});
}

/* ---------- Correcció per tipus ---------- */
const CORRECTORS = {
  numero(resp, camp) {
    const esperat = typeof camp.resposta === "number" ? camp.resposta : valor(camp.resposta);
    return iguals(valor(resp), esperat, camp.tolerancia ?? 1e-6);
  },
  expressio(resp, camp) {
    const a = analitza(resp.replace(/^[a-z]\(?[a-z]?\)?\s*=\s*/i, ""));
    const b = analitza(camp.resposta);
    const vars = [...new Set([...a.vars, ...b.vars])];
    if (vars.some((v) => !b.vars.includes(v))) return false;
    for (let k = 0; k < 8; k++) {
      const E = {};
      vars.forEach((v) => (E[v] = Math.round((Math.random() * 18 - 9) * 100) / 100 + 0.37));
      if (!iguals(a.f(E), b.f(E), 1e-6)) return false;
    }
    return true;
  },
  conjunt(resp, camp) {
    const llista = (t) => String(t).replace(/\bi\b|\bo\b/gi, ";").replace(/[a-z]\s*=/gi, "")
      .split(";").map((x) => x.trim()).filter(Boolean).map(valor).sort((x, y) => x - y);
    const a = llista(resp), b = Array.isArray(camp.resposta) ? camp.resposta.map(valor).sort((x, y) => x - y) : llista(camp.resposta);
    return a.length === b.length && a.every((x, k) => iguals(x, b[k]));
  },
  text(resp, camp) {
    const norm = (t) => String(t).trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ");
    const admeses = [].concat(camp.resposta);
    return admeses.some((x) => norm(x) === norm(resp));
  },
  opcions(resp, camp) {
    return Number(resp) === camp.resposta;
  },
};

function campsDe(ex) {
  if (ex.camps) return ex.camps;
  return [{ tipus: ex.tipus || "numero", resposta: ex.resposta, opcions: ex.opcions, tolerancia: ex.tolerancia }];
}

/* ---------- Estat guardat ---------- */
const GUARDAT = "matematiques-v1";
let estat = {};
try { estat = JSON.parse(localStorage.getItem(GUARDAT)) || {}; } catch (e) { estat = {}; }
const desa = () => { try { localStorage.setItem(GUARDAT, JSON.stringify(estat)); } catch (e) {} };
const clau = (tema, k) => tema.id + ":" + k;

/* ---------- Interfície ---------- */
const $ = (s) => document.querySelector(s);
function crea(tag, attrs = {}, html) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v; else e.setAttribute(k, v);
  }
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function formula(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, { delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
    ], throwOnError: false });
  }
}

let temaActual = null;

function mostraTema(tema) {
  temaActual = tema;
  history.replaceState(null, "", "#" + tema.id);
  document.querySelectorAll("#pestanyes button").forEach((b) =>
    b.setAttribute("aria-selected", b.dataset.id === tema.id));
  const cont = $("#contingut");
  cont.innerHTML = "";

  const resum = crea("div", { class: "resum" });
  resum.append(crea("h2", {}, tema.nom));
  const punts = crea("span", { class: "punts" });
  const reinici = crea("button", {}, "Reinicia");
  reinici.onclick = () => {
    if (!confirm("Vols esborrar les respostes d'aquesta pestanya?")) return;
    tema.exercicis.forEach((_, k) => delete estat[clau(tema, k)]);
    desa(); mostraTema(tema);
  };
  const dreta = crea("div"); dreta.append(punts, " ", reinici);
  resum.append(dreta);
  cont.append(resum);
  if (tema.descripcio) cont.append(crea("p", { class: "descripcio" }, tema.descripcio));

  const actualitzaPunts = () => {
    const bones = tema.exercicis.filter((_, k) => estat[clau(tema, k)]?.ok).length;
    punts.textContent = `${bones} / ${tema.exercicis.length} correctes`;
  };

  tema.exercicis.forEach((ex, k) => cont.append(targeta(tema, ex, k, actualitzaPunts)));
  if (!tema.exercicis.length) cont.append(crea("p", { class: "buit" }, "Encara no hi ha exercicis."));
  actualitzaPunts();
  formula(cont);
}

function targeta(tema, ex, k, actualitzaPunts) {
  const id = clau(tema, k);
  const guardat = estat[id] || {};
  const camps = campsDe(ex);
  const card = crea("section", { class: "exercici" });
  card.append(crea("p", { class: "enunciat" }, `<b>${k + 1}.</b> ${ex.enunciat}`));

  const zona = crea("div", { class: "camps" });
  const lectors = camps.map((c, j) => {
    const prev = guardat.resp?.[j];
    if (c.tipus === "opcions") {
      const llista = crea("div", { class: "opcions" });
      c.opcions.forEach((o, n) => {
        const l = crea("label");
        const r = crea("input", { type: "radio", name: id + "-" + j, value: n });
        if (String(prev) === String(n)) r.checked = true;
        l.append(r, " ");
        l.insertAdjacentHTML("beforeend", o);
        llista.append(l);
      });
      zona.append(llista);
      return () => llista.querySelector("input:checked")?.value ?? "";
    }
    const w = crea("div", { class: "camp" });
    if (c.etiqueta) w.append(crea("span", {}, c.etiqueta));
    const inp = crea("input", { type: "text", autocomplete: "off", spellcheck: "false", placeholder: c.pista_camp || "" });
    inp.value = prev || "";
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") comprova(); });
    w.append(inp);
    if (c.unitat) w.append(crea("span", {}, c.unitat));
    zona.append(w);
    return () => inp.value;
  });
  card.append(zona);

  const accions = crea("div", { class: "accions" });
  const bComprova = crea("button", { class: "comprova" }, "Comprova");
  accions.append(bComprova);
  const extra = crea("div");
  const fb = crea("div", { class: "feedback", "aria-live": "polite" });

  if (ex.pista) {
    const b = crea("button", {}, "Pista");
    b.onclick = () => { extra.innerHTML = `<div class="pista">💡 ${ex.pista}</div>`; formula(extra); };
    accions.append(b);
  }
  if (ex.solucio) {
    const b = crea("button", {}, "Mostra la solució");
    b.onclick = () => { extra.innerHTML = `<div class="solucio"><b>Solució:</b> ${ex.solucio}</div>`; formula(extra); };
    accions.append(b);
  }
  card.append(accions, fb, extra);

  function pinta(ok, msg) {
    card.classList.toggle("ok", ok === true);
    card.classList.toggle("ko", ok === false);
    fb.textContent = msg;
  }
  function comprova() {
    const resp = lectors.map((l) => l());
    if (resp.some((r) => String(r).trim() === "")) { pinta(null, "Omple tots els camps."); return; }
    let ok = true, error = false;
    camps.forEach((c, j) => {
      try { if (!CORRECTORS[c.tipus || "numero"](String(resp[j]), c)) ok = false; }
      catch (e) { error = true; }
    });
    if (error) { pinta(false, "No entenc la resposta. Revisa el format (p. ex. 3/4, 0,75, 2x+1)."); return; }
    estat[id] = { resp, ok };
    desa();
    pinta(ok, ok ? "✔ Correcte!" : "✘ No és correcte, torna-ho a provar.");
    actualitzaPunts();
  }
  bComprova.onclick = comprova;
  if (guardat.resp) pinta(guardat.ok, guardat.ok ? "✔ Correcte!" : "✘ No és correcte, torna-ho a provar.");
  return card;
}

function iniciar() {
  const nav = $("#pestanyes");
  TEMES.forEach((t) => {
    const b = crea("button", { role: "tab", "data-id": t.id }, t.nom);
    b.onclick = () => mostraTema(t);
    nav.append(b);
  });
  const inicial = TEMES.find((t) => "#" + t.id === location.hash) || TEMES[0];
  if (inicial) mostraTema(inicial);
  else $("#contingut").innerHTML = '<p class="buit">Encara no hi ha cap pestanya.</p>';
  window.addEventListener("load", () => temaActual && formula($("#contingut")));
}

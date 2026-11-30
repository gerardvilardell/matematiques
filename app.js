/* Motor d'exercicis interactius amb autocorrecció.
   Cada pestanya es defineix amb registrar({...}) — vegeu README.md. */
const TEMES = [];
function registrar(tema) { TEMES.push(tema); }

/* ---------- Idioma (ca / es) ---------- */
const UI = {
  ca: { subtitol: "Exercicis interactius amb autocorrecció", peu: "Entra amb el teu nom perquè es guardin les teves respostes.",
    reinicia: "Reinicia", confirmaReinici: "Vols esborrar les respostes d'aquesta pestanya?", correctes: "correctes", incorrectes: "incorrectes", okParcial: "✔ Les respostes que has escrit són correctes.",
    comprova: "Comprova", pista: "Pista", pistaSeg: "Pista següent", capPista: "No hi ha més pistes", pas: "Pas",
    solucioBtn: "Mostra la solució", solucio: "Solució", ok: "✔ Correcte!", ko: "✘ No és correcte, torna-ho a provar.",
    buit: "Escriu la resposta abans de comprovar.", format: "No entenc la resposta. Revisa el format (p. ex. 3/4, 0,75, 2x+1).",
    alumneEtiqueta: "El teu nom o codi", entra: "Entra", surt: "Surt", benvingut: "Benvingut/da",
    alumneAvis: "",
    desatOk: "✔ Respostes desades", desatError: "⚠ No s'ha pogut desar al servidor (es guarden només en aquest navegador)", desant: "Desant…",
    cap: "Encara no hi ha exercicis.", capTema: "Encara no hi ha cap pestanya.", titol: "Matemàtiques · Exercicis interactius" },
  es: { subtitol: "Ejercicios interactivos con autocorrección", peu: "Entra con tu nombre para que se guarden tus respuestas.",
    reinicia: "Reiniciar", confirmaReinici: "¿Quieres borrar las respuestas de esta pestaña?", correctes: "correctos", incorrectes: "incorrectos", okParcial: "✔ Las respuestas que has escrito son correctas.",
    comprova: "Comprobar", pista: "Pista", pistaSeg: "Siguiente pista", capPista: "No hay más pistas", pas: "Paso",
    solucioBtn: "Mostrar la solución", solucio: "Solución", ok: "✔ ¡Correcto!", ko: "✘ No es correcto, inténtalo de nuevo.",
    buit: "Escribe la respuesta antes de comprobar.", format: "No entiendo la respuesta. Revisa el formato (p. ej. 3/4, 0,75, 2x+1).",
    alumneEtiqueta: "Tu nombre o código", entra: "Entrar", surt: "Salir", benvingut: "Bienvenido/a",
    alumneAvis: "",
    desatOk: "✔ Respuestas guardadas", desatError: "⚠ No se ha podido guardar en el servidor (solo se guardan en este navegador)", desant: "Guardando…",
    cap: "Todavía no hay ejercicios.", capTema: "Todavía no hay ninguna pestaña.", titol: "Matemáticas · Ejercicios interactivos" },
};
let lang = "ca";
try { lang = localStorage.getItem("matematiques-lang") || ((navigator.language || "").startsWith("es") ? "es" : "ca"); } catch (e) {}
const u = (k) => UI[lang][k];
// Un text pot ser un string o {ca: "...", es: "..."}
const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("ca" in v || "es" in v)) ? (v[lang] ?? v.ca ?? v.es) : v;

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
    const sup = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
    const norm = (t) => String(t).trim().toLowerCase().normalize("NFC")
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => "^" + [...m].map((c) => sup[c]).join(""))
      .replace(/\*\*/g, "^").replace(/[−–]/g, "-").replace(/[·×]/g, "*")
      .replace(/\s+/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "");
    const admeses = [].concat(camp.resposta);
    return admeses.some((x) => norm(x) === norm(resp));
  },
  // producte de `n` factors iguals a `base` (resposta: [base, n]); no es calcula el resultat
  producte(resp, camp) {
    const [base, n] = camp.resposta;
    const factors = String(resp).replace(/,/g, ".").split(/[*·×]|(?<=\d)\s*x\s*(?=\d)/i).map((f) => f.trim());
    if (factors.length !== n) return false;
    return factors.every((f) => f !== "" && iguals(valor(f), base));
  },
  opcions(resp, camp) {
    return Number(resp) === camp.resposta;
  },
};

function campsDe(ex) {
  if (ex.camps) return ex.camps;
  return [{ tipus: ex.tipus || "numero", resposta: ex.resposta, opcions: ex.opcions, tolerancia: ex.tolerancia }];
}

/* Avalua cada camp: null = sense resposta (s'ignora), true = bé, false = malament.
   `format` és cert si alguna resposta no s'ha pogut interpretar. */
function avalua(camps, resp) {
  let format = false;
  const bons = camps.map((c, j) => {
    const r = resp?.[j];
    if (r === undefined || r === null || String(r).trim() === "") return null;
    try { return !!CORRECTORS[c.tipus || "numero"](String(r), c); }
    catch (e) { format = true; return false; }
  });
  return { bons, format };
}
// Recompte d'una pestanya: només compten els camps que s'han respost
function recompte(tema) {
  let bons = 0, mals = 0, total = 0;
  tema.exercicis.forEach((ex, k) => {
    const camps = campsDe(ex);
    total += camps.length;
    const g = estat[clau(tema, k)];
    if (!g?.resp) return;
    avalua(camps, g.resp).bons.forEach((b) => { if (b === true) bons++; else if (b === false) mals++; });
  });
  return { bons, mals, total };
}

/* ---------- Estat guardat ---------- */
/* Les respostes es guarden al navegador (còpia local) i, si l'alumne ha entrat
   amb el seu nom, també al servidor (guarda.php), d'on es recuperen en tornar. */
const GUARDAT = "matematiques-v1";
const SERVIDOR = "guarda.php";
let alumne = "";
try { alumne = localStorage.getItem("matematiques-alumne") || ""; } catch (e) {}
const claulocal = () => GUARDAT + (alumne ? ":" + alumne.toLowerCase() : "");
let estat = {};
function carregaLocal() {
  try { estat = JSON.parse(localStorage.getItem(claulocal())) || {}; } catch (e) { estat = {}; }
}
carregaLocal();
const desa = () => { try { localStorage.setItem(claulocal(), JSON.stringify(estat)); } catch (e) {} };
const clau = (tema, k) => tema.id + ":" + k;

let pendents = {};      // canvis encara no enviats al servidor
let temporitzador = null;
let estatServidor = ""; // "", "ok", "error", "desant"
function posa(k, valor) {
  if (valor === null) delete estat[k]; else estat[k] = valor;
  desa();
  if (!alumne) return;
  pendents[k] = valor;
  estatServidor = "desant"; pintaEstat();
  clearTimeout(temporitzador);
  temporitzador = setTimeout(envia, 400);
}
async function envia() {
  if (!alumne || !Object.keys(pendents).length) return;
  const canvis = pendents; pendents = {};
  try {
    const r = await fetch(SERVIDOR, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ alumne, canvis }), keepalive: true });
    if (!r.ok) throw new Error(r.status);
    estatServidor = "ok";
  } catch (e) {
    pendents = { ...canvis, ...pendents };   // es tornarà a provar amb el pròxim canvi
    estatServidor = "error";
  }
  pintaEstat();
}
async function carregaServidor() {
  if (!alumne) { estatServidor = ""; pintaEstat(); return; }
  try {
    const r = await fetch(SERVIDOR + "?alumne=" + encodeURIComponent(alumne), { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const dades = await r.json();
    const srv = dades.estat || {};
    // el servidor mana; el que només hi ha en local s'hi puja
    Object.keys(estat).forEach((k) => { if (!(k in srv)) pendents[k] = estat[k]; });
    estat = { ...estat, ...srv };
    desa();
    estatServidor = "ok";
    if (Object.keys(pendents).length) envia();
    if (temaActual) mostraTema(temaActual);
  } catch (e) {
    estatServidor = "error";
  }
  pintaEstat();
}
function pintaEstat() {
  const el = document.querySelector("#alumne-estat");
  if (!el) return;
  const m = { "": alumne ? "" : u("alumneAvis"), ok: u("desatOk"), error: u("desatError"), desant: u("desant") };
  el.textContent = m[estatServidor] ?? "";
  el.dataset.estat = estatServidor;
}
function entra(nom) {
  nom = nom.trim().slice(0, 40);
  if (!nom) return;
  envia();
  alumne = nom;
  try { localStorage.setItem("matematiques-alumne", alumne); } catch (e) {}
  carregaLocal(); pendents = {};
  if (temaActual) mostraTema(temaActual);
  carregaServidor();
  pintaAlumne();
}
function surt() {
  envia();
  alumne = ""; pendents = {}; estatServidor = "";
  try { localStorage.removeItem("matematiques-alumne"); } catch (e) {}
  carregaLocal();
  if (temaActual) mostraTema(temaActual);
  pintaAlumne();
}
function pintaAlumne() {
  const inp = document.querySelector("#alumne-nom");
  if (!inp) return;
  inp.placeholder = u("alumneEtiqueta");
  inp.setAttribute("aria-label", u("alumneEtiqueta"));
  document.querySelector("#alumne-entra").textContent = u("entra");
  document.querySelector("#benvinguda-text").textContent = u("benvingut");
  document.querySelector("#alumne-nom-text").textContent = alumne;
  document.querySelector("#alumne-surt").textContent = u("surt");
  // amb nom: es mostra «Benvingut/da NOM» i el botó Surt; sense nom: el camp i el botó Entra
  document.querySelector("#alumne-form").hidden = !!alumne;
  document.querySelector("#alumne-benvinguda").hidden = !alumne;
  if (!alumne) inp.value = "";
  pintaEstat();
}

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
  document.querySelectorAll("#menu-llista button").forEach((b) =>
    b.setAttribute("aria-current", b.dataset.id === tema.id ? "true" : "false"));
  const nomMenu = $("#menu-nom");
  if (nomMenu) nomMenu.textContent = tr(tema.nom);
  const cont = $("#contingut");
  cont.innerHTML = "";

  const resum = crea("div", { class: "resum" });
  resum.append(crea("h2", {}, tr(tema.nom)));
  const punts = crea("span", { class: "punts" });
  const reinici = crea("button", {}, u("reinicia"));
  reinici.onclick = () => {
    if (!confirm(u("confirmaReinici"))) return;
    tema.exercicis.forEach((_, k) => posa(clau(tema, k), null));   // també l'esborra del servidor
    mostraTema(tema);
  };
  const dreta = crea("div"); dreta.append(punts, " ", reinici);
  resum.append(dreta);
  cont.append(resum);
  if (tema.descripcio) cont.append(crea("p", { class: "descripcio" }, tr(tema.descripcio)));

  const actualitzaPunts = () => {
    const { bons, mals, total } = recompte(tema);
    punts.textContent = `${bons} / ${total} ${u("correctes")}` + (mals ? ` · ${mals} ${u("incorrectes")}` : "");
  };

  tema.exercicis.forEach((ex, k) => cont.append(targeta(tema, ex, k, actualitzaPunts)));
  if (!tema.exercicis.length) cont.append(crea("p", { class: "buit" }, u("cap")));
  actualitzaPunts();
  formula(cont);
}

function targeta(tema, ex, k, actualitzaPunts) {
  const id = clau(tema, k);
  const guardat = estat[id] || {};
  const camps = campsDe(ex);
  const card = crea("section", { class: "exercici" });
  card.append(crea("p", { class: "enunciat" }, `<b>${ex.num ?? k + 1}.</b> ${tr(ex.enunciat)}`));

  const zona = crea("div", { class: "camps" });
  const inputs = [];
  const lectors = camps.map((c, j) => {
    const prev = guardat.resp?.[j];
    if (c.tipus === "opcions") {
      const llista = crea("div", { class: "opcions" });
      c.opcions.forEach((o, n) => {
        const l = crea("label");
        const r = crea("input", { type: "radio", name: id + "-" + j, value: n });
        if (String(prev) === String(n)) r.checked = true;
        l.append(r, " ");
        l.insertAdjacentHTML("beforeend", tr(o));
        llista.append(l);
      });
      zona.append(llista);
      return () => llista.querySelector("input:checked")?.value ?? "";
    }
    const w = crea("div", { class: "camp" });
    if (c.etiqueta) w.append(crea("span", {}, tr(c.etiqueta)));
    const inp = crea("input", { type: "text", autocomplete: "off", spellcheck: "false", placeholder: tr(c.pista_camp) || "" });
    inp.value = prev || "";
    inputs[j] = inp;
    if (c.ample) inp.style.width = c.ample;
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") comprova(); });
    w.append(inp);
    if (c.unitat) w.append(crea("span", {}, tr(c.unitat)));
    zona.append(w);
    return () => inp.value;
  });
  card.append(zona);

  const accions = crea("div", { class: "accions" });
  const bComprova = crea("button", { class: "comprova" }, u("comprova"));
  accions.append(bComprova);
  const extra = crea("div");
  const fb = crea("div", { class: "feedback", "aria-live": "polite" });

  if (ex.pistes && ex.pistes.length) {
    // pistes pas a pas: cada clic en descobreix una més
    let mostrades = 0;
    const b = crea("button", {}, u("pista"));
    const llista = crea("div", { class: "pista" });
    llista.hidden = true;
    extra.append(llista);
    b.onclick = () => {
      if (mostrades >= ex.pistes.length) return;
      llista.hidden = false;
      llista.append(crea("div", {}, `💡 <b>${u("pas")} ${mostrades + 1}:</b> ${tr(ex.pistes[mostrades])}`));
      mostrades++;
      b.textContent = mostrades < ex.pistes.length ? `${u("pistaSeg")} (${mostrades}/${ex.pistes.length})` : u("capPista");
      b.disabled = mostrades >= ex.pistes.length;
      formula(llista);
    };
    accions.append(b);
  } else if (ex.pista) {
    const b = crea("button", {}, u("pista"));
    b.onclick = () => { extra.innerHTML = `<div class="pista">💡 ${tr(ex.pista)}</div>`; formula(extra); };
    accions.append(b);
  }
  if (ex.solucio) {
    const b = crea("button", {}, u("solucioBtn"));
    b.onclick = () => { extra.innerHTML = `<div class="solucio"><b>${u("solucio")}:</b> ${tr(ex.solucio)}</div>`; formula(extra); };
    accions.append(b);
  }
  card.append(accions, fb, extra);

  function pinta(ok, msg) {
    card.classList.toggle("ok", ok === true);
    card.classList.toggle("ko", ok === false);
    fb.textContent = msg;
  }
  // Pinta colors i missatge. Els camps buits s'ignoren: ni bé ni malament.
  function mostraResultat(resp) {
    const { bons, format } = avalua(camps, resp);
    bons.forEach((b, j) => {
      if (!inputs[j]) return;
      inputs[j].style.borderColor = b === null ? "" : b ? "var(--bo)" : "var(--mal)";
      inputs[j].style.background = b === null ? "" : b ? "var(--bo-fons)" : "var(--mal-fons)";
    });
    const nBons = bons.filter((x) => x === true).length;
    const nMals = bons.filter((x) => x === false).length;
    const buits = bons.filter((x) => x === null).length;
    if (nMals) pinta(false, format ? u("format") : u("ko"));
    else if (nBons) pinta(true, buits ? u("okParcial") : u("ok"));
    else pinta(null, u("buit"));
    return nBons + nMals;
  }
  function comprova() {
    const resp = lectors.map((l) => l());
    const respostes = mostraResultat(resp);
    if (!respostes) return;
    posa(id, { resp, ok: avalua(camps, resp).bons.every((x) => x === true) });
    actualitzaPunts();
  }
  bComprova.onclick = comprova;
  // en tornar a escriure, es neteja el color del camp
  inputs.forEach((i) => i.addEventListener("input", () => { i.style.borderColor = ""; i.style.background = ""; }));
  if (guardat.resp) mostraResultat(guardat.resp);
  return card;
}

function obreMenu(obert) {
  const btn = $("#menu-btn"), llista = $("#menu-llista");
  if (!btn) return;
  llista.hidden = !obert;
  btn.setAttribute("aria-expanded", obert ? "true" : "false");
}

function pintaNav() {
  const nav = $("#pestanyes");
  nav.innerHTML = "";
  const btn = crea("button", { id: "menu-btn", "aria-haspopup": "true", "aria-expanded": "false", "aria-controls": "menu-llista" },
    '<span id="menu-nom"></span><span class="fletxa" aria-hidden="true">▾</span>');
  const llista = crea("div", { id: "menu-llista", role: "menu" });
  llista.hidden = true;
  TEMES.forEach((t) => {
    const b = crea("button", { role: "menuitem", "data-id": t.id }, tr(t.nom));
    b.onclick = () => { obreMenu(false); mostraTema(t); btn.focus(); };
    llista.append(b);
  });
  btn.onclick = (e) => { e.stopPropagation(); obreMenu(llista.hidden); };
  nav.append(btn, llista);
  if (temaActual) {
    $("#menu-nom").textContent = tr(temaActual.nom);
    llista.querySelectorAll("button").forEach((b) => b.setAttribute("aria-current", b.dataset.id === temaActual.id ? "true" : "false"));
  }
}

// es tanca en clicar fora o amb Esc
document.addEventListener("click", (e) => { if (!e.target.closest("#pestanyes")) obreMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { obreMenu(false); $("#menu-btn")?.focus(); } });

function textosFixos() {
  document.documentElement.lang = lang;
  document.title = u("titol");
  $("#subtitol").textContent = u("subtitol");
  $("#peu").textContent = u("peu");
  document.querySelectorAll("#idioma button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  pintaAlumne();
}

function canviaIdioma(nou) {
  lang = nou;
  try { localStorage.setItem("matematiques-lang", lang); } catch (e) {}
  textosFixos();
  pintaNav();
  if (temaActual) mostraTema(temaActual);
}

function iniciar() {
  document.querySelectorAll("#idioma button").forEach((b) => (b.onclick = () => canviaIdioma(b.dataset.lang)));
  $("#alumne-entra").onclick = () => entra($("#alumne-nom").value);
  $("#alumne-nom").addEventListener("keydown", (e) => { if (e.key === "Enter") entra(e.target.value); });
  $("#alumne-surt").onclick = surt;
  textosFixos();
  const inicial = TEMES.find((t) => "#" + t.id === location.hash) || TEMES[0];
  temaActual = inicial || null;
  pintaNav();
  if (inicial) mostraTema(inicial);
  else $("#contingut").innerHTML = '<p class="buit">' + u("capTema") + "</p>";
  window.addEventListener("load", () => temaActual && formula($("#contingut")));
  carregaServidor();
}

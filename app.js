/* Le monde d'Adam B. — application */
(function () {
"use strict";
const app = document.getElementById("app");
const CH = window.CHAPTERS, C = window.CONTENT, FL = window.FLAGS;
const byId = Object.fromEntries(CH.map(c => [c.id, c]));

/* ---------------- outils ---------------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmt = n => { const s = (Math.round(n * 1000) / 1000).toString().replace(".", ","); const [i, d] = s.split(","); return i.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d ? "," + d : ""); };
const toNum = s => parseFloat(String(s).replace(/\s/g, "").replace(",", "."));

let mem = {};
const KEY = "adamb-v1";
const store = {
  load() { try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { mem = {}; } mem.ex = mem.ex || {}; mem.essai = mem.essai || {}; mem.quiz = mem.quiz || {}; },
  save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } updateStars(); }
};
store.load();
function quizStars(k) { const r = mem.quiz[k]; if (!r) return 0; const p = r.best / r.total; return p >= 1 ? 3 : p >= 0.7 ? 2 : p >= 0.4 ? 1 : 0; }
function countStars() {
  let s = 0;
  for (const id in mem.ex) for (const n in mem.ex[id]) if (mem.ex[id][n] === "ok") s++;
  for (const k in mem.quiz) s += quizStars(k);
  return s;
}
function updateStars() { const el = document.getElementById("star-count"); if (el) el.textContent = countStars(); }
function saveQuiz(key, score, total) {
  const r = mem.quiz[key];
  if (!r || score / total > r.best / r.total) mem.quiz[key] = { best: score, total };
  store.save();
}
function toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800); }
function confetti(n = 26) {
  const em = ["⭐", "🌟", "✨", "🪐", "🎉", "🏎️", "🌙"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("div"); d.className = "confetti"; d.textContent = pick(em);
    d.style.left = Math.random() * 100 + "vw"; d.style.animationDelay = Math.random() * .6 + "s"; document.body.appendChild(d);
    setTimeout(() => d.remove(), 3200);
  }
}
function lightbox(src) {
  const d = document.createElement("div"); d.className = "lightbox"; d.innerHTML = `<img src="${src}" alt="">`;
  d.onclick = () => d.remove(); document.body.appendChild(d);
}
window.addEventListener("click", e => { const im = e.target.closest("img[data-zoom]"); if (im) lightbox(im.dataset.zoom || im.src); });

const LEVELS = { CE2: "CE2", CM1: "CM1", CM2: "CM2" };
const SUBJ_ORDER = ["maths", "francais", "monde", "sciences", "geo", "histoire", "emc", "anglais"];
const SUBJ_EMO = { maths: "📐", francais: "📖", monde: "🔬", sciences: "🧪", geo: "🌍", histoire: "🏰", emc: "🤝", anglais: "🇬🇧", astro: "🔭" };
function chapProgress(c) {
  const st = mem.ex[c.id] || {}; const ok = Object.values(st).filter(v => v === "ok").length;
  return { ok, tot: c.corrige.length };
}
function chapItem(c, showLevel) {
  const p = chapProgress(c);
  const prog = p.ok ? `<span class="prog">⭐ ${p.ok}/${p.tot}</span>` : `<span class="prog muted">${p.tot ? "✏️ " + p.tot + " activités" : "📖"}</span>`;
  return `<a class="chap s-${c.subject}" href="#/chap/${c.id}"><span class="num">${c.num || "★"}</span><span><span class="th">${showLevel ? esc(c.level === "astro" ? "Astronomie" : c.level) + " · " : ""}${esc(c.theme)}</span><br><span class="t">${esc(c.title)}</span></span>${prog}</a>`;
}

/* ---------------- illustration d'accueil ---------------- */
const HERO_SVG = `<svg viewBox="0 0 400 300" role="img" aria-label="Ciel étoilé avec la Lune, Saturne et une voiture de course">
<defs><radialGradient id="g1" cx="40%" cy="35%"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#e9dcae"/></radialGradient>
<linearGradient id="g2" x1="0" x2="1"><stop offset="0" stop-color="#f4d28a"/><stop offset="1" stop-color="#d9a35a"/></linearGradient></defs>
<g fill="#fff">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 190}" r="${(i % 3) * .6 + .6}" opacity="${.4 + (i % 5) / 8}"/>`).join("")}</g>
<circle cx="300" cy="70" r="44" fill="url(#g1)"/><circle cx="286" cy="58" r="7" fill="#d8cc9c"/><circle cx="315" cy="85" r="5" fill="#d8cc9c"/><circle cx="305" cy="52" r="3.5" fill="#d8cc9c"/>
<path d="M300 26 A44 44 0 0 0 300 114 A30 44 0 0 1 300 26" fill="#1b1f4b" opacity=".55"/>
<g transform="translate(110 80) rotate(-18)"><ellipse rx="58" ry="12" fill="none" stroke="#f3e3b5" stroke-width="5"/><circle r="30" fill="url(#g2)"/><path d="M-58 0 A58 12 0 0 0 58 0" fill="none" stroke="#f3e3b5" stroke-width="5"/></g>
<path d="M20 150 l6 -14 l6 14 l-6 -4z" fill="#f43f5e"/><text x="40" y="200" font-size="28">🚀</text>
<rect x="0" y="232" width="400" height="68" fill="#2d3061"/><rect x="0" y="262" width="400" height="5" fill="#fde047" stroke-dasharray="30 20"/>
<g transform="translate(150 214)"><path d="M0 34 Q4 14 40 12 L70 4 Q100 0 120 14 L150 18 Q166 22 166 34 Z" fill="#2563eb"/><path d="M58 8 L74 2 Q96 0 112 12 L60 14Z" fill="#bfdbfe"/>
<circle cx="34" cy="36" r="13" fill="#111"/><circle cx="34" cy="36" r="6" fill="#9ca3af"/><circle cx="132" cy="36" r="13" fill="#111"/><circle cx="132" cy="36" r="6" fill="#9ca3af"/>
<path d="M-26 20 h18 M-34 28 h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>
<text x="330" y="215" font-size="26">🏁</text></svg>`;

/* ---------------- ACCUEIL ---------------- */
function viewHome() {
  const moon = moonAge(new Date());
  return `
  <section class="hero"><div class="starfield"></div>
    <div style="position:relative">
      <h1>Bonjour, je m'appelle <span class="hi">Adam</span> ! 👋</h1>
      <p>J'ai 8 ans et je suis en <b>CE2</b> à l'école <b>Notre-Dame de Saint-Théodore</b>, à Marseille. Bienvenue dans mon monde : mon école, ce que j'aime, ce que j'apprends… et plein de jeux pour apprendre avec moi !</p>
      <div class="tags"><span class="pill y">📐 les maths</span><span class="pill b">📜 les poésies</span><span class="pill p">🔭 l'astronomie</span><span class="pill g">🌍 la géographie</span><span class="pill o">🏎️ les voitures</span></div>
      <div class="row mt"><a class="btn y" href="#/cours">📚 Voir les cours</a><a class="btn w" href="#/jeux">🎮 Jouer</a></div>
    </div>
    <div style="position:relative">${HERO_SVG}</div>
  </section>

  <section class="section">
    <div class="section-title"><span class="emo">🏫</span><h2>Mon école, une équipe au top !</h2></div>
    <p>Dans mon école, j'apprends beaucoup de choses. Je m'y sens bien grâce à toutes ces personnes formidables :</p>
    <div class="team">
      <div class="card c-yellow"><div class="big-emo">🧒👧</div><b>Mes camarades</b><small>des copains et copines au top</small></div>
      <div class="card c-blue"><div class="big-emo">👩‍🏫</div><b>Mes maîtresses</b><small>elles nous expliquent si bien</small></div>
      <div class="card c-pink"><div class="big-emo">🤗</div><b>Les tatas</b><small>toujours là pour nous aider</small></div>
      <div class="card c-green"><div class="big-emo">🤝</div><b>Les accompagnantes</b><small>elles prennent le temps avec nous</small></div>
      <div class="card c-orange"><div class="big-emo">📋</div><b>La secrétaire</b><small>elle s'occupe de tout le monde</small></div>
      <div class="card c-purple"><div class="big-emo">⭐</div><b>La directrice</b><small>elle veille sur toute l'école</small></div>
    </div>
  </section>

  <section class="section">
    <div class="card c-night highlight">
      <div style="width:130px">${moonSVG(moon, 60)}</div>
      <div><span class="pill y">17 novembre</span>
        <h2 style="margin-top:8px">Le marché des connaissances</h2>
        <p>Le 17 novembre, au marché des connaissances, j'ai eu l'occasion de parler des <b>différentes phases de la Lune</b> : nouvelle Lune, premier croissant, premier quartier, gibbeuse, pleine Lune… Viens faire tourner la Lune toi aussi !</p>
        <p>🌙 Ce soir, la Lune a environ <b>${Math.round(moon)} jours</b> : c'est ${phaseArt(phaseName(moon).nom)}.</p>
        <a class="btn y" href="#/astro/lune">🌙 Le laboratoire de la Lune</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-title"><span class="emo">💛</span><h2>Ce que j'aime</h2></div>
    <div class="grid">
      <a class="card c-blue" href="#/jeux"><div class="big-emo">📐</div><h3>Les maths</h3><p>Tables, calcul mental, problèmes… et un Grand Prix des tables !</p></a>
      <a class="card c-pink" href="#/poesie"><div class="big-emo">📜</div><h3>Les poésies</h3><p>Des fables de La Fontaine à apprendre et à remettre dans l'ordre.</p></a>
      <a class="card c-purple" href="#/astro"><div class="big-emo">🔭</div><h3>L'astronomie</h3><p>La Lune, les planètes, les étoiles… avec des quiz par niveau.</p></a>
      <a class="card c-green" href="#/geo"><div class="big-emo">🌍</div><h3>La géographie</h3><p>Cartes, drapeaux, capitales, régions de France.</p></a>
      <a class="card c-orange" href="#/garage"><div class="big-emo">🏎️</div><h3>Les voitures</h3><p>Ma collection de voitures miniatures au 1:18.</p></a>
    </div>
  </section>

  <section class="section">
    <div class="section-title"><span class="emo">📅</span><h2>Ma semaine</h2></div>
    <div class="grid">
      <div class="card c-yellow"><div class="big-emo">🍝</div><h3>La cantine</h3><p>On mange tous ensemble avec les copains, et mon moment préféré, c'est le dessert !</p></div>
      <div class="card c-red"><div class="big-emo">🥋</div><h3>Le taekwondo</h3><p>Je découvre cet art martial venu de Corée : on apprend les coups de pied, la concentration et le respect.</p></div>
      <div class="card c-blue"><div class="big-emo">🇬🇧</div><h3>L'anglais</h3><p>Le samedi matin, j'ai un cours d'anglais. Hello! See you soon! Et ici, on joue au memory en anglais.</p></div>
      <div class="card c-purple"><div class="big-emo">🔭</div><h3>Le ciel</h3><p>J'ai eu mon premier télescope à 5 ans, et j'ai vu Saturne à l'Observatoire de Marseille !</p></div>
    </div>
  </section>

  <section class="section">
    <div class="card c-teal">
      <h2>🧭 Comment utiliser ce site ?</h2>
      <div class="grid">
        <div><b>1. Je choisis</b> un cours (CE2, CM1 ou CM2) ou un jeu.</div>
        <div><b>2. Je lis</b> le cours et le « Je retiens ».</div>
        <div><b>3. Je fais</b> l'activité sur mon cahier ou dans la case « Mon essai ».</div>
        <div><b>4. Je vérifie</b> avec le corrigé, et je gagne des ⭐ !</div>
      </div>
    </div>
  </section>`;
}

/* ---------------- COURS ---------------- */
function viewCours(level, subj) {
  if (!level) {
    const n = l => CH.filter(c => c.level === l).length;
    return `<h1>📚 Mes cours</h1><p class="muted">Tous les cours ont une partie « cours » pour comprendre, des activités pour s'entraîner et un corrigé expliqué pour vérifier.</p>
    <div class="levels">
      ${["CE2", "CM1", "CM2"].map(l => `<a class="level-card lv-${l}" href="#/cours/${l}"><div class="lv">${l}</div><p>${n(l)} chapitres · toutes les matières</p><span class="pill">${l === "CE2" ? "C'est ma classe ! 🎒" : l === "CM1" ? "Pour aller plus loin 🚀" : "Défi des grands 🏆"}</span></a>`).join("")}
      <a class="level-card" style="background:linear-gradient(140deg,#4c1d95,#1e3a8a)" href="#/astro"><div class="lv">🔭</div><p>12 fiches d'astronomie en 3 niveaux</p><span class="pill">Découverte · Explorateur · Expert</span></a>
    </div>`;
  }
  const list = CH.filter(c => c.level === level);
  const subjects = SUBJ_ORDER.filter(s => list.some(c => c.subject === s));
  const cur = subj && subjects.includes(subj) ? subj : null;
  const shown = cur ? subjects.filter(s => s === cur) : subjects;
  return `<div class="crumbs"><a href="#/cours">📚 Mes cours</a> › <b>${level}</b></div>
  <h1>${level} ${level === "CE2" ? "🎒" : level === "CM1" ? "🚀" : "🏆"}</h1>
  <div class="subj-tabs"><button class="${cur ? "" : "on"}" onclick="location.hash='#/cours/${level}'">Tout</button>${subjects.map(s => { const c0 = list.find(c => c.subject === s); return `<button class="${s === cur ? "on" : ""}" onclick="location.hash='#/cours/${level}/${s}'">${SUBJ_EMO[s]} ${esc(c0.subjectName)}</button>`; }).join("")}</div>
  ${shown.map(s => { const cs = list.filter(c => c.subject === s); return `<div class="section"><h2>${SUBJ_EMO[s]} ${esc(cs[0].subjectName)}</h2><div class="chap-list">${cs.map(c => chapItem(c)).join("")}</div></div>`; }).join("")}`;
}

function viewChapter(id) {
  const c = byId[id]; if (!c) return notFound();
  const imgs = (from, to) => { const a = []; for (let i = from; i <= to; i++) a.push(i); return a; };
  const coursePages = imgs(1, c.coursePages), exPages = c.exStart ? imgs(c.exStart, c.pages) : [];
  const fig = (p, lab) => `<figure><img loading="lazy" src="pages/${c.id}/${p}.jpg" data-zoom="pages/${c.id}/${p}.jpg" alt="${esc(c.title)} – page ${p}"><figcaption>${lab} · page ${p} · 🔍 clique pour agrandir</figcaption></figure>`;
  const st = mem.ex[c.id] || {};
  const back = c.level === "astro" ? `<a href="#/astro">🔭 Astronomie</a>` : c.level === "atlas" ? `<a href="#/geo">🌍 Géographie</a>` : `<a href="#/cours">📚 Mes cours</a> › <a href="#/cours/${c.level}">${c.level}</a> › <a href="#/cours/${c.level}/${c.subject}">${esc(c.subjectName)}</a>`;
  const sibs = CH.filter(x => x.level === c.level && x.subject === c.subject);
  const i = sibs.indexOf(c), prev = sibs[i - 1], next = sibs[i + 1];
  const hasEx = c.corrige.length > 0;
  return `<div class="crumbs">${back}</div>
  <div class="chap-head">
    <div class="row"><span class="pill y">${c.level === "astro" ? "🔭 Astronomie" : c.level === "atlas" ? "🗺️ Atlas" : c.level}</span><span class="pill b">${c.icon} ${esc(c.subjectName)}</span>${c.num ? `<span class="pill p">Chapitre ${c.num}</span>` : ""}<span class="pill g">${esc(c.theme)}</span></div>
    <h1>${esc(c.title)}</h1>
    ${c.plume ? `<div class="bubble plume"><b>Plume :</b> ${esc(c.plume)}</div>` : ""}
    ${c.objectif ? `<div class="objectif">🎯 Mon objectif : ${esc(c.objectif)}</div>` : ""}
  </div>
  <div class="jumps">
    <a class="btn sm" href="javascript:void(0)" data-jump="j-cours">📘 Le cours</a>
    ${c.retiens.length ? `<a class="btn sm y" href="javascript:void(0)" data-jump="j-retiens">⭐ Je retiens</a>` : ""}
    ${hasEx ? `<a class="btn sm g" href="javascript:void(0)" data-jump="j-ex">✏️ Les activités</a>` : ""}
    <a class="btn sm w" href="pdf/${c.pdf}" target="_blank" rel="noopener">📄 Le PDF à imprimer</a>
  </div>
  <section id="j-cours" class="section"><h2>📘 Le cours</h2><div class="pages">${coursePages.map(p => fig(p, "Cours")).join("")}</div></section>
  ${c.retiens.length ? `<section id="j-retiens" class="section"><div class="retiens"><h2>📌 Je retiens</h2><ul>${c.retiens.map(r => `<li>${esc(r)}</li>`).join("")}</ul>${c.astucePlume ? `<div class="bubble plume"><b>L'astuce de Plume :</b> ${esc(c.astucePlume)}</div>` : ""}</div></section>` : ""}
  ${hasEx ? `<section id="j-ex" class="section"><h2>✏️ Je m'entraîne</h2>
    <p>1️⃣ Regarde les activités sur les pages ci-dessous. 2️⃣ Écris ta réponse sur ton cahier ou dans « Mon essai ». 3️⃣ Clique sur <b>Voir le corrigé</b> pour vérifier. 4️⃣ Si tu avais juste, gagne ta ⭐ !</p>
    <div class="pages">${exPages.map(p => fig(p, "Activités")).join("")}</div>
    ${c.corrige.map(e => exBlock(c, e, st[e.n])).join("")}
    <div class="row mt"><button class="btn w" data-allcorr="1">📑 Voir les pages du corrigé (avec les figures)</button></div>
    <div class="pages mt" id="allcorr" style="display:none">${c.corrPages.map(p => fig(p, "Corrigé")).join("")}</div>
  </section>` : ""}
  <div class="row mt" style="justify-content:space-between">${prev ? `<a class="btn w" href="#/chap/${prev.id}">⬅️ ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn" href="#/chap/${next.id}">${esc(next.title)} ➡️</a>` : ""}</div>`;
}
function exBlock(c, e, status) {
  const k = c.id + "-" + e.n;
  const rep = e.reponses.length ? `<ul>${e.reponses.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : e.tableau ? `<pre>${esc(e.tableau)}</pre>` : `<p>👀 La réponse est un dessin : regarde les pages du corrigé en bas.</p>`;
  return `<div class="ex ${status || ""}" id="ex-${k}">
    <h3><span class="n">${e.n}</span>${esc(e.titre)}</h3>
    ${e.consigne ? `<p class="consigne">${esc(e.consigne)}</p>` : ""}
    <textarea placeholder="✏️ Mon essai : j'écris ma réponse ici…" data-essai="${k}">${esc(mem.essai[k] || "")}</textarea>
    <div class="row mt"><button class="btn g sm" data-show="${k}">👀 Voir le corrigé</button>${status === "ok" ? `<span class="pill g">⭐ Réussi !</span>` : status === "revoir" ? `<span class="pill o">🔁 À revoir</span>` : ""}</div>
    <div class="corrige" id="cor-${k}">
      <b>✅ Les réponses</b>${rep}
      ${e.astuce ? `<div class="astuce">💬 <b>Comment faire ?</b> ${esc(e.astuce)}</div>` : ""}
      <div class="row mt"><span><b>Alors ?</b></span><button class="btn g sm" data-mark="${k}" data-v="ok">✅ J'avais juste ! +⭐</button><button class="btn o sm" data-mark="${k}" data-v="revoir">🔁 Je dois revoir</button></div>
    </div></div>`;
}
function bindChapter(id) {
  app.querySelectorAll("[data-jump]").forEach(a => a.onclick = () => { const t = document.getElementById(a.dataset.jump); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 130, behavior: "smooth" }); });
  app.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { document.getElementById("cor-" + b.dataset.show).classList.toggle("show"); });
  app.querySelectorAll("[data-essai]").forEach(t => t.oninput = () => { mem.essai[t.dataset.essai] = t.value; store.save(); });
  const ac = app.querySelector("[data-allcorr]"); if (ac) ac.onclick = () => { const p = document.getElementById("allcorr"); p.style.display = p.style.display === "none" ? "grid" : "none"; };
  app.querySelectorAll("[data-mark]").forEach(b => b.onclick = () => {
    const k = b.dataset.mark, n = k.split("-").pop(), v = b.dataset.v;
    mem.ex[id] = mem.ex[id] || {}; mem.ex[id][n] = v; store.save();
    const box = document.getElementById("ex-" + k); box.classList.remove("ok", "revoir"); box.classList.add(v);
    if (v === "ok") { toast("Bravo ! +1 ⭐"); confetti(14); } else toast("Pas grave : une erreur, c'est pour apprendre ! 💪");
    const c = byId[id]; if (Object.values(mem.ex[id]).filter(x => x === "ok").length === c.corrige.length) { setTimeout(() => { toast("🏆 Chapitre terminé : toutes les étoiles !"); confetti(40); }, 900); }
  });
}

/* ---------------- moteur de quiz ---------------- */
function runQuiz(root, opt) {
  // opt: {key, title, questions:[{q,c,a,e,img,html}], n, back}
  let qs = shuffle(opt.questions).slice(0, opt.n || opt.questions.length).map(q => {
    const order = shuffle(q.c.map((t, i) => i)); return Object.assign({}, q, { c: order.map(i => q.c[i]), a: order.indexOf(q.a) });
  });
  let i = 0, score = 0;
  function show() {
    if (i >= qs.length) return end();
    const q = qs[i];
    root.innerHTML = `<div class="quiz"><div class="qbox">
      <div class="qtop"><span>${esc(opt.title)}</span><span>Question ${i + 1}/${qs.length} · ⭐ ${score}</span></div>
      <div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
      ${q.img ? `<img class="qimg" src="${q.img}" alt="">` : ""}
      ${q.big ? `<div class="big-calc">${q.big}</div>` : ""}
      <div class="qq">${q.html || esc(q.q)}</div>
      <div class="choices ${q.c.length === 2 || q.c.every(x => x.length < 14) && q.c.length === 4 ? "two" : ""}">${q.c.map((t, k) => `<button class="choice" data-k="${k}">${esc(t)}</button>`).join("")}</div>
      <div class="feedback"></div>
    </div></div>`;
    root.querySelectorAll(".choice").forEach(b => b.onclick = () => answer(+b.dataset.k, b));
  }
  function answer(k, b) {
    const q = qs[i]; root.querySelectorAll(".choice").forEach(x => x.disabled = true);
    const fb = root.querySelector(".feedback");
    if (k === q.a) { score++; b.classList.add("good"); fb.className = "feedback show good"; fb.innerHTML = pick(["Bravo ! 🎉", "Super ! ⭐", "Exact ! 🚀", "Génial ! 🌟", "Bien joué ! 👏"]) + (q.e ? " " + esc(q.e) : ""); }
    else { b.classList.add("bad"); root.querySelectorAll(".choice")[q.a].classList.add("good"); fb.className = "feedback show bad"; fb.innerHTML = `Pas tout à fait… La bonne réponse : <b>${esc(q.c[q.a])}</b>. ${q.e ? esc(q.e) : ""}`; }
    fb.insertAdjacentHTML("beforeend", `<div class="row mt"><button class="btn">${i + 1 < qs.length ? "Question suivante ➡️" : "Voir mon score 🏁"}</button></div>`);
    fb.querySelector(".btn").onclick = () => { i++; show(); };
    fb.querySelector(".btn").focus();
  }
  function end() {
    if (opt.key) saveQuiz(opt.key, score, qs.length);
    const p = score / qs.length, medal = p === 1 ? "🏆" : p >= .7 ? "🥇" : p >= .4 ? "🥈" : "💪";
    if (p >= .7) confetti();
    root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${medal}</div><h2>${score} / ${qs.length}</h2>
      <p>${p === 1 ? "Parfait ! Tu es un champion !" : p >= .7 ? "Très bien ! Encore un effort pour le sans-faute." : p >= .4 ? "C'est bien parti ! Rejoue pour faire mieux." : "Relis le cours et retente ta chance : tu vas y arriver !"}</p>
      <p>${"⭐".repeat(p >= 1 ? 3 : p >= .7 ? 2 : p >= .4 ? 1 : 0) || "☆"}</p>
      <div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${opt.back || "#/jeux"}">⬅️ Retour</a></div></div></div>`;
    root.querySelector("#again").onclick = () => runQuiz(root, opt);
  }
  show();
}

/* jeu de calcul (réponse tapée) */
function runCalc(root, opt) {
  // opt: {key,title,gen,n,back}
  let i = 0, score = 0, t0 = Date.now(); const n = opt.n || 10;
  function show() {
    if (i >= n) return end();
    const g = opt.gen();
    root.innerHTML = `<div class="quiz"><div class="qbox center">
      <div class="qtop"><span>${esc(opt.title)}</span><span>${i + 1}/${n} · ⭐ ${score}</span></div>
      <div class="bar"><i style="width:${i / n * 100}%"></i></div>
      <div class="big-calc">${g.q} = ?</div>
      <form class="row" style="justify-content:center"><input class="numinput" inputmode="decimal" autocomplete="off" aria-label="Ta réponse"><button class="btn g">OK ✔️</button></form>
      <div class="feedback"></div></div></div>`;
    const f = root.querySelector("form"), inp = root.querySelector("input"), fb = root.querySelector(".feedback");
    inp.focus();
    f.onsubmit = ev => {
      ev.preventDefault(); if (inp.value.trim() === "") return;
      const ok = Math.abs(toNum(inp.value) - g.a) < 1e-9; inp.disabled = true; f.querySelector("button").remove();
      if (ok) { score++; fb.className = "feedback show good"; fb.innerHTML = pick(["Bravo ! 🎉", "Exact ! ⭐", "Super calcul ! 🚀"]); }
      else { fb.className = "feedback show bad"; fb.innerHTML = `Oups ! ${g.q} = <b>${fmt(g.a)}</b>${g.tip ? "<br>💡 " + g.tip : ""}`; }
      fb.insertAdjacentHTML("beforeend", `<div class="row mt" style="justify-content:center"><button class="btn">Suivant ➡️</button></div>`);
      const nb = fb.querySelector(".btn"); nb.onclick = () => { i++; show(); }; nb.focus();
    };
  }
  function end() {
    if (opt.key) saveQuiz(opt.key, score, n);
    const sec = Math.round((Date.now() - t0) / 1000), p = score / n;
    if (p >= .7) confetti();
    root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${p === 1 ? "🏆" : p >= .7 ? "🥇" : "💪"}</div><h2>${score} / ${n}</h2><p>en ${sec} secondes ⏱️</p>
    <div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${opt.back || "#/jeux"}">⬅️ Retour</a></div></div></div>`;
    root.querySelector("#again").onclick = () => runCalc(root, opt);
  }
  show();
}

const GEN = {
  CE2() {
    const t = rnd(0, 6);
    if (t === 0) { const a = rnd(12, 68), b = rnd(5, 29); return { q: `${a} + ${b}`, a: a + b }; }
    if (t === 1) { const a = rnd(30, 99), b = rnd(4, a - 10); return { q: `${a} − ${b}`, a: a - b }; }
    if (t === 2 || t === 3) { const a = rnd(2, 9), b = rnd(2, 10); return { q: `${a} × ${b}`, a: a * b }; }
    if (t === 4) { const a = rnd(3, 99); return { q: `${a} × 10`, a: a * 10, tip: "× 10 : on ajoute un zéro à droite." }; }
    if (t === 5) { const a = rnd(6, 50); return { q: `Le double de ${a}`, a: 2 * a }; }
    const a = rnd(2, 50) * 2; return { q: `La moitié de ${a}`, a: a / 2 };
  },
  CM1() {
    const t = rnd(0, 6);
    if (t === 0) { const a = rnd(120, 899), b = rnd(11, 99); return { q: `${a} + ${b}`, a: a + b }; }
    if (t === 1) { const a = rnd(200, 999), b = rnd(15, 150); return { q: `${a} − ${b}`, a: a - b }; }
    if (t === 2) { const a = rnd(11, 25), b = rnd(2, 5); return { q: `${a} × ${b}`, a: a * b, tip: `Décompose : ${a} × ${b} = ${Math.floor(a / 10) * 10} × ${b} + ${a % 10} × ${b}.` }; }
    if (t === 3) { const b = rnd(2, 9), r = rnd(2, 10); return { q: `${b * r} ÷ ${b}`, a: r, tip: `Pense à la table de ${b}.` }; }
    if (t === 4) { const a = rnd(3, 99); return { q: `${a} × 100`, a: a * 100 }; }
    if (t === 5) { const a = rnd(1, 9) + rnd(1, 9) / 10, b = rnd(1, 9) + rnd(1, 9) / 10; return { q: `${fmt(a)} + ${fmt(b)}`, a: Math.round((a + b) * 10) / 10 }; }
    const a = rnd(10, 99) * 2; return { q: `La moitié de ${a}`, a: a / 2 };
  },
  CM2() {
    const t = rnd(0, 6);
    if (t === 0) { const a = rnd(11, 999) / 100, m = pick([10, 100]); return { q: `${fmt(a)} × ${m}`, a: Math.round(a * m * 100) / 100, tip: "Les chiffres glissent vers la gauche (un rang pour 10, deux pour 100)." }; }
    if (t === 1) { const a = rnd(11, 999); return { q: `${a} ÷ 10`, a: a / 10 }; }
    if (t === 2) { const p = pick([10, 25, 50]), b = rnd(2, 20) * (p === 25 ? 4 : p === 50 ? 2 : 10); return { q: `${p} % de ${b}`, a: b * p / 100, tip: p === 50 ? "50 % = la moitié." : p === 25 ? "25 % = le quart." : "10 % = on divise par 10." }; }
    if (t === 3) { const d = pick([2, 3, 4, 5]), n = rnd(1, d - 1), b = d * rnd(2, 12); return { q: `${n}/${d} de ${b}`, a: b / d * n, tip: `Je divise par ${d}, puis je multiplie par ${n}.` }; }
    if (t === 4) { const a = rnd(12, 49), b = pick([4, 5, 11, 25]); return { q: `${a} × ${b}`, a: a * b }; }
    if (t === 5) { const a = rnd(10, 99) / 10, b = rnd(10, 99) / 10; const big = Math.max(a, b), sm = Math.min(a, b); return { q: `${fmt(big)} − ${fmt(sm)}`, a: Math.round((big - sm) * 10) / 10 }; }
    const b = rnd(3, 9), r = rnd(11, 30); return { q: `${b * r} ÷ ${b}`, a: r };
  }
};

/* Grand Prix des tables */
function runRace(root, table, speed) {
  const goal = 10; let me = 0, rival = 0, done = false, cur;
  const ms = { lent: 3200, moyen: 2300, turbo: 1500 }[speed] || 2300;
  root.innerHTML = `<div class="quiz"><div class="qbox">
    <div class="qtop"><span>🏁 Grand Prix des tables ${table === "all" ? "(toutes)" : "de " + table}</span><span id="rscore">0/${goal}</span></div>
    <div class="track"><div class="finish"></div>
      <div class="lane"><img class="car" id="c-me" src="img/garage/car01.jpg" style="width:70px;height:44px;object-fit:cover;border-radius:12px;border:3px solid #fff;transform:none"><span class="who">Ma Bugatti</span></div>
      <div class="lane"><img class="car" id="c-rv" src="img/garage/car02.jpg" style="width:70px;height:44px;object-fit:cover;border-radius:12px;border:3px solid #fff;transform:none"><span class="who">Lamborghini</span></div>
    </div>
    <div class="big-calc" id="rq"></div>
    <form class="row" style="justify-content:center"><input class="numinput" inputmode="numeric" autocomplete="off" aria-label="Ta réponse"><button class="btn g">Vroum ! 🏎️</button></form>
    <div class="feedback" id="rfb"></div></div></div>`;
  const inp = root.querySelector("input"), q = root.querySelector("#rq"), fb = root.querySelector("#rfb");
  const pos = (el, v) => el.style.left = `calc(${v / goal} * (100% - 120px))`;
  function next() { const a = table === "all" ? rnd(2, 9) : +table, b = rnd(2, 10); cur = { a, b, r: a * b }; q.textContent = `${a} × ${b} = ?`; inp.value = ""; inp.focus(); }
  const timer = setInterval(() => { if (done) return; rival++; pos(root.querySelector("#c-rv"), rival); if (rival >= goal) finish(false); }, ms);
  root.querySelector("form").onsubmit = e => {
    e.preventDefault(); if (done || inp.value === "") return;
    if (+inp.value === cur.r) { me++; pos(root.querySelector("#c-me"), me); root.querySelector("#rscore").textContent = `${me}/${goal}`; fb.className = "feedback show good"; fb.textContent = "Vroum ! Bonne réponse 🚀"; if (me >= goal) return finish(true); }
    else { fb.className = "feedback show bad"; fb.innerHTML = `${cur.a} × ${cur.b} = <b>${cur.r}</b>`; }
    next();
  };
  function finish(win) {
    done = true; clearInterval(timer);
    if (win) { confetti(40); saveQuiz("race-" + table, 1, 1); }
    fb.className = "feedback show " + (win ? "good" : "bad");
    fb.innerHTML = win ? "🏆 VICTOIRE ! Ta Bugatti a gagné le Grand Prix !" : "La Lamborghini est arrivée la première… Revanche ? 💪";
    fb.insertAdjacentHTML("beforeend", `<div class="row mt"><button class="btn g" id="rag">🔁 Revanche</button><a class="btn w" href="#/jeu/course">⬅️ Changer de table</a></div>`);
    root.querySelector("#rag").onclick = () => runRace(root, table, speed);
  }
  window.__stopRace = () => { done = true; clearInterval(timer); };
  next();
}

/* Memory anglais */
function runMemory(root, theme) {
  const words = shuffle(C.english[theme]).slice(0, 6);
  let cards = shuffle(words.flatMap((w, i) => [{ i, face: `<span class="e">${w[0]}</span>` }, { i, face: `<span class="e" style="font-size:1.25rem">${w[1]}</span>` }]));
  let open = [], found = 0, tries = 0;
  root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>🧠 Memory · ${esc(theme)}</span><span id="mt">Essais : 0</span></div>
    <p>Retourne deux cartes : trouve chaque image et son mot en anglais !</p>
    <div class="memory">${cards.map((c, k) => `<button class="mcard" data-k="${k}" aria-label="carte">${c.face}</button>`).join("")}</div>
    <div class="feedback" id="mfb"></div></div></div>`;
  root.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
    const k = +b.dataset.k; if (open.length === 2 || b.classList.contains("open") || b.classList.contains("done")) return;
    b.classList.add("open"); open.push(k);
    if (open.length === 2) {
      tries++; root.querySelector("#mt").textContent = "Essais : " + tries;
      const [a, c] = open, A = root.querySelector(`[data-k="${a}"]`), B = root.querySelector(`[data-k="${c}"]`);
      if (cards[a].i === cards[c].i) {
        A.classList.add("done"); B.classList.add("done"); open = []; found++;
        const w = words[cards[a].i]; toast(`${w[0]} ${w[1]} = ${w[2]}`);
        if (found === words.length) { confetti(); saveQuiz("memory-" + theme, tries <= 9 ? 1 : 0.7, 1); const fb = root.querySelector("#mfb"); fb.className = "feedback show good"; fb.innerHTML = `Well done! 🎉 Tu as tout trouvé en ${tries} essais.<div class="row mt"><button class="btn g" id="mag">🔁 Rejouer</button><a class="btn w" href="#/jeu/memory">⬅️ Autre thème</a></div>`; root.querySelector("#mag").onclick = () => runMemory(root, theme); }
      } else setTimeout(() => { A.classList.remove("open"); B.classList.remove("open"); open = []; }, 900);
    }
  });
}

/* Poésie : remettre dans l'ordre */
function runOrder(root, pi) {
  const p = C.poems[pi], start = rnd(0, Math.max(0, p.vers.length - 6)), part = p.vers.slice(start, start + 6);
  let built = [];
  function draw() {
    const mix = root._mix || (root._mix = shuffle(part.map((v, i) => i)));
    root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>📜 ${esc(p.titre)}</span><span>${built.length}/${part.length}</span></div>
      <p>Clique sur les vers <b>dans le bon ordre</b> pour reconstruire la poésie.</p>
      <div class="built">${built.map(i => `<div>✅ ${esc(part[i])}</div>`).join("") || '<span class="muted">Le premier vers est…</span>'}</div>
      <div class="order-list">${mix.map(i => `<button data-i="${i}" class="${built.includes(i) ? "used" : ""}">${esc(part[i])}</button>`).join("")}</div>
      <div class="feedback" id="ofb"></div></div></div>`;
    root.querySelectorAll(".order-list button").forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (i === built.length) { built.push(i); if (built.length === part.length) { draw(); confetti(); saveQuiz("poeme-" + pi, 1, 1); const fb = root.querySelector("#ofb"); fb.className = "feedback show good"; fb.innerHTML = `Bravo ! Tu connais ta poésie ! 🎉<div class="row mt"><button class="btn g" id="oag">🔁 Un autre passage</button><a class="btn w" href="#/poesie">⬅️ Retour</a></div>`; root.querySelector("#oag").onclick = () => { root._mix = null; runOrder(root, pi); }; } else draw(); }
      else { b.classList.add("bad"); b.style.borderColor = "var(--red)"; toast("Ce n'est pas encore ce vers-là ! 🤔"); setTimeout(() => b.style.borderColor = "", 600); }
    });
  }
  root._mix = null; draw();
}

/* ---------------- JEUX ---------------- */
const GAMES = {
  course: { t: "🏁 Grand Prix des tables", d: "Réponds vite pour que ta Bugatti gagne la course !", c: "c-orange", cat: "Maths" },
  "calcul-CE2": { t: "⚡ Calcul mental CE2", d: "Additions, soustractions, tables, doubles et moitiés.", c: "c-green", cat: "Maths" },
  "calcul-CM1": { t: "⚡ Calcul mental CM1", d: "Grands nombres, divisions, décimaux.", c: "c-orange", cat: "Maths" },
  "calcul-CM2": { t: "⚡ Calcul mental CM2", d: "Décimaux, pourcentages, fractions.", c: "c-purple", cat: "Maths" },
  problemes: { t: "🧩 Petits problèmes", d: "Lis bien l'énoncé et choisis la bonne réponse.", c: "c-blue", cat: "Maths" },
  "garage-maths": { t: "🏎️ Les maths de mon garage", d: "Des problèmes avec mes voitures miniatures.", c: "c-yellow", cat: "Maths" },
  homophones: { t: "🔤 a/à, et/est, son/sont, on/ont", d: "Choisis le bon mot pour compléter la phrase.", c: "c-pink", cat: "Français" },
  conjugaison: { t: "⏰ Conjugaison", d: "Présent, futur, imparfait, passé composé.", c: "c-purple", cat: "Français" },
  grammaire: { t: "🧱 Grammaire et vocabulaire", d: "Verbe, sujet, nom, adjectif, synonymes…", c: "c-teal", cat: "Français" },
  memory: { t: "🧠 Memory en anglais", d: "Associe l'image et le mot anglais.", c: "c-red", cat: "Anglais" },
  "vocab-anglais": { t: "🇬🇧 Quiz de vocabulaire", d: "Comment dit-on… en anglais ?", c: "c-blue", cat: "Anglais" },
  drapeaux: { t: "🚩 Quiz des drapeaux", d: "À quel pays est ce drapeau ?", c: "c-red", cat: "Géographie" },
  capitales: { t: "🏙️ Quiz des capitales", d: "Quelle est la capitale de… ?", c: "c-yellow", cat: "Géographie" },
  continents: { t: "🌍 Continents, océans et France", d: "Les grands repères du monde et de la France.", c: "c-green", cat: "Géographie" },
  regions: { t: "🇫🇷 Les régions de France", d: "Retrouve la grande ville de chaque région.", c: "c-blue", cat: "Géographie" },
  "astro-1": { t: "🌙 Astronomie niveau 1", d: "Découverte : Soleil, Terre, Lune, planètes.", c: "c-night", cat: "Astronomie" },
  "astro-2": { t: "🪐 Astronomie niveau 2", d: "Explorateur : système solaire, étoiles, galaxies.", c: "c-night", cat: "Astronomie" },
  "astro-3": { t: "🌌 Astronomie niveau 3", d: "Expert : vie des étoiles, trous noirs, Big Bang.", c: "c-night", cat: "Astronomie" },
  "garage-quiz": { t: "🚗 D'où vient cette voiture ?", d: "Retrouve le pays de chaque voiture de mon garage.", c: "c-orange", cat: "Voitures" },
  poesie: { t: "📜 Remets la poésie dans l'ordre", d: "Reconstruis les vers des fables.", c: "c-pink", cat: "Poésie" }
};
function gameCard(k) { const g = GAMES[k], s = quizStars(k); return `<a class="card ${g.c}" href="#/jeu/${k}"><h3>${g.t}</h3><p>${g.d}</p>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : ""}</a>`; }
function viewJeux() {
  const cats = [...new Set(Object.values(GAMES).map(g => g.cat))];
  return `<h1>🎮 Jeux &amp; quiz</h1><p class="muted">Chaque jeu te donne des étoiles : ⭐ pour 40 %, ⭐⭐ pour 70 %, ⭐⭐⭐ pour un sans-faute !</p>
  ${cats.map(cat => `<div class="section"><h2>${{ Maths: "📐", "Français": "📖", Anglais: "🇬🇧", "Géographie": "🌍", Astronomie: "🔭", Voitures: "🏎️", "Poésie": "📜" }[cat]} ${cat}</h2><div class="grid">${Object.keys(GAMES).filter(k => GAMES[k].cat === cat).map(gameCard).join("")}</div></div>`).join("")}`;
}
function flagQ(list, mode) {
  return list.map(f => {
    const others = shuffle(list.filter(x => x !== f)).slice(0, 3);
    return mode === "flag"
      ? { q: "À quel pays est ce drapeau ?", img: `img/flags/${f.img}.png`, c: [f.pays, ...others.map(o => o.pays)], a: 0, e: `Sa capitale est ${f.capitale}.` }
      : { q: `Quelle est la capitale du pays « ${f.pays} » ?`, img: `img/flags/${f.img}.png`, c: [f.capitale, ...others.map(o => o.capitale)], a: 0 };
  });
}
function startGame(k, root) {
  const back = "#/jeux";
  const pickZone = (title, cb) => {
    root.innerHTML = `<div class="quiz"><div class="qbox center"><h2>${title}</h2><p>Choisis ta zone :</p><div class="row" style="justify-content:center">
      ${["Europe", "Afrique", "Asie", "Amériques", "Le monde entier"].map(z => `<button class="btn ${z === "Le monde entier" ? "y" : ""}" data-z="${z}">${z}</button>`).join("")}</div></div></div>`;
    root.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { const z = b.dataset.z; cb(FL.filter(f => z === "Le monde entier" || (z === "Amériques" ? f.cont.startsWith("Amérique") : f.cont === z)), z); });
  };
  switch (k) {
    case "course":
      root.innerHTML = `<div class="quiz"><div class="qbox center"><h2>🏁 Grand Prix des tables</h2><p>Ta Bugatti contre la Lamborghini ! Chaque bonne réponse fait avancer ta voiture. Arrive la première au drapeau à damier !</p>
        <h3>1. Choisis ta table</h3><div class="row" style="justify-content:center" id="tb">${[2, 3, 4, 5, 6, 7, 8, 9].map(t => `<button class="btn w" data-t="${t}">${t}</button>`).join("")}<button class="btn w" data-t="all">Toutes</button></div>
        <h3 class="mt">2. Choisis la vitesse</h3><div class="row" style="justify-content:center" id="sp"><button class="btn g" data-s="lent">🐢 Tranquille</button><button class="btn o" data-s="moyen">🚗 Rapide</button><button class="btn r" data-s="turbo">🚀 Turbo</button></div>
        <p class="muted mt" id="sel">Table : — · Vitesse : —</p></div></div>`;
      { let t = null, s = null; const go = () => { root.querySelector("#sel").textContent = `Table : ${t || "—"} · Vitesse : ${s || "—"}`; if (t && s) runRace(root, t, s); };
        root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { t = b.dataset.t; go(); });
        root.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { s = b.dataset.s; go(); }); }
      break;
    case "calcul-CE2": case "calcul-CM1": case "calcul-CM2": { const lv = k.split("-")[1]; runCalc(root, { key: k, title: "Calcul mental " + lv, gen: GEN[lv], n: 10, back }); break; }
    case "problemes": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.problemes, n: 10, back }); break;
    case "garage-maths": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.garageMaths, back }); break;
    case "homophones": runQuiz(root, { key: k, title: GAMES[k].t, n: 12, back, questions: C.homophones.map(h => ({ html: esc(h[0]).replace(/___/g, '<span class="pill y">___</span>'), c: h[2], a: h[2].indexOf(h[1]) })) }); break;
    case "conjugaison": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.conjugaison, n: 12, back }); break;
    case "grammaire": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.grammaire, back }); break;
    case "memory":
      root.innerHTML = `<div class="quiz"><div class="qbox center"><h2>🧠 Memory en anglais</h2><p>Choisis un thème :</p><div class="row" style="justify-content:center">${Object.keys(C.english).map(t => `<button class="btn" data-th="${t}">${C.english[t][0][0]} ${t}</button>`).join("")}</div></div></div>`;
      root.querySelectorAll("[data-th]").forEach(b => b.onclick = () => runMemory(root, b.dataset.th)); break;
    case "vocab-anglais": {
      const all = Object.values(C.english).flat();
      runQuiz(root, { key: k, title: GAMES[k].t, n: 12, back, questions: all.map(w => ({ big: w[0], q: `Comment dit-on « ${w[2]} » en anglais ?`, c: [w[1], ...shuffle(all.filter(x => x !== w)).slice(0, 3).map(x => x[1])], a: 0 })) }); break; }
    case "drapeaux": pickZone("🚩 Quiz des drapeaux", (l, z) => runQuiz(root, { key: k, title: "Drapeaux · " + z, questions: flagQ(l, "flag"), n: 10, back })); break;
    case "capitales": pickZone("🏙️ Quiz des capitales", (l, z) => runQuiz(root, { key: k, title: "Capitales · " + z, questions: flagQ(l, "cap"), n: 10, back })); break;
    case "continents": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.continents, n: 12, back }); break;
    case "regions": runQuiz(root, { key: k, title: GAMES[k].t, back, questions: C.regions.map(r => ({ q: `Quelle grande ville est le chef-lieu de la région ${r[0]} ?`, c: [r[1], ...shuffle(C.regions.filter(x => x !== r)).slice(0, 3).map(x => x[1])], a: 0 })) }); break;
    case "astro-1": case "astro-2": case "astro-3": { const l = +k.slice(-1); runQuiz(root, { key: k, title: C.astroQuiz[l].titre, questions: C.astroQuiz[l].q, n: 12, back: "#/astro" }); break; }
    case "garage-quiz": runQuiz(root, { key: k, title: GAMES[k].t, back: "#/garage", questions: C.cars.map(c => ({ q: `De quel pays vient la ${c.nom} ?`, img: `img/garage/car${c.id}.jpg`, c: [c.pays, ...shuffle([...new Set(C.cars.map(x => x.pays))].filter(p => p !== c.pays)).slice(0, 3)], a: 0, e: c.f[0] })).concat([{ q: "Quelle voiture de mon garage roule 100 % à l'électricité ?", c: ["BYD Atto 3", "Bugatti Chiron", "Toyota Land Cruiser 300"], a: 0, e: "BYD veut dire « Build Your Dreams »." }, { q: "Quelle voiture a un moteur de 1 500 chevaux ?", c: ["Bugatti Chiron", "Volkswagen Polo Plus", "Honda Accord"], a: 0 }]) }); break;
    case "poesie":
      root.innerHTML = `<div class="quiz"><div class="qbox center"><h2>📜 Remets la poésie dans l'ordre</h2><div class="row" style="justify-content:center">${C.poems.map((p, i) => `<button class="btn p" data-p="${i}">${p.img} ${esc(p.titre)}</button>`).join("")}</div></div></div>`;
      root.querySelectorAll("[data-p]").forEach(b => b.onclick = () => runOrder(root, +b.dataset.p)); break;
    default: root.innerHTML = notFound();
  }
}
function viewJeu(k) { const g = GAMES[k]; return `<div class="crumbs"><a href="#/jeux">🎮 Jeux &amp; quiz</a> › <b>${g ? g.t : "?"}</b></div><div id="game"></div>`; }

/* ---------------- LUNE ---------------- */
const SYN = 29.530588853;
function moonAge(d) { const ref = Date.UTC(2000, 0, 6, 18, 14); let a = ((d - ref) / 864e5) % SYN; if (a < 0) a += SYN; return a; }
function phaseArt(n) { const l = n.toLowerCase(); return n.startsWith("Gibbeuse") ? "la Lune " + l : /Lune$/.test(n) ? "la " + l : "le " + l; }
function phaseName(a) {
  const P = [[1.85, "Nouvelle Lune", "On ne la voit pas : sa face éclairée regarde le Soleil."], [5.54, "Premier croissant", "Un fin croissant le soir, à l'ouest, après le coucher du Soleil."], [9.23, "Premier quartier", "La moitié droite est éclairée : le meilleur moment pour voir les cratères !"], [12.92, "Gibbeuse croissante", "Presque pleine, elle grossit encore."], [16.61, "Pleine Lune", "Toute ronde ! Elle se lève quand le Soleil se couche."], [20.30, "Gibbeuse décroissante", "Elle commence à maigrir."], [23.99, "Dernier quartier", "La moitié gauche est éclairée ; on la voit le matin."], [27.68, "Dernier croissant", "Un fin croissant en forme de C, à l'aube."], [99, "Nouvelle Lune", "On ne la voit pas : sa face éclairée regarde le Soleil."]];
  for (const p of P) if (a < p[0]) return { nom: p[1], txt: p[2] };
}
let moonUid = 0;
function moonSVG(a, R = 120) {
  const u = "m" + (++moonUid);
  const th = 2 * Math.PI * a / SYN, c = Math.cos(th), rx = Math.abs(c) * R, cx = R + 10, cy = R + 10;
  let d;
  if (a <= SYN / 2) d = `M${cx} ${cy - R} A${R} ${R} 0 0 1 ${cx} ${cy + R} A${rx} ${R} 0 0 ${c > 0 ? 0 : 1} ${cx} ${cy - R}Z`;
  else d = `M${cx} ${cy - R} A${R} ${R} 0 0 0 ${cx} ${cy + R} A${rx} ${R} 0 0 ${c > 0 ? 1 : 0} ${cx} ${cy - R}Z`;
  const S = 2 * R + 20;
  return `<svg viewBox="0 0 ${S} ${S}" width="100%" style="max-width:300px" role="img" aria-label="Lune">
  <defs><clipPath id="${u}l"><path d="${d}"/></clipPath><clipPath id="${u}d"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>
  <g clip-path="url(#${u}d)"><image href="img/astro/moon.jpg" x="${cx - R * 1.08}" y="${cy - R * 1.08}" width="${R * 2.16}" height="${R * 2.16}" preserveAspectRatio="xMidYMid slice" opacity=".16"/></g>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#3a3f7a" stroke-width="2"/>
  <g clip-path="url(#${u}l)"><image href="img/astro/moon.jpg" x="${cx - R * 1.08}" y="${cy - R * 1.08}" width="${R * 2.16}" height="${R * 2.16}" preserveAspectRatio="xMidYMid slice"/></g></svg>`;
}
function viewMoon() {
  const now = moonAge(new Date());
  const marks = [0, 3.7, 7.4, 11.1, 14.8, 18.5, 22.1, 25.8];
  return `<div class="crumbs"><a href="#/astro">🔭 Astronomie</a> › <b>Le laboratoire de la Lune</b></div>
  <div class="card c-night"><span class="pill y">Marché des connaissances · 17 novembre</span>
  <h1>🌙 Le laboratoire de la Lune</h1>
  <p>C'est le sujet que j'ai présenté au marché des connaissances ! Fais glisser le curseur pour faire passer les jours : la Lune tourne autour de la Terre, et nous voyons une partie plus ou moins grande de sa face éclairée par le Soleil.</p>
  <div class="moonlab"><div id="moonpic" class="center">${moonSVG(now)}</div>
    <div><h2 id="mname"></h2><p id="mtxt"></p><p><b id="mday"></b></p>
      <input type="range" min="0" max="29.5" step="0.1" value="${now.toFixed(1)}" id="mrange" aria-label="Jour du cycle lunaire">
      <div class="row"><button class="btn y sm" id="mnow">📅 La Lune ce soir</button><button class="btn w sm" id="mplay">▶️ Animation</button></div>
    </div></div>
  <div class="phase-strip">${marks.map(m => `<button data-a="${m}">${moonSVG(m, 30)}<br>${phaseName(m + .01).nom}</button>`).join("")}</div>
  </div>
  <div class="grid mt">
    <div class="card c-yellow"><h3>🤥 La Lune menteuse</h3><p>Quand elle forme un <b>C</b>, elle <b>décroît</b>. Quand elle forme un <b>D</b> (avec une barre), elle <b>croît</b>. Elle dit le contraire !</p></div>
    <div class="card c-blue"><h3>⏱️ 29 jours et demi</h3><p>C'est la durée d'un cycle complet, d'une nouvelle Lune à la suivante. À peu près un mois : le mot « mois » vient de la Lune !</p></div>
    <div class="card c-purple"><h3>🙈 Toujours la même face</h3><p>La Lune tourne sur elle-même pendant qu'elle fait le tour de la Terre : on voit donc toujours la même face.</p></div>
    <div class="card c-green"><h3>🔭 Mon conseil</h3><p>Le meilleur moment pour observer la Lune au télescope, c'est le premier quartier : les ombres dessinent les montagnes et les cratères.</p></div>
  </div>
  <div class="row mt"><a class="btn p" href="#/chap/astro-03">📘 La fiche « La Lune et ses phases »</a><a class="btn n" href="#/jeu/astro-1">🌙 Quiz niveau 1</a></div>`;
}
function bindMoon() {
  const r = document.getElementById("mrange"); let anim = null;
  const upd = () => { const a = +r.value; document.getElementById("moonpic").innerHTML = moonSVG(a); const p = phaseName(a); document.getElementById("mname").textContent = p.nom; document.getElementById("mtxt").textContent = p.txt; document.getElementById("mday").textContent = `Jour ${a.toFixed(1).replace(".", ",")} du cycle · ${Math.round((1 - Math.cos(2 * Math.PI * a / SYN)) / 2 * 100)} % éclairée`; document.querySelectorAll(".phase-strip button").forEach(b => b.classList.toggle("on", phaseName(+b.dataset.a + .01).nom === p.nom)); };
  r.oninput = upd; upd();
  document.getElementById("mnow").onclick = () => { r.value = moonAge(new Date()).toFixed(1); upd(); };
  document.querySelectorAll(".phase-strip button").forEach(b => b.onclick = () => { r.value = b.dataset.a; upd(); });
  document.getElementById("mplay").onclick = e => { if (anim) { clearInterval(anim); anim = null; e.target.textContent = "▶️ Animation"; return; } e.target.textContent = "⏸️ Pause"; anim = setInterval(() => { if (!document.body.contains(r)) return clearInterval(anim); r.value = ((+r.value + .25) % 29.5).toFixed(2); upd(); }, 80); };
}

/* ---------------- ASTRONOMIE ---------------- */
const ASTRO_CREDITS = {
  sun: "NASA/SDO (AIA) — domaine public", earth: "NASA / équipage d'Apollo 17 — domaine public", moon: "Gregory H. Revera — CC BY-SA 3.0", saturn: "NASA / JPL / Space Science Institute — domaine public",
  jupiter: "NASA, ESA, A. Simon (NASA Goddard) — domaine public", mars: "ESA & MPS pour l'équipe OSIRIS — CC BY-SA 3.0 IGO", milky: "Astrobond — CC BY-SA 4.0", andromeda: "Adam Evans — CC BY 2.0",
  sombrero: "NASA/ESA, Hubble Heritage Team (STScI/AURA) — domaine public", webb: "NASA, ESA, CSA, STScI — domaine public", m42: "NASA, ESA, M. Robberto (STScI/ESA), Hubble Orion Treasury Project Team — domaine public",
  orion: "Zdeněk Bardon/ESO — CC BY 4.0", pillars: "NASA, ESA, Hubble Heritage Team (STScI/AURA) — domaine public", m87: "Event Horizon Telescope — CC BY 4.0", sgra: "EHT Collaboration — CC BY 4.0",
  lightpol: "ESO/P. Horálek, M. Wallner — CC BY 4.0", earthnight: "NASA GSFC / NOAA NGDC (C. Mayhew, R. Simmon) — domaine public", peiresc: "Malburet — CC BY-SA 4.0", longchamp: "kallerna — CC BY-SA 4.0", foucault: "Revue La Nature, 1873 — domaine public"
};
function viewAstro() {
  const lv = n => CH.filter(c => c.level === "astro" && c.theme.includes("Niveau " + n));
  const gallery = [["milky", "La Voie lactée"], ["m42", "La nébuleuse d'Orion"], ["pillars", "Les Piliers de la création"], ["andromeda", "La galaxie d'Andromède"], ["sombrero", "La galaxie du Sombrero"], ["webb", "Le premier champ profond de Webb"], ["m87", "Le trou noir M87*"], ["sgra", "Sagittarius A*, au centre de notre galaxie"]];
  const P = C.planets;
  return `<section class="hero" style="grid-template-columns:1fr"><div class="starfield"></div><div style="position:relative">
    <h1>🔭 Mon coin d'astronomie</h1><p>Depuis mon premier télescope, à 5 ans, je suis passionné par le ciel. Ici, tu peux apprendre avec moi, du niveau Découverte jusqu'au niveau Expert !</p>
    <div class="row mt"><a class="btn y" href="#/astro/lune">🌙 Le laboratoire de la Lune</a><a class="btn w" href="#/chap/astro-00">📔 Mon carnet d'astronome</a></div></div></section>

  <section class="section"><h2>🪐 Le système solaire : clique sur une planète !</h2>
    <div class="solar"><div class="sun" title="Le Soleil"></div>${P.map((p, i) => `<div class="pl-wrap"><button class="planet ${p.ring ? "ring" : ""}" data-pl="${i}" style="width:${p.r * 2}px;height:${p.r * 2}px;background:radial-gradient(circle at 35% 35%,#fff8,${p.col} 45%)" aria-label="${p.n}"></button><div class="pl-label">${p.n}</div></div>`).join("")}</div>
    <div class="card mt" id="plinfo"><p class="muted">👆 Choisis une planète pour découvrir ses secrets.</p></div>
  </section>

  <section class="section"><h2>🎯 Les quiz d'astronomie par niveau</h2><div class="grid">${[1, 2, 3].map(n => `<a class="card c-night" href="#/jeu/astro-${n}"><div class="big-emo">${C.astroQuiz[n].icon}</div><h3>${C.astroQuiz[n].titre}</h3><p>${C.astroQuiz[n].q.length} questions</p>${quizStars("astro-" + n) ? `<span class="pill y">${"⭐".repeat(quizStars("astro-" + n))}</span>` : ""}</a>`).join("")}</div></section>

  ${[1, 2, 3].map(n => `<section class="section"><h2>${["", "🌙 Niveau 1 · Découverte", "🪐 Niveau 2 · Explorateur", "🌌 Niveau 3 · Expert"][n]}</h2><div class="chap-list">${lv(n).map(c => chapItem(c)).join("")}</div></section>`).join("")}

  <section class="section"><h2>✨ La galerie de l'espace</h2><div class="grid">${gallery.map(g => `<figure class="card" style="margin:0;padding:10px"><img loading="lazy" src="img/astro/${g[0]}.jpg" data-zoom="img/astro/${g[0]}.jpg" alt="${g[1]}" style="border-radius:14px;aspect-ratio:1;object-fit:cover;width:100%;cursor:zoom-in"><figcaption><b>${g[1]}</b><div class="credit">${ASTRO_CREDITS[g[0]]}, Wikimedia Commons</div></figcaption></figure>`).join("")}</div></section>`;
}
function bindAstro() {
  document.querySelectorAll("[data-pl]").forEach(b => b.onclick = () => {
    const p = C.planets[+b.dataset.pl]; document.querySelectorAll(".planet").forEach(x => x.classList.remove("on")); b.classList.add("on");
    const idx = +b.dataset.pl + 1;
    document.getElementById("plinfo").innerHTML = `<div class="highlight">${p.img ? `<img src="img/astro/${p.img}.jpg" alt="${p.n}" style="width:150px;border-radius:50%" data-zoom="img/astro/${p.img}.jpg">` : `<div style="width:130px;height:130px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff8,${p.col} 45%)"></div>`}
      <div><span class="pill p">${idx}${idx === 1 ? "re" : "e"} planète · ${p.type}</span><h2>${p.n}</h2><ul>${p.f.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${p.img ? `<div class="credit">Photo : ${ASTRO_CREDITS[p.img]}, Wikimedia Commons</div>` : ""}</div></div>`;
  });
}

/* ---------------- GÉOGRAPHIE ---------------- */
function viewGeo() {
  const atlas = byId.atlas;
  const geoCh = CH.filter(c => c.subject === "geo" || (c.level === "CE2" && c.subject === "monde" && c.num >= 7));
  const conts = ["Europe", "Afrique", "Asie", "Amérique du Nord", "Amérique du Sud"];
  return `<h1>🌍 Ma géographie</h1><p>J'adore la géographie : les cartes, les pays, les drapeaux et les capitales. Explore le monde avec moi !</p>
  <div class="grid">${["drapeaux", "capitales", "continents", "regions"].map(gameCard).join("")}</div>
  <section class="section"><h2>🗺️ Mon atlas</h2><p class="muted">Le monde, l'Europe, la France, les drapeaux et les départements. Clique pour agrandir.</p>
    <div class="pages">${Array.from({ length: atlas.pages }, (_, i) => `<figure><img loading="lazy" src="pages/atlas/${i + 1}.jpg" data-zoom="pages/atlas/${i + 1}.jpg" alt="Atlas page ${i + 1}"><figcaption>Atlas · page ${i + 1}</figcaption></figure>`).join("")}</div>
    <div class="row mt"><a class="btn w" href="pdf/atlas.pdf" target="_blank" rel="noopener">📄 L'atlas en PDF</a></div></section>
  <section class="section"><h2>🚩 Mes drapeaux</h2>
    <div class="subj-tabs" id="ctabs">${conts.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("")}</div>
    <div class="flaggrid" id="fgrid"></div></section>
  <section class="section"><h2>📘 Les cours de géographie</h2><div class="chap-list">${geoCh.map(c => chapItem(c, true)).join("")}</div></section>`;
}
function bindGeo() {
  const draw = c => { document.getElementById("fgrid").innerHTML = FL.filter(f => f.cont === c).map(f => `<div class="card"><img src="img/flags/${f.img}.png" alt="Drapeau : ${esc(f.pays)}"><div><b>${esc(f.pays)}</b></div><small class="muted">${esc(f.capitale)}</small></div>`).join(""); };
  document.querySelectorAll("#ctabs button").forEach(b => b.onclick = () => { document.querySelectorAll("#ctabs button").forEach(x => x.classList.remove("on")); b.classList.add("on"); draw(b.dataset.c); });
  draw("Europe");
}

/* ---------------- GARAGE ---------------- */
function viewGarage() {
  return `<section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#111827,#1e3a8a)"><div style="position:relative">
    <h1>🏎️ Mon garage</h1><p>Je collectionne les voitures miniatures à l'échelle <b>1:18</b> : chaque miniature est 18 fois plus petite que la vraie voiture ! Voici les 12 voitures de ma collection (les photos montrent les vraies voitures).</p>
    <div class="row mt"><a class="btn y" href="#/jeu/garage-quiz">🚗 Quiz : d'où vient cette voiture ?</a><a class="btn w" href="#/jeu/garage-maths">🔢 Les maths de mon garage</a><a class="btn o" href="#/jeu/course">🏁 Grand Prix des tables</a></div></div></section>
  <div class="cars mt">${C.cars.map(c => `<article class="carcard"><div class="ph"><img loading="lazy" src="img/garage/car${c.id}.jpg" data-zoom="img/garage/car${c.id}.jpg" alt="${esc(c.nom)}"><span class="num">n° ${+c.id}</span><img class="flag" src="img/flags/${c.flag}.png" alt="Drapeau : ${esc(c.pays)}"></div>
    <div class="body"><h3>${esc(c.nom)}</h3><div class="row"><span class="pill b">${esc(c.type)}</span><span class="pill o">${esc(c.pays)}</span></div>
    <ul>${c.f.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="muted" style="margin:0">🎨 Ma miniature : ${esc(c.miniature)}</p>
    <div class="credit">Photo : <a href="${c.url}" target="_blank" rel="noopener">${esc(c.credit)}</a>, Wikimedia Commons</div></div></article>`).join("")}</div>
  <section class="section"><div class="card c-yellow"><h2>🌍 Mon garage autour du monde</h2><p>Mes voitures viennent de <b>7 pays</b> : la France, l'Italie, le Japon, l'Allemagne, le Royaume-Uni, la Tchéquie et la Chine. L'Allemagne gagne avec 4 voitures, puis le Japon avec 3 !</p>
    <div class="row">${["france", "italie", "japon", "allemagne", "royaume-uni", "tchequie", "chine"].map(f => `<img src="img/flags/${f}.png" alt="" style="height:38px">`).join("")}</div></div></section>`;
}

/* ---------------- POÉSIE ---------------- */
function viewPoesie() {
  return `<h1>📜 Mon coin poésie</h1><p>J'aime les poésies ! Lis-les à voix haute, apprends-les par cœur, puis teste-toi en remettant les vers dans l'ordre.</p>
  <div class="row"><a class="btn p" href="#/jeu/poesie">🧩 Remettre les vers dans l'ordre</a></div>
  ${C.poems.map((p, i) => `<section class="section"><div class="poem"><div style="font-size:2.4rem">${p.img}</div><h2>${esc(p.titre)}</h2><p class="muted">${esc(p.auteur)}</p>
    ${p.vers.map(v => `<p class="v">${esc(v)}</p>`).join("")}
    <div class="astuce mt"><b>📖 Les mots difficiles</b><ul>${Object.entries(p.mots).map(([k, v]) => `<li><b>${esc(k)}</b> : ${esc(v)}</li>`).join("")}</ul></div>
    <div class="row mt"><button class="btn sm w" data-speak="${i}">🔊 Écouter</button></div></div></section>`).join("")}`;
}
function bindPoesie() {
  document.querySelectorAll("[data-speak]").forEach(b => b.onclick = () => {
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(C.poems[+b.dataset.speak].vers.join(" ")); u.lang = "fr-FR"; u.rate = .9; speechSynthesis.speak(u); } catch (e) { toast("La lecture à voix haute n'est pas disponible ici."); }
  });
}

/* ---------------- ÉTOILES & CRÉDITS ---------------- */
function viewEtoiles() {
  const done = CH.filter(c => mem.ex[c.id] && Object.keys(mem.ex[c.id]).length);
  const total = countStars();
  const rank = total >= 150 ? ["🌌", "Maître de l'Univers"] : total >= 80 ? ["🚀", "Astronaute"] : total >= 40 ? ["🪐", "Explorateur des planètes"] : total >= 15 ? ["🌙", "Voyageur de la Lune"] : ["⭐", "Petite étoile"];
  return `<div class="card c-night center"><div style="font-size:4rem">${rank[0]}</div><h1>${total} ⭐</h1><p>Mon grade : <b>${rank[1]}</b></p><p class="muted" style="color:#d6d8ff">Les étoiles sont gardées sur cet appareil.</p></div>
  <section class="section"><h2>✏️ Mes chapitres</h2>${done.length ? `<div class="chap-list">${done.map(c => chapItem(c, true)).join("")}</div>` : `<p class="muted">Pas encore d'activité réussie. Va dans <a href="#/cours">Mes cours</a> !</p>`}</section>
  <section class="section"><h2>🎮 Mes jeux</h2><div class="grid">${Object.keys(GAMES).filter(k => mem.quiz[k]).map(gameCard).join("") || `<p class="muted">Pas encore de jeu terminé.</p>`}</div></section>
  <div class="row mt"><button class="btn r sm" id="reset">🗑️ Tout recommencer</button></div>`;
}
function viewCredits() {
  return `<h1>🖼️ Crédits</h1>
  <div class="card"><h2>📚 Les cours</h2><p>Les fiches de cours, les activités et les corrigés (CE2, CM1, CM2, astronomie et atlas) ont été préparés spécialement pour ce site. Les mascottes et les schémas ont été dessinés pour les fiches.</p>
  <p>Les drapeaux viennent des emojis <b>Noto Color Emoji</b> (Google, licence libre Apache 2.0 / SIL OFL).</p></div>
  <div class="card mt"><h2>🏎️ Photos de mon garage</h2><p>Ce sont des photos de vraies voitures (pas des miniatures), publiées sur Wikimedia Commons :</p><ul>${C.cars.map(c => `<li><b>${esc(c.nom)}</b> — <a href="${c.url}" target="_blank" rel="noopener">${esc(c.credit)}</a></li>`).join("")}</ul></div>
  <div class="card mt"><h2>🔭 Photos d'astronomie</h2><p>Photos publiées sur Wikimedia Commons :</p><ul>${Object.entries(ASTRO_CREDITS).map(([k, v]) => `<li>${k} : ${esc(v)}</li>`).join("")}</ul>
  <p>Licences : <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a> · <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://creativecommons.org/licenses/by/2.0/deed.fr" target="_blank" rel="noopener">CC BY 2.0</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.fr" target="_blank" rel="noopener">CC0</a></p></div>
  <div class="card mt"><h2>📜 Poésies</h2><p>Les fables de Jean de La Fontaine sont dans le domaine public.</p></div>`;
}
function notFound() { return `<div class="card center"><div style="font-size:4rem">🛸</div><h2>Oups, cette page s'est perdue dans l'espace !</h2><a class="btn" href="#/">🏠 Retour à l'accueil</a></div>`; }

/* ---------------- routeur ---------------- */
function route() {
  if (window.__stopRace) { window.__stopRace(); window.__stopRace = null; }
  try { speechSynthesis.cancel(); } catch (e) { }
  document.body.classList.remove("menu-open");
  const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean).map(decodeURIComponent);
  const [a, b, c] = parts; let nav = a || "accueil";
  if (!a) app.innerHTML = viewHome();
  else if (a === "cours") app.innerHTML = viewCours(b, c);
  else if (a === "chap") { app.innerHTML = viewChapter(b); bindChapter(b); const ch = byId[b]; nav = ch && ch.level === "astro" ? "astro" : ch && ch.level === "atlas" ? "geo" : "cours"; }
  else if (a === "jeux") app.innerHTML = viewJeux();
  else if (a === "jeu") { app.innerHTML = viewJeu(b); startGame(b, document.getElementById("game")); nav = b && b.startsWith("astro") ? "astro" : b && b.startsWith("garage") ? "garage" : "jeux"; }
  else if (a === "astro" && b === "lune") { app.innerHTML = viewMoon(); bindMoon(); nav = "astro"; }
  else if (a === "astro") { app.innerHTML = viewAstro(); bindAstro(); }
  else if (a === "geo") { app.innerHTML = viewGeo(); bindGeo(); }
  else if (a === "garage") app.innerHTML = viewGarage();
  else if (a === "poesie") { app.innerHTML = viewPoesie(); bindPoesie(); }
  else if (a === "etoiles") { app.innerHTML = viewEtoiles(); const r = document.getElementById("reset"); if (r) r.onclick = () => { if (confirm("Effacer toutes les étoiles et les essais de cet appareil ?")) { mem = { ex: {}, essai: {}, quiz: {} }; store.save(); route(); } }; }
  else if (a === "credits") app.innerHTML = viewCredits();
  else app.innerHTML = notFound();
  document.querySelectorAll(".nav a").forEach(x => x.classList.toggle("on", x.dataset.nav === nav));
  window.scrollTo(0, 0);
  updateStars();
}
window.addEventListener("hashchange", route);
route();
})();

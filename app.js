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

/* ---------------- RACCOURCIS ---------------- */
const QUICK = [
  ["🏁", "Grand Prix des tables", "#/jeu/course", "#f97316"], ["⚡", "Calcul mental CE2", "#/jeu/calcul-CE2", "#22c55e"], ["🎒", "Cours CE2", "#/cours/CE2", "#16a34a"], ["🚀", "Cours CM1", "#/cours/CM1", "#ea580c"], ["🏆", "Cours CM2", "#/cours/CM2", "#7c3aed"], ["📐", "Maths CE2", "#/cours/CE2/maths", "#3b82f6"],
  ["📖", "Français CE2", "#/cours/CE2/francais", "#ec4899"], ["🔤", "a / à, et / est…", "#/jeu/homophones", "#db2777"], ["⏰", "Conjugaison", "#/jeu/conjugaison", "#8b5cf6"],
  ["🌙", "La Lune ce soir", "#/astro/lune", "#1e3a8a"], ["🪐", "Les planètes", "#/astro", "#7c3aed"], ["🌌", "Quiz astronomie", "#/jeu/astro-1", "#312e81"],
  ["🚩", "Quiz drapeaux", "#/jeu/drapeaux", "#ef4444"], ["🏙️", "Capitales", "#/jeu/capitales", "#eab308"], ["🗺️", "Mon atlas", "#/geo", "#16a34a"],
  ["🇬🇧", "Anglais", "#/langue/en", "#2563eb"], ["🇪🇸", "Espagnol", "#/langue/es", "#dc2626"], ["🇮🇹", "Italien", "#/langue/it", "#15803d"],
  ["ع", "Arabe littéraire", "#/langue/ar", "#0f766e"], ["🇩🇿", "Arabe algérien", "#/langue/dz", "#047857"], ["🇨🇳", "Chinois", "#/langue/zh", "#b91c1c"],
  ["📰", "Le petit journal", "#/journal", "#334155"], ["🇬🇧", "Anglais +", "#/anglais", "#1e40af"], ["🤟", "Langue des signes", "#/signes", "#6d28d9"], ["✍️", "Dictée d'anglais", "#/dictee/A1", "#b91c1c"], ["🎤", "Je répète en anglais", "#/ljeu/en/repete/niv1", "#0891b2"], ["🌍", "Devine la langue", "#/jeu/devine-langue", "#0d9488"], ["📜", "Poésies", "#/poesie", "#c026d3"],
  ["🦊", "Fables", "#/poesie/fables", "#65a30d"], ["🎹", "Piano", "#/piano", "#4c1d95"], ["🌍", "Marques de voitures", "#/garage", "#ea580c"], ["🇰🇷", "Coréen", "#/langue/ko", "#1d4ed8"], ["🇸🇪", "Suédois", "#/langue/sv", "#0369a1"], ["🥋", "Taekwondo", "#/taekwondo", "#b91c1c"], ["🏎️", "Mon garage", "#/garage", "#0f172a"], ["⭐", "Mes étoiles", "#/etoiles", "#ca8a04"]
];


/* ---------------- GRANDES RUBRIQUES ---------------- */
const GROUPS = [
  { id: "ecole", emo: "🎒", t: "À l'école", c: "#16a34a", d: "Mes cours de CE2, CM1 et CM2, les jeux pour s'entraîner et les poésies.",
    subs: [["cours", "📚", "Mes cours", "#/cours", "CE2, CM1 et CM2 : toutes les matières, avec corrigés"], ["jeux", "🎮", "Jeux & quiz", "#/jeux", "Tables, calcul mental, homophones, conjugaison…"], ["poesie", "📜", "Poésies & fables", "#/poesie", "Des poésies à apprendre et les fables de La Fontaine"], ["journal", "📰", "Le petit journal", "#/journal", "Des articles à lire et à écouter, avec un contrôle"]],
    quick: [["📰", "Le petit journal", "#/journal"], ["🎒", "Cours CE2", "#/cours/CE2"], ["🚀", "Cours CM1", "#/cours/CM1"], ["🏆", "Cours CM2", "#/cours/CM2"], ["🏁", "Grand Prix des tables", "#/jeu/course"], ["⚡", "Calcul mental", "#/jeu/calcul-CE2"], ["🔤", "a / à, et / est…", "#/jeu/homophones"], ["⏰", "Conjugaison", "#/jeu/conjugaison"], ["🦊", "Fables", "#/poesie/fables"]] },
  { id: "monde", emo: "🌍", t: "Je découvre le monde", c: "#2563eb", d: "La Terre et ses pays, le ciel et les planètes, et les langues du monde.",
    subs: [["geo", "🗺️", "Géographie", "#/geo", "Cartes, drapeaux, capitales, régions de France"], ["astro", "🔭", "Astronomie", "#/astro", "La Lune, les planètes, les étoiles, en 3 niveaux"], ["langues", "🗣️", "Langues", "#/langues", "Anglais, espagnol, arabe, chinois… avec de vraies voix"], ["anglais", "🇬🇧", "Anglais +", "#/anglais", "Grammaire, dictées et articles en anglais (A1-A2)"], ["signes", "🤟", "Langue des signes", "#/signes", "L'alphabet des doigts et plus de 100 signes en vidéo"]],
    quick: [["🚩", "Drapeaux", "#/jeu/drapeaux"], ["🏙️", "Capitales", "#/jeu/capitales"], ["🌙", "La Lune ce soir", "#/astro/lune"], ["🌌", "Quiz astronomie", "#/jeu/astro-1"], ["🇬🇧", "Anglais", "#/langue/en"], ["🇪🇸", "Espagnol", "#/langue/es"], ["🇬🇧", "Anglais +", "#/anglais"], ["🤟", "Langue des signes", "#/signes"], ["✋", "Alphabet des doigts", "#/signes/alphabet"], ["✍️", "Dictée d'anglais", "#/dictee/A1"], ["🌍", "Devine la langue", "#/jeu/devine-langue"]] },
  { id: "passions", emo: "🌟", t: "Mes passions", c: "#ea580c", d: "Ce que j'aime en dehors de l'école : la musique, le sport et les voitures.",
    subs: [["piano", "🎹", "Piano", "#/piano", "Je joue mes premiers morceaux"], ["taekwondo", "🥋", "Taekwondo", "#/taekwondo", "L'art martial coréen : coups de pied, vocabulaire, respect"], ["garage", "🏎️", "Mon garage", "#/garage", "Mes voitures miniatures et les marques du monde"]],
    quick: [["🚗", "Quiz des marques", "#/jeu/marques-embleme-1"], ["🔢", "Les maths de mon garage", "#/jeu/garage-maths"], ["🥋", "Quiz taekwondo", "#/jeu/taekwondo"]] }
];
const GROUP_OF = {}; GROUPS.forEach(g => g.subs.forEach(s => GROUP_OF[s[0]] = g.id));
function renderNav() {
  document.getElementById("nav").innerHTML = `<a href="#/" data-nav="accueil" class="nav-top"><span>🏠</span>Accueil</a>` +
    GROUPS.map(g => `<div class="nav-group" data-group="${g.id}"><a href="#/${g.id}" class="nav-top" data-nav="${g.id}"><span>${g.emo}</span>${g.t}<i class="caret">▾</i></a>
      <div class="nav-drop">${g.subs.map(s => `<a href="${s[3]}" data-nav="${s[0]}"><span>${s[1]}</span>${esc(s[2])}</a>`).join("")}</div></div>`).join("") +
    `<a href="#/etoiles" data-nav="etoiles" class="nav-top stars-link"><span>⭐</span><b id="star-count">0</b></a>`;
}
function viewGroup(id) {
  const g = GROUPS.find(x => x.id === id);
  return `<div class="group-head" style="--c:${g.c}"><div class="big-emo">${g.emo}</div><div><h1>${g.t}</h1><p>${g.d}</p></div></div>
  <div class="grid">${g.subs.map(s => `<a class="card sub-card" href="${s[3]}" style="--c:${g.c}"><div class="big-emo">${s[1]}</div><h3>${esc(s[2])}</h3><p>${s[4]}</p></a>`).join("")}</div>
  <section class="section"><div class="section-title"><span class="emo">🚀</span><h2>Je clique et j'y vais !</h2></div>
  <div class="tiles">${g.quick.map(q => `<a class="tile" href="${q[2]}" style="--c:${g.c}"><span>${q[0]}</span><b>${q[1]}</b></a>`).join("")}</div></section>`;
}

/* ---------------- ACCUEIL ---------------- */
function viewHome() {
  const moon = moonAge(new Date());
  return `
  <section class="hero hero-photo">
    <div class="hero-txt">
      <span class="hero-kicker">Élève de CE2 · Marseille</span>
      <h1>Bonjour, je m'appelle <span class="hi">Adam</span>.</h1>
      <p>Je suis en <b>CE2</b> à l'école <b>Notre-Dame de Saint-Théodore</b>, à Marseille. Bienvenue dans mon monde : mon école, ce que j'aime, ce que j'apprends… et des jeux pour apprendre avec moi.</p>
      <div class="row mt"><a class="btn y" href="#/cours">📚 Voir les cours</a><a class="btn w" href="#/jeux">🎮 S'entraîner</a></div>
    </div>
    <a class="hero-credit" href="https://commons.wikimedia.org/wiki/File:Empty_classroom_2020.jpg" target="_blank" rel="noopener">Photo : Dobrislava, Wikimedia Commons, CC BY-SA 4.0</a>
  </section>

  <section class="section">
    <div class="section-title"><span class="emo">🧭</span><h2>Mon site en 3 grandes rubriques</h2></div>
    <div class="groups">${GROUPS.map(g => `<div class="group-card" style="--c:${g.c}"><a class="group-title" href="#/${g.id}"><span>${g.emo}</span><h3>${g.t}</h3></a><p>${g.d}</p>
      <div class="group-subs">${g.subs.map(s => `<a href="${s[3]}"><span>${s[1]}</span>${esc(s[2])}</a>`).join("")}</div>
      <div class="group-quick">${g.quick.slice(0, 4).map(q => `<a href="${q[2]}">${q[0]} ${q[1]}</a>`).join("")}</div></div>`).join("")}</div>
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
      <a class="card c-teal" href="#/langues" style="text-decoration:none;color:inherit"><div class="big-emo">🗣️🌍</div><b>Ma maîtresse parle 5 langues !</b><small>et ça me donne envie d'apprendre les langues du monde</small></a>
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
      <a class="card c-pink" href="#/poesie"><div class="big-emo">📜</div><h3>Les poésies</h3><p>Des poésies pour le CE2, le CM1 et le CM2, et des fables de La Fontaine, Florian et Ésope.</p></a>
      <a class="card c-purple" href="#/astro"><div class="big-emo">🔭</div><h3>L'astronomie</h3><p>La Lune, les planètes, les étoiles… avec des quiz par niveau.</p></a>
      <a class="card c-green" href="#/geo"><div class="big-emo">🌍</div><h3>La géographie</h3><p>Cartes, drapeaux, capitales, régions de France.</p></a>
      <a class="card c-orange" href="#/garage"><div class="big-emo">🏎️</div><h3>Les voitures</h3><p>Ma collection de voitures miniatures au 1:18.</p></a>
      <a class="card c-purple" href="#/signes"><div class="big-emo">🤟</div><h3>La langue des signes</h3><p>L'alphabet des doigts et plus de 100 signes en vidéo, pour parler avec les mains.</p></a>
      <a class="card c-yellow" href="#/journal"><div class="big-emo">📰</div><h3>Le petit journal</h3><p>Des articles sur l'espace, la mer, le sport… à lire, à écouter, avec un contrôle.</p></a>
      <a class="card c-teal" href="#/langues"><div class="big-emo">🗣️</div><h3>Les langues</h3><p>Anglais, espagnol, italien, arabe littéraire, arabe algérien et chinois, avec de vraies voix.</p></a>
    </div>
  </section>

  <section class="section">
    <div class="section-title"><span class="emo">📅</span><h2>Ma semaine</h2></div>
    <div class="grid">
      <div class="card c-yellow"><div class="big-emo">🍝</div><h3>La cantine</h3><p>On mange tous ensemble avec les copains, et mon moment préféré, c'est le dessert !</p></div>
      <a class="card c-red" href="#/taekwondo"><div class="big-emo">🥋</div><h3>Le taekwondo</h3><p>Je découvre cet art martial venu de Corée, en ceinture blanche : les coups de pied, le vocabulaire coréen, le respect.</p></a>
      <a class="card c-blue" href="#/langues"><div class="big-emo">🇬🇧</div><h3>L'anglais</h3><p>Le samedi matin, j'ai un cours d'anglais. Hello! See you soon! Ici, j'apprends aussi l'espagnol, l'italien, l'arabe et le chinois.</p></a>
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
    ${hasEx ? `<a class="btn sm g" href="javascript:void(0)" data-jump="j-ex">✏️ Les activités</a><a class="btn sm r" href="#/pas/${c.id}">🪜 Question par question</a><a class="btn sm p" href="#/qchap/${c.id}">🎯 Activité par activité</a>` : ""}
    <a class="btn sm w" href="pdf/${c.pdf}" target="_blank" rel="noopener">📄 Le PDF à imprimer</a>
  </div>
  <section id="j-cours" class="section"><h2>📘 Le cours</h2><div class="pages">${coursePages.map(p => fig(p, "Cours")).join("")}</div></section>
  ${c.retiens.length ? `<section id="j-retiens" class="section"><div class="retiens"><h2>📌 Je retiens</h2><ul>${c.retiens.map(r => `<li>${esc(r)}</li>`).join("")}</ul>${c.astucePlume ? `<div class="bubble plume"><b>L'astuce de Plume :</b> ${esc(c.astucePlume)}</div>` : ""}</div></section>` : ""}
  ${hasEx ? `<section id="j-ex" class="section"><h2>✏️ Je m'entraîne</h2>
    <div class="card c-red highlight" style="margin-bottom:14px"><div style="font-size:3rem">🎯</div><div><h3 style="margin:0">Le plus pratique : question par question !</h3><p>Une seule question à la fois, avec l'activité à côté, une grande case pour écrire ta réponse, puis sa correction tout de suite.</p><div class="row"><a class="btn r" href="#/pas/${c.id}">🪜 Question par question</a><a class="btn p" href="#/qchap/${c.id}">🎯 Activité par activité</a></div></div></div>
    <p>✍️ <b>Écris directement dans les cases de la fiche</b>, puis clique sur <b>Vérifier mes réponses</b>. Si tu avais juste, gagne ta ⭐ !</p>
    ${c.corrige.map(e => `<div class="ex ${st[e.n] || ""}" id="ex-${c.id}-${e.n}"><h3><span class="n">${e.n}</span>${esc(e.titre)}${st[e.n] === "ok" ? ` <span class="pill g">⭐ Réussi</span>` : st[e.n] === "revoir" ? ` <span class="pill o">🔁 À revoir</span>` : ""}</h3>${ficheHTML(c, e)}</div>`).join("")}
    <div class="row mt"><button class="btn w" data-allcorr="1">📑 Voir les pages du corrigé (avec les figures)</button><button class="btn w" data-allex="1">📄 Voir les pages d'activités entières</button></div>
    <div class="pages mt" id="allex" style="display:none">${exPages.map(p => fig(p, "Activités")).join("")}</div>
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
  const ac = app.querySelector("[data-allcorr]"); if (ac) ac.onclick = () => { const p = document.getElementById("allcorr"); p.style.display = p.style.display === "none" ? "grid" : "none"; };
  const ae = app.querySelector("[data-allex]"); if (ae) ae.onclick = () => { const p = document.getElementById("allex"); p.style.display = p.style.display === "none" ? "grid" : "none"; };
  bindFiches(app, (cid, n, v, k) => {
    mem.ex[cid] = mem.ex[cid] || {}; mem.ex[cid][n] = v; store.save();
    const box = document.getElementById("ex-" + k); box.classList.remove("ok", "revoir"); box.classList.add(v);
    if (v === "ok") { toast("Bravo ! +1 ⭐"); confetti(14); } else toast("Pas grave : une erreur, c'est pour apprendre ! 💪");
    const c = byId[cid]; if (Object.values(mem.ex[cid]).filter(x => x === "ok").length === c.corrige.length) setTimeout(() => { toast("🏆 Chapitre terminé : toutes les étoiles !"); confetti(40); }, 900);
  });
}

/* ---------------- moteur de quiz ---------------- */
function runQuiz(root, opt) {
  // opt: {key, title, questions:[{q,c,a,e,h,img,html,big,audio}], n, back, onShow}
  let qs = shuffle(opt.questions).slice(0, opt.n || opt.questions.length).map(q => {
    const order = shuffle(q.c.map((t, i) => i)); return Object.assign({}, q, { c: order.map(i => q.c[i]), a: order.indexOf(q.a) });
  });
  let i = 0, score = 0; const missed = [];
  function show() {
    if (i >= qs.length) return end();
    const q = qs[i];
    const two = q.c.length === 4 && q.c.every(x => x.length < 16);
    root.innerHTML = `<div class="quiz"><div class="qbox">
      <div class="qtop"><span>${esc(opt.title)}</span><span>Question ${i + 1} sur ${qs.length} · ⭐ ${score}</span></div>
      <div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
      ${q.img ? `<img class="qimg" src="${q.img}" alt="" data-zoom="${q.img}">` : ""}
      ${q.big ? `<div class="big-calc">${q.big}</div>` : ""}
      ${q.audio ? `<div class="center"><button class="btn y" id="qplay">🔊 Écouter</button></div>` : ""}
      <div class="qq">${q.html || esc(q.q)}</div>
      <p class="muted" style="margin:-6px 0 10px">👉 Clique sur la bonne réponse.</p>
      <div class="choices ${two ? "two" : ""}">${q.c.map((t, k) => `<button class="choice" data-k="${k}"><span class="lettre">${"ABCD"[k]}</span> ${esc(t)}</button>`).join("")}</div>
      ${q.h ? `<div class="row mt"><button class="btn w sm" id="hint">💡 Un indice</button></div><div class="hintbox" id="hintbox">💡 ${esc(q.h)}</div>` : ""}
      <div class="feedback"></div>
    </div></div>`;
    root.querySelectorAll(".choice").forEach(b => b.onclick = () => answer(+b.dataset.k, b));
    const h = root.querySelector("#hint"); if (h) h.onclick = () => { root.querySelector("#hintbox").classList.add("show"); h.remove(); };
    if (q.audio) { const pl = () => playAudio(q.audio.src, q.audio.text, q.audio.lang); root.querySelector("#qplay").onclick = pl; pl(); }
  }
  function answer(k, b) {
    const q = qs[i]; root.querySelectorAll(".choice").forEach(x => x.disabled = true);
    const hb = root.querySelector("#hint"); if (hb) hb.remove();
    const fb = root.querySelector(".feedback"), good = q.c[q.a];
    if (k === q.a) {
      score++; b.classList.add("good"); fb.className = "feedback show good";
      fb.innerHTML = `<div class="fb-title">✅ ${pick(["Bravo, c'est juste !", "Super, bonne réponse !", "Exact, bien joué !", "Génial, c'est ça !"])}</div>`;
    } else {
      b.classList.add("bad"); root.querySelectorAll(".choice")[q.a].classList.add("good"); fb.className = "feedback show bad";
      fb.innerHTML = `<div class="fb-title">❌ Ce n'est pas ça… mais ce n'est pas grave !</div><div class="fb-answer">✅ La bonne réponse est : <b>${esc(good)}</b></div>`;
      missed.push(q);
    }
    if (q.e) fb.insertAdjacentHTML("beforeend", `<div class="pourquoi"><b>📖 Pourquoi ?</b><br>${esc(q.e)}</div>`);
    if (q.after) q.after();
    fb.insertAdjacentHTML("beforeend", `<div class="row mt"><button class="btn">${i + 1 < qs.length ? "Question suivante ➡️" : "Voir mon score 🏁"}</button></div>`);
    const nb = fb.querySelector(".btn"); nb.onclick = () => { i++; show(); };
    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function end() {
    if (opt.key) saveQuiz(opt.key, score, qs.length);
    const p = score / qs.length, medal = p === 1 ? "🏆" : p >= .7 ? "🥇" : p >= .4 ? "🥈" : "💪";
    if (p >= .7) confetti();
    root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${medal}</div><h2>${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} sur ${qs.length}</h2>
      <p>${p === 1 ? "Parfait ! Tu es un champion !" : p >= .7 ? "Très bien ! Encore un effort pour le sans-faute." : p >= .4 ? "C'est bien parti ! Relis les corrections et rejoue pour faire mieux." : "Relis les corrections ci-dessous, puis retente ta chance : tu vas y arriver !"}</p>
      <p style="font-size:2rem">${"⭐".repeat(p >= 1 ? 3 : p >= .7 ? 2 : p >= .4 ? 1 : 0) || "☆"}</p>
      <div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${opt.back || "#/jeux"}">⬅️ Retour</a></div></div>
      ${missed.length ? `<div class="qbox mt"><h3>📝 Je revois mes erreurs</h3>${missed.map(q => `<div class="revoir"><p><b>❓ ${q.html ? q.html : esc(q.q || "")}</b></p><p>✅ La bonne réponse : <b>${esc(q.c[q.a])}</b></p>${q.e ? `<p class="muted">📖 ${esc(q.e)}</p>` : ""}</div>`).join("")}</div>` : ""}
      </div>`;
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
function runRace(root, table, speed, myCar = "01", rvCar = "02") {
  const CM = C.cars.find(x => x.id === myCar) || C.cars[0], CR = C.cars.find(x => x.id === rvCar) || C.cars[1];
  const goal = 10; let me = 0, rival = 0, done = false, cur;
  const ms = { lent: 3200, moyen: 2300, turbo: 1500 }[speed] || 2300;
  root.innerHTML = `<div class="quiz"><div class="qbox">
    <div class="qtop"><span>🏁 Grand Prix des tables ${table === "all" ? "(toutes)" : "de " + table}</span><span id="rscore">0/${goal}</span></div>
    <div class="track"><div class="finish"></div>
      <div class="lane"><img class="car" id="c-me" src="img/garage/car${CM.id}.jpg" style="width:70px;height:44px;object-fit:cover;border-radius:12px;border:3px solid #fff;transform:none"><span class="who">Moi : ${esc(CM.nom)}</span></div>
      <div class="lane"><img class="car" id="c-rv" src="img/garage/car${CR.id}.jpg" style="width:70px;height:44px;object-fit:cover;border-radius:12px;border:3px solid #fff;transform:none"><span class="who">${esc(CR.nom)}</span></div>
    </div>
    <div class="big-calc" id="rq"></div>
    <form class="row" style="justify-content:center"><input class="numinput" inputmode="numeric" autocomplete="off" aria-label="Ta réponse"><button class="btn g">Vroum ! 🏎️</button></form>
    <div class="feedback" id="rfb"></div></div></div>`;
  const inp = root.querySelector("input"), q = root.querySelector("#rq"), fb = root.querySelector("#rfb");
  const pos = (el, v) => el.style.left = `calc(${v / goal} * (100% - 120px))`;
  function next() { const a = table === "all" ? rnd(2, 10) : +table, b = rnd(1, 10); cur = { a, b, r: a * b }; q.textContent = `${a} × ${b} = ?`; inp.value = ""; inp.focus(); }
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
    fb.innerHTML = win ? `🏆 VICTOIRE ! Ta ${esc(CM.nom)} a gagné le Grand Prix !` : `La ${esc(CR.nom)} est arrivée la première… Revanche ? 💪`;
    fb.insertAdjacentHTML("beforeend", `<div class="row mt"><button class="btn g" id="rag">🔁 Revanche</button><a class="btn w" href="#/jeu/course">⬅️ Changer de table</a></div>`);
    root.querySelector("#rag").onclick = () => runRace(root, table, speed, myCar, rvCar);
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
  const p = typeof pi === "object" ? pi : C.poems[pi], V = p.vers.filter(v => v.trim()), start = rnd(0, Math.max(0, V.length - 6)), part = V.slice(start, start + 6);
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
      if (i === built.length) { built.push(i); if (built.length === part.length) { draw(); confetti(); saveQuiz("poeme-" + (p.id || pi), 1, 1); const fb = root.querySelector("#ofb"); fb.className = "feedback show good"; fb.innerHTML = `Bravo ! Tu connais ta poésie ! 🎉<div class="row mt"><button class="btn g" id="oag">🔁 Un autre passage</button><a class="btn w" href="#/poesie">⬅️ Retour</a></div>`; root.querySelector("#oag").onclick = () => { root._mix = null; runOrder(root, pi); }; } else draw(); }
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
  "tkd-devinettes": { t: "🧩 Devinettes du taekwondo", d: "Qui suis-je ? Le dobok, le kihap, dollyeo chagi…", c: "c-red", cat: "Taekwondo" },
  "tkd-ecoute": { t: "🎧 Écoute le coréen", d: "Entends un mot coréen et trouve ce qu'il veut dire.", c: "c-red", cat: "Taekwondo" },
  "tkd-compte": { t: "🔢 Compte en coréen", d: "Hana, dul, set… compte jusqu'à 10 !", c: "c-red", cat: "Taekwondo" },
  "tkd-memory": { t: "🧠 Memory coréen", d: "Associe les images et les mots coréens.", c: "c-red", cat: "Taekwondo" },
  "tkd-ceintures": { t: "🎗️ Range les ceintures", d: "Remets les ceintures des enfants dans l'ordre.", c: "c-red", cat: "Taekwondo" },
  "tkd-vf": { t: "✅ Vrai ou faux ?", d: "Teste ce que tu sais sur le taekwondo.", c: "c-red", cat: "Taekwondo" },
  taekwondo: { t: "🥋 Quiz du taekwondo", d: "Le vocabulaire coréen, les techniques et les ceintures.", c: "c-red", cat: "Taekwondo" },
  "devine-langue": { t: "🌍 Devine la langue !", d: "Écoute une voix : est-ce de l'anglais, de l'espagnol, du chinois… ?", c: "c-teal", cat: "Langues" },
  drapeaux: { t: "🚩 Quiz des drapeaux", d: "À quel pays est ce drapeau ?", c: "c-red", cat: "Géographie" },
  capitales: { t: "🏙️ Quiz des capitales", d: "Quelle est la capitale de… ?", c: "c-yellow", cat: "Géographie" },
  continents: { t: "🌍 Continents, océans et France", d: "Les grands repères du monde et de la France.", c: "c-green", cat: "Géographie" },
  regions: { t: "🇫🇷 Les régions de France", d: "Retrouve la grande ville de chaque région.", c: "c-blue", cat: "Géographie" },
  "astro-1": { t: "🌙 Astronomie niveau 1", d: "Découverte : Soleil, Terre, Lune, planètes.", c: "c-night", cat: "Astronomie" },
  "astro-2": { t: "🪐 Astronomie niveau 2", d: "Explorateur : système solaire, étoiles, galaxies.", c: "c-night", cat: "Astronomie" },
  "astro-3": { t: "🌌 Astronomie niveau 3", d: "Expert : vie des étoiles, trous noirs, Big Bang.", c: "c-night", cat: "Astronomie" },
  "garage-quiz": { t: "🚗 D'où vient cette voiture ?", d: "Retrouve le pays de chaque voiture de mon garage.", c: "c-orange", cat: "Voitures" },
  poesie: { t: "📜 Remets la poésie dans l'ordre", d: "Reconstruis les vers des poésies et des fables.", c: "c-pink", cat: "Poésie" },
  auteurs: { t: "✍️ Qui a écrit ce texte ?", d: "Retrouve l'auteur de chaque poésie et de chaque fable.", c: "c-yellow", cat: "Poésie" },
  morales: { t: "🦉 Quelle est la morale ?", d: "Retrouve la leçon de chaque fable.", c: "c-green", cat: "Poésie" },
  "poesie-fable": { t: "📚 Poésie ou fable ?", d: "Sauras-tu reconnaître une fable ?", c: "c-purple", cat: "Poésie" }
};
function gameCard(k) { const g = GAMES[k], s = quizStars(k); return `<a class="card ${g.c}" href="#/jeu/${k}"><h3>${g.t}</h3><p>${g.d}</p>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : ""}</a>`; }
function viewJeux() {
  const cats = [...new Set(Object.values(GAMES).map(g => g.cat))];
  return `<h1>🎮 Jeux &amp; quiz</h1><p class="muted">Chaque jeu te donne des étoiles : ⭐ pour 40 %, ⭐⭐ pour 70 %, ⭐⭐⭐ pour un sans-faute !</p>
  <div class="grid"><a class="card c-red" href="#/cours"><div class="big-emo">🎯</div><h3>Le quiz de chaque chapitre</h3><p>Dans chaque cours (CE2, CM1, CM2), le bouton « Mode quiz » te pose les activités une par une, avec la correction expliquée.</p></a>
  <a class="card c-teal" href="#/langues"><div class="big-emo">🎤</div><h3>Je répète en 5 langues</h3><p>Écoute une vraie voix, répète au micro, et le site te dit si tu as bien prononcé !</p></a></div>
  ${cats.map(cat => `<div class="section"><h2>${{ Maths: "📐", "Français": "📖", Langues: "🗣️", Taekwondo: "🥋", "Géographie": "🌍", Astronomie: "🔭", Voitures: "🏎️", "Poésie": "📜" }[cat]} ${cat}</h2><div class="grid">${Object.keys(GAMES).filter(k => GAMES[k].cat === cat).map(gameCard).join("")}</div></div>`).join("")}`;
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
      root.innerHTML = `<div class="quiz" style="max-width:980px"><div class="qbox center"><h2>🏁 Grand Prix des tables</h2><p>Choisis ta voiture 1:18 et celle de ton adversaire ! Chaque bonne réponse fait avancer ta voiture. Arrive la première au drapeau à damier !</p>
        <h3>1. Ma voiture</h3><div class="carpick" id="mine">${C.cars.map(c => `<button data-me="${c.id}" class="${c.id === "01" ? "on" : ""}"><img src="img/garage/car${c.id}.jpg" alt=""><span>${esc(c.nom)}</span></button>`).join("")}</div>
        <h3 class="mt">2. La voiture de mon adversaire</h3><div class="carpick" id="rival">${C.cars.map(c => `<button data-rv="${c.id}" class="${c.id === "02" ? "on" : ""}"><img src="img/garage/car${c.id}.jpg" alt=""><span>${esc(c.nom)}</span></button>`).join("")}</div>
        <h3 class="mt">3. Ma table</h3><div class="row" style="justify-content:center">${[2, 3, 4, 5, 6, 7, 8, 9, 10].map(t => `<button class="btn w" data-t="${t}">${t}</button>`).join("")}<button class="btn w" data-t="all">Toutes</button></div>
        <h3 class="mt">4. La vitesse de l'adversaire</h3><div class="row" style="justify-content:center"><button class="btn g" data-s="lent">🐢 Tranquille</button><button class="btn o" data-s="moyen">🚗 Rapide</button><button class="btn r" data-s="turbo">🚀 Turbo</button></div>
        <p class="muted mt" id="sel"></p><button class="btn y" id="go" style="font-size:1.2rem">🏁 C'est parti !</button></div></div>`;
      { let t = null, s = null, me = "01", rv = "02"; const upd = () => { root.querySelector("#sel").textContent = `${C.cars.find(c => c.id === me).nom} contre ${C.cars.find(c => c.id === rv).nom} · Table : ${t ? (t === "all" ? "toutes" : t) : "à choisir"} · Vitesse : ${s ? { lent: "tranquille", moyen: "rapide", turbo: "turbo" }[s] : "à choisir"}`; };
        root.querySelectorAll("[data-me]").forEach(b => b.onclick = () => { me = b.dataset.me; root.querySelectorAll("[data-me]").forEach(x => x.classList.toggle("on", x === b)); upd(); });
        root.querySelectorAll("[data-rv]").forEach(b => b.onclick = () => { rv = b.dataset.rv; root.querySelectorAll("[data-rv]").forEach(x => x.classList.toggle("on", x === b)); upd(); });
        root.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { t = b.dataset.t; root.querySelectorAll("[data-t]").forEach(x => x.classList.toggle("y", x === b)); upd(); });
        root.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { s = b.dataset.s; root.querySelectorAll("[data-s]").forEach(x => x.style.outline = x === b ? "4px solid var(--night)" : ""); upd(); });
        root.querySelector("#go").onclick = () => { if (!t || !s) { toast("Choisis une table et une vitesse !"); return; } runRace(root, t, s, me, rv); }; upd(); }
      break;
    case "calcul-CE2": case "calcul-CM1": case "calcul-CM2": { const lv = k.split("-")[1]; runCalc(root, { key: k, title: "Calcul mental " + lv, gen: GEN[lv], n: 10, back }); break; }
    case "problemes": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.problemes, n: 10, back }); break;
    case "garage-maths": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.garageMaths, back }); break;
    case "homophones": runQuiz(root, { key: k, title: GAMES[k].t, n: 12, back, questions: C.homophones.map(h => ({ html: esc(h[0]).replace(/___/g, '<span class="pill y">___</span>'), c: h[2], a: h[2].indexOf(h[1]) })) }); break;
    case "conjugaison": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.conjugaison, n: 12, back }); break;
    case "grammaire": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.grammaire, back }); break;
    case "devine-langue": guessLanguage(root); break;
    case "taekwondo": runQuiz(root, { key: k, title: GAMES[k].t, questions: TKD.quiz, back: "#/taekwondo" }); break;
    case "tkd-devinettes": case "tkd-ecoute": case "tkd-compte": case "tkd-memory": case "tkd-ceintures": case "tkd-vf": tkGame(root, k); break;
    case "drapeaux": pickZone("🚩 Quiz des drapeaux", (l, z) => runQuiz(root, { key: k, title: "Drapeaux · " + z, questions: flagQ(l, "flag"), n: 10, back })); break;
    case "capitales": pickZone("🏙️ Quiz des capitales", (l, z) => runQuiz(root, { key: k, title: "Capitales · " + z, questions: flagQ(l, "cap"), n: 10, back })); break;
    case "continents": runQuiz(root, { key: k, title: GAMES[k].t, questions: C.continents, n: 12, back }); break;
    case "regions": runQuiz(root, { key: k, title: GAMES[k].t, back, questions: C.regions.map(r => ({ q: `Quelle grande ville est le chef-lieu de la région ${r[0]} ?`, c: [r[1], ...shuffle(C.regions.filter(x => x !== r)).slice(0, 3).map(x => x[1])], a: 0 })) }); break;
    case "astro-1": case "astro-2": case "astro-3": { const l = +k.slice(-1); runQuiz(root, { key: k, title: C.astroQuiz[l].titre, questions: C.astroQuiz[l].q, n: 12, back: "#/astro" }); break; }
    case "garage-quiz": runQuiz(root, { key: k, title: GAMES[k].t, back: "#/garage", questions: C.cars.map(c => ({ q: `De quel pays vient la ${c.nom} ?`, img: `img/garage/car${c.id}.jpg`, c: [c.pays, ...shuffle([...new Set(C.cars.map(x => x.pays))].filter(p => p !== c.pays)).slice(0, 3)], a: 0, e: c.f[0] })).concat([{ q: "Quelle voiture de mon garage roule 100 % à l'électricité ?", c: ["BYD Atto 3", "Bugatti Chiron", "Toyota Land Cruiser 300"], a: 0, e: "BYD veut dire « Build Your Dreams »." }, { q: "Quelle voiture a un moteur de 1 500 chevaux ?", c: ["Bugatti Chiron", "Volkswagen Polo Plus", "Honda Accord"], a: 0 }]) }); break;
    case "poesie":
      root.innerHTML = `<div class="quiz"><div class="qbox center"><h2>📜 Remets les vers dans l'ordre</h2><p>Choisis un texte :</p><div class="row" style="justify-content:center">${C.poems.map((p, i) => `<button class="btn ${p.type === "fable" ? "g" : "p"} sm" data-p="${i}">${p.img.slice(0, 2)} ${esc(p.titre)} <small>(${p.niveau})</small></button>`).join("")}</div></div></div>`;
      root.querySelectorAll("[data-p]").forEach(b => b.onclick = () => runOrder(root, +b.dataset.p)); break;
    case "auteurs": { const auts = [...new Set(C.poems.map(p => p.auteur))];
      runQuiz(root, { key: k, title: GAMES[k].t, back: "#/poesie", questions: C.poems.map(p => ({ q: `Qui a écrit « ${p.titre} » ?`, c: [p.auteur, ...shuffle(auts.filter(a => a !== p.auteur)).slice(0, 2)], a: 0, e: `« ${p.titre} » : ${p.auteur} (${p.dates}).` })) }); break; }
    case "morales": { const fs = C.poems.filter(p => p.morale);
      runQuiz(root, { key: k, title: GAMES[k].t, back: "#/poesie", questions: fs.map(p => ({ q: `Quelle est la morale de « ${p.titre} » ?`, c: [p.morale, ...shuffle(fs.filter(x => x !== p)).slice(0, 2).map(x => x.morale)], a: 0, e: `Dans cette fable de ${p.auteur}, la leçon est : ${p.morale}` })) }); break; }
    case "poesie-fable":
      runQuiz(root, { key: k, title: GAMES[k].t, back: "#/poesie", questions: C.poems.map(p => ({ q: `« ${p.titre} » (${p.auteur}), c'est…`, c: ["📜 une poésie", "🦊 une fable"], a: p.type === "fable" ? 1 : 0, e: p.type === "fable" ? "C'est une FABLE : une petite histoire où des animaux parlent, avec une morale (une leçon) à retenir." : "C'est une POÉSIE : un texte en vers qui joue avec les mots, les sons et les images, sans morale à la fin." })) }); break;
    default: { const m = k && k.match(/^marques-(embleme|pays|anecdote)-([123])$/); if (m) carQuiz(root, m[1], +m[2]); else root.innerHTML = notFound(); }
  }
}
function viewJeu(k) { const g = GAMES[k]; return `<div class="crumbs"><a href="#/jeux">🎮 Jeux &amp; quiz</a> › <b>${g ? g.t : k && k.startsWith("marques") ? "🚗 Les marques de voitures" : "?"}</b></div><div id="game"></div>`; }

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
    <div class="row mt"><a class="btn y" href="#/jeu/garage-quiz">🚗 Quiz : d'où vient cette voiture ?</a><a class="btn w" href="#/jeu/garage-maths">🔢 Les maths de mon garage</a><a class="btn o" href="#/jeu/course">🏁 Grand Prix des tables</a><a class="btn r" href="javascript:void(0)" onclick="document.getElementById('marques').scrollIntoView({behavior:'smooth'})">🌍 Toutes les marques du monde</a></div></div></section>
  <div class="cars mt">${C.cars.map(c => `<article class="carcard"><div class="ph"><img loading="lazy" src="img/garage/car${c.id}.jpg" data-zoom="img/garage/car${c.id}.jpg" alt="${esc(c.nom)}"><span class="num">n° ${+c.id}</span><img class="flag" src="img/flags/${c.flag}.png" alt="Drapeau : ${esc(c.pays)}"></div>
    <div class="body"><h3>${esc(c.nom)}</h3><div class="row"><span class="pill b">${esc(c.type)}</span><span class="pill o">${esc(c.pays)}</span></div>
    <ul>${c.f.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p class="muted" style="margin:0">🎨 Ma miniature : ${esc(c.miniature)}</p>
    <div class="credit">Photo : <a href="${c.url}" target="_blank" rel="noopener">${esc(c.credit)}</a>, Wikimedia Commons</div></div></article>`).join("")}</div>
  ${marquesHTML()}
  <section class="section"><div class="card c-yellow"><h2>🌍 Mon garage autour du monde</h2><p>Mes voitures viennent de <b>7 pays</b> : la France, l'Italie, le Japon, l'Allemagne, le Royaume-Uni, la Tchéquie et la Chine. L'Allemagne gagne avec 4 voitures, puis le Japon avec 3 !</p>
    <div class="row">${["france", "italie", "japon", "allemagne", "royaume-uni", "tchequie", "chine"].map(f => `<img src="img/flags/${f}.png" alt="" style="height:38px">`).join("")}</div></div></section>`;
}

/* ---------------- POÉSIE ---------------- */
function poemCard(p, i) {
  const lines = p.prose ? p.vers.map(v => `<p class="v prose">${esc(v)}</p>`).join("") : p.vers.map(v => v.trim() ? `<p class="v">${esc(v)}</p>` : `<p class="v gap"></p>`).join("");
  return `<article class="poem" id="poem-${p.id}"><div class="row" style="justify-content:space-between"><div style="font-size:2.4rem">${p.img}</div>
    <div class="row"><span class="pill ${p.type === "fable" ? "g" : "p"}">${p.type === "fable" ? "🦊 Fable" : "📜 Poésie"}</span><span class="pill y">${p.niveau}</span></div></div>
    <h2>${esc(p.titre)}</h2><p class="auteur">✍️ <b>${esc(p.auteur)}</b> <span class="muted">(${esc(p.dates)})</span></p>
    <div class="texte">${lines}</div>
    ${p.morale ? `<div class="morale">🦉 <b>La morale :</b> ${esc(p.morale)}</div>` : ""}
    ${p.note ? `<div class="astuce mt">💡 ${esc(p.note)}</div>` : ""}
    <details class="astuce mt"><summary><b>📖 Les mots difficiles</b></summary><ul>${Object.entries(p.mots).map(([k, v]) => `<li><b>${esc(k)}</b> : ${esc(v)}</li>`).join("")}</ul></details>
    <div class="row mt"><button class="btn y sm" data-listen="${i}">🔊 Écouter</button><button class="btn w sm" data-hide="${i}">🙈 Mode « par cœur »</button><a class="btn p sm" href="#/jeu/poesie" data-order="${i}">🧩 Remettre dans l'ordre</a></div></article>`;
}
function viewPoesie(f) {
  const tabs = [["tout", "Tout"], ["CE2", "Poésies CE2"], ["CM1", "Poésies CM1"], ["CM2", "Poésies CM2"], ["fables", "🦊 Les fables"]];
  const cur = f || "tout";
  const list = C.poems.map((p, i) => [p, i]).filter(([p]) => cur === "tout" || (cur === "fables" ? p.type === "fable" : p.type === "poesie" && p.niveau === cur));
  return `<h1>📜 Mon coin poésie</h1><p>J'aime les poésies ! Lis-les à voix haute, écoute-les, apprends-les par cœur, puis teste-toi avec les jeux.</p>
  <div class="card c-yellow"><h2>🤔 Poésie ou fable : quelle différence ?</h2>
    <div class="compare">
      <div><h3>📜 La poésie</h3><ul><li>C'est un texte écrit en <b>vers</b> (des lignes souvent courtes), regroupés en <b>strophes</b>.</li><li>Les vers <b>riment</b> souvent et ont un <b>rythme</b>, comme une chanson.</li><li>Le poète joue avec les <b>mots</b>, les <b>sons</b> et les <b>images</b> pour exprimer des émotions : la joie, la tristesse, la beauté de la nature…</li><li>Il n'y a <b>pas forcément d'histoire</b> ni de leçon.</li></ul></div>
      <div><h3>🦊 La fable</h3><ul><li>C'est une <b>petite histoire</b>, le plus souvent avec des <b>animaux qui parlent</b> et se comportent comme des humains.</li><li>Elle se termine (ou commence) par une <b>morale</b> : une leçon de vie à retenir.</li><li>Elle peut être écrite en <b>vers</b> (La Fontaine, Florian) ou en <b>prose</b> (Ésope).</li><li>Les grands fabulistes : <b>Ésope</b> (Grèce, il y a 2 600 ans), <b>Jean de La Fontaine</b> (1621-1695), <b>Florian</b> (1755-1794).</li></ul></div>
    </div>
    <p class="mt">💡 <b>Le savais-tu ?</b> Une fable écrite en vers est aussi un poème ! Et La Fontaine s'est inspiré des fables d'Ésope : compare « Le Lion et la Souris » d'Ésope avec « Le Lion et le Rat » de La Fontaine.</p></div>
  <section class="section"><h2>🎮 Je joue</h2><div class="grid">${["poesie", "auteurs", "morales", "poesie-fable"].map(gameCard).join("")}</div></section>
  <section class="section"><div class="card c-green" id="mapoesie"><h2>✍️ Ma poésie de classe</h2>
    <p>Tu apprends une poésie à l'école, comme <b>« Le Destin d'une feuille »</b> de Pascal Genneret ? Ce poème récent est protégé par le droit d'auteur : on ne peut pas le publier sur un site. Mais tu peux le recopier ici depuis ton cahier : il reste <b>seulement sur ton appareil</b>, et tu peux ensuite l'écouter, l'apprendre avec le mode « par cœur » et remettre les vers dans l'ordre.</p>
    ${mem.mypoem && mem.mypoem.vers ? "" : ""}
    <div class="mp-form"><input id="mp-t" placeholder="Titre (ex. : Le Destin d'une feuille)" value="${esc((mem.mypoem || {}).titre || "")}"><input id="mp-a" placeholder="Auteur (ex. : Pascal Genneret)" value="${esc((mem.mypoem || {}).auteur || "")}">
    <textarea id="mp-v" placeholder="Recopie ta poésie ici, un vers par ligne (laisse une ligne vide entre les strophes).">${esc(((mem.mypoem || {}).vers || []).join("\n"))}</textarea>
    <div class="row"><button class="btn g" id="mp-save">💾 Enregistrer sur cet appareil</button><button class="btn w sm" id="mp-del">🗑️ Effacer</button></div></div>
    <div id="mp-view"></div></div></section>
  <div class="subj-tabs mt">${tabs.map(t => `<button class="${t[0] === cur ? "on" : ""}" onclick="location.hash='#/poesie/${t[0]}'">${t[1]}</button>`).join("")}</div>
  <div class="poems">${list.map(([p, i]) => poemCard(p, i)).join("")}</div>`;
}
function bindMyPoem() {
  const view = document.getElementById("mp-view"); if (!view) return;
  const render = () => { const p = mem.mypoem; if (!p || !p.vers || !p.vers.some(v => v.trim())) { view.innerHTML = ""; return; }
    const obj = { id: "ma-poesie", type: "poesie", niveau: "Ma classe", titre: p.titre || "Ma poésie", auteur: p.auteur || "", dates: "recopiée par moi", img: "✍️📒✨", vers: p.vers, mots: {} };
    view.innerHTML = poemCard(obj, -1).replace(/<details[\s\S]*?<\/details>/, "").replace(/<a class="btn p sm"[^>]*>[^<]*<\/a>/, `<button class="btn p sm" id="mp-order">🧩 Remettre dans l'ordre</button>`);
    const art = view.querySelector(".poem");
    art.querySelector("[data-listen]").onclick = () => speakFallback(p.vers.join(". "), "fr");
    art.querySelector("[data-hide]").onclick = e => { const on = art.classList.toggle("parcoeur"); e.target.textContent = on ? "👀 Tout afficher" : "🙈 Mode « par cœur »";
      art.querySelectorAll(".v:not(.gap)").forEach(v => { if (on) { v.dataset.txt = v.textContent; const w = v.textContent.split(" "); const last = w.pop(); v.innerHTML = esc(w.join(" ")) + ` <span class="cache">${"_".repeat(Math.max(3, Math.min(10, last.length)))}</span>`; v.querySelector(".cache").onclick = ev => { ev.target.textContent = last; ev.target.classList.add("vu"); }; } else v.textContent = v.dataset.txt; }); };
    art.querySelector("#mp-order").onclick = () => { const g = document.createElement("div"); view.appendChild(g); runOrder(g, obj); g.scrollIntoView({ behavior: "smooth" }); };
  };
  document.getElementById("mp-save").onclick = () => { mem.mypoem = { titre: document.getElementById("mp-t").value.trim(), auteur: document.getElementById("mp-a").value.trim(), vers: document.getElementById("mp-v").value.split("\n").map(x => x.trimEnd()) }; store.save(); toast("Ta poésie est enregistrée sur cet appareil ✍️"); render(); };
  document.getElementById("mp-del").onclick = () => { if (confirm("Effacer ta poésie de cet appareil ?")) { mem.mypoem = null; store.save(); ["mp-t", "mp-a", "mp-v"].forEach(i => document.getElementById(i).value = ""); render(); } };
  render();
}
function bindPoesie() {
  bindMyPoem();
  document.querySelectorAll("[data-listen]").forEach(b => b.onclick = () => { const p = C.poems[+b.dataset.listen]; if (b.dataset.on) { stopAudio(); b.textContent = "🔊 Écouter"; delete b.dataset.on; return; } document.querySelectorAll("[data-listen]").forEach(x => { x.textContent = "🔊 Écouter"; delete x.dataset.on; }); b.textContent = "⏹️ Arrêter"; b.dataset.on = 1; playAudio(`audio/fr/poem-${p.id}.mp3`, p.vers.join(" "), "fr", () => { b.textContent = "🔊 Écouter"; delete b.dataset.on; }); });
  document.querySelectorAll("[data-hide]").forEach(b => b.onclick = () => {
    const art = b.closest(".poem"); const on = art.classList.toggle("parcoeur"); b.textContent = on ? "👀 Tout afficher" : "🙈 Mode « par cœur »";
    art.querySelectorAll(".v:not(.gap)").forEach(v => { if (on) { v.dataset.txt = v.textContent; const w = v.textContent.split(" "); const last = w.pop(); v.innerHTML = esc(w.join(" ")) + ` <span class="cache" title="Clique pour voir">${"_".repeat(Math.max(3, Math.min(10, last.length)))}</span>`; v.querySelector(".cache").onclick = e => { e.target.textContent = last; e.target.classList.add("vu"); }; } else v.textContent = v.dataset.txt; });
    if (on) toast("Retrouve le dernier mot de chaque vers, puis clique pour vérifier !");
  });
  document.querySelectorAll("[data-order]").forEach(a => a.onclick = e => { e.preventDefault(); location.hash = "#/jeu/poesie"; setTimeout(() => { const g = document.getElementById("game"); if (g) runOrder(g, +a.dataset.order); }, 50); });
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
  <div class="card mt"><h2>🏫 Photo de la page d'accueil</h2><p>Salle de classe de l'école primaire Djura Jakšić (Kikinda, Serbie) — <a href="https://commons.wikimedia.org/wiki/File:Empty_classroom_2020.jpg" target="_blank" rel="noopener">Dobrislava, Wikimedia Commons</a>, licence <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></div>
  <div class="card mt"><h2>🔭 Photos d'astronomie</h2><p>Photos publiées sur Wikimedia Commons :</p><ul>${Object.entries(ASTRO_CREDITS).map(([k, v]) => `<li>${k} : ${esc(v)}</li>`).join("")}</ul>
  <p>Licences : <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 4.0</a> · <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC BY 4.0</a> · <a href="https://creativecommons.org/licenses/by/2.0/deed.fr" target="_blank" rel="noopener">CC BY 2.0</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.fr" target="_blank" rel="noopener">CC0</a></p></div>
  <div class="card mt"><h2>📜 Poésies et fables</h2><p>Les textes de Jean de La Fontaine, Florian, Victor Hugo, Paul Verlaine et Charles Baudelaire, ainsi que la chanson « Au clair de la lune », sont dans le domaine public. « Le Lion et la Souris » est raconté d'après Ésope.</p></div>
  <div class="card mt"><h2>🔊 Les voix</h2><p>Les mots, les phrases et les poésies ont été enregistrés avec les voix de synthèse naturelles du modèle libre Kokoro (licence Apache 2.0). L'arabe et le suédois : voix Piper (licence MIT) ; le coréen : voix Mimic 3 « KSS ». Chaque mot a été réécouté par un logiciel de reconnaissance vocale pour repérer les erreurs.</p></div>
  <div class="card mt"><h2>🤟 La langue des signes</h2><p>Les vidéos de signes ont été enregistrées par <b>Laura Jauvert</b> pour le projet <a href="https://lingualibre.org" target="_blank" rel="noopener">Lingua Libre</a> et publiées sur Wikimedia Commons, licence <a href="https://creativecommons.org/licenses/by/3.0/deed.fr" target="_blank" rel="noopener">CC BY 3.0</a>. Les images de l'alphabet dactylologique (« LSF Lettre A » à « Z ») ont été publiées sur Wikimedia Commons par Beao, licence <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.fr" target="_blank" rel="noopener">CC BY-SA 3.0</a>.</p></div>
  <div class="card mt"><h2>📰 Le petit journal et l'anglais +</h2><p>Les articles, les leçons et les exercices ont été écrits pour ce site. Ils sont lus par les voix libres du modèle Kokoro (licence Apache 2.0). Photos des articles publiées sur Wikimedia Commons :</p><ul>${JOURNAL.filter(a => a.cr).map(a => `<li>${esc(a.titre)} : <a href="${a.cr[2]}" target="_blank" rel="noopener">${esc(a.cr[0])}</a>, ${esc(a.cr[1])}</li>`).join("")}</ul></div>
  <div class="card mt"><h2>🎹 Le piano</h2><p>Les notes de piano viennent de la banque de sons libre FluidR3_GM (Frank Wen, licence CC BY 3.0), via le projet « midi-js-soundfonts ».</p></div>`;
}
function notFound() { return `<div class="card center"><div style="font-size:4rem">🛸</div><h2>Oups, cette page s'est perdue dans l'espace !</h2><a class="btn" href="#/">🏠 Retour à l'accueil</a></div>`; }

/* ---------------- AUDIO (voix naturelles enregistrées + secours) ---------------- */
let curAudio = null;
const LANG_TAG = { ko: "ko-KR", sv: "sv-SE", en: "en-GB", es: "es-ES", it: "it-IT", ar: "ar-SA", dz: "ar-DZ", zh: "zh-CN", fr: "fr-FR" };
function bestVoice(tag) {
  try {
    const vs = speechSynthesis.getVoices().filter(v => v.lang.replace("_", "-").toLowerCase().startsWith(tag.slice(0, 2).toLowerCase()));
    const score = v => (/natural|neural|online|premium|enhanced|google|siri/i.test(v.name) ? 10 : 0) + (v.lang.replace("_", "-") === tag ? 3 : 0) + (v.localService ? 0 : 2);
    return vs.sort((a, b) => score(b) - score(a))[0] || null;
  } catch (e) { return null; }
}
function speakFallback(text, lang) {
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const tag = LANG_TAG[lang] || "fr-FR";
    u.lang = tag; const v = bestVoice(tag); if (v) u.voice = v; u.rate = .9; speechSynthesis.speak(u);
  } catch (e) { toast("Le son n'est pas disponible sur cet appareil."); }
}
function stopAudio() { if (curAudio) { curAudio.pause(); curAudio = null; } try { speechSynthesis.cancel(); } catch (e) { } }
function playAudio(src, text, lang, onend) {
  stopAudio();
  const a = new Audio(src); curAudio = a;
  a.onended = () => { if (onend) onend(); };
  a.play().catch(() => { if (text) speakFallback(text, lang); if (onend) setTimeout(onend, 1200); });
  return a;
}
function playList(list, i = 0) { if (i >= list.length) return; const it = list[i]; playAudio(it.src, it.text, it.lang, () => setTimeout(() => playList(list, i + 1), 350)); }

/* ---------------- LANGUES ---------------- */
const LI = ["en", "es", "it", "ar", "dz", "zh", "ko", "sv"];
const flagSrc = f => "img/flags/" + (f.includes(".") ? f : f + ".png");
const isRtl = c => c === "ar" || c === "dz";
const langOf = c => LANGS.find(l => l.code === c);
function wordOf(w, code) { const v = w[2 + LI.indexOf(code)]; if (code === "zh") return { t: v[0].replace(/\|/g, ""), py: v[1], tokens: v[0].split("|") }; if (Array.isArray(v)) return { t: v[0], py: v[1], tokens: v[0].split(" ") }; return { t: v, py: "", tokens: null }; }
function itemsOf(code, scope) {
  // scope: theme id, phrase id, "niv1", "niv2", "niv3"
  const out = [];
  THEMES.forEach(T => { if (scope === T.id || scope === "niv" + T.niveau) T.mots.forEach((w, i) => { const x = wordOf(w, code); out.push({ emo: w[0], fr: w[1], t: x.t, py: x.py, src: `audio/${code}/${T.id}-${i}.mp3`, lang: code, theme: T.id }); }); });
  PHRASES.forEach(P => { if (scope === P.id || scope === "niv" + P.niveau) P.ph.forEach((w, i) => { const x = wordOf(w, code); out.push({ emo: w[0], fr: w[1], t: x.t, py: x.py, tokens: x.tokens, src: `audio/${code}/${P.id}-${i}.mp3`, lang: code, phrase: true }); }); });
  return out;
}
function scopeStars(code, scope) { return Math.max(0, ...["repete", "ecoute", "mot", "memory", "phrase"].map(k => quizStars(`lang-${code}-${k}-${scope}`))); }
const NIV = { 1: ["🌱", "Niveau 1 · Découverte", "Mes premiers mots"], 2: ["🚀", "Niveau 2 · Explorateur", "Plein de nouveaux mots"], 3: ["💬", "Niveau 3 · Bavard", "Je fais mes premières phrases"], 4: ["🧳", "Niveau 4 · Voyageur", "Le corps, les vêtements, la maison, la météo"], 5: ["🏆", "Niveau 5 · Champion", "Les verbes, ma journée, au marché et au restaurant"], 6: ["🧭", "Niveau 6 · Aventurier", "L'école, les sports, la nature"], 7: ["📖", "Niveau 7 · Conteur", "Mes loisirs, questions et réponses"], 8: ["👑", "Niveau 8 · Maître", "Le passé, le futur et mes rêves"] };

function viewLangues() {
  return `<section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#0f766e,#1e3a8a)"><div style="position:relative">
    <h1>🗣️ Les langues du monde</h1>
    <p>Ma maîtresse parle <b>5 langues</b> ! Moi aussi, je veux apprendre l'anglais, l'espagnol, l'arabe, le coréen du taekwondo, le suédois et même le chinois. Viens apprendre avec moi : écoute les mots avec une vraie voix, répète-les, puis joue pour les retenir.</p>
    <div class="row mt"><a class="btn y" href="#/jeu/devine-langue">🌍 Défi : devine la langue !</a><a class="btn w" href="#/anglais">🇬🇧 Anglais + (grammaire, dictées)</a><a class="btn w" href="#/signes">🤟 La langue des signes</a></div></div></section>
  <div class="langs mt">${LANGS.map(l => `<a class="card langcard" href="#/langue/${l.code}"><img src="${flagSrc(l.flag)}" alt=""><div><h2>${l.nom}</h2><p class="natif">${esc(l.natif)}</p><p>« ${esc(l.bonjour)} »</p>
    <span class="pill y">${"⭐".repeat(Math.min(3, Object.keys(mem.quiz).filter(k => k.startsWith("lang-" + l.code)).length)) || "▶️ Commencer"}</span></div></a>`).join("")}</div>
  <section class="section"><div class="grid">
    <div class="card c-green"><h3>🎧 1. J'écoute</h3><p>Chaque mot et chaque phrase a été enregistré avec une voix naturelle. Clique sur une carte pour l'entendre.</p></div>
    <div class="card c-yellow"><h3>🗣️ 2. Je répète</h3><p>Répète à voix haute, comme un perroquet. Plus tu répètes, plus ton accent sera beau !</p></div>
    <div class="card c-purple"><h3>🎮 3. Je joue</h3><p>Je répète au micro, écoute et trouve, quel est le mot, memory, construis la phrase… et gagne des étoiles.</p></div>
    <div class="card c-blue"><h3>🏆 4. Je progresse</h3><p>8 niveaux : Découverte, Explorateur, Bavard, Voyageur, Champion, Aventurier, Conteur et Maître. Du premier « bonjour » jusqu'à raconter sa journée et ses rêves !</p></div>
  </div></section>`;
}
function viewLangue(code) {
  const L = langOf(code); if (!L) return notFound();
  const themeCard = (T, isPhr) => { const s = scopeStars(code, T.id); const ex = isPhr ? T.ph[0] : T.mots[0]; const w = wordOf(ex, code);
    return `<a class="card theme" href="#/langue/${code}/fiche/${T.id}"><div class="big-emo">${T.emo}</div><h3>${esc(T.titre)}</h3><p>${esc(w.t)}${w.py ? ` <small>(${esc(w.py)})</small>` : ""}…</p>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : `<span class="pill">${isPhr ? T.ph.length + " phrases" : T.mots.length + " mots"}</span>`}</a>`; };
  return `<div class="crumbs"><a href="#/langues">🗣️ Langues</a> › <b>${L.nom}</b></div>
  <div class="card highlight"><img src="${flagSrc(L.flag)}" alt="" style="width:110px">
    <div><h1 style="margin:0">${L.nom} <span class="muted" style="font-size:.6em">${esc(L.natif)}</span></h1><p>${esc(L.info)}</p><div class="bubble plume"><b>L'astuce de Plume :</b> ${esc(L.astuce)}</div>
    <button class="btn y sm" id="hello">🔊 Écouter « ${esc(L.bonjour)} »</button></div></div>
  ${code === "en" ? `<a class="card c-red highlight mt" href="#/anglais" style="text-decoration:none;color:inherit"><div class="big-emo">🚀</div><div><h2 style="margin:0">Anglais + : passe au niveau supérieur !</h2><p>Tu connais déjà plein de mots ? Découvre la grammaire (A1 et A2), les dictées en anglais et des articles de presse à écouter.</p></div></a>` : ""}
  ${[1, 2, 3, 4, 5, 6, 7, 8].map(n => { const th = THEMES.filter(T => T.niveau === n), ph = PHRASES.filter(P => P.niveau === n);
    return `<section class="section"><h2>${NIV[n][0]} ${NIV[n][1]} <span class="muted" style="font-size:.6em">· ${NIV[n][2]}</span></h2>
    <div class="grid">${th.map(T => themeCard(T)).join("")}${ph.map(P => themeCard(P, true)).join("")}</div>
    <div class="row mt"><a class="btn r" href="#/ljeu/${code}/repete/niv${n}">🎤 Je répète</a><a class="btn g" href="#/ljeu/${code}/ecoute/niv${n}">🎧 Écoute et trouve</a>
      ${th.length ? `<a class="btn p" href="#/ljeu/${code}/mot/niv${n}">🖼️ Quel est le mot ?</a><a class="btn o" href="#/ljeu/${code}/memory/niv${n}">🧠 Memory</a>` : ""}
      ${ph.length ? `<a class="btn p" href="#/ljeu/${code}/phrase/niv${n}">🧩 Construis la phrase</a>` : ""}</div></section>`; }).join("")}`;
}
function viewFiche(code, id) {
  const L = langOf(code), T = THEMES.find(t => t.id === id) || PHRASES.find(p => p.id === id); if (!L || !T) return notFound();
  const items = itemsOf(code, id), isPhr = !!T.ph;
  return `<div class="crumbs"><a href="#/langues">🗣️ Langues</a> › <a href="#/langue/${code}">${L.nom}</a> › <b>${esc(T.titre)}</b></div>
  <div class="row" style="justify-content:space-between"><h1>${T.emo} ${esc(T.titre)} <img src="${flagSrc(L.flag)}" alt="" style="height:34px;vertical-align:middle"></h1><button class="btn y" id="playall">▶️ Tout écouter</button></div>
  <p class="muted">👆 Clique sur une carte pour entendre ${isPhr ? "la phrase" : "le mot"}, puis répète à voix haute !</p>
  ${isPhr ? `<div class="phrases">${items.map((it, k) => `<button class="phrase" data-k="${k}"><span class="e">${it.emo}</span><span><b class="tw" ${isRtl(code) ? 'dir="rtl"' : ""}>${esc(it.t)}</b>${it.py ? `<br><span class="py">${esc(it.py)}</span>` : ""}<br><span class="muted">${esc(it.fr)}</span></span><span class="spk">🔊</span></button>`).join("")}</div>`
    : `<div class="wordgrid">${items.map((it, k) => `<button class="word" data-k="${k}"><span class="e">${it.emo}</span><b class="tw" ${isRtl(code) ? 'dir="rtl"' : ""}>${esc(it.t)}</b>${it.py ? `<span class="py">${esc(it.py)}</span>` : ""}<span class="muted">${esc(it.fr)}</span><span class="spk">🔊</span></button>`).join("")}</div>`}
  <section class="section"><h2>🎮 Je joue avec ${isPhr ? "ces phrases" : "ces mots"}</h2><div class="row">
    <a class="btn r" href="#/ljeu/${code}/repete/${id}">🎤 Je répète</a><a class="btn g" href="#/ljeu/${code}/ecoute/${id}">🎧 Écoute et trouve</a>
    ${isPhr ? `<a class="btn p" href="#/ljeu/${code}/phrase/${id}">🧩 Construis la phrase</a>` : `<a class="btn p" href="#/ljeu/${code}/mot/${id}">🖼️ Quel est le mot ?</a><a class="btn o" href="#/ljeu/${code}/memory/${id}">🧠 Memory</a>`}
  </div></section>`;
}
function bindFiche(code, id) {
  const items = itemsOf(code, id);
  document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const it = items[+b.dataset.k]; document.querySelectorAll(".word,.phrase").forEach(x => x.classList.remove("playing")); b.classList.add("playing"); playAudio(it.src, it.t, code, () => b.classList.remove("playing")); });
  document.getElementById("playall").onclick = () => playList(items.map(it => ({ src: it.src, text: it.t, lang: code })));
}
function langGame(root, code, kind, scope) {
  const L = langOf(code), items = itemsOf(code, scope); if (!L || !items.length) { root.innerHTML = notFound(); return; }
  const key = `lang-${code}-${kind}-${scope}`, back = `#/langue/${code}`, title = `${L.nom} · `;
  if (kind === "repete") { runRepeat(root, { key, back, lang: code, title: title + "🎤 Je répète", items }); return; }
  if (kind === "ecoute") {
    runQuiz(root, { key, back, n: 10, title: title + "🎧 Écoute et trouve", questions: items.map(it => {
      const others = shuffle(items.filter(x => x !== it)).slice(0, 3);
      return { q: `Écoute bien : que veut dire ce ${it.phrase ? "qu'on entend" : "mot"} ?`, audio: { src: it.src, text: it.t, lang: code }, c: [`${it.emo} ${it.fr}`, ...others.map(o => `${o.emo} ${o.fr}`)], a: 0, e: `On a entendu « ${it.t} »${it.py ? ` (${it.py})` : ""}, qui veut dire « ${it.fr} » en français.` };
    }) });
  } else if (kind === "mot") {
    runQuiz(root, { key, back, n: 10, title: title + "🖼️ Quel est le mot ?", questions: items.map(it => {
      const others = shuffle(items.filter(x => x !== it)).slice(0, 3);
      return { big: it.emo, q: `Comment dit-on « ${it.fr} » en ${L.nom.toLowerCase()} ?`, c: [it.t + (it.py ? ` (${it.py})` : ""), ...others.map(o => o.t + (o.py ? ` (${o.py})` : ""))], a: 0, e: `« ${it.fr} » se dit « ${it.t} »${it.py ? ` (${it.py})` : ""}. Écoute-le et répète !`, after: () => playAudio(it.src, it.t, code) };
    }) });
  } else if (kind === "memory") {
    const ws = shuffle(items.filter(x => !x.phrase)).slice(0, 6);
    let cards = shuffle(ws.flatMap((w, i) => [{ i, face: `<span class="e">${w.emo}</span>` }, { i, face: `<span class="e" style="font-size:${code === "zh" ? "1.6rem" : "1.1rem"}">${esc(w.t)}</span>` }]));
    let open = [], found = 0, tries = 0;
    root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>${L.nom} · 🧠 Memory</span><span id="mt">Essais : 0</span></div>
      <p>Retourne deux cartes : trouve chaque image et son mot en ${L.nom.toLowerCase()} ! Quand tu trouves une paire, tu entends le mot.</p>
      <div class="memory">${cards.map((c, k) => `<button class="mcard" data-k="${k}" aria-label="carte">${c.face}</button>`).join("")}</div><div class="feedback" id="mfb"></div></div></div>`;
    root.querySelectorAll(".mcard").forEach(b => b.onclick = () => {
      const k = +b.dataset.k; if (open.length === 2 || b.classList.contains("open") || b.classList.contains("done")) return;
      b.classList.add("open"); open.push(k);
      if (open.length === 2) {
        tries++; root.querySelector("#mt").textContent = "Essais : " + tries;
        const [a, c] = open, A = root.querySelector(`[data-k="${a}"]`), B = root.querySelector(`[data-k="${c}"]`);
        if (cards[a].i === cards[c].i) {
          A.classList.add("done"); B.classList.add("done"); open = []; found++; const w = ws[cards[a].i];
          playAudio(w.src, w.t, code); toast(`${w.emo} ${w.t} = ${w.fr}`);
          if (found === ws.length) { confetti(); saveQuiz(key, tries <= 9 ? 1 : tries <= 13 ? .7 : .4, 1); const fb = root.querySelector("#mfb"); fb.className = "feedback show good"; fb.innerHTML = `<div class="fb-title">🎉 Bravo, tout est trouvé en ${tries} essais !</div><div class="row mt"><button class="btn g" id="mag">🔁 Rejouer</button><a class="btn w" href="${back}">⬅️ Retour</a></div>`; root.querySelector("#mag").onclick = () => langGame(root, code, kind, scope); }
        } else setTimeout(() => { A.classList.remove("open"); B.classList.remove("open"); open = []; }, 1000);
      }
    });
  } else if (kind === "phrase") {
    const list = shuffle(items.filter(x => x.phrase)).slice(0, 6); let i = 0, score = 0;
    const toks = it => { if (it.tokens && code !== "zh") return it.tokens; if (code === "zh") { const t = []; it.tokens.forEach(x => /^[，。！？]$/.test(x) && t.length ? t[t.length - 1] += x : t.push(x)); return t; } return it.t.split(" "); };
    const next = () => {
      if (i >= list.length) { saveQuiz(key, score, list.length); if (score / list.length >= .7) confetti(); root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${score === list.length ? "🏆" : "🥇"}</div><h2>${score} phrase${score > 1 ? "s" : ""} réussie${score > 1 ? "s" : ""} du premier coup sur ${list.length}</h2><div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${back}">⬅️ Retour</a></div></div></div>`; root.querySelector("#again").onclick = () => langGame(root, code, kind, scope); return; }
      const it = list[i], t = toks(it), mix = shuffle(t.map((x, k) => k)); let built = [], err = false;
      const draw = () => {
        root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>${L.nom} · 🧩 Construis la phrase</span><span>${i + 1}/${list.length} · ⭐ ${score}</span></div>
          <div class="big-calc" style="font-size:2.6rem">${it.emo}</div><div class="qq">« ${esc(it.fr)} »</div>
          <p class="muted">👉 Clique sur les mots dans le bon ordre pour écrire cette phrase en ${L.nom.toLowerCase()}. <button class="btn w sm" id="ecoute">🔊 Écouter la phrase</button></p>
          <div class="built" ${isRtl(code) ? 'dir="rtl"' : ""} style="font-size:1.3rem;font-weight:800">${built.map(k => esc(t[k])).join(" ") || '<span class="muted">…</span>'}</div>
          <div class="row" ${isRtl(code) ? 'dir="rtl"' : ""}>${mix.map(k => `<button class="btn ${built.includes(k) ? "w" : ""} tok" data-k="${k}" ${built.includes(k) ? "disabled style='opacity:.3'" : ""}>${esc(t[k])}</button>`).join("")}</div>
          <div class="feedback" id="pfb"></div></div></div>`;
        root.querySelector("#ecoute").onclick = () => playAudio(it.src, it.t, code);
        root.querySelectorAll(".tok").forEach(b => b.onclick = () => {
          const k = +b.dataset.k;
          if (t[k] === t[built.length]) { built.push(k); if (built.length === t.length) { if (!err) score++; draw(); const fb = root.querySelector("#pfb"); fb.className = "feedback show good"; fb.innerHTML = `<div class="fb-title">✅ Bravo !</div><div class="fb-answer">« ${esc(it.t)} »${it.py ? `<br><span class="py">${esc(it.py)}</span>` : ""}<br>= ${esc(it.fr)}</div><div class="row mt"><button class="btn">Phrase suivante ➡️</button></div>`; playAudio(it.src, it.t, code); fb.querySelector(".btn").onclick = () => { i++; next(); }; } else draw(); }
          else { err = true; b.style.background = "var(--red)"; toast("Pas encore ce mot-là ! Écoute la phrase 🔊"); setTimeout(() => b.style.background = "", 500); }
        });
      };
      draw();
    };
    next();
  }
}
function guessLanguage(root) {
  const qs = [];
  const GL = LI.filter(c => c !== "dz");
  for (let n = 0; n < 10; n++) { const code = pick(GL), it = pick(itemsOf(code, pick(["niv1", "niv2", "niv3", "niv4"]))); qs.push({ q: "Écoute bien… Dans quelle langue parle cette voix ?", audio: { src: it.src, text: it.t, lang: code }, c: [langOf(code).nom, ...shuffle(LANGS.filter(l => l.code !== code && l.code !== "dz")).slice(0, 3).map(l => l.nom)], a: 0, e: `C'était du ${langOf(code).nom.toLowerCase()} : « ${it.t} »${it.py ? ` (${it.py})` : ""}, qui veut dire « ${it.fr} ».` }); }
  runQuiz(root, { key: "devine-langue", title: "🌍 Devine la langue !", questions: qs, back: "#/langues" });
}

/* ---------------- MODE QUIZ D'UN CHAPITRE : une activité à la fois ---------------- */
function parseEnonce(txt) {
  const intro = [], items = [];
  (txt || "").split("\n").forEach(line => {
    const segs = line.split(/\s{3,}/).map(x => x.trim()).filter(Boolean);
    if (!segs.some(sg => /^[a-z]\)/.test(sg))) { if (segs.length) intro.push(segs.join("  ")); return; }
    let cur = null;
    segs.forEach(sg => { const m = sg.match(/^([a-z])\)\s*(.*)$/); if (m) { cur = { l: m[1], t: m[2] }; items.push(cur); } else if (cur) cur.t += " " + sg; });
  });
  items.sort((a, b) => a.l.localeCompare(b.l));
  return { intro, items };
}
function runChapQuiz(root, id) {
  const c = byId[id]; if (!c || !c.corrige.length) { root.innerHTML = notFound(); return; }
  let i = 0, ok = 0; const review = [];
  function show() {
    if (i >= c.corrige.length) return end();
    const e = c.corrige[i], P = parseEnonce(e.enonce), k = c.id + "-" + e.n;
    root.innerHTML = `<div class="quiz" style="max-width:1000px"><div class="qbox">
      <div class="qtop"><span>🎯 ${esc(c.title)}</span><span>Activité ${i + 1} sur ${c.corrige.length} · ⭐ ${ok}</span></div>
      <div class="bar"><i style="width:${i / c.corrige.length * 100}%"></i></div>
      <h2><span class="n-badge">${e.n}</span> ${esc(e.titre)}</h2>
      ${ficheHTML(c, e)}
      <div class="feedback" id="cfb"></div></div></div>`;
    bindFiches(root, (cid, n, v) => {
      mem.ex[cid] = mem.ex[cid] || {}; mem.ex[cid][n] = v; store.save();
      if (v === "ok") { ok++; toast("Bravo ! +1 ⭐"); } else review.push(e);
      i++; show();
    });
  }
  function end() {
    const p = ok / c.corrige.length; if (p >= .7) confetti();
    root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${p === 1 ? "🏆" : p >= .7 ? "🥇" : "💪"}</div><h2>${ok} activité${ok > 1 ? "s" : ""} réussie${ok > 1 ? "s" : ""} sur ${c.corrige.length}</h2>
      <p>${p === 1 ? "Chapitre parfait !" : "Relis « Je retiens » et refais les activités à revoir."}</p>
      <div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Recommencer</button><a class="btn w" href="#/chap/${c.id}">📘 Revoir le cours</a></div></div>
      ${review.length ? `<div class="qbox mt"><h3>🔁 Les activités à revoir</h3>${review.map(e => `<div class="revoir"><b>${e.n}. ${esc(e.titre)}</b><br>${e.reponses.map(r => "✔️ " + esc(r)).join("<br>")}${e.astuce ? `<p class="muted">📖 ${esc(e.astuce)}</p>` : ""}</div>`).join("")}</div>` : ""}</div>`;
    root.querySelector("#again").onclick = () => runChapQuiz(root, id);
  }
  show();
}

/* ---------------- JE RÉPÈTE (reconnaissance vocale) ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SR_TAG = { ko: "ko-KR", sv: "sv-SE", en: "en-GB", es: "es-ES", it: "it-IT", ar: "ar-SA", dz: "ar-DZ", zh: "zh-CN", fr: "fr-FR" };
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9一-鿿 ]/g, " ").replace(/\s+/g, " ").trim();
function similar(a, b) {
  a = norm(a); b = norm(b); if (!a || !b) return 0; if (a === b || a.includes(b) || b.includes(a)) return 1;
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return 1 - d[m][n] / Math.max(m, n);
}
function runRepeat(root, opt) {
  // opt: {key,title,back,lang,items:[{src,t,py,fr,emo}]}
  const list = shuffle(opt.items).slice(0, 8); let i = 0, score = 0;
  function show() {
    if (i >= list.length) { saveQuiz(opt.key, score, list.length); if (score / list.length >= .7) confetti(); root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">🎤</div><h2>${score} sur ${list.length} bien répétés !</h2><p>Continue à répéter à voix haute : c'est comme ça qu'on apprend une langue.</p><div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${opt.back}">⬅️ Retour</a></div></div></div>`; root.querySelector("#again").onclick = () => runRepeat(root, opt); return; }
    const it = list[i];
    root.innerHTML = `<div class="quiz"><div class="qbox center">
      <div class="qtop"><span>${esc(opt.title)}</span><span>${i + 1} sur ${list.length} · ⭐ ${score}</span></div>
      <div class="bar"><i style="width:${i / list.length * 100}%"></i></div>
      <div style="font-size:3.4rem">${it.emo}</div>
      <div class="rep-word" ${isRtl(opt.lang) ? 'dir="rtl"' : ""}>${esc(it.t)}</div>${it.py ? `<div class="py">${esc(it.py)}</div>` : ""}<p class="muted">= ${esc(it.fr)}</p>
      <p><b>1.</b> Écoute bien. <b>2.</b> ${SR ? "Appuie sur le micro et répète à voix haute." : "Répète à voix haute, puis dis si tu as réussi."}</p>
      <div class="row" style="justify-content:center"><button class="btn y" id="ecoute">🔊 Écouter</button>${SR ? `<button class="btn r" id="micro">🎤 Je répète</button>` : ""}</div>
      <div class="feedback" id="rfb"></div>
      <div class="row mt" style="justify-content:center" id="self">${SR ? "" : `<button class="btn g" data-v="1">✅ J'ai bien répété</button><button class="btn o" data-v="0">🔁 Encore difficile</button>`}</div>
    </div></div>`;
    const pl = () => playAudio(it.src, it.t, opt.lang); root.querySelector("#ecoute").onclick = pl; pl();
    root.querySelectorAll("#self [data-v]").forEach(b => b.onclick = () => { if (b.dataset.v === "1") score++; i++; show(); });
    const mic = root.querySelector("#micro");
    if (mic) mic.onclick = () => {
      stopAudio(); const fb = root.querySelector("#rfb");
      let rec; try { rec = new SR(); } catch (e) { fb.className = "feedback show bad"; fb.textContent = "Le micro n'est pas disponible."; return; }
      rec.lang = SR_TAG[opt.lang] || "fr-FR"; rec.interimResults = false; rec.maxAlternatives = 5;
      mic.disabled = true; mic.textContent = "👂 Je t'écoute…"; fb.className = "feedback show"; fb.textContent = "Parle maintenant !";
      rec.onresult = ev => {
        const alts = [...ev.results[0]].map(r => r.transcript); const best = Math.max(...alts.map(a => similar(a, it.t)));
        const heard = alts[0];
        if (best >= .6) { score++; fb.className = "feedback show good"; fb.innerHTML = `<div class="fb-title">✅ Bravo, super prononciation !</div><p>J'ai entendu : « ${esc(heard)} »</p>`; }
        else { fb.className = "feedback show bad"; fb.innerHTML = `<div class="fb-title">🙂 Presque ! Réécoute et réessaie.</div><p>J'ai entendu : « ${esc(heard)} »</p>`; }
        root.querySelector("#self").innerHTML = `<button class="btn" id="nx">Suivant ➡️</button>`; root.querySelector("#nx").onclick = () => { i++; show(); };
        mic.disabled = false; mic.textContent = "🎤 Réessayer";
      };
      rec.onerror = () => { mic.disabled = false; mic.textContent = "🎤 Je répète"; fb.className = "feedback show bad"; fb.innerHTML = "Je n'ai rien entendu. Autorise le micro et réessaie, ou passe à la suite."; root.querySelector("#self").innerHTML = `<button class="btn g" data-v="1">✅ J'ai bien répété</button><button class="btn w" data-v="0">Suivant ➡️</button>`; root.querySelectorAll("#self [data-v]").forEach(b => b.onclick = () => { if (b.dataset.v === "1") score++; i++; show(); }); };
      rec.onend = () => { if (mic.disabled) { mic.disabled = false; mic.textContent = "🎤 Je répète"; } };
      rec.start();
    };
  }
  show();
}

/* ---------------- FICHE ACTIVITÉ INTERACTIVE (écrire directement sur la fiche) ---------------- */
const tokA = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/(\d)\s+(?=\d{3}\b)/g, "$1").replace(/(\d)[,.](\d)/g, "$1d$2").replace(/[^a-z0-9一-鿿ء-ي]+/g, " ").trim().split(" ").filter(Boolean);
function minusTok(a, b) { const r = a.slice(); b.forEach(x => { const i = r.indexOf(x); if (i >= 0) r.splice(i, 1); }); return r; }
function ficheHTML(c, e) {
  const k = c.id + "-" + e.n;
  const inputs = (e.blanks || []).map((b, j) => `<input class="blank" data-bk="${k}-${j}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%" value="${esc(mem.essai[k + "-" + j] || "")}" autocomplete="off" spellcheck="false" aria-label="réponse ${b.l})">`).join("");
  return `<div class="fiche" id="fiche-${k}">
    <div class="sheet"><img src="pages/${c.id}/ex${e.n}.jpg" alt="Activité ${e.n} : ${esc(e.titre)}" loading="lazy">${inputs}</div>
    ${(e.blanks || []).length ? "" : `<textarea class="essai" data-essai="${k}" placeholder="✏️ J'écris ma réponse ici (ou je fais le dessin sur mon cahier)…">${esc(mem.essai[k] || "")}</textarea>`}
    <div class="row mt"><button class="btn g" data-check="${k}">✔️ Vérifier mes réponses</button><span class="muted small">${(e.blanks || []).length ? "✍️ Clique dans les cases et écris directement sur la fiche !" : ""}</span></div>
    <div class="corrige" id="cor-${k}"></div></div>`;
}
function bindFiches(root, onMark) {
  root.querySelectorAll("input.blank").forEach(inp => inp.oninput = () => { mem.essai[inp.dataset.bk] = inp.value; inp.classList.remove("ok", "cmp"); store.save(); });
  root.querySelectorAll("textarea[data-essai]").forEach(t => t.oninput = () => { mem.essai[t.dataset.essai] = t.value; store.save(); });
  root.querySelectorAll("[data-check]").forEach(btn => btn.onclick = () => {
    const k = btn.dataset.check, cid = k.slice(0, k.lastIndexOf("-")), n = +k.split("-").pop(), c = byId[cid], e = c.corrige.find(x => x.n === n);
    const items = parseEnonce(e.enonce).items, bl = e.blanks || [];
    const auto = bl.length && bl.length === e.reponses.length && bl.every(b => b.k === 0);
    let good = 0;
    if (auto) bl.forEach((b, j) => {
      const inp = root.querySelector(`[data-bk="${k}-${j}"]`), it = items.find(x => x.l === b.l), base = tokA(it ? it.t : "");
      const exp = minusTok(tokA(e.reponses[j]), base).join(" "), raw = tokA(inp.value), g1 = raw.join(" "), g2 = minusTok(raw, base).join(" ");
      const ok = raw.length > 0 && [g1, g2].some(g => g && (g === exp || (exp.split(" ").length > 1 && exp.startsWith(g) && g.length >= 3)));
      inp.classList.remove("ok", "cmp"); inp.classList.add(ok ? "ok" : "cmp"); inp.title = e.reponses[j]; if (ok) good++;
    });
    const box = document.getElementById("cor-" + k);
    const rep = e.reponses.length ? `<ul>${e.reponses.map((r, j) => `<li>${bl[j] && auto ? `<b>${bl[j].l})</b> ` : ""}${esc(r)}</li>`).join("")}</ul>` : e.tableau ? `<pre>${esc(e.tableau)}</pre>` : `<p>👀 La réponse est un dessin : regarde « Voir les pages du corrigé » plus bas.</p>`;
    box.innerHTML = `${auto ? `<div class="fb-title">${good === bl.length ? "🎉 Tout est juste !" : `✅ ${good} bonne${good > 1 ? "s" : ""} réponse${good > 1 ? "s" : ""} sur ${bl.length}`}</div><p class="muted">Les cases vertes sont justes. Pour les cases orange, compare avec la correction.</p>` : `<div class="fb-title">✅ La correction</div><p class="muted">Compare avec ce que tu as écrit.</p>`}
      ${rep}${e.astuce ? `<div class="astuce">💬 <b>Comment faire ?</b> ${esc(e.astuce)}</div>` : ""}
      <div class="row mt"><b>Alors ?</b><button class="btn g sm" data-mark="${k}" data-v="ok">✅ J'avais juste ! +⭐</button><button class="btn o sm" data-mark="${k}" data-v="revoir">🔁 Je dois revoir</button></div>`;
    box.classList.add("show");
    if (auto && good === bl.length) confetti(12);
    box.querySelectorAll("[data-mark]").forEach(b => b.onclick = () => onMark(cid, n, b.dataset.v, k));
  });
}

/* ---------------- TAEKWONDO ---------------- */
function tkPhoto(k, cls = "") { const p = TKD.photos[k]; return `<figure class="tkfig ${cls}"><img loading="lazy" src="${p.src}" alt="" data-zoom="${p.src}"><figcaption class="credit">Photo : <a href="${p.page}" target="_blank" rel="noopener">${esc(p.credit)}</a>, Wikimedia Commons</figcaption></figure>`; }
function beltSVG(cols, w = 150) {
  const c1 = cols[0], c2 = cols[1] || cols[0], stroke = c1 === "#ffffff" && !cols[1] ? "#cbd5e1" : "rgba(0,0,0,.25)";
  return `<svg viewBox="0 0 160 70" width="${w}" role="img" aria-label="ceinture"><defs><linearGradient id="b${c1.slice(1)}${c2.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="50%" stop-color="${c1}"/><stop offset="50%" stop-color="${c2}"/></linearGradient></defs>
  <g fill="url(#b${c1.slice(1)}${c2.slice(1)})" stroke="${stroke}" stroke-width="2"><rect x="4" y="14" width="152" height="18" rx="4"/><path d="M70 30 L52 66 L66 68 L78 36Z"/><path d="M90 30 L108 66 L94 68 L82 36Z"/><rect x="66" y="8" width="28" height="30" rx="6"/></g></svg>`;
}
function beltRow(b, me) {
  const bars = (b.bars || []).map((c, i) => `<rect x="${238 - i * 18}" y="0" width="8" height="26" fill="${c}"/>`).join("");
  const fill = b.half ? `<rect width="260" height="13" fill="${b.base}"/><rect y="13" width="260" height="13" fill="${b.half}"/>` : `<rect width="260" height="26" fill="${b.base}"/>`;
  return `<div class="brow ${me ? "me" : ""}"><span class="bnom">${esc(b.nom)}${me ? ` <span class="pill y">⭐ C'est moi !</span>` : ""}${b.txt && !me ? `<small>${esc(b.txt)}</small>` : ""}</span>
    <svg viewBox="0 0 260 26" class="bbar" role="img" aria-label="${esc(b.nom)}">${fill}${bars}<rect width="260" height="26" fill="none" stroke="#cbd5e1" stroke-width="${b.base === "#ffffff" ? 2 : 0}"/></svg><b class="bk">${esc(b.keup)}</b></div>`;
}
function viewTaekwondo() {
  const V = TKD.vocab;
  return `<section class="hero tk-hero"><div style="position:relative"><span class="pill">🥋 Je suis débutant · ceinture blanche</span>
    <h1>Le monde du taekwondo</h1>
    <p>Cette année, je découvre le <b>taekwondo</b>, un art martial qui vient de <b>Corée</b>. On y apprend des coups de pied spectaculaires, mais surtout le <b>respect</b>, la <b>concentration</b> et la <b>maîtrise de soi</b>. En tant que débutant, je découvre le vocabulaire essentiel en <b>coréen</b> : viens l'apprendre avec moi !</p>
    <div class="row mt"><a class="btn y" href="javascript:void(0)" data-jump="tk-jeux">🎮 Les jeux du taekwondo</a><a class="btn w" href="javascript:void(0)" data-jump="tk-vocab">🇰🇷 Le vocabulaire coréen</a><a class="btn w" href="javascript:void(0)" data-jump="tk-belts">🎗️ Les ceintures</a></div></div>
    <div style="position:relative">${tkPhoto("hero")}</div></section>

  <section class="section"><div class="grid">
    <div class="card c-red"><div class="big-emo">🇰🇷</div><h3>Un art martial coréen</h3><p>« Tae » = le pied, « kwon » = le poing, « do » = la voie. Le nom « taekwondo » a été choisi en Corée en 1955.</p></div>
    <div class="card c-yellow"><div class="big-emo">🏅</div><h3>Un sport olympique</h3><p>Le taekwondo est aux Jeux olympiques depuis Sydney 2000. Aux Jeux de Paris 2024, les combats ont eu lieu au Grand Palais !</p></div>
    <div class="card c-blue"><div class="big-emo">🙇</div><h3>Le salut</h3><p>On salue en entrant dans le dojang, en saluant le maître et avant chaque exercice avec un partenaire. Le respect avant tout !</p></div>
    <div class="card c-green"><div class="big-emo">🦶</div><h3>Les jambes avant tout</h3><p>Le taekwondo est célèbre pour ses coups de pied variés, rapides et spectaculaires, souvent donnés en sautant ou en tournant.</p></div>
  </div></section>

  <section class="section"><h2>👕 Ma tenue et ma salle</h2><div class="grid big">
    <div class="card">${tkPhoto("dobok")}<h3>Le dobok (도복)</h3><p>La tenue blanche, avec une veste croisée en V. On la noue avec la ceinture (le « ti »).</p></div>
    <div class="card">${tkPhoto("dojang")}<h3>Le dojang (도장)</h3><p>La salle d'entraînement, avec des tapis pour amortir les chutes. On y entre pieds nus, et on salue.</p></div>
    <div class="card">${tkPhoto("entrainement")}<h3>À l'entraînement</h3><p>Échauffement, souplesse, techniques, poomsae… On apprend en répétant les mouvements avec le maître (sabeom-nim).</p></div>
  </div></section>

  <section class="section" id="tk-jeux"><h2>🎮 Les jeux du taekwondo</h2><div class="grid">${["taekwondo", "tkd-devinettes", "tkd-ecoute", "tkd-compte", "tkd-memory", "tkd-ceintures", "tkd-vf"].map(gameCard).join("")}</div></section>

  <section class="section" id="tk-techniques"><h2>🦶 Les techniques en images</h2><div class="grid big">${TKD.techniques.map(t => `<div class="card">${tkPhoto(t.photo)}<span class="pill r">${esc(t.nom)}</span><h3>${esc(t.fr)}</h3><p>${esc(t.txt)}</p></div>`).join("")}</div></section>

  <section class="section" id="tk-vocab"><h2>🇰🇷 Mon vocabulaire de débutant en coréen</h2><p class="muted">Clique sur une carte pour entendre le mot en coréen, puis répète-le comme au dojang !</p>
    ${Object.entries(V).map(([th, ws]) => `<h3 class="mt">${th}</h3><div class="wordgrid">${ws.map((w, i) => `<button class="word" data-ko="${esc(w[0])}" data-kosrc="audio/tkd/${Object.values(V).flat().indexOf(w)}.mp3"><span class="e">${w[3]}</span><b class="tw">${esc(w[0])}</b><span class="py">« ${esc(w[1])} »</span><span class="muted">${esc(w[2])}</span><span class="spk">🔊</span></button>`).join("")}</div>`).join("")}
  </section>

  <section class="section" id="tk-belts"><h2>🎗️ Les ceintures, de la blanche à la noire</h2>
    <p>Chaque ceinture montre le chemin parcouru. On passe un examen (un « passage de grade ») pour changer de couleur. Avant la ceinture noire, les grades s'appellent des <b>keup</b> ; à partir de la ceinture noire, ce sont des <b>dan</b>.</p>
    <p>Entre deux couleurs, on gagne des <b>barrettes</b> : de petites bandes de couleur cousues au bout de la ceinture. Chaque barrette = un keup de plus !</p>
    <div class="belt-tables">
      <div class="belt-table"><h3>🧒 Les enfants</h3>${TKD.ceinturesEnfants.map((b, i) => beltRow(b, i === 0)).join("")}</div>
      <div class="belt-table"><h3>🧑 Les adultes</h3>${TKD.ceinturesAdultes.map(b => beltRow(b, false)).join("")}</div>
    </div>
    <div class="card c-yellow mt"><h3>🎨 Que veulent dire les couleurs ?</h3><div class="grid">
      <div>⬜ <b>Blanche</b> : la pureté du débutant, qui découvre tout.</div><div>🟨 <b>Jaune</b> : la terre où la plante prend racine.</div>
      <div>🟩 <b>Verte</b> : la plante qui pousse, le progrès.</div><div>🟦 <b>Bleue</b> : le ciel vers lequel la plante grandit.</div>
      <div>🟥 <b>Rouge</b> : le feu, une force qu'il faut apprendre à maîtriser.</div><div>⬛ <b>Noire</b> : le cosmos et l'infini, le sommet de l'art.</div></div></div>
    <p class="muted mt">Tableaux des grades fournis par le club. Pour la signification des couleurs : <a href="https://www.taekwondo-neuville.fr/taekwondo/grades-et-ceintures/" target="_blank" rel="noopener">Taekwondo Neuville — Grades et ceintures</a>.</p>
  </section>

  <section class="section"><h2>🏆 Le taekwondo en compétition</h2><div class="grid big">
    <div class="card">${tkPhoto("tete")}<h3>Le combat (kyorugi)</h3><p>Casque, plastron électronique et chaussettes à capteurs comptent les points automatiquement. Un coup de pied à la tête vaut plus de points qu'un coup au plastron.</p></div>
    <div class="card">${tkPhoto("jo")}<h3>Les Jeux olympiques de Paris 2024</h3><p>Le podium de la catégorie des moins de 58 kg chez les hommes, au Grand Palais.</p></div>
    <div class="card">${tkPhoto("kyeokpa")}<h3>Les démonstrations</h3><p>Sauts acrobatiques, poomsae et casse de planches : les démonstrations de taekwondo sont impressionnantes !</p></div>
  </div></section>

  <section class="section"><div class="card c-purple"><h2>🧠 Les valeurs du taekwondoïste</h2><div class="grid">
    <div><b>🙇 La politesse</b><br>Je salue, je dis bonjour et merci.</div><div><b>🤝 Le respect</b><br>Je respecte mon maître et mes partenaires.</div>
    <div><b>💪 La persévérance</b><br>Je n'abandonne pas, même quand c'est difficile.</div><div><b>🧘 La maîtrise de soi</b><br>Je contrôle mes gestes et ma colère.</div>
  </div></div></section>`;
}
function bindTaekwondo() {
  app.querySelectorAll("[data-ko]").forEach(b => b.onclick = () => { b.classList.add("playing"); playAudio(b.dataset.kosrc, b.dataset.ko, "ko", () => b.classList.remove("playing")); });
  app.querySelectorAll("[data-jump]").forEach(a => a.onclick = () => { const t = document.getElementById(a.dataset.jump); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 120, behavior: "smooth" }); });
}

/* ---------------- EN DIRECT : date, heure, Lune, coucher du Soleil (Marseille) ---------------- */
const MRS = { lat: 43.2965, lon: 5.3698 };
function sunTimes(date, lat, lon) {
  const rad = Math.PI / 180, J1970 = 2440588, J2000 = 2451545, dayMs = 864e5, e = rad * 23.4397;
  const toJ = d => d.valueOf() / dayMs - 0.5 + J1970, fromJ = j => new Date((j + 0.5 - J1970) * dayMs), toDays = d => toJ(d) - J2000;
  const d = toDays(date), lw = rad * -lon, phi = rad * lat;
  const n = Math.round(d - 0.0009 - lw / (2 * Math.PI));
  const ds = 0.0009 + lw / (2 * Math.PI) + n;
  const M = rad * (357.5291 + 0.98560028 * ds);
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const Jnoon = J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const h = -0.833 * rad;
  const w = Math.acos((Math.sin(h) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)));
  const Jset = J2000 + (0.0009 + (w + lw) / (2 * Math.PI) + n) + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const Jrise = Jnoon - (Jset - Jnoon);
  return { rise: fromJ(Jrise), set: fromJ(Jset) };
}
const PARIS = { timeZone: "Europe/Paris" };
const fmtT = d => d.toLocaleTimeString("fr-FR", { ...PARIS, hour: "2-digit", minute: "2-digit" });
function liveHTML() {
  const now = new Date(), a = moonAge(now), ph = phaseName(a), s = sunTimes(now, MRS.lat, MRS.lon);
  const pct = Math.round((1 - Math.cos(2 * Math.PI * a / SYN)) / 2 * 100);
  const date = now.toLocaleDateString("fr-FR", { ...PARIS, weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const time = now.toLocaleTimeString("fr-FR", { ...PARIS, hour: "2-digit", minute: "2-digit", second: "2-digit" });
  return `<span>📅 <b>${date}</b></span><span>🕒 <b>${time}</b></span>
    <a href="#/astro/lune"><span class="mini-moon">${moonSVG(a, 9)}</span> <b>${ph.nom}</b> (${pct} %)</a>
    <span class="sunlive">${sunSky(now)} ${sunText(now)}</span>
    <span>🌅 Lever : <b>${fmtT(s.rise)}</b></span><span>🌇 Coucher : <b>${fmtT(s.set)}</b></span><small>(Marseille)</small>`;
}
function startLive() { const el = document.getElementById("live"); if (!el) return; const tick = () => { el.innerHTML = liveHTML(); }; tick(); setInterval(tick, 1000); }

/* ---------------- POSITION DU SOLEIL EN DIRECT ---------------- */
function sunPos(date, lat, lon) {
  const rad = Math.PI / 180, dayMs = 864e5, J1970 = 2440588, J2000 = 2451545, e = rad * 23.4397;
  const d = date.valueOf() / dayMs - 0.5 + J1970 - J2000;
  const M = rad * (357.5291 + 0.98560028 * d), C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + rad * 102.9372 + Math.PI, dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const lw = rad * -lon, phi = rad * lat, th = rad * (280.16 + 360.9856235 * d) - lw, H = th - ra;
  const alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { alt: alt / rad, az: az / rad + 180 };
}
function sunSky(now) {
  const s = sunTimes(now, MRS.lat, MRS.lon), p = sunPos(now, MRS.lat, MRS.lon);
  const noon = new Date((s.rise.getTime() + s.set.getTime()) / 2), maxAlt = sunPos(noon, MRS.lat, MRS.lon).alt;
  const f = (now - s.rise) / (s.set - s.rise), day = f >= 0 && f <= 1;
  const W = 130, H = 34, x = 6 + Math.max(0, Math.min(1, f)) * (W - 12), y = H - 4 - Math.max(0, p.alt) / Math.max(maxAlt, 1) * (H - 10);
  const arc = `M6 ${H - 4} Q ${W / 2} ${-(H - 14)} ${W - 6} ${H - 4}`;
  return `<svg class="sunsky" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><rect width="${W}" height="${H}" rx="8" fill="${day ? "#7dd3fc" : "#0b1035"}"/><path d="${arc}" fill="none" stroke="${day ? "#fff" : "#475569"}" stroke-dasharray="3 3"/><line x1="0" y1="${H - 4}" x2="${W}" y2="${H - 4}" stroke="#16a34a" stroke-width="3"/>${day ? `<circle cx="${x}" cy="${y}" r="6" fill="#facc15" stroke="#f97316"/>` : `<circle cx="${W / 2}" cy="10" r="4" fill="#e2e8f0"/>`}</svg>`;
}
function sunText(now) {
  const p = sunPos(now, MRS.lat, MRS.lon), dir = ["au nord", "au nord-est", "à l'est", "au sud-est", "au sud", "au sud-ouest", "à l'ouest", "au nord-ouest"][Math.round(p.az / 45) % 8];
  return p.alt > 0 ? `Soleil à <b>${Math.round(p.alt)}°</b> de haut, ${dir}` : `Soleil couché (${Math.round(-p.alt)}° sous l'horizon)`;
}

/* ---------------- PIANO ---------------- */
const NOTE_FR = { C: "Do", D: "Ré", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
const NOTE_COL = { C: "#ef4444", D: "#f97316", E: "#eab308", F: "#22c55e", G: "#06b6d4", A: "#3b82f6", B: "#a855f7" };
const SHARP2FLAT = { "C#": "Db", "D#": "Eb", "F#": "Gb", "G#": "Ab", "A#": "Bb" };
const PKEYS = []; ["4", "5"].forEach(o => ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"].forEach(n => PKEYS.push(n + o))); PKEYS.push("C6");
const KBD = { a: "C4", w: "C#4", s: "D4", e: "D#4", d: "E4", f: "F4", t: "F#4", g: "G4", y: "G#4", h: "A4", u: "A#4", j: "B4", k: "C5", o: "C#5", l: "D5", p: "D#5", m: "E5" };
const MELODIES = [
  { id: "gamme", t: "La gamme de Do", lv: "⭐", n: "C4 D4 E4 F4 G4 A4 B4 C5 C5 B4 A4 G4 F4 E4 D4 C4", r: "1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 2", txt: "Do ré mi fa sol la si do… et on redescend !" },
  { id: "twinkle", t: "Ah ! vous dirai-je, maman", lv: "⭐", n: "C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4 G4 G4 F4 F4 E4 E4 D4 G4 G4 F4 F4 E4 E4 D4 C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4", r: "1 1 1 1 1 1 2 1 1 1 1 1 1 2 1 1 1 1 1 1 2 1 1 1 1 1 1 2 1 1 1 1 1 1 2 1 1 1 1 1 1 2", txt: "Une mélodie très ancienne (XVIIIe siècle), que Mozart a utilisée pour ses variations." },
  { id: "lune", t: "Au clair de la lune", lv: "⭐⭐", n: "G4 G4 G4 A4 B4 A4 G4 B4 A4 A4 G4 G4 G4 G4 A4 B4 A4 G4 B4 A4 A4 G4 A4 A4 A4 A4 E4 E4 A4 G4 F#4 E4 D4 G4 G4 G4 A4 B4 A4 G4 B4 A4 A4 G4", r: "1 1 1 1 2 2 1 1 1 1 4 1 1 1 1 2 2 1 1 1 1 4 1 1 1 1 2 2 1 1 1 1 4 1 1 1 1 2 2 1 1 1 1 4", txt: "La chanson de Pierrot et de sa chandelle. Attention à la touche noire Fa dièse (Fa#) !" },
  { id: "jacques", t: "Frère Jacques", lv: "⭐⭐", n: "C5 D5 E5 C5 C5 D5 E5 C5 E5 F5 G5 E5 F5 G5 G5 A5 G5 F5 E5 C5 G5 A5 G5 F5 E5 C5 C5 G4 C5 C5 G4 C5", r: "1 1 1 1 1 1 1 1 1 1 2 1 1 2 0.5 0.5 0.5 0.5 1 1 0.5 0.5 0.5 0.5 1 1 1 1 2 1 1 2", txt: "Dormez-vous ? Sonnez les matines ! Ding, daing, dong !" },
  { id: "joie", t: "L'Hymne à la joie", lv: "⭐⭐", n: "E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4", r: "1 1 1 1 1 1 1 1 1 1 1 1 1.5 0.5 2 1 1 1 1 1 1 1 1 1 1 1 1 1.5 0.5 2", txt: "La musique de Beethoven (1824), devenue l'hymne de l'Europe." },
  { id: "anniv", t: "Joyeux anniversaire", lv: "⭐⭐⭐", n: "G4 G4 A4 G4 C5 B4 G4 G4 A4 G4 D5 C5 G4 G4 G5 E5 C5 B4 A4 F5 F5 E5 C5 D5 C5", r: "0.75 0.25 1 1 1 2 0.75 0.25 1 1 1 2 0.75 0.25 1 1 1 1 2 0.75 0.25 1 1 1 2", txt: "Pour fêter les anniversaires de la famille et des copains !" },
  { id: "jingle", t: "Vive le vent (Jingle Bells)", lv: "⭐⭐⭐", n: "E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4 G4 E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 G4 G4 F4 D4 C4", r: "1 1 2 1 1 2 1 1 1.5 0.5 4 1 1 1.5 0.5 1 1 1 0.5 0.5 1 1 1 1 2 2 1 1 2 1 1 2 1 1 1.5 0.5 4 1 1 1.5 0.5 1 1 1 0.5 0.5 1 1 1 1 4", txt: "La chanson de l'hiver et de Noël !" }
];
let pctx = null; const pbuf = {};
async function pianoInit() {
  if (!pctx) { pctx = new (window.AudioContext || window.webkitAudioContext)(); }
  if (pctx.state === "suspended") await pctx.resume();
  await Promise.all(PKEYS.map(async k => {
    if (pbuf[k]) return; const n = k.slice(0, -1), o = k.slice(-1), f = (SHARP2FLAT[n] || n) + o;
    try { const r = await fetch(`audio/piano/${f}.mp3`); pbuf[k] = await pctx.decodeAudioData(await r.arrayBuffer()); } catch (e) { }
  }));
}
function pianoPlay(k, dur = 1.6) {
  if (!pctx || !pbuf[k]) return;
  const s = pctx.createBufferSource(), g = pctx.createGain(); s.buffer = pbuf[k]; s.connect(g); g.connect(pctx.destination);
  const t = pctx.currentTime; g.gain.setValueAtTime(1, t); g.gain.setTargetAtTime(0, t + dur, 0.25); s.start(t); s.stop(t + dur + 1.5);
  const el = document.querySelector(`[data-pk="${k}"]`); if (el) { el.classList.add("down"); setTimeout(() => el.classList.remove("down"), 220); }
}
const noteName = k => { const n = k.replace(/\d/, ""), base = n[0]; return NOTE_FR[base] + (n.includes("#") ? "#" : ""); };
function keyboardHTML() {
  const whites = PKEYS.filter(k => !k.includes("#"));
  return `<div class="piano" id="piano">${whites.map(k => { const b = k[0], o = k.slice(-1), sharp = b + "#" + o, has = PKEYS.includes(sharp) && !["E", "B"].includes(b);
    return `<div class="wk-wrap"><button class="wk" data-pk="${k}" style="--nc:${NOTE_COL[b]}"><span class="nl">${NOTE_FR[b]}</span><span class="ln">${b}${o}</span></button>${has ? `<button class="bk" data-pk="${sharp}"><span>${NOTE_FR[b]}#</span></button>` : ""}</div>`; }).join("")}</div>`;
}
function viewPiano() {
  return `<section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#111827,#4c1d95)"><div style="position:relative">
    <h1>🎹 Initiation au piano</h1><p>Clique sur les touches (ou utilise le clavier de l'ordinateur) pour jouer de vraies notes de piano. Chaque note a sa couleur : <b>Do</b> rouge, <b>Ré</b> orange, <b>Mi</b> jaune, <b>Fa</b> vert, <b>Sol</b> turquoise, <b>La</b> bleu, <b>Si</b> violet.</p>
    <div class="row mt"><button class="btn y" data-pm="libre">🎶 Jeu libre</button><button class="btn g" data-pm="guide">🎯 Joue une mélodie (guidé)</button><button class="btn p" data-pm="echo">🧠 Répète après moi</button><button class="btn o" data-pm="oreille">👂 Quelle note ?</button></div></div></section>
  <div class="card mt" id="pmode"></div>
  <div class="card mt">${keyboardHTML()}<p class="muted center small">Sur un ordinateur : touches A S D F G H J K (blanches) et W E T Y U (noires). Sur tablette ou téléphone, tourne l'écran pour un clavier plus grand.</p></div>
  <section class="section"><div class="grid">
    <div class="card c-yellow"><h3>🎼 Les 7 notes</h3><p>Do, ré, mi, fa, sol, la, si… puis on recommence au Do suivant, plus aigu. Les Anglais disent C, D, E, F, G, A, B.</p></div>
    <div class="card c-purple"><h3>⚫ Les touches noires</h3><p>Elles sont rangées par 2 et par 3. Le Do est toujours juste à gauche du groupe de 2 touches noires !</p></div>
    <div class="card c-green"><h3>🖐️ Mes doigts</h3><p>Pouce = 1, index = 2, majeur = 3, annulaire = 4, auriculaire = 5. Pour la gamme : pouce sur le Do !</p></div>
  </div></section>`;
}
function bindPiano() {
  let mode = "libre", onKey = null;
  const start = async () => { await pianoInit(); };
  const press = k => { start().then(() => pianoPlay(k)); if (onKey) onKey(k); };
  app.querySelectorAll("[data-pk]").forEach(b => b.addEventListener("pointerdown", e => { e.preventDefault(); press(b.dataset.pk); }));
  const kd = e => { if (!document.getElementById("piano")) { window.removeEventListener("keydown", kd); return; } const k = KBD[e.key.toLowerCase()]; if (k && !e.repeat && !/input|textarea/i.test(e.target.tagName)) press(k); };
  window.addEventListener("keydown", kd);
  const box = document.getElementById("pmode");
  const glow = k => { app.querySelectorAll(".glow").forEach(x => x.classList.remove("glow")); if (k) { const el = app.querySelector(`[data-pk="${k}"]`); if (el) el.classList.add("glow"); } };
  const playSeq = async (notes, rhythm, tempo = 0.45, light = true) => { await start(); for (let i = 0; i < notes.length; i++) { if (!document.getElementById("piano")) return; if (light) glow(notes[i]); pianoPlay(notes[i], (rhythm[i] || 1) * tempo + 0.3); await new Promise(r => setTimeout(r, (rhythm[i] || 1) * tempo * 1000)); } glow(null); };
  const modes = {
    libre() { onKey = k => { box.innerHTML = `<div class="center"><div class="bignote" style="color:${NOTE_COL[k[0]]}">${noteName(k)}</div><p class="muted">${k}</p></div>`; }; box.innerHTML = `<h2>🎶 Jeu libre</h2><p>Joue ce que tu veux ! Le nom de la note s'affiche ici.</p>`; glow(null); },
    guide() {
      onKey = null; glow(null);
      box.innerHTML = `<h2>🎯 Joue une mélodie</h2><p>Choisis une mélodie. La touche à jouer <b>brille</b> : appuie dessus pour avancer. Tu peux d'abord l'écouter !</p>
        <div class="row">${MELODIES.map((m, i) => `<button class="btn w sm" data-mel="${i}">${m.lv} ${esc(m.t)}</button>`).join("")}</div><div id="melzone"></div>`;
      box.querySelectorAll("[data-mel]").forEach(b => b.onclick = () => {
        const m = MELODIES[+b.dataset.mel], notes = m.n.split(" "), rh = m.r.split(" ").map(Number); let i = 0, errs = 0;
        const z = box.querySelector("#melzone");
        const draw = () => { z.innerHTML = `<h3>${esc(m.t)}</h3><p class="muted">${esc(m.txt)}</p><div class="row"><button class="btn y sm" id="ecm">🔊 Écouter la mélodie</button><button class="btn w sm" id="rem">🔁 Recommencer</button></div>
          <div class="notes">${notes.map((n, j) => `<span class="nchip ${j < i ? "ok" : j === i ? "cur" : ""}" style="--nc:${NOTE_COL[n[0]]}">${noteName(n)}</span>`).join("")}</div>
          <div class="bar"><i style="width:${i / notes.length * 100}%"></i></div>`;
          z.querySelector("#ecm").onclick = () => { onKey = null; playSeq(notes, rh).then(() => { onKey = guideKey; glow(notes[i]); }); };
          z.querySelector("#rem").onclick = () => { i = 0; errs = 0; draw(); glow(notes[0]); };
          const cur = z.querySelector(".nchip.cur"); if (cur) cur.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); };
        const guideKey = k => {
          if (i >= notes.length) return;
          if (k === notes[i]) { i++; draw(); if (i >= notes.length) { glow(null); confetti(30); saveQuiz("piano-" + m.id, errs <= 2 ? 1 : errs <= 6 ? .7 : .4, 1); z.insertAdjacentHTML("beforeend", `<div class="feedback show good"><div class="fb-title">🎉 Bravo, tu as joué « ${esc(m.t)} » !</div>${errs ? `Seulement ${errs} fausse${errs > 1 ? "s" : ""} note${errs > 1 ? "s" : ""}.` : "Sans aucune fausse note !"}</div>`); } else glow(notes[i]); }
          else { errs++; const el = app.querySelector(`[data-pk="${notes[i]}"]`); if (el) { el.classList.remove("hint"); void el.offsetWidth; el.classList.add("hint"); } }
        };
        onKey = guideKey; draw(); glow(notes[0]);
      });
    },
    echo() {
      glow(null); let len = 2, score = 0, seq = [], pos = 0;
      const pool = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
      const round = () => { seq = Array.from({ length: len }, () => pick(pool)); pos = 0; onKey = null;
        box.innerHTML = `<h2>🧠 Répète après moi</h2><p>Écoute bien les notes qui s'allument, puis rejoue-les dans le même ordre. Niveau : <b>${len} notes</b> · Score : <b>${score}</b></p><div class="row"><button class="btn y sm" id="re">🔊 Réécouter</button></div><div class="feedback" id="efb"></div>`;
        const go = () => playSeq(seq, seq.map(() => 1), 0.6).then(() => { onKey = echoKey; }); box.querySelector("#re").onclick = () => { onKey = null; go(); }; setTimeout(go, 400); };
      const echoKey = k => { if (k === seq[pos]) { pos++; if (pos === seq.length) { score++; onKey = null; const fb = box.querySelector("#efb"); fb.className = "feedback show good"; fb.innerHTML = "✅ Bravo ! Niveau suivant…"; if (score > 0 && score % 2 === 0) len = Math.min(8, len + 1); saveQuiz("piano-echo", Math.min(1, score / 8), 1); setTimeout(round, 1300); } }
        else { onKey = null; const fb = box.querySelector("#efb"); fb.className = "feedback show bad"; fb.innerHTML = `Oups ! C'était : <b>${seq.map(noteName).join(" – ")}</b>. On réessaie !`; setTimeout(round, 2200); } };
      round();
    },
    oreille() {
      glow(null); let score = 0, tries = 0, target = null;
      const pool = ["C4", "D4", "E4", "F4", "G4", "A4", "B4"];
      const ask = () => { target = pick(pool); box.innerHTML = `<h2>👂 Quelle note ?</h2><p>Écoute d'abord le <b>Do</b> de référence, puis la note mystère. Trouve-la sur le clavier ! Score : <b>${score}/${tries}</b></p><div class="row"><button class="btn w sm" id="ref">🔊 Le Do</button><button class="btn y sm" id="mys">❓ La note mystère</button></div><div class="feedback" id="ofb"></div>`;
        box.querySelector("#ref").onclick = () => start().then(() => pianoPlay("C4")); box.querySelector("#mys").onclick = () => start().then(() => pianoPlay(target));
        setTimeout(() => start().then(() => { pianoPlay("C4"); setTimeout(() => pianoPlay(target), 900); }), 300);
        onKey = k => { if (pool.indexOf(k) < 0) return; tries++; const fb = box.querySelector("#ofb"); onKey = null;
          if (k === target) { score++; fb.className = "feedback show good"; fb.innerHTML = `✅ Oui, c'était <b>${noteName(target)}</b> !`; } else { fb.className = "feedback show bad"; fb.innerHTML = `C'était <b>${noteName(target)}</b> (tu as joué ${noteName(k)}).`; glow(target); }
          saveQuiz("piano-oreille", score, Math.max(tries, 1)); setTimeout(() => { glow(null); ask(); }, 1800); }; };
      ask();
    }
  };
  app.querySelectorAll("[data-pm]").forEach(b => b.onclick = () => { start(); mode = b.dataset.pm; modes[mode](); box.scrollIntoView({ behavior: "smooth", block: "start" }); });
  modes.libre();
}

/* ---------------- TAEKWONDO : jeux ---------------- */
const TKV = () => Object.values(TKD.vocab).flat().map((w, i) => ({ ko: w[0], pr: w[1], fr: w[2], emo: w[3], src: `audio/tkd/${i}.mp3` }));
function tkGame(root, k) {
  const back = "#/taekwondo";
  if (k === "tkd-devinettes") return runQuiz(root, { key: k, title: "🧩 Devinettes du taekwondo", questions: TKD.devinettes, back });
  if (k === "tkd-vf") return runQuiz(root, { key: k, title: "✅ Vrai ou faux ?", back, questions: TKD.vraiFaux.map(x => ({ q: x.q, c: ["✅ Vrai", "❌ Faux"], a: x.v ? 0 : 1, e: x.e })) });
  if (k === "tkd-ecoute") { const V = TKV(); return runQuiz(root, { key: k, title: "🎧 Écoute le coréen", back, n: 10, questions: V.map(w => ({ q: "Écoute le mot coréen : que veut-il dire ?", audio: { src: w.src, text: w.ko, lang: "ko" }, c: [w.emo + " " + w.fr.split(" : ")[0], ...shuffle(V.filter(x => x !== w)).slice(0, 2).map(x => x.emo + " " + x.fr.split(" : ")[0])], a: 0, e: `C'était « ${w.ko} » (${w.pr}) : ${w.fr}.` })) }); }
  if (k === "tkd-compte") { const N = TKD.vocab["Compter jusqu'à 10"].map((w, i) => ({ n: i + 1, ko: w[0], pr: w[1], src: `audio/tkd/${12 + i}.mp3` }));
    return runQuiz(root, { key: k, title: "🔢 Compte en coréen", back, questions: N.map(x => ({ big: "🥋".repeat(x.n), q: `Combien de ceintures ? Dis-le en coréen !`, c: [x.pr, ...shuffle(N.filter(y => y !== x)).slice(0, 2).map(y => y.pr)], a: 0, e: `${x.n} = ${x.ko} (« ${x.pr} »).`, after: () => playAudio(x.src, x.ko, "ko") })) }); }
  if (k === "tkd-memory") {
    const ws = shuffle(TKV()).slice(0, 6); let cards = shuffle(ws.flatMap((w, i) => [{ i, face: `<span class="e">${w.emo}</span>` }, { i, face: `<span class="e" style="font-size:1.3rem">${esc(w.ko)}</span>` }])); let open = [], found = 0, tries = 0;
    root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>🧠 Memory coréen</span><span id="mt">Essais : 0</span></div><p>Associe chaque image à son mot coréen. À chaque paire, tu entends le mot !</p><div class="memory">${cards.map((c, j) => `<button class="mcard" data-k="${j}">${c.face}</button>`).join("")}</div><div class="feedback" id="mfb"></div></div></div>`;
    root.querySelectorAll(".mcard").forEach(b => b.onclick = () => { const j = +b.dataset.k; if (open.length === 2 || b.classList.contains("open") || b.classList.contains("done")) return; b.classList.add("open"); open.push(j);
      if (open.length === 2) { tries++; root.querySelector("#mt").textContent = "Essais : " + tries; const [a, c] = open, A = root.querySelector(`[data-k="${a}"]`), B = root.querySelector(`[data-k="${c}"]`);
        if (cards[a].i === cards[c].i) { A.classList.add("done"); B.classList.add("done"); open = []; found++; const w = ws[cards[a].i]; playAudio(w.src, w.ko, "ko"); toast(`${w.ko} = ${w.fr.split(" : ")[0]}`); if (found === ws.length) { confetti(); saveQuiz(k, tries <= 9 ? 1 : .7, 1); const fb = root.querySelector("#mfb"); fb.className = "feedback show good"; fb.innerHTML = `🎉 Bravo, trouvé en ${tries} essais ! <a class="btn w sm" href="${back}">⬅️ Retour</a>`; } }
        else setTimeout(() => { A.classList.remove("open"); B.classList.remove("open"); open = []; }, 1000); } }); return;
  }
  if (k === "tkd-ceintures") {
    const order = TKD.ceinturesEnfants.filter(b => !b.bars.length); let built = []; const mix = shuffle(order.map((b, i) => i));
    const draw = () => { root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>🎗️ Range les ceintures</span><span>${built.length}/${order.length}</span></div><p>Clique sur les ceintures des enfants <b>dans l'ordre</b>, de la débutante à la plus haute (sans les barrettes).</p>
      <div class="built">${built.map(i => `<div>${beltRow(order[i], false)}</div>`).join("") || '<span class="muted">La première ceinture est…</span>'}</div>
      <div class="belt-pick">${mix.map(i => `<button class="bp ${built.includes(i) ? "used" : ""}" data-b="${i}">${beltRow(order[i], false)}</button>`).join("")}</div><div class="feedback" id="cfb"></div></div></div>`;
      root.querySelectorAll(".bp").forEach(b => b.onclick = () => { const i = +b.dataset.b; if (i === built.length) { built.push(i); draw(); if (built.length === order.length) { confetti(); saveQuiz(k, 1, 1); const fb = root.querySelector("#cfb"); fb.className = "feedback show good"; fb.innerHTML = `🥋 Parfait, tu connais toutes les ceintures ! <a class="btn w sm" href="${back}">⬅️ Retour</a>`; } } else { b.classList.add("shake"); toast("Pas encore celle-là ! 🤔"); setTimeout(() => b.classList.remove("shake"), 400); } }); };
    return draw();
  }
}

/* ---------------- MARQUES DE VOITURES ---------------- */
function carQuiz(root, kind, lvl) {
  const L = MARQUES.filter(m => m.lv <= lvl), key = `marques-${kind}-${lvl}`, back = "#/garage", titre = { 1: "facile", 2: "moyen", 3: "expert" }[lvl];
  const flag = m => m.f ? `img/flags/${m.f}.png` : null;
  if (kind === "embleme") return runQuiz(root, { key, back, n: 12, title: `🔍 Devine la marque (${titre})`, questions: L.filter(m => m.e).map(m => ({ q: `Quelle marque a pour emblème ${m.e} ?`, c: [m.n, ...shuffle(L.filter(x => x !== m)).slice(0, 3).map(x => x.n)], a: 0, e: `C'est ${m.n} (${m.p}). ${m.a}` })) });
  if (kind === "pays") { const P = [...new Set(MARQUES.map(m => m.p))];
    return runQuiz(root, { key, back, n: 12, title: `🌍 De quel pays ? (${titre})`, questions: L.map(m => ({ q: `De quel pays vient la marque ${m.n} ?`, img: undefined, c: [m.p, ...shuffle(P.filter(p => p !== m.p)).slice(0, 3)], a: 0, e: `${m.n} vient de ce pays : ${m.p}. ${m.a}` })) }); }
  if (kind === "anecdote") return runQuiz(root, { key, back, n: 10, title: `💡 Le savais-tu ? (${titre})`, questions: L.map(m => ({ q: `De quelle marque parle-t-on ? « ${m.a} »`, c: [m.n, ...shuffle(L.filter(x => x !== m && x.p === m.p).concat(shuffle(L.filter(x => x.p !== m.p)))).slice(0, 2).map(x => x.n)], a: 0, e: `C'est ${m.n}, une marque ${m.p === "États-Unis" ? "américaine" : "de " + m.p}.` })) });
}
function marquesHTML() {
  const byP = {}; MARQUES.forEach(m => (byP[m.p] = byP[m.p] || []).push(m));
  return `<section class="section" id="marques"><h2>🌍 Les marques de voitures du monde</h2><p>${MARQUES.length} marques, des plus connues aux plus rares. Devine-les grâce à leur emblème, leur pays ou une anecdote !</p>
    <div class="grid">${[["embleme", "🔍 Devine la marque d'après son emblème"], ["pays", "🌍 De quel pays vient la marque ?"], ["anecdote", "💡 Le savais-tu ? Quelle marque ?"]].map(([k, t]) => `<div class="card c-orange"><h3>${t}</h3><div class="row">${[1, 2, 3].map(l => `<a class="btn sm ${l === 1 ? "g" : l === 2 ? "o" : "r"}" href="#/jeu/marques-${k}-${l}">${["", "🟢 Facile", "🟠 Moyen", "🔴 Expert (rares)"][l]}${quizStars(`marques-${k}-${l}`) ? " " + "⭐".repeat(quizStars(`marques-${k}-${l}`)) : ""}</a>`).join("")}</div></div>`).join("")}</div>
    <details class="card mt"><summary><b>📚 Voir toutes les marques par pays</b></summary><div class="brands">${Object.entries(byP).map(([p, ms]) => `<div class="brandp"><h4>${ms[0].f ? `<img src="img/flags/${ms[0].f}.png" alt="" style="height:20px;vertical-align:-3px"> ` : ""}${esc(p)}</h4>${ms.map(m => `<p><b>${esc(m.n)}</b>${m.lv === 3 ? ` <span class="pill r" style="font-size:.7rem">rare</span>` : ""}${m.e ? `<br><small>Emblème : ${esc(m.e)}</small>` : ""}</p>`).join("")}</div>`).join("")}</div></details></section>`;
}

/* ---------------- ACTIVITÉS PAS À PAS : une question, une correction ---------------- */
function runSteps(root, id) {
  const c = byId[id]; if (!c || !c.corrige.length) { root.innerHTML = notFound(); return; }
  const steps = [];
  c.corrige.forEach(e => {
    const items = parseEnonce(e.enonce).items, bl = e.blanks || [], auto = bl.length && bl.length === e.reponses.length && bl.every(b => b.k === 0);
    if (items.length >= 2) items.forEach((it, j) => steps.push({ e, it, rep: auto ? e.reponses[bl.findIndex(b => b.l === it.l)] : (items.length === e.reponses.length ? e.reponses[j] : null), j, last: j === items.length - 1, nb: items.length }));
    else steps.push({ e, it: null, rep: null, last: true, nb: 1 });
  });
  let i = 0, ok = 0;
  const show = () => {
    if (i >= steps.length) { const p = ok / steps.length; if (p >= .7) confetti(); saveQuiz("pas-" + id, ok, steps.length);
      root.innerHTML = `<div class="quiz" style="max-width:1000px"><div class="qbox result"><div class="medal">${p === 1 ? "🏆" : p >= .7 ? "🥇" : "💪"}</div><h2>${ok} réponse${ok > 1 ? "s" : ""} juste${ok > 1 ? "s" : ""} sur ${steps.length}</h2><div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Recommencer</button><a class="btn w" href="#/chap/${id}">📘 Revoir le cours</a></div></div></div>`;
      root.querySelector("#again").onclick = () => runSteps(root, id); return; }
    const s = steps[i], e = s.e, k = `${c.id}-${e.n}-s${s.it ? s.it.l : "x"}`;
    root.innerHTML = `<div class="quiz" style="max-width:1000px"><div class="qbox">
      <div class="qtop"><span>🪜 ${esc(c.title)}</span><span>Question ${i + 1} sur ${steps.length} · ⭐ ${ok}</span></div>
      <div class="bar"><i style="width:${i / steps.length * 100}%"></i></div>
      <h3><span class="n-badge">${e.n}</span> ${esc(e.titre)}${s.it ? ` <span class="pill p">question ${s.it.l}) · ${s.j + 1}/${s.nb}</span>` : ""}</h3>
      <div class="step-layout">
        <div class="sheet small-sheet"><img src="pages/${c.id}/ex${e.n}.jpg" alt="Activité ${e.n}" data-zoom="pages/${c.id}/ex${e.n}.jpg">${s.it && e.blanks ? e.blanks.filter(b => b.l === s.it.l).map(b => `<span class="spot" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%"></span>`).join("") : ""}</div>
        <div class="step-q">
          ${s.it ? `<div class="consigne-box"><p>${esc(e.consigne)}</p></div><div class="question-big"><b>${s.it.l})</b> ${esc(s.it.t.replace(/\s{2,}/g, " … "))}</div>` : `<div class="consigne-box"><p>${esc(e.consigne || e.titre)}</p></div>`}
          <textarea class="bigans" placeholder="✏️ J'écris ma réponse ici…">${esc(mem.essai[k] || "")}</textarea>
          <div class="row"><button class="btn g" id="chk">✔️ Voir la correction</button></div>
          <div class="feedback" id="sfb"></div>
        </div></div></div></div>`;
    const ta = root.querySelector(".bigans"); ta.focus(); ta.oninput = () => { mem.essai[k] = ta.value; store.save(); };
    root.querySelector("#chk").onclick = () => {
      root.querySelector("#chk").remove(); const fb = root.querySelector("#sfb");
      let auto = null;
      if (s.rep && s.it) { const base = tokA(s.it.t), exp = minusTok(tokA(s.rep), base).join(" "), raw = tokA(ta.value); auto = raw.length > 0 && [raw.join(" "), minusTok(raw, base).join(" ")].some(g => g && (g === exp || (exp.split(" ").length > 1 && exp.startsWith(g) && g.length >= 3))); }
      const corr = s.rep ? `<p class="fb-answer">✅ Correction : <b>${esc(s.rep)}</b></p>` : (s.last ? (e.reponses.length ? `<ul class="reps">${e.reponses.map(r => `<li>✔️ ${esc(r)}</li>`).join("")}</ul>` : e.tableau ? `<pre>${esc(e.tableau)}</pre>` : `<p>👀 La correction est un dessin : regarde les pages du corrigé du chapitre.</p>`) : `<p class="muted">La correction de cette activité s'affichera à la dernière question.</p>`);
      fb.className = "feedback show " + (auto === false ? "bad" : "good");
      fb.innerHTML = `<div class="fb-title">${auto === true ? "🎉 C'est juste !" : auto === false ? "🔎 Compare avec la correction" : "✅ La correction"}</div>${corr}${s.last && e.astuce ? `<div class="pourquoi"><b>📖 Comment faire ?</b><br>${esc(e.astuce)}</div>` : ""}
        <div class="row mt"><b>Alors ?</b><button class="btn g" data-v="1">✅ J'avais juste</button><button class="btn o" data-v="0">🔁 Je me suis trompé</button></div>`;
      fb.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { if (b.dataset.v === "1") { ok++; toast("Bravo ! ⭐"); } if (s.last) { mem.ex[c.id] = mem.ex[c.id] || {}; if (b.dataset.v === "1" && !mem.ex[c.id][e.n]) mem.ex[c.id][e.n] = "ok"; store.save(); } i++; show(); });
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
  };
  show();
}

/* ================= LANGUE DES SIGNES (LSF) ================= */
const LSF_URL = (h, name) => { const f = encodeURIComponent("LL-Q33302_(fsl)-Laura_Jauvert-" + name.replace(/ /g, "_") + ".webm").replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/'/g, "%27"); return { webm: `https://upload.wikimedia.org/wikipedia/commons/${h}/${f}`, mov: `https://upload.wikimedia.org/wikipedia/commons/transcoded/${h}/${f}/${f}.360p.mpeg4.mov` }; };
const lsfLetterImg = L => `https://upload.wikimedia.org/wikipedia/commons/${LSF.alpha[L]}/LSF_Lettre${L}.jpg`;
function lsfVideo(s, opt = {}) { const u = LSF_URL(s[3], s[2]); return `<video class="lsfvid" ${opt.auto ? "autoplay" : ""} loop muted playsinline preload="${opt.auto ? "auto" : "metadata"}" ${opt.ctrl ? "controls" : ""}><source src="${u.webm}#t=0.1" type="video/webm">${s[4] ? `<source src="${u.mov}" type="video/mp4">` : ""}</video>`; }
function lsfItems(scope) { const out = []; LSF.themes.forEach(T => { if (scope === "all" || scope === T.id || scope === "niv" + T.niveau) T.s.forEach(s => out.push(s)); }); return out; }
const lsfClean = w => w.toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/Œ/g, "OE").replace(/Æ/g, "AE");
function spellHTML(word, big) { return `<div class="spell ${big ? "big" : ""}">${[...lsfClean(word)].map(ch => LSF.alpha[ch] ? `<figure><img src="${lsfLetterImg(ch)}" alt="lettre ${ch}" loading="lazy"><figcaption>${ch}</figcaption></figure>` : ch === " " || ch === "-" ? `<span class="gap"></span>` : "").join("")}</div>`; }
function viewSignes() {
  const lv = [1, 2, 3, 4];
  return `<section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#6d28d9,#1e3a8a)"><div style="position:relative">
    <h1>🤟 La langue des signes</h1>
    <p>Avec la <b>langue des signes française (LSF)</b>, on parle avec les mains, le visage et le corps. Les personnes sourdes l'utilisent tous les jours. Viens apprendre l'alphabet des doigts et plus de 100 signes, montrés en vidéo par une vraie signeuse !</p>
    <div class="row mt"><a class="btn y" href="#/signes/alphabet">🔤 L'alphabet des doigts</a><a class="btn w" href="#/sjeu/video/niv1">🎬 Jeu : quel est ce signe ?</a></div></div></section>
  <section class="section"><div class="section-title"><span class="emo">💡</span><h2>Ce qu'il faut savoir</h2></div>
    <div class="grid">${LSF.infos.map((x, k) => `<div class="card ${["c-purple", "c-blue", "c-teal", "c-yellow", "c-green", "c-pink"][k % 6]}"><div class="big-emo">${x[0]}</div><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p></div>`).join("")}</div></section>
  <section class="section"><div class="section-title"><span class="emo">✋</span><h2>Épelle ton prénom</h2></div>
    <div class="card"><p>Tape un prénom ou un mot : le site te montre comment l'épeler avec l'alphabet des doigts. Essaie <b>ADAM</b> !</p>
    <div class="row"><input id="spellin" class="inp" value="ADAM" maxlength="16" aria-label="Mot à épeler" style="max-width:260px"><button class="btn p" id="spellgo">✋ Épeler</button></div><div id="spellout" class="mt">${spellHTML("ADAM", true)}</div></div></section>
  ${lv.map(n => { const th = LSF.themes.filter(T => T.niveau === n);
    return `<section class="section"><h2>${LSF.niveaux[n][0]} ${LSF.niveaux[n][1]}</h2><div class="grid">${th.map(T => { const s = quizStars("lsf-video-" + T.id); return `<a class="card theme" href="#/signes/theme/${T.id}"><div class="big-emo">${T.emo}</div><h3>${esc(T.titre)}</h3><p>${T.s.slice(0, 3).map(x => esc(x[1])).join(", ")}…</p>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : `<span class="pill">${T.s.length} signes</span>`}</a>`; }).join("")}</div>
    <div class="row mt"><a class="btn p" href="#/sjeu/video/niv${n}">🎬 Quel est ce signe ?</a><a class="btn o" href="#/sjeu/trouve/niv${n}">🔍 Trouve la bonne vidéo</a></div></section>`; }).join("")}
  <section class="section"><div class="section-title"><span class="emo">🎮</span><h2>Les défis de l'alphabet</h2></div><div class="grid">
    <a class="card c-purple" href="#/sjeu/lettre/all"><div class="big-emo">🔤</div><h3>Quelle est cette lettre ?</h3><p>Regarde la main et trouve la lettre.</p>${quizStars("lsf-lettre-all") ? `<span class="pill y">${"⭐".repeat(quizStars("lsf-lettre-all"))}</span>` : ""}</a>
    <a class="card c-blue" href="#/sjeu/epelle/all"><div class="big-emo">🧩</div><h3>Devine le mot épelé</h3><p>Des lettres en signes forment un mot : lequel ?</p>${quizStars("lsf-epelle-all") ? `<span class="pill y">${"⭐".repeat(quizStars("lsf-epelle-all"))}</span>` : ""}</a>
    <a class="card c-green" href="#/sjeu/video/all"><div class="big-emo">🏆</div><h3>Le grand défi des signes</h3><p>Tous les signes mélangés : es-tu un champion ?</p>${quizStars("lsf-video-all") ? `<span class="pill y">${"⭐".repeat(quizStars("lsf-video-all"))}</span>` : ""}</a></div></section>
  <p class="muted credit">Vidéos : Laura Jauvert, projet Lingua Libre (Wikimedia Commons, CC BY 3.0). Pour aller plus loin, le dictionnaire en ligne Elix montre des milliers de signes.</p>`;
}
function bindSignes() {
  const go = () => { document.getElementById("spellout").innerHTML = spellHTML(document.getElementById("spellin").value || "", true); };
  const b = document.getElementById("spellgo"); if (b) { b.onclick = go; document.getElementById("spellin").onkeydown = e => { if (e.key === "Enter") go(); }; }
}
function viewAlphabet() {
  return `<div class="crumbs"><a href="#/signes">🤟 Langue des signes</a> › <b>L'alphabet des doigts</b></div>
  <h1>🔤 L'alphabet des doigts (dactylologie)</h1>
  <p>En LSF, chaque lettre a sa forme de main. On l'utilise pour épeler un prénom, une ville ou un mot qui n'a pas encore de signe. On signe avec <b>une seule main</b> (la main droite si on est droitier), devant soi, à hauteur de l'épaule.</p>
  <div class="bubble plume"><b>L'astuce de Plume :</b> clique sur une lettre pour voir comment placer tes doigts. Mets-toi devant un miroir et entraîne-toi : A… D… A… M !</div>
  <div class="alpha mt">${Object.keys(LSF.alpha).map(L => `<button class="alpha-card" data-l="${L}"><img src="${lsfLetterImg(L)}" alt="lettre ${L} en LSF" loading="lazy"><b>${L}</b></button>`).join("")}</div>
  <div class="card mt" id="alphatip" style="display:none"></div>
  <div class="row mt"><a class="btn p" href="#/sjeu/lettre/all">🔤 Jeu : quelle est cette lettre ?</a><a class="btn" href="#/sjeu/epelle/all">🧩 Devine le mot épelé</a></div>
  <p class="muted credit">Images « LSF Lettre » : Beao, Wikimedia Commons, licence CC BY-SA 3.0.</p>`;
}
function bindAlphabet() {
  document.querySelectorAll(".alpha-card").forEach(b => b.onclick = () => {
    const L = b.dataset.l, t = document.getElementById("alphatip");
    document.querySelectorAll(".alpha-card").forEach(x => x.classList.remove("on")); b.classList.add("on");
    t.style.display = ""; t.innerHTML = `<div class="highlight"><img src="${lsfLetterImg(L)}" alt="" style="width:170px;border-radius:12px"><div><h2 style="margin:0">La lettre ${L}</h2><p>${esc(LSF.alphaTip[L])}</p></div></div>`;
    t.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
function viewSigneTheme(id) {
  const T = LSF.themes.find(t => t.id === id); if (!T) return notFound();
  return `<div class="crumbs"><a href="#/signes">🤟 Langue des signes</a> › <b>${esc(T.titre)}</b></div>
  <h1>${T.emo} ${esc(T.titre)}</h1>
  <p class="muted">👆 Clique sur une vidéo pour la lancer. Regarde bien les mains <b>et</b> le visage, puis refais le signe toi aussi !</p>
  <div class="signgrid">${T.s.map(s => `<figure class="signcard">${lsfVideo(s)}<figcaption><span>${s[0]}</span> ${esc(s[1])}</figcaption></figure>`).join("")}</div>
  <section class="section"><h2>🎮 Je joue avec ces signes</h2><div class="row"><a class="btn p" href="#/sjeu/video/${T.id}">🎬 Quel est ce signe ?</a><a class="btn o" href="#/sjeu/trouve/${T.id}">🔍 Trouve la bonne vidéo</a></div></section>
  <p class="muted credit">Vidéos : Laura Jauvert, projet Lingua Libre, Wikimedia Commons, CC BY 3.0.</p>`;
}
function bindSigneTheme() {
  document.querySelectorAll(".signcard").forEach(f => { const v = f.querySelector("video"); f.onclick = () => { document.querySelectorAll(".signcard video").forEach(x => { if (x !== v) { x.pause(); x.parentNode.classList.remove("playing"); } }); if (v.paused) { v.currentTime = 0; v.play().catch(() => { }); f.classList.add("playing"); } else { v.pause(); f.classList.remove("playing"); } }; });
}
const LSF_MOTS = ["ADAM", "LUNE", "MARS", "CHAT", "AMI", "SOLEIL", "VELO", "PIANO", "ROBOT", "TAXI", "ZOO", "KAYAK", "JUPITER", "MAMAN", "PAPA", "ECOLE", "LIVRE", "ETOILE", "PLANETE", "VOITURE", "BUS", "MER", "QUIZ", "WIFI", "YOYO", "HIBOU", "FUSEE", "COMETE"];
function lsfGame(root, kind, scope) {
  const back = "#/signes", key = `lsf-${kind}-${scope}`;
  if (kind === "video" || kind === "trouve") {
    const items = lsfItems(scope); if (!items.length) { root.innerHTML = notFound(); return; }
    const pool = lsfItems("all");
    const others = s => shuffle((items.length >= 4 ? items : pool).filter(x => x !== s && x[1] !== s[1])).slice(0, 3);
    if (kind === "video") runQuiz(root, { key, back, n: Math.min(10, items.length), title: "🤟 Quel est ce signe ?", questions: items.map(s => ({ html: `<div class="center">${lsfVideo(s, { auto: true, ctrl: true })}</div><div>Que veut dire ce signe ?</div>`, q: `Le signe « ${s[1]} »`, c: [`${s[0]} ${s[1]}`, ...others(s).map(o => `${o[0]} ${o[1]}`)], a: 0, e: `C'était le signe « ${s[1]} ». Refais-le devant un miroir !` })) });
    else {
      const list = shuffle(items).slice(0, Math.min(8, items.length)); let i = 0, score = 0;
      const show = () => {
        if (i >= list.length) { saveQuiz(key, score, list.length); if (score / list.length >= .7) confetti(); root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">${score === list.length ? "🏆" : score / list.length >= .7 ? "🥇" : score / list.length >= .4 ? "🥈" : "💪"}</div><h2>${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""} sur ${list.length}</h2><div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Rejouer</button><a class="btn w" href="${back}">⬅️ Retour</a></div></div></div>`; root.querySelector("#again").onclick = () => lsfGame(root, kind, scope); return; }
        const s = list[i], ch = shuffle([s, ...others(s).slice(0, 2)]);
        root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>🔍 Trouve la bonne vidéo</span><span>${i + 1} sur ${list.length} · ⭐ ${score}</span></div><div class="bar"><i style="width:${i / list.length * 100}%"></i></div>
          <div class="qq center">Quelle vidéo veut dire <b>« ${s[0]} ${esc(s[1])} »</b> ?</div><div class="signgrid three">${ch.map((x, k) => `<button class="signcard pick" data-k="${k}">${lsfVideo(x, { auto: true })}<figcaption>Vidéo ${"ABC"[k]}</figcaption></button>`).join("")}</div><div class="feedback" id="tfb"></div></div></div>`;
        root.querySelectorAll(".pick").forEach(b => b.onclick = () => {
          const ok = ch[+b.dataset.k] === s; root.querySelectorAll(".pick").forEach(x => x.disabled = true);
          root.querySelectorAll(".pick").forEach((x, k) => { if (ch[k] === s) x.classList.add("good"); x.querySelector("figcaption").textContent = `${ch[k][0]} ${ch[k][1]}`; });
          if (ok) score++; else b.classList.add("bad");
          const fb = root.querySelector("#tfb"); fb.className = "feedback show " + (ok ? "good" : "bad"); fb.innerHTML = `<div class="fb-title">${ok ? "✅ Bravo, c'est la bonne vidéo !" : "❌ Ce n'est pas celle-là… Regarde la vidéo entourée en vert."}</div><div class="row mt"><button class="btn" id="nx">${i + 1 < list.length ? "Suivant ➡️" : "Voir mon score 🏁"}</button></div>`; fb.querySelector("#nx").onclick = () => { i++; show(); };
        });
      };
      show();
    }
  } else if (kind === "lettre") {
    const L = Object.keys(LSF.alpha);
    runQuiz(root, { key, back: "#/signes/alphabet", n: 12, title: "🔤 Quelle est cette lettre ?", questions: L.map(x => ({ img: lsfLetterImg(x), q: "Quelle lettre cette main forme-t-elle ?", c: [x, ...shuffle(L.filter(y => y !== x)).slice(0, 3)], a: 0, e: LSF.alphaTip[x] })) });
  } else if (kind === "epelle") {
    runQuiz(root, { key, back: "#/signes/alphabet", n: 8, title: "🧩 Devine le mot épelé", questions: LSF_MOTS.map(m => ({ html: `${spellHTML(m)}<div>Quel mot est épelé avec les doigts ?</div>`, q: "Mot épelé : " + m, c: [m, ...shuffle(LSF_MOTS.filter(y => y !== m && y.length === m.length).concat(shuffle(LSF_MOTS.filter(y => y !== m)))).filter((v, k, a) => a.indexOf(v) === k).slice(0, 3)], a: 0, e: `Les lettres étaient : ${m.split("").join(" - ")}.` })) });
  } else root.innerHTML = notFound();
}

/* ================= LE PETIT JOURNAL (articles + lecture audio + contrôle) ================= */
const artOf = id => JOURNAL.find(a => a.id === id);
const artSent = a => a.p.filter(x => x);
const artAudio = (a, k) => `audio/journal/${a.id}-${k}.mp3`;
const JNIV = { CE2: ["🎒", "#16a34a", "Articles faciles"], CM1: ["🚀", "#ea580c", "Articles moyens"], CM2: ["🏆", "#7c3aed", "Articles plus longs"], A1: ["🇬🇧", "#2563eb", "English · niveau A1"], A2: ["🇬🇧", "#1e40af", "English · niveau A2"] };
function artCard(a) { const s = Math.max(quizStars("journal-" + a.id), quizStars("journal-" + a.id + "-audio")); return `<a class="card art-card" href="#/article/${a.id}" style="--c:${a.c}">${a.img ? `<img src="${a.img}" alt="" loading="lazy">` : `<div class="art-emo">${a.emo}</div>`}<div><span class="art-rub">${esc(a.rub)} · ${a.niveau}</span><h3>${esc(a.titre)}</h3><p class="muted">${artSent(a).length} phrases · 🎧 audio · 📝 contrôle</p>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : ""}</div></a>`; }
function viewJournal() {
  const fr = ["CE2", "CM1", "CM2"];
  return `<section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#0f172a,#334155)"><div style="position:relative">
    <span class="hero-kicker">Le petit journal d'Adam</span><h1>📰 Je lis l'actualité… et je l'écoute !</h1>
    <p>Des petits articles sur la nature, l'espace, le sport et le monde. Pour chaque article : <b>1.</b> je lis en écoutant la voix (la phrase lue s'allume), <b>2.</b> je regarde les mots difficiles, <b>3.</b> je passe le <b>contrôle</b> : de lecture, ou 100 % audio, texte caché !</p></div></section>
  ${fr.map(n => `<section class="section"><div class="section-title"><span class="emo">${JNIV[n][0]}</span><h2>Niveau ${n} <span class="muted" style="font-size:.6em">· ${JNIV[n][2]}</span></h2></div><div class="arts">${JOURNAL.filter(a => a.lang === "fr" && a.niveau === n).map(artCard).join("")}</div></section>`).join("")}
  <section class="section"><div class="section-title"><span class="emo">🇬🇧</span><h2>The news in English</h2></div><p>Des articles en anglais, avec une voix anglaise. Idéal après les leçons d'<a href="#/anglais">anglais +</a> !</p><div class="arts">${JOURNAL.filter(a => a.lang === "en").map(artCard).join("")}</div></section>`;
}
function viewArticle(id, mode) {
  const a = artOf(id); if (!a) return notFound();
  const en = a.lang === "en", audioMode = mode === "audio";
  let k = 0; const body = a.p.map(x => x ? `<span class="sent" data-s="${++k}">${esc(x)}</span> ` : `</p><p>`).join("");
  return `<div class="crumbs"><a href="${en ? "#/anglais" : "#/journal"}">${en ? "🇬🇧 Anglais +" : "📰 Le petit journal"}</a> › <b>${esc(a.titre)}</b></div>
  <article class="article ${audioMode ? "hidetext" : ""}" style="--c:${a.c}" ${en ? 'lang="en"' : ""}>
    <div class="art-head">${a.img ? `<figure class="art-fig"><img src="${a.img}" alt="" data-zoom="${a.img}">${a.cr ? `<figcaption class="credit">Photo : <a href="${a.cr[2]}" target="_blank" rel="noopener">${esc(a.cr[0])}</a>, ${esc(a.cr[1])}</figcaption>` : ""}</figure>` : `<div class="art-emo">${a.emo}</div>`}<div><span class="art-rub">${esc(a.rub)} · Niveau ${a.niveau}</span><h1 class="sent" data-s="0">${esc(a.titre)}</h1></div></div>
    <div class="player" id="player">
      <button class="btn y" id="pplay">▶️ ${en ? "Listen" : "Écouter l'article"}</button>
      <button class="btn w sm" id="pstop">⏹️ Stop</button>
      <span class="speeds">${[[.75, "🐢 Lent"], [1, "🚶 Normal"], [1.15, "🐇 Rapide"]].map(([r, t]) => `<button class="btn w sm sp ${r === 1 ? "on" : ""}" data-r="${r}">${t}</button>`).join("")}</span>
      <label class="hidebox"><input type="checkbox" id="phide" ${audioMode ? "checked" : ""}> 🙈 Cacher le texte</label>
    </div>
    ${audioMode ? `<div class="card c-yellow"><b>🎧 Contrôle audio — étape 1 :</b> écoute l'article en entier, sans regarder le texte. Tu peux le réécouter autant de fois que tu veux. Quand tu es prêt, passe à l'étape 2 !</div>` : `<p class="muted">👆 Clique sur une phrase pour l'écouter toute seule.</p>`}
    <div class="art-body"><p>${body}</p></div>
  </article>
  <section class="section"><h2>📖 ${en ? "Les mots à connaître (en français)" : "Les mots difficiles"}</h2><div class="grid">${a.mots.map(m => `<div class="card"><b>${esc(m[0])}</b> : ${esc(m[1])}</div>`).join("")}</div></section>
  <section class="section"><h2>📝 Le contrôle</h2><div class="row">
    <a class="btn g" href="#/controle/${a.id}">📝 Contrôle de lecture</a>
    ${audioMode ? `<a class="btn r" href="#/controle/${a.id}/audio">🎧 Étape 2 : je réponds aux questions</a>` : `<a class="btn r" href="#/article/${a.id}/audio">🎧 Contrôle audio (texte caché)</a>`}</div>
    <p class="muted">Dans le contrôle audio, chaque question te fait réécouter le passage de l'article qui contient la réponse.</p></section>`;
}
function bindArticle(id) {
  const a = artOf(id); if (!a) return; const S = artSent(a), lang = a.lang;
  let rate = 1, run = false;
  const spans = [...document.querySelectorAll(".sent")];
  const mark = k => { spans.forEach(x => x.classList.toggle("now", +x.dataset.s === k)); const el = spans.find(x => +x.dataset.s === k); if (el && !document.querySelector(".article").classList.contains("hidetext")) el.scrollIntoView({ behavior: "smooth", block: "center" }); };
  const say = (k, cont) => { const au = playAudio(artAudio(a, k), k ? S[k - 1] : a.titre, lang, () => { if (cont && run && k < S.length) setTimeout(() => say(k + 1, true), 250); else { run = false; mark(-1); setBtn(); } }); try { au.playbackRate = rate; } catch (e) { } mark(k); };
  const btn = document.getElementById("pplay"), setBtn = () => btn.innerHTML = run ? "⏸️ Pause" : (lang === "en" ? "▶️ Listen" : "▶️ Écouter l'article");
  let pausedAt = 0;
  btn.onclick = () => { if (run) { run = false; pausedAt = +((spans.find(x => x.classList.contains("now")) || {}).dataset || {}).s || 0; stopAudio(); setBtn(); } else { run = true; setBtn(); say(pausedAt, true); pausedAt = 0; } };
  document.getElementById("pstop").onclick = () => { run = false; pausedAt = 0; stopAudio(); mark(-1); setBtn(); };
  document.querySelectorAll(".sp").forEach(b => b.onclick = () => { rate = +b.dataset.r; document.querySelectorAll(".sp").forEach(x => x.classList.toggle("on", x === b)); if (curAudio) try { curAudio.playbackRate = rate; } catch (e) { } });
  document.getElementById("phide").onchange = e => document.querySelector(".article").classList.toggle("hidetext", e.target.checked);
  spans.forEach(x => x.onclick = () => { run = false; setBtn(); say(+x.dataset.s, false); });
}
function articleQuiz(root, id, mode) {
  const a = artOf(id); if (!a) { root.innerHTML = notFound(); return; }
  const S = artSent(a), audio = mode === "audio";
  runQuiz(root, { key: "journal-" + a.id + (audio ? "-audio" : ""), back: "#/article/" + a.id, title: (audio ? "🎧 Contrôle audio · " : "📝 Contrôle · ") + a.titre,
    questions: a.q.map(q => Object.assign({}, q, { e: (q.e ? q.e + " " : "") + `${a.lang === "en" ? "In the article" : "Dans l'article"} : « ${S[q.s - 1]} »` }, audio ? { audio: { src: artAudio(a, q.s), text: S[q.s - 1], lang: a.lang } } : {})) });
}

/* ================= ANGLAIS + ================= */
const angOf = id => ANGLAIS.lecons.find(l => l.id === id);
function viewAnglais() {
  const card = l => { const s = quizStars("ang-" + l.id); return `<a class="card theme" href="#/anglais/${l.id}"><div class="big-emo">${l.emo}</div><h3>${esc(l.titre)}</h3>${s ? `<span class="pill y">${"⭐".repeat(s)}</span>` : `<span class="pill">${l.ex.length} phrases · ${l.quiz.length} exercices</span>`}</a>`; };
  return `<div class="crumbs"><a href="#/langues">🗣️ Langues</a> › <a href="#/langue/en">Anglais</a> › <b>Anglais +</b></div>
  <section class="hero" style="grid-template-columns:1fr;background:linear-gradient(140deg,#1e40af,#b91c1c)"><div style="position:relative">
    <h1>🇬🇧 Anglais + : je passe au niveau supérieur !</h1>
    <p>Après les mots et les petites phrases, place à la <b>grammaire</b>, aux <b>dictées</b> et à la <b>lecture d'articles</b> en anglais. Deux niveaux : <b>A1</b> (fin du CM1-CM2) puis <b>A2</b> (niveau collège). Chaque phrase est lue par une voix anglaise.</p></div></section>
  ${["A1", "A2"].map(n => `<section class="section"><div class="section-title"><span class="emo">${n === "A1" ? "🥈" : "🥇"}</span><h2>Niveau ${n} ${n === "A1" ? "· Je construis mes phrases" : "· Je raconte, je compare, je prévois"}</h2></div>
    <div class="grid">${ANGLAIS.lecons.filter(l => l.niveau === n).map(card).join("")}</div>
    <div class="row mt"><a class="btn r" href="#/dictee/${n}">✍️ Dictée ${n}</a><a class="btn p" href="#/ajeu/mix-${n}">🏆 Grand test ${n}</a></div></section>`).join("")}
  <section class="section"><div class="section-title"><span class="emo">📰</span><h2>Je lis l'actualité en anglais</h2></div><div class="arts">${JOURNAL.filter(a => a.lang === "en").map(artCard).join("")}</div></section>`;
}
function viewLecon(id) {
  const l = angOf(id); if (!l) return notFound();
  return `<div class="crumbs"><a href="#/anglais">🇬🇧 Anglais +</a> › <b>${esc(l.titre)}</b></div>
  <h1>${l.emo} ${esc(l.titre)} <span class="pill">${l.niveau}</span></h1>
  <div class="card c-blue"><h2>📘 Je comprends</h2>${l.regle.map(r => `<p>${r}</p>`).join("")}
    ${l.table ? `<table class="conj">${l.table.map(t => `<tr><td><b>${esc(t[0])}</b></td><td class="muted">${esc(t[1])}</td></tr>`).join("")}</table>` : ""}</div>
  <section class="section"><div class="row" style="justify-content:space-between"><h2>🎧 J'écoute et je répète</h2><button class="btn y" id="playall">▶️ Tout écouter</button></div>
    <div class="phrases">${l.ex.map((x, k) => `<button class="phrase" data-k="${k}"><span class="e">🔊</span><span><b class="tw" lang="en">${esc(x[0])}</b><br><span class="muted">${esc(x[1])}</span></span></button>`).join("")}</div></section>
  <section class="section"><h2>🎮 Je m'entraîne</h2><div class="row"><a class="btn g" href="#/ajeu/${l.id}">✏️ Les exercices (${l.quiz.length})</a><a class="btn r" href="#/ajeu/${l.id}-repete">🎤 Je répète au micro</a></div></section>`;
}
function bindLecon(id) {
  const l = angOf(id); if (!l) return; const src = k => `audio/anglais/${l.id}-${k}.mp3`;
  document.querySelectorAll(".phrase[data-k]").forEach(b => b.onclick = () => { const k = +b.dataset.k; document.querySelectorAll(".phrase").forEach(x => x.classList.remove("playing")); b.classList.add("playing"); playAudio(src(k), l.ex[k][0], "en", () => b.classList.remove("playing")); });
  document.getElementById("playall").onclick = () => playList(l.ex.map((x, k) => ({ src: src(k), text: x[0], lang: "en" })));
}
function anglaisGame(root, id) {
  if (id.startsWith("mix-")) { const n = id.slice(4); runQuiz(root, { key: "ang-" + id, back: "#/anglais", n: 15, title: `🏆 Grand test d'anglais ${n}`, questions: ANGLAIS.lecons.filter(l => l.niveau === n).flatMap(l => l.quiz) }); return; }
  if (id.endsWith("-repete")) { const l = angOf(id.replace(/-repete$/, "")); if (!l) { root.innerHTML = notFound(); return; } runRepeat(root, { key: "ang-" + id, back: "#/anglais/" + l.id, lang: "en", title: "🎤 Je répète · " + l.titre, items: l.ex.map((x, k) => ({ emo: l.emo, t: x[0], fr: x[1], py: "", src: `audio/anglais/${l.id}-${k}.mp3` })) }); return; }
  const l = angOf(id); if (!l) { root.innerHTML = notFound(); return; }
  runQuiz(root, { key: "ang-" + l.id, back: "#/anglais/" + l.id, title: "✏️ " + l.titre, questions: l.quiz });
}
const normEn = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
function runDictee(root, lvl) {
  const all = (ANGLAIS.dictees[lvl] || []).map((x, k) => ({ en: x[0], fr: x[1], src: `audio/anglais/dictee-${lvl}-${k}.mp3` }));
  if (!all.length) { root.innerHTML = notFound(); return; }
  const list = shuffle(all).slice(0, 6); let i = 0, score = 0;
  const show = () => {
    if (i >= list.length) { saveQuiz("dictee-" + lvl, score, list.length); if (score / list.length >= .7) confetti(); root.innerHTML = `<div class="quiz"><div class="qbox result"><div class="medal">✍️</div><h2>${score} phrase${score > 1 ? "s" : ""} parfaite${score > 1 ? "s" : ""} sur ${list.length}</h2><p>Une phrase est parfaite quand tous les mots sont bien écrits.</p><div class="row" style="justify-content:center"><button class="btn g" id="again">🔁 Une autre dictée</button><a class="btn w" href="#/anglais">⬅️ Retour</a></div></div></div>`; root.querySelector("#again").onclick = () => runDictee(root, lvl); return; }
    const it = list[i]; let slow = false;
    root.innerHTML = `<div class="quiz"><div class="qbox"><div class="qtop"><span>✍️ Dictée d'anglais ${lvl}</span><span>${i + 1} sur ${list.length} · ⭐ ${score}</span></div><div class="bar"><i style="width:${i / list.length * 100}%"></i></div>
      <p class="center"><b>Écoute la phrase et écris-la en anglais.</b> Tu peux l'écouter autant de fois que tu veux.</p>
      <div class="row" style="justify-content:center"><button class="btn y" id="ec">🔊 Écouter</button><button class="btn w" id="ecs">🐢 Écouter lentement</button></div>
      <input class="inp mt" id="din" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris ici…" lang="en" style="width:100%;font-size:1.3rem">
      <div class="row mt"><button class="btn g" id="dok">✅ Vérifier</button><button class="btn w sm" id="dhelp">💡 Voir la traduction</button></div>
      <div class="hintbox" id="dh">💡 En français : « ${esc(it.fr)} »</div><div class="feedback" id="dfb"></div></div></div>`;
    const play = r => { const au = playAudio(it.src, it.en, "en"); try { au.playbackRate = r; } catch (e) { } };
    root.querySelector("#ec").onclick = () => play(1); root.querySelector("#ecs").onclick = () => play(.75); play(1);
    root.querySelector("#dhelp").onclick = () => root.querySelector("#dh").classList.add("show");
    const inp = root.querySelector("#din"); inp.focus(); inp.onkeydown = e => { if (e.key === "Enter") check(); };
    const check = () => {
      const got = normEn(inp.value).split(" "), want = normEn(it.en).split(" ");
      const ok = got.join(" ") === want.join(" ");
      if (ok) score++;
      const words = it.en.split(" ").map((w, k) => `<span class="${normEn(w) === got[k] ? "dw-ok" : "dw-bad"}">${esc(w)}</span>`).join(" ");
      const fb = root.querySelector("#dfb"); fb.className = "feedback show " + (ok ? "good" : "bad");
      fb.innerHTML = `<div class="fb-title">${ok ? "✅ Parfait, tout est juste !" : "🙂 Presque ! Compare avec la correction :"}</div><div class="fb-answer dictee-corr">${words}</div><p class="muted">= ${esc(it.fr)}</p><div class="row mt"><button class="btn" id="nx">${i + 1 < list.length ? "Phrase suivante ➡️" : "Voir mon score 🏁"}</button></div>`;
      root.querySelector("#dok").disabled = true; inp.disabled = true; fb.querySelector("#nx").onclick = () => { i++; show(); };
    };
    root.querySelector("#dok").onclick = check;
  };
  show();
}

/* ---------------- routeur ---------------- */
function route() {
  if (window.__stopRace) { window.__stopRace(); window.__stopRace = null; }
  stopAudio();
  document.body.classList.remove("menu-open");
  const parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean).map(decodeURIComponent);
  const [a, b, c] = parts; let nav = a || "accueil";
  if (!a) app.innerHTML = viewHome();
  else if (a === "cours") app.innerHTML = viewCours(b, c);
  else if (a === "chap") { app.innerHTML = viewChapter(b); bindChapter(b); const ch = byId[b]; nav = ch && ch.level === "astro" ? "astro" : ch && ch.level === "atlas" ? "geo" : "cours"; }
  else if (GROUP_OF[a] === undefined && GROUPS.some(g => g.id === a)) app.innerHTML = viewGroup(a);
  else if (a === "jeux") app.innerHTML = viewJeux();
  else if (a === "jeu") { app.innerHTML = viewJeu(b); startGame(b, document.getElementById("game")); nav = b && b.startsWith("astro") ? "astro" : b && b.startsWith("garage") ? "garage" : b === "devine-langue" ? "langues" : b === "taekwondo" || (b && b.startsWith("tkd-")) ? "taekwondo" : b && b.startsWith("marques") ? "garage" : b && b.startsWith("piano") ? "piano" : ["drapeaux", "capitales", "continents", "regions"].includes(b) ? "geo" : ["poesie", "auteurs", "morales", "poesie-fable"].includes(b) ? "poesie" : "jeux"; }
  else if (a === "astro" && b === "lune") { app.innerHTML = viewMoon(); bindMoon(); nav = "astro"; }
  else if (a === "astro") { app.innerHTML = viewAstro(); bindAstro(); }
  else if (a === "geo") { app.innerHTML = viewGeo(); bindGeo(); }
  else if (a === "garage") app.innerHTML = viewGarage();
  else if (a === "poesie") { app.innerHTML = viewPoesie(b); bindPoesie(); }
  else if (a === "langues") app.innerHTML = viewLangues();
  else if (a === "signes" && b === "alphabet") { app.innerHTML = viewAlphabet(); bindAlphabet(); nav = "signes"; }
  else if (a === "signes" && b === "theme") { app.innerHTML = viewSigneTheme(c); bindSigneTheme(); nav = "signes"; }
  else if (a === "signes") { app.innerHTML = viewSignes(); bindSignes(); }
  else if (a === "sjeu") { app.innerHTML = `<div class="crumbs"><a href="#/signes">🤟 Langue des signes</a></div><div id="game"></div>`; lsfGame(document.getElementById("game"), b, c); nav = "signes"; }
  else if (a === "journal") app.innerHTML = viewJournal();
  else if (a === "article") { const A = artOf(b); app.innerHTML = viewArticle(b, c); bindArticle(b); nav = A && A.lang === "en" ? "anglais" : "journal"; }
  else if (a === "controle") { const A = artOf(b); app.innerHTML = `<div class="crumbs"><a href="#/article/${b}">⬅️ ${A ? esc(A.titre) : ""}</a></div><div id="game"></div>`; articleQuiz(document.getElementById("game"), b, c); nav = A && A.lang === "en" ? "anglais" : "journal"; }
  else if (a === "anglais" && b) { app.innerHTML = viewLecon(b); bindLecon(b); nav = "anglais"; }
  else if (a === "anglais") app.innerHTML = viewAnglais();
  else if (a === "ajeu") { app.innerHTML = `<div class="crumbs"><a href="#/anglais">🇬🇧 Anglais +</a></div><div id="game"></div>`; anglaisGame(document.getElementById("game"), b); nav = "anglais"; }
  else if (a === "dictee") { app.innerHTML = `<div class="crumbs"><a href="#/anglais">🇬🇧 Anglais +</a></div><div id="game"></div>`; runDictee(document.getElementById("game"), b); nav = "anglais"; }
  else if (a === "taekwondo") { app.innerHTML = viewTaekwondo(); bindTaekwondo(); }
  else if (a === "piano") { app.innerHTML = viewPiano(); bindPiano(); }
  else if (a === "pas") { const ch = byId[b]; app.innerHTML = `<div class="crumbs"><a href="#/chap/${b}">⬅️ ${ch ? esc(ch.title) : ""}</a></div><div id="game"></div>`; runSteps(document.getElementById("game"), b); nav = ch && ch.level === "astro" ? "astro" : "cours"; }
  else if (a === "qchap") { const ch = byId[b]; app.innerHTML = `<div class="crumbs"><a href="#/chap/${b}">⬅️ ${ch ? esc(ch.title) : ""}</a></div><div id="game"></div>`; runChapQuiz(document.getElementById("game"), b); nav = ch && ch.level === "astro" ? "astro" : "cours"; }
  else if (a === "langue" && c === "fiche") { app.innerHTML = viewFiche(b, parts[3]); bindFiche(b, parts[3]); nav = "langues"; }
  else if (a === "langue") { app.innerHTML = viewLangue(b); const h = document.getElementById("hello"); if (h) h.onclick = () => playAudio(`audio/${b}/salut-0.mp3`, langOf(b).bonjour, b); nav = "langues"; }
  else if (a === "ljeu") { const L = langOf(b); app.innerHTML = `<div class="crumbs"><a href="#/langues">🗣️ Langues</a> › <a href="#/langue/${b}">${L ? L.nom : "?"}</a></div><div id="game"></div>`; langGame(document.getElementById("game"), b, c, parts[3]); nav = "langues"; }
  else if (a === "etoiles") { app.innerHTML = viewEtoiles(); const r = document.getElementById("reset"); if (r) r.onclick = () => { if (confirm("Effacer toutes les étoiles et les essais de cet appareil ?")) { mem = { ex: {}, essai: {}, quiz: {} }; store.save(); route(); } }; }
  else if (a === "credits") app.innerHTML = viewCredits();
  else app.innerHTML = notFound();
  const grp = GROUPS.find(g => g.id === nav) ? nav : GROUP_OF[nav];
  document.querySelectorAll(".nav a").forEach(x => x.classList.toggle("on", x.dataset.nav === nav || x.dataset.nav === grp));
  const G = GROUPS.find(g => g.id === grp), sb = document.getElementById("subbar");
  sb.innerHTML = G ? `<a href="#/${G.id}" class="sb-group">${G.emo} ${G.t}</a>` + G.subs.map(s => `<a href="${s[3]}" class="${s[0] === nav ? "on" : ""}">${s[1]} ${esc(s[2])}</a>`).join("") : "";
  sb.style.display = G ? "" : "none";
  window.scrollTo(0, 0);
  updateStars();
}
renderNav();
window.addEventListener("hashchange", route);
route();
startLive();
})();

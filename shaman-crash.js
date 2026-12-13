/* SHAMAN : école du jeu crash. Argent FICTIF, aucun lien avec Betclic. */
(function () {
'use strict';
var host = document.getElementById('tab-crash'); if (!host) return;
var st = document.createElement('style');
st.textContent = '.cr{background:#F3FAFF;color:#102A3A;border:1px solid #B8DCEC;border-radius:22px;padding:16px;margin-bottom:14px;font-size:14px;line-height:1.5}.cr h3{margin:0 0 8px;font-size:16px}.cr canvas{width:100%;background:#1B1035;border-radius:14px}.cr button{padding:12px 16px;margin:4px 6px 4px 0;border:1px solid #B8DCEC;border-radius:30px;background:#fff;color:#102A3A;font-weight:700}.cr button.go{width:100%;background:#E8305A;color:#fff;font-size:17px}.cr input,.cr select{width:100%;box-sizing:border-box;padding:10px;margin:2px 0 8px;font-size:15px}';
document.head.appendChild(st);
function el(t, x, c) { var e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; }
function carte() { var d = el('div', null, 'cr'); for (var i = 0; i < arguments.length; i++) d.appendChild(arguments[i]); host.appendChild(d); return d; }
function f(x) { return Number(x).toFixed(2).replace('.', ','); }
function F(x) { return Math.round(x).toLocaleString('fr-FR') + ' F'; }
/* Chance d'atteindre m = 97 % / m */
function tirage() { return Math.max(1, Math.floor(97 / (1 - Math.random())) / 100); }
var S = { solde: 10000, n: 0, gagnes: 0, hist: [], lecon: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem('cr-ecole') || '{}')); } catch (e) {}
function garder() { try { localStorage.setItem('cr-ecole', JSON.stringify(S)); } catch (e) {} }

var LECONS = [
  ['1. Une manche', 'Misez avant le décollage. Le multiplicateur monte. Touchez « Encaisser » avant le départ de l’avion : vous recevez mise × multiplicateur. Trop tard, la mise est perdue. Exercice : 5 manches à 100 F, sans encaissement automatique.'],
  ['2. L’encaissement automatique', 'Écrivez un objectif, par exemple 1,50 : le jeu encaisse seul et vous évite d’hésiter. Exercice : 10 manches à 1,50.'],
  ['3. Les chances', 'La chance d’atteindre un multiplicateur est d’environ 97 ÷ multiplicateur, en %. 1,20 : 81 %. 2 : 48 %. 10 : moins de 10 %. Chaque manche repart de zéro : après cinq départs rapides, un grand vol n’est pas « dû ».'],
  ['4. Les stratégies', 'Pour chaque stratégie, touchez plusieurs fois « Simuler 1 000 manches ». Prudente : petits gains fréquents, pertes lourdes. Double : gagne un peu moins d’une fois sur deux. Chasseur : gains rares et gros. Martingale : paraît sûre, puis une série de pertes vide le solde.'],
  ['5. Avant l’argent réel', 'Aucune stratégie ne bat le jeu : en moyenne il garde environ 3 F sur 100 F misés, à chaque mise. Si vous jouez, fixez d’abord une somme que vous pouvez perdre, ne doublez jamais pour vous refaire et arrêtez-vous à cette limite.']
];
var STRAT = { prudente: ['Prudente : encaisse à 1,20', 1.2], double: ['Double : encaisse à 2', 2], chasseur: ['Chasseur : encaisse à 10', 10], martingale: ['Martingale : à 2, double après une perte', 2] };

var titre = el('h3'), texte = el('div'), avant = el('button', '◀ Leçon'), apres = el('button', 'Leçon ▶');
function lecon(d) { S.lecon = Math.max(0, Math.min(LECONS.length - 1, S.lecon + d)); titre.textContent = '🎓 ' + LECONS[S.lecon][0]; texte.textContent = LECONS[S.lecon][1]; garder(); }
avant.onclick = function () { lecon(-1); }; apres.onclick = function () { lecon(1); };
carte(titre, texte, avant, apres);

var solde = el('h3'), cv = el('canvas'), mise = el('input'), auto = el('input'), go = el('button', null, 'go'), hist = el('div'), coach = el('div', '👋 Argent fictif : essayez sans risque.');
cv.width = 700; cv.height = 300; mise.type = auto.type = 'number'; mise.value = 100; auto.step = '0.1'; auto.placeholder = 'Vide = j’encaisse moi-même';
carte(solde, cv, el('div', 'Mise (F fictifs)'), mise, el('div', 'Encaissement automatique à'), auto, go, hist, coach);

var sel = el('select'), bot = el('button'), sim = el('button', '⚡ Simuler 1 000 manches'), raz = el('button', '↺ Remettre 10 000 F'), res = el('div');
Object.keys(STRAT).forEach(function (k) { var o = el('option', STRAT[k][0]); o.value = k; sel.appendChild(o); });
carte(el('h3', '🤖 Robot d’entraînement (argent fictif)'), sel, bot, sim, raz, res);

var vol = null, robot = false, suivante = 0, minuterie = 0, x = cv.getContext('2d');
function maj() {
  solde.textContent = 'Solde fictif : ' + F(S.solde) + (S.n ? ' · ' + S.gagnes + '/' + S.n + ' gagnées' : '');
  hist.textContent = S.hist.length ? 'Derniers départs : ' + S.hist.map(f).join(' · ') : '';
  go.textContent = vol ? (vol.gain ? '✅ Encaissé à ' + f(vol.a) : 'Encaisser') : 'Miser et décoller';
  bot.textContent = robot ? '⏹ Désactiver le robot' : '▶ Activer le robot';
  garder();
}
function dessiner(m, fini) {
  var u = 1 - 1 / m, px = 60 + 580 * u, py = 260 - 210 * u;
  x.clearRect(0, 0, 700, 300);
  x.strokeStyle = '#FF4D6D'; x.lineWidth = 6; x.beginPath(); x.moveTo(20, 280); x.quadraticCurveTo(px * 0.7, 280, px, py); x.stroke();
  x.font = '42px sans-serif'; x.fillText(fini ? '💥' : '✈️', px - 18, py);
  x.fillStyle = fini ? '#FF4D6D' : '#fff'; x.font = 'bold 72px sans-serif'; x.textAlign = 'center'; x.fillText(f(m) + 'x', 350, 100); x.textAlign = 'left';
}
function arreter() { robot = false; clearTimeout(minuterie); maj(); }
function jouer(m, cible, parRobot) {
  if (vol) return;
  m = Math.floor(m);
  if (!(m > 0) || m > S.solde) { coach.textContent = 'Impossible de miser ' + F(m || 0) + ' avec ' + F(S.solde) + '. C’est ainsi qu’une série de pertes arrête un joueur.'; arreter(); return; }
  S.solde -= m;
  vol = { mise: m, auto: cible > 1 ? cible : 0, crash: tirage(), k: parRobot ? 0.6 : 0.14, t0: performance.now(), gain: 0, a: 0, robot: parRobot };
  maj(); requestAnimationFrame(image);
}
function mult() { return Math.exp(vol.k * (performance.now() - vol.t0) / 1000); }
function encaisser(a) { if (vol && !vol.gain) { vol.a = a; vol.gain = vol.mise * a; S.solde += vol.gain; maj(); } }
function image() {
  var m = mult();
  if (vol.auto && vol.auto <= vol.crash && m >= vol.auto) encaisser(vol.auto);
  var fini = m >= vol.crash;
  dessiner(fini ? vol.crash : m, fini);
  if (!fini) return requestAnimationFrame(image);
  var v = vol; vol = null; S.n++; if (v.gain) S.gagnes++; S.hist = [v.crash].concat(S.hist).slice(0, 10);
  coach.textContent = v.gain
    ? 'Gagné : ' + F(v.gain - v.mise) + ' de bénéfice à ' + f(v.a) + '. ' + (v.crash > v.a * 1.5 ? 'Il est monté à ' + f(v.crash) + ' : aucun regret, personne ne pouvait le savoir.' : 'Bien encaissé.')
    : 'Perdu : ' + F(v.mise) + '. Départ à ' + f(v.crash) + (v.crash < 1.2 ? ' : très tôt, cela arrive environ 1 fois sur 5.' : '. Un objectif plus bas passe plus souvent mais rapporte moins.');
  maj();
  if (v.robot && robot) { suivante = sel.value === 'martingale' && !v.gain ? v.mise * 2 : +mise.value; minuterie = setTimeout(tour, 900); }
}
function tour() { if (robot && !vol) jouer(suivante, STRAT[sel.value][1], true); }
go.onclick = function () {
  if (!vol) { arreter(); jouer(+mise.value, +String(auto.value).replace(',', '.'), false); }
  else { var m = Math.floor(mult() * 100) / 100; if (m < vol.crash) encaisser(m); }
};
bot.onclick = function () { if (robot) return arreter(); robot = true; suivante = +mise.value; maj(); tour(); };
sel.onchange = function () { suivante = +mise.value; res.textContent = ''; };
sim.onclick = function () {
  var s = sel.value, c = STRAT[s][1], b = Math.floor(+mise.value) || 100, t = 10000, m = b, g = 0, serie = 0, pire = 0, i;
  for (i = 0; i < 1000 && m <= t; i++) {
    t -= m;
    if (tirage() >= c) { t += m * c; g++; serie = 0; m = b; }
    else { pire = Math.max(pire, ++serie); if (s === 'martingale') m *= 2; }
  }
  res.textContent = 'Départ 10 000 F, mise ' + F(b) + '. Après ' + i + ' manches : ' + F(t) + ' (' + (t >= 10000 ? '+' : '−') + F(Math.abs(t - 10000)) + '). Gagnées : ' + Math.round(100 * g / (i || 1)) + ' %. Pire série de pertes : ' + pire + '.' + (i < 1000 ? ' Arrêt : plus assez d’argent pour la mise suivante.' : '');
};
raz.onclick = function () { if (vol) return; arreter(); S.solde = 10000; S.n = S.gagnes = 0; S.hist = []; maj(); };
document.querySelectorAll('.tab-btn').forEach(function (b) { b.addEventListener('click', function () { if (b.getAttribute('data-tab') !== 'crash') arreter(); }); });
lecon(0); maj(); dessiner(1, false);
})();

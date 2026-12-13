/* SHAMAN : École Crash « Fusée École ». Argent FICTIF, aucun lien avec un site de paris. */
(function () {
'use strict';
var host = document.getElementById('tab-fusee'); if (!host) return;
var st = document.createElement('style');
st.textContent = '.fu{background:#F3FAFF;color:#102A3A;border:1px solid #B8DCEC;border-radius:22px;padding:14px;margin-bottom:14px;font-size:14px;line-height:1.5}.fu h3{margin:0 0 8px;font-size:16px}.fu canvas{width:100%;background:#06283D;border-radius:14px}.fu button{padding:10px 14px;margin:4px 6px 4px 0;border:1px solid #B8DCEC;border-radius:30px;background:#fff;color:#102A3A;font-weight:700}.fu button.m{width:100%;padding:16px;background:#12805C;color:#fff;font-size:18px}.fu input[type=number],.fu select{width:100%;box-sizing:border-box;padding:9px;font-size:15px}.fu label{display:inline-block;margin-right:14px;font-weight:700}.fu .h{display:inline-block;padding:2px 9px;margin:2px;border-radius:8px;color:#fff;font-weight:700}';
document.head.appendChild(st);
function el(t, x, c) { var e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; }
function mettre(d) { for (var i = 1; i < arguments.length; i++) d.appendChild(arguments[i]); return d; }
function carte() { var d = el('div', null, 'fu'); mettre.apply(null, [d].concat([].slice.call(arguments))); host.appendChild(d); return d; }
function f(x) { return Number(x).toFixed(2).replace('.', ','); }
function F(x) { return Math.round(x).toLocaleString('fr-FR') + ' F'; }
function tirage() { return Math.max(1, Math.floor(97 / (1 - Math.random())) / 100); }
var S = { solde: 10000, lecon: 0, hist: [] };
try { Object.assign(S, JSON.parse(localStorage.getItem('cr-fusee') || '{}')); } catch (e) {}
function garder() { try { localStorage.setItem('cr-fusee', JSON.stringify(S)); } catch (e) {} }

var LECONS = [
  ['1. Les boutons', '« MISE » réserve la prochaine manche. Pendant le vol, le même bouton devient « ENCAISSER » : touchez-le avant que la fusée parte, sinon la mise est perdue. Exercice : 5 manches à 100 F, sans automatique.'],
  ['2. Encaissement automatique', 'Cochez-le et écrivez un objectif, par exemple 1,50 : le jeu encaisse seul. Exercice : 10 manches.'],
  ['3. Jeu automatique, x2, deux mises', '« Jeu automatique » remise à chaque manche sans rien demander : le solde peut fondre vite. « x2 » double la mise : après une perte, c’est le piège de la martingale. Deux mises mettent plus d’argent en jeu, sans améliorer vos chances.'],
  ['4. Les chances', 'La chance d’atteindre un multiplicateur est d’environ 97 ÷ multiplicateur, en %. 1,20 : 81 %. 2 : 48 %. 10 : moins de 10 %. L’historique ne prédit rien.'],
  ['5. Les stratégies', 'Touchez plusieurs fois « Simuler 1 000 manches » pour chaque stratégie et comparez.'],
  ['6. Avant l’argent réel', 'Aucune stratégie ne bat le jeu : en moyenne il garde environ 3 F sur 100 F misés. Si vous jouez, fixez une somme que vous pouvez perdre, ne doublez pas pour vous refaire et arrêtez-vous à cette limite.']
];
var titre = el('h3'), texte = el('div'), av = el('button', '◀ Leçon'), ap = el('button', 'Leçon ▶');
function lecon(d) { S.lecon = Math.max(0, Math.min(LECONS.length - 1, S.lecon + d)); titre.textContent = '🎓 ' + LECONS[S.lecon][0]; texte.textContent = LECONS[S.lecon][1]; garder(); }
av.onclick = function () { lecon(-1); }; ap.onclick = function () { lecon(1); };
carte(titre, texte, av, ap);

var hist = el('div'), cv = el('canvas'), bas = el('h3'), coach = el('div', '👋 Argent fictif : essayez sans risque.');
cv.width = 700; cv.height = 340; var x = cv.getContext('2d');
carte(hist, cv, bas, coach);
var phase = 'attente', t0 = 0, crash = 1, m = 1, horloge = 0, ouvert = false;

function coche(nom) { var l = el('label'), c = el('input'); c.type = 'checkbox'; mettre(l, c, document.createTextNode(' ' + nom)); return { l: l, c: c }; }
function champ(v, pas) { var i = el('input'); i.type = 'number'; i.value = v; i.step = pas; return i; }
function panneau(n) {
  var p = { pari: false, engage: 0, gain: 0 }, ec = coche('Encaissement automatique'), ja = coche('Jeu automatique');
  p.ec = ec.c; p.ja = ja.c; p.cible = champ('1.5', '0.1'); p.mise = champ('100', '100'); p.btn = el('button', 'MISE', 'm');
  function regle(nom, fn) { var b = el('button', nom); b.onclick = function () { p.mise.value = Math.max(100, fn(+p.mise.value || 0)); }; return b; }
  p.btn.onclick = function () {
    if (phase === 'vol' && p.engage && !p.gain) { var a = Math.floor(multi() * 100) / 100; if (a < crash) encaisser(p, a); }
    else { p.pari = !p.pari; if (!p.pari) p.ja.checked = false; }
    maj();
  };
  carte(el('h3', 'Mise ' + n), ec.l, p.cible, ja.l, el('div', 'Montant (F fictifs)'), p.mise,
    regle('−', function (v) { return v - 100; }), regle('+', function (v) { return v + 100; }), regle('x2', function (v) { return v * 2; }), p.btn);
  return p;
}
var P = [panneau(1), panneau(2)];

function multi() { return Math.exp(0.14 * (Date.now() - t0) / 1000); }
function encaisser(p, a) { p.gain = p.engage * a; S.solde += p.gain; coach.textContent = '✅ Encaissé à ' + f(a) + ' : bénéfice ' + F(p.gain - p.engage) + '.'; garder(); }
function decoller() {
  phase = 'vol'; t0 = Date.now(); crash = tirage(); m = 1;
  P.forEach(function (p) {
    var v = Math.floor(+p.mise.value); p.engage = p.gain = 0;
    if (!p.pari && !p.ja.checked) return;
    p.pari = false;
    if (v > 0 && v <= S.solde) { S.solde -= v; p.engage = v; }
    else { p.ja.checked = false; coach.textContent = 'Solde insuffisant pour miser ' + F(v || 0) + '.'; }
  });
  garder();
}
function finir() {
  phase = 'fin'; t0 = Date.now(); m = crash; S.hist = [crash].concat(S.hist).slice(0, 8); garder();
  var mise = 0, gain = 0; P.forEach(function (p) { mise += p.engage; gain += p.gain; });
  if (mise) coach.textContent = 'Départ à ' + f(crash) + '. Misé ' + F(mise) + ', reçu ' + F(gain) + ' : ' + (gain >= mise ? 'bénéfice ' + F(gain - mise) : 'perte ' + F(mise - gain)) + '.';
}
function tic() {
  var age = (Date.now() - t0) / 1000;
  if (phase === 'attente' && age >= 5) decoller();
  else if (phase === 'vol') {
    m = multi();
    P.forEach(function (p) { var c = +p.cible.value; if (p.engage && !p.gain && p.ec.checked && c > 1 && c <= crash && m >= c) encaisser(p, c); });
    if (m >= crash) finir();
  } else if (phase === 'fin' && age >= 2.5) {
    if (!ouvert) { clearInterval(horloge); horloge = 0; }
    phase = 'attente'; t0 = Date.now(); m = 1; P.forEach(function (p) { p.engage = p.gain = 0; });
  }
  maj();
}
function maj() {
  x.clearRect(0, 0, 700, 340); x.textAlign = 'center';
  x.font = '80px sans-serif'; x.fillText(phase === 'fin' ? '💥' : '🚀', 350, phase === 'vol' ? 290 - Math.min(150, (m - 1) * 120) : 290);
  x.fillStyle = phase === 'fin' ? '#FFB703' : '#fff'; x.font = 'bold 64px sans-serif';
  x.fillText(phase === 'attente' ? 'Départ dans ' + Math.max(1, Math.ceil(5 - (Date.now() - t0) / 1000)) + ' s' : f(m) + 'x', 350, 90);
  hist.textContent = ''; S.hist.forEach(function (h) { var s = el('span', f(h) + 'x', 'h'); s.style.background = h >= 2 ? '#1D6FA5' : '#40566B'; hist.appendChild(s); });
  var mise = 0, gain = 0;
  P.forEach(function (p) {
    mise += p.engage; gain += p.gain;
    p.btn.textContent = phase === 'vol' && p.engage && !p.gain ? 'ENCAISSER ' + F(p.engage * m) : p.pari ? 'ANNULER (prochaine manche)' : 'MISE';
  });
  bas.textContent = 'Solde ' + F(S.solde) + ' · Mise ' + F(mise) + ' · Gains ' + F(gain);
}

var sel = el('select'), sim = el('button', '⚡ Simuler 1 000 manches'), raz = el('button', '↺ Remettre 10 000 F'), res = el('div');
var STRAT = [['Prudente : encaisse à 1,20', 1.2], ['Double : encaisse à 2', 2], ['Chasseur : encaisse à 10', 10], ['Martingale : à 2, double après une perte', 2, true]];
STRAT.forEach(function (s, i) { var o = el('option', s[0]); o.value = i; sel.appendChild(o); });
carte(el('h3', '🤖 Tester une stratégie (argent fictif)'), sel, sim, raz, res);
sim.onclick = function () {
  var s = STRAT[sel.value], b = Math.floor(+P[0].mise.value) || 100, t = 10000, v = b, g = 0, serie = 0, pire = 0, i;
  for (i = 0; i < 1000 && v <= t; i++) {
    t -= v;
    if (tirage() >= s[1]) { t += v * s[1]; g++; serie = 0; v = b; }
    else { pire = Math.max(pire, ++serie); if (s[2]) v *= 2; }
  }
  res.textContent = 'Départ 10 000 F, mise ' + F(b) + '. Après ' + i + ' manches : ' + F(t) + ' (' + (t >= 10000 ? '+' : '−') + F(Math.abs(t - 10000)) + '). Gagnées : ' + Math.round(100 * g / (i || 1)) + ' %. Pire série de pertes : ' + pire + '.' + (i < 1000 ? ' Arrêt : solde insuffisant.' : '');
};
raz.onclick = function () { if (phase === 'vol') return; S.solde = 10000; S.hist = []; garder(); maj(); };
document.querySelectorAll('.tab-btn').forEach(function (b) {
  b.addEventListener('click', function () {
    ouvert = b.getAttribute('data-tab') === 'fusee';
    if (ouvert && !horloge) { phase = 'attente'; t0 = Date.now(); horloge = setInterval(tic, 60); }
    if (!ouvert) P.forEach(function (p) { p.pari = false; p.ja.checked = false; });
    if (!ouvert && phase === 'attente') { clearInterval(horloge); horloge = 0; }
  });
});
lecon(0); maj();
})();

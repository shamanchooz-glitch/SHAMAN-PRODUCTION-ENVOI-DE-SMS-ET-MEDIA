/* SHAMAN : Trader CI, simulateur de trading pédagogique. Argent FICTIF et cours SIMULÉS :
   aucun lien réel avec Wave, la BRVM ni un courtier. Le marché ne tourne que pendant que l'onglet est ouvert. */
(function () {
'use strict';
var host = document.getElementById('tab-trader'); if (!host) return;
var st = document.createElement('style');
st.textContent = '.tc{background:#F3FAFF;color:#102A3A;border:1px solid #B8DCEC;border-radius:22px;padding:14px;margin-bottom:14px;font-size:14px;line-height:1.5}'
 + '.tc h3{margin:0 0 8px;font-size:16px}.tc canvas{width:100%;display:block;background:#0B1B2B;border-radius:14px;margin:6px 0}'
 + '.tc button{padding:11px 14px;margin:4px 6px 4px 0;border:1px solid #B8DCEC;border-radius:30px;background:#fff;color:#102A3A;font-weight:700;font-size:14px}'
 + '.tc button.on{background:#102A3A;color:#fff;border-color:#102A3A}.tc button.buy{background:#17A34A;color:#fff;border-color:#17A34A}'
 + '.tc button.sell{background:#E8305A;color:#fff;border-color:#E8305A}.tc button.wv{background:#1AA7E8;color:#fff;border-color:#1AA7E8}'
 + '.tc button.wide{width:100%;margin-right:0;font-size:16px}.tc button.mini{padding:7px 11px;font-size:12.5px}'
 + '.tc input,.tc select{width:100%;box-sizing:border-box;padding:10px;margin:2px 0 8px;font-size:15px;border:1px solid #B8DCEC;border-radius:12px;background:#fff;color:#102A3A}'
 + '.tc label.k{display:inline-flex;align-items:center;gap:5px;margin:2px 12px 2px 0;font-size:13px;color:#102A3A}.tc label.k input{width:auto;margin:0}'
 + '.tc .lb{font-size:12.5px;color:#43647F;font-weight:600;margin-top:4px}.tc .dim{color:#43647F;font-size:12.5px}'
 + '.tc .gros{font-size:22px;font-weight:800}.tc .row{display:flex;gap:8px}.tc .row>*{flex:1;min-width:0}'
 + '.tc .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}'
 + '.tc .chip{flex:none;min-width:96px;margin:0;padding:6px 9px;border-radius:14px;text-align:left;font-size:12px;font-weight:600;line-height:1.35}'
 + '.tc .chip.sel{background:#102A3A;color:#fff;border-color:#102A3A}'
 + '.tc .pos{border:1px solid #B8DCEC;border-radius:14px;padding:9px;margin:7px 0;background:#fff;font-size:13px}'
 + '.tc .note{background:#FFF7E0;border:1px solid #F0D58A;border-radius:12px;padding:9px;font-size:12.5px;margin:6px 0}'
 + '.tc .coach{background:#E9F8EE;border:1px solid #A8DDB9;border-radius:12px;padding:10px;font-size:13.5px}'
 + '.tc .wave{background:linear-gradient(135deg,#1AA7E8,#0B6FB8);color:#fff;border-radius:14px;padding:10px;margin:4px 0 8px}'
 + '.tc .up{color:#0E9F46}.tc .dn{color:#D32050}.tc .chip.sel .up{color:#7CF0A6}.tc .chip.sel .dn{color:#FF9DB2}'
 + '.tc details{border-top:1px solid #D4E8F2;padding:6px 0}.tc summary{font-weight:700;cursor:pointer}'
 + '.tc .txt{white-space:pre-wrap;margin:4px 0}.tc .barre{height:8px;background:#D4E8F2;border-radius:6px;overflow:hidden;margin:6px 0}'
 + '.tc .barre i{display:block;height:100%;background:#17A34A}';
document.head.appendChild(st);

function el(t, x, c) { var e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; }
function mettre(d) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) d.appendChild(arguments[i]); return d; }
function carte() { var d = el('div', null, 'tc'); for (var i = 0; i < arguments.length; i++) if (arguments[i]) d.appendChild(arguments[i]); host.appendChild(d); return d; }
function txt(n, s) { if (n._t !== s) { n._t = s; n.textContent = s; } }
function cls(n, c) { if (n.className !== c) n.className = c; }
function Fm(x) { return Math.round(x).toLocaleString('fr-FR') + ' F'; }
function FS(x) { var r = Math.round(x); return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toLocaleString('fr-FR') + ' F'; }
function pc(x) { return (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x * 100).toFixed(2).replace('.', ',') + ' %'; }
function n1(x) { return Number(x).toFixed(1).replace('.', ','); }
function px(I, v) { return v.toLocaleString('fr-FR', { minimumFractionDigits: I.d, maximumFractionDigits: I.d }) + ' ' + I.u; }
function hms(t) { return new Date(t || Date.now()).toLocaleTimeString('fr-FR'); }
function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * v); }
function alea(a) { return a[Math.floor(Math.random() * a.length)]; }
function num(v) { return +String(v).replace(/\s/g, '').replace(',', '.') || 0; }

/* ---------- Instruments : cours FICTIFS inspirés de marchés que suivent les traders ivoiriens ----------
   id, nom, catégorie, prix de départ, volatilité par pas, spread, frais (par côté), levier max, vente à découvert, décimales, unité, à propos */
var CATS = [['tout', 'Tout'], ['act', 'Actions BRVM'], ['fx', 'Forex'], ['cry', 'Crypto'], ['mat', 'Matières']];
var INST = [
  ['ORAC', 'Orange CI', 'act', 12000, 0.0015, 0.002, 0.0025, 1, false, 0, 'F', 'Action fictive inspirée d’un opérateur télécom coté à Abidjan. Sur la BRVM, on achète en général sans levier ni vente à découvert, et les frais de courtage pèsent.'],
  ['SGBC', 'Société Générale CI', 'act', 24000, 0.0013, 0.002, 0.0025, 1, false, 0, 'F', 'Action fictive de banque. Les banques réagissent aux taux de la BCEAO et aux crédits non remboursés.'],
  ['SNTS', 'Sonatel', 'act', 20500, 0.0014, 0.002, 0.0025, 1, false, 0, 'F', 'Action fictive de télécom, cotée à la BRVM. Le dividende (part du bénéfice versée) attire souvent les acheteurs.'],
  ['SPHC', 'SAPH (caoutchouc)', 'act', 2000, 0.0020, 0.003, 0.0025, 1, false, 0, 'F', 'Action fictive d’un producteur de caoutchouc : elle suit le prix mondial du caoutchouc.'],
  ['SIBC', 'SIB (banque)', 'act', 5800, 0.0018, 0.003, 0.0025, 1, false, 0, 'F', 'Action fictive de banque ivoirienne. Moins d’échanges qu’une grande valeur : le prix saute plus facilement.'],
  ['EURUSD', 'EUR/USD (euro-dollar)', 'fx', 1.085, 0.0004, 0.0002, 0, 20, true, 4, '$', 'La paire de devises la plus échangée au monde. Ton F CFA est lié à l’euro : 655,957 F pour 1 € (parité fixe).'],
  ['USDXOF', 'USD/XOF (dollar en F CFA)', 'fx', 605, 0.0004, 0.0004, 0, 20, true, 2, 'F', 'Combien de F CFA pour 1 dollar. Comme le F CFA est fixé à l’euro, ce prix suit surtout l’euro face au dollar.'],
  ['BTC', 'Bitcoin (BTC/USD)', 'cry', 98000, 0.0035, 0.001, 0.0005, 10, true, 0, '$', 'Crypto très volatile : de gros gains et de grosses pertes en quelques minutes. Risque élevé.'],
  ['ETH', 'Ethereum (ETH/USD)', 'cry', 3600, 0.0042, 0.0012, 0.0005, 10, true, 1, '$', 'Crypto volatile. Les « pump and dump » (hausse artificielle puis chute) sont fréquents sur ce genre d’actif.'],
  ['OR', 'Or (once, en $)', 'mat', 2650, 0.0008, 0.0003, 0, 20, true, 1, '$', 'Valeur refuge : quand le monde a peur, on achète de l’or. Il baisse souvent quand les taux d’intérêt montent.'],
  ['PETROLE', 'Pétrole (baril, en $)', 'mat', 72, 0.0012, 0.0005, 0, 20, true, 2, '$', 'Le prix dépend de la production (OPEP+), de la demande mondiale et des stocks.'],
  ['CACAO', 'Cacao (tonne, en $)', 'mat', 8200, 0.0014, 0.001, 0.0002, 10, true, 0, '$', 'La Côte d’Ivoire est le premier producteur mondial de cacao : la météo et la récolte font bouger ce prix.'],
  ['CAFE', 'Café (livre, en $)', 'mat', 3.2, 0.0012, 0.001, 0.0002, 10, true, 3, '$', 'Matière première agricole : sécheresse ou gel dans un grand pays producteur = prix en hausse.']
].map(function (a) { return { id: a[0], nom: a[1], cat: a[2], p0: a[3], v: a[4], sp: a[5], fr: a[6], lm: a[7], sh: a[8], d: a[9], u: a[10], info: a[11] }; });

/* ---------- État sauvegardé ---------- */
var S = { solde: 100000, depots: 100000, nid: 0, num: '', rech: [], pos: [], hist: [], courbe: [], lecon: 0, lus: {}, quiz: { ok: 0, n: 0 }, prix: {}, cl: [], rlog: [],
  ui: { inst: 'ORAC', tf: 5, vit: 1, groupe: 'tout', m5: true, m20: true, bb: false, rsi: false },
  rob: { strat: 'sma', inst: 'ORAC', risque: 2, lev: 1, tf: 5 } };
try { var sv = JSON.parse(localStorage.getItem('tr-ci') || '{}'); Object.keys(sv).forEach(function (k) { if (sv[k] && typeof sv[k] === 'object' && !Array.isArray(sv[k]) && S[k] && typeof S[k] === 'object') Object.assign(S[k], sv[k]); else S[k] = sv[k]; }); } catch (e) {}
function sauver() { try { Object.keys(M).forEach(function (k) { S.prix[k] = M[k].p; }); localStorage.setItem('tr-ci', JSON.stringify(S)); } catch (e) {} }

/* ---------- Modèle de marché : marche aléatoire avec des phases (hausse, baisse, latéral, agité) ---------- */
var M = {}, T = 0, NH = 3000, pend = [], NEWS = [];
function regime(m) {
  var u = Math.random(), t = u < 0.28 ? 'up' : u < 0.56 ? 'dn' : u < 0.86 ? 'lat' : 'agi', d = 0.12 + Math.random() * 0.15;
  return { type: t, n: 80 + Math.floor(Math.random() * 180), mu: t === 'up' ? d : t === 'dn' ? -d : 0, vol: t === 'agi' ? 1.9 : 1, c: m.p };
}
function pas(m) {
  var I = m.I, g = m.rg;
  if (!g || --g.n <= 0) g = m.rg = regime(m);
  var r = g.mu * I.v + I.v * g.vol * gauss();
  if (g.type === 'lat') r -= 0.02 * Math.log(m.p / g.c);
  if (m.dl > 0) { r += m.dr; m.dl--; }
  m.p *= Math.exp(r);
  m.hist.push(m.p);
  if (m.hist.length > 10000) { m.hist.splice(0, 1000); m.off += 1000; }
}
INST.forEach(function (I) {
  var m = M[I.id] = { I: I, p: I.p0, hist: [], off: 0, rg: null, dr: 0, dl: 0, o: 0 }, i, k;
  for (i = 0; i < NH; i++) pas(m);
  if (S.prix[I.id] > 0) { k = S.prix[I.id] / m.p; for (i = 0; i < m.hist.length; i++) m.hist[i] *= k; m.p = S.prix[I.id]; }
  m.o = m.p; T = m.hist.length;
});

/* Bougies : [ouverture, plus haut, plus bas, clôture, numéro] ; la dernière peut être en cours */
function bougies(m, tf, n) {
  var h = m.hist, off = m.off, res = [], k = h.length - 1, c, lo, hi, mn, j, v;
  while (k >= 0 && res.length < n) {
    c = Math.floor((k + off) / tf); lo = c * tf - off; if (lo < 0) lo = 0;
    hi = -Infinity; mn = Infinity;
    for (j = lo; j <= k; j++) { v = h[j]; if (v > hi) hi = v; if (v < mn) mn = v; }
    res.unshift([h[lo], hi, mn, h[k], c]); k = lo - 1;
  }
  return res;
}
/* Indicateurs (tableaux alignés sur les clôtures, null quand il manque des données) */
function sma(a, n) { var r = [], s = 0, i; for (i = 0; i < a.length; i++) { s += a[i]; if (i >= n) s -= a[i - n]; r.push(i >= n - 1 ? s / n : null); } return r; }
function rsi(a, n) {
  var r = [], g = 0, p = 0, i, d;
  for (i = 0; i < a.length; i++) {
    if (i === 0) { r.push(null); continue; }
    d = a[i] - a[i - 1];
    if (i <= n) { g += Math.max(d, 0); p += Math.max(-d, 0); if (i === n) { g /= n; p /= n; } }
    else { g = (g * (n - 1) + Math.max(d, 0)) / n; p = (p * (n - 1) + Math.max(-d, 0)) / n; }
    r.push(i < n ? null : p === 0 ? 100 : 100 - 100 / (1 + g / p));
  }
  return r;
}
function boll(a, n, k) {
  var mid = sma(a, n), up = [], lo = [], i, j, s, m;
  for (i = 0; i < a.length; i++) {
    if (mid[i] == null) { up.push(null); lo.push(null); continue; }
    s = 0; m = mid[i]; for (j = i - n + 1; j <= i; j++) s += (a[j] - m) * (a[j] - m);
    s = Math.sqrt(s / n); up.push(m + k * s); lo.push(m - k * s);
  }
  return { mid: mid, up: up, lo: lo };
}
function atr(b, n) { var s = 0, c = 0, i; for (i = Math.max(0, b.length - n); i < b.length; i++) { s += b[i][1] - b[i][2]; c++; } return c ? s / c : 0; }
function cour(m, tf) { return m.p * m.I.v * Math.sqrt(tf); }
/* Distance de stop conseillée (en % du prix) : 1,5 × amplitude moyenne des bougies, mais jamais moins de 3 × le coût aller-retour (spread + frais) */
function stopConseille(m, b, tf) { var I = m.I, a = atr(b, 14) || cour(m, tf); return Math.max(0.05, a * 1.5 / m.p * 100, 3 * (I.sp + 2 * I.fr) * 100); }
function cl4(b) { return b.map(function (x) { return x[3]; }); }

/* ---------- Ordres : prix d'achat (ask) et de vente (bid) avec spread ---------- */
function ask(id) { var m = M[id]; return m.p * (1 + m.I.sp / 2); }
function bid(id) { var m = M[id]; return m.p * (1 - m.I.sp / 2); }
function entree(id, dir) { return dir > 0 ? ask(id) : bid(id); }
function sortie(id, dir) { return dir > 0 ? bid(id) : ask(id); }
function brut(p, x) { return p.marge * p.lev * p.dir * (x / p.entry - 1); }
function equite() { var e = S.solde; S.pos.forEach(function (p) { e += p.marge + brut(p, sortie(p.inst, p.dir)); }); return e; }
var R = S.rob; R.on = false; R.cnt = 0; R.eq0 = 0;

function ouvrir(id, dir, marge, lev, sl, tp, src, strat) {
  var I = M[id].I, e = entree(id, dir), fee, p;
  marge = Math.floor(marge); lev = Math.min(lev || 1, I.lm);
  if (S.pos.length >= 8) return { err: 'Maximum 8 positions ouvertes : ferme-en une d’abord.' };
  if (!(marge >= 500)) return { err: 'Mise minimale : 500 F.' };
  if (dir < 0 && !I.sh) return { err: 'Vente à découvert impossible sur ' + I.nom + ' (comme à la BRVM en pratique) : tu peux seulement acheter.' };
  fee = marge * lev * I.fr;
  if (marge + fee > S.solde) return { err: 'Solde insuffisant : il faut ' + Fm(marge + fee) + ' (mise + frais) et il te reste ' + Fm(S.solde) + '. Réduis la mise ou recharge (fictif) avec Wave.' };
  sl = Math.min(sl || 0, 99); tp = tp || 0;
  S.solde -= marge + fee;
  p = { id: ++S.nid, inst: id, dir: dir, marge: marge, lev: lev, entry: e, sl: sl > 0 ? e * (1 - dir * sl / 100) : 0, tp: tp > 0 ? e * (1 + dir * tp / 100) : 0, fee: fee, t: Date.now(), T0: T, src: src || 'toi', st: strat || '' };
  S.pos.push(p); sauver(); renderPos();
  return { p: p };
}
function fermer(p, raison, x) {
  var I = M[p.inst].I, g, fee2, ret, tr, i = S.pos.indexOf(p);
  if (i < 0) return;
  x = x || sortie(p.inst, p.dir); g = brut(p, x); fee2 = p.marge * p.lev * I.fr;
  ret = Math.max(0, p.marge + g - fee2);
  S.solde += ret; S.pos.splice(i, 1);
  tr = { inst: p.inst, dir: p.dir, marge: p.marge, lev: p.lev, e: p.entry, x: x, net: ret - p.marge - p.fee, r: raison, src: p.src, st: p.st, t: Date.now(), d: Date.now() - p.t, fee: p.fee + fee2 };
  S.hist.unshift(tr); if (S.hist.length > 300) S.hist.length = 300;
  coachFerme(tr);
  sauver(); renderPos(); majHist(); majStats();
}
function surveiller() {
  var i, p, x;
  for (i = S.pos.length - 1; i >= 0; i--) {
    p = S.pos[i]; x = sortie(p.inst, p.dir);
    if (brut(p, x) <= -0.9 * p.marge) fermer(p, 'liq', x);
    else if (p.sl && (p.dir > 0 ? x <= p.sl : x >= p.sl)) fermer(p, 'sl', x);
    else if (p.tp && (p.dir > 0 ? x >= p.tp : x <= p.tp)) fermer(p, 'tp', x);
  }
}

/* ---------- Actualités : [marchés touchés, effet, titre, explication, type] ---------- */
var EVT = [
  [['CACAO'], 0.045, 'Mauvaise récolte de cacao annoncée en Côte d’Ivoire (pluies et maladies des cacaoyers).', 'Il y aura moins de cacao à vendre alors que la demande reste la même : l’offre baisse, donc le prix monte.'],
  [['CACAO'], -0.045, 'Récolte record de cacao en Afrique de l’Ouest.', 'Beaucoup de cacao arrive sur le marché : l’offre dépasse la demande, donc le prix baisse.'],
  [['PETROLE'], 0.035, 'L’OPEP+ annonce une baisse de sa production.', 'Moins de pétrole produit, donc plus rare, donc plus cher.'],
  [['PETROLE'], -0.03, 'Les stocks de pétrole augmentent plus que prévu.', 'Trop de pétrole en réserve : la demande paraît faible et le prix baisse.'],
  [['OR'], 0.022, 'Tensions internationales : les investisseurs achètent de l’or.', 'L’or est une « valeur refuge » : quand les gens ont peur, ils l’achètent.'],
  [['OR'], -0.02, 'Les taux d’intérêt américains montent.', 'Un placement qui rapporte des intérêts devient plus attirant que l’or, qui n’en rapporte pas.'],
  [['ORAC'], 0.032, 'Orange CI publie des bénéfices en hausse.', 'Une entreprise plus rentable vaut plus cher : les investisseurs achètent l’action.'],
  [['ORAC'], -0.032, 'Orange CI : panne de réseau et sanction du régulateur.', 'Mauvaise nouvelle pour les profits futurs : des actionnaires vendent.'],
  [['SGBC', 'SIBC'], 0.025, 'La BCEAO relève ses taux directeurs.', 'Les banques peuvent souvent prêter plus cher : leurs profits attendus montent.'],
  [['SGBC', 'SIBC'], -0.025, 'Des crédits non remboursés sont signalés dans le secteur bancaire.', 'Quand des prêts ne sont pas remboursés, les banques perdent de l’argent : leurs actions baissent.'],
  [['SNTS'], 0.028, 'Sonatel annonce un dividende en hausse.', 'Le dividende est une part du bénéfice versée aux actionnaires : plus il est élevé, plus l’action plaît.'],
  [['SPHC'], 0.03, 'Le prix mondial du caoutchouc remonte.', 'SAPH vend du caoutchouc : s’il se vend plus cher, ses profits montent.'],
  [['SPHC'], -0.03, 'La demande mondiale de pneus ralentit.', 'Moins de pneus fabriqués, moins de caoutchouc acheté : prix et profits baissent.'],
  [['EURUSD'], 0.007, 'L’inflation et la croissance en zone euro sont meilleures que prévu.', 'Une économie qui va bien attire les investisseurs : l’euro monte face au dollar.'],
  [['EURUSD'], -0.007, 'La Banque centrale européenne baisse ses taux.', 'Des taux plus bas rendent l’euro moins attirant : il baisse face au dollar.'],
  [['USDXOF'], 0.008, 'Le dollar se renforce dans le monde.', 'Il faut plus de F CFA pour acheter 1 dollar. Ton F CFA est fixé à l’euro (655,957 F pour 1 €), donc il suit l’euro face au dollar.'],
  [['BTC'], 0.05, 'Une grande entreprise annonce qu’elle achète du bitcoin.', 'Une grosse demande soudaine pousse le prix vers le haut.'],
  [['BTC'], -0.06, 'Un grand pays annonce des restrictions sur les cryptos.', 'La peur de règles plus dures fait vendre en masse.'],
  [['ETH'], 0.06, 'Rumeur WhatsApp : « ça va faire x3 aujourd’hui, achète vite ! »', 'Attention : c’est le début possible d’un « pump and dump ». Des gens font monter le prix, attirent des débutants, puis vendent au sommet.', 'pump'],
  [['CAFE'], 0.03, 'Sécheresse dans une grande zone de culture du café.', 'La récolte sera plus petite : le café devient plus rare et plus cher.'],
  [['CAFE'], -0.025, 'La production mondiale de café augmente.', 'Plus d’offre que de demande : le prix baisse.']
];
var prochain = T + 50;
function evenement() {
  var e = alea(EVT), id = alea(e[0]), m = M[id], imp = e[1] * (0.7 + Math.random() * 0.5), touche;
  m.p *= 1 + imp; m.hist[m.hist.length - 1] = m.p; m.dr = imp * 0.3 / 20; m.dl = 20;
  if (e[4] === 'pump') pend.push({ t: T + 30, id: id });
  NEWS.unshift({ t: Date.now(), id: id, txt: e[2], why: e[3], imp: imp }); NEWS.length = Math.min(NEWS.length, 8);
  touche = S.pos.some(function (p) { return p.inst === id; });
  if (touche) coach('📰 ' + m.I.nom + ' : ' + e[2] + ' Effet immédiat : ' + pc(imp) + '. Tu as une position sur ce marché : vérifie ton stop-loss.');
  renderNews();
}
function dump(q) {
  var m = M[q.id], imp = -0.075;
  m.p *= 1 + imp; m.hist[m.hist.length - 1] = m.p;
  NEWS.unshift({ t: Date.now(), id: q.id, txt: 'Le « pump » retombe : les premiers acheteurs vendent au sommet.', why: 'Voilà le « dump ». Celui qui a acheté tard à cause de la rumeur perd, celui qui a lancé la rumeur encaisse.', imp: imp });
  NEWS.length = Math.min(NEWS.length, 8);
  if (S.pos.some(function (p) { return p.inst === q.id; })) coach('📉 ' + m.I.nom + ' retombe après la rumeur (' + pc(imp) + '). Un stop-loss t’aurait protégé.');
  renderNews();
}

/* ---------- Coach en direct ---------- */
var TIPS = ['Avant chaque trade, écris où tu sors si tu as tort (stop-loss) et où tu sors si tu as raison (objectif).', 'Risque 1 à 2 % de ton capital par trade, pas plus.', 'Le spread et les frais s’appliquent à chaque trade : trader moins souvent coûte moins cher.', 'Un bon trade n’est pas un trade gagnant : c’est un trade qui respecte ton plan.', 'Après deux pertes de suite, fais une pause. Le trading de revanche vide les comptes.', 'Teste le robot Hasard : si ta stratégie ne le bat pas après 30 trades, elle ne vaut rien.', 'Le levier n’augmente pas tes chances de gagner : il augmente seulement la taille de tes gains ET de tes pertes.', 'Change la durée des bougies : sur une durée longue, il y a moins de bruit.', 'Une actualité fait bouger le prix tout de suite : ceux qui arrivent après achètent déjà plus cher.', 'Écris pourquoi tu entres dans un trade. Si tu ne sais pas pourquoi, n’entre pas.', 'Si tu perds 50 %, il faut gagner 100 % pour revenir : protège d’abord ton capital.', 'Aucune stratégie ne gagne à coup sûr. Méfie-toi de toute promesse de gain garanti.'];
function coach(msg) {
  window.dispatchEvent(new CustomEvent('trader-coach', { detail: msg }));
  S.cl.unshift({ t: Date.now(), m: msg }); if (S.cl.length > 6) S.cl.length = 6;
  majCoach();
}
function coachOuvre(p) {
  var I = M[p.inst].I, r = p.sl ? Math.abs(p.entry - p.sl) / p.entry * p.marge * p.lev : 0, eq = equite(), a = [], last = S.hist[0], now = Date.now(), nb;
  a.push('Tu as ' + (p.dir > 0 ? 'acheté' : 'vendu à découvert') + ' ' + I.nom + ' : tu gagnes si le prix ' + (p.dir > 0 ? 'monte' : 'baisse') + '.');
  a.push('Coût d’entrée : ' + Fm(p.fee) + ' de frais + spread de ' + (I.sp * 100).toFixed(2).replace('.', ',') + ' %. Tu démarres un peu en négatif : c’est normal.');
  if (!p.sl) a.push('⚠️ Pas de stop-loss : décide tout de suite où tu sors si tu as tort.');
  else a.push('Ta perte maximale visée est d’environ ' + Fm(r) + ' (' + n1(r / eq * 100) + ' % de ton capital)' + (r / eq > 0.05 ? ' : c’est trop. Vise 1 à 2 %.' : ' : raisonnable.'));
  if (p.lev >= 10) a.push('⚠️ Levier ×' + p.lev + ' : un mouvement de ' + n1(90 / p.lev) + ' % contre toi suffit pour te liquider.');
  if (last && last.src === 'toi' && last.net < 0 && now - last.t < 30000 && p.marge > last.marge * 1.3) a.push('🚨 Tu viens de perdre et tu augmentes la mise : c’est le trading de revanche. Respire, reviens à ta mise normale.');
  nb = S.hist.filter(function (h) { return h.src === 'toi' && now - (h.t - h.d) < 120000; }).length + S.pos.filter(function (q) { return q.src === 'toi' && now - q.t < 120000; }).length;
  if (nb >= 5) a.push('⚠️ ' + nb + ' trades en 2 minutes : tu paies les frais à chaque fois. Moins de trades, mieux choisis.');
  coach(a.join(' '));
}
function coachFerme(tr) {
  var I = M[tr.inst].I, a = [], m = tr.net;
  if (tr.src === 'rob') { rlog('Position ' + I.nom + ' fermée (' + { sl: 'stop-loss', tp: 'objectif', liq: 'liquidation', rob: 'signal inverse' }[tr.r] + ') : ' + FS(m) + '.'); return; }
  if (tr.r === 'sl') a.push('Ton stop-loss s’est déclenché : ' + FS(m) + '. La perte est limitée comme prévu : c’est exactement son rôle. Une perte contrôlée fait partie du métier.');
  else if (tr.r === 'tp') a.push('🎯 Objectif atteint : ' + FS(m) + ' (frais inclus). Tu as suivi ton plan.');
  else if (tr.r === 'liq') a.push('💥 Liquidation : ta marge a fondu (' + FS(m) + '). Avec le levier ×' + tr.lev + ', ' + n1(90 / tr.lev) + ' % contre toi suffisent. Baisse le levier et pose toujours un stop.');
  else {
    a.push('Trade fermé à la main : ' + FS(m) + ' après ' + Math.max(1, Math.round(tr.d / 1000)) + ' s, dont ' + Fm(tr.fee) + ' de frais.');
    if (tr.d < 20000 && m < 0) a.push('Un trade très court coûte surtout du spread et des frais.');
    if (m < 0 && tr.lev >= 5) a.push('Le levier ×' + tr.lev + ' amplifie les pertes.');
    if (m > 0) a.push('Bien. Note pourquoi tu es entré : un gain sans raison claire n’est pas reproductible.');
  }
  coach(a.join(' '));
}

/* ---------- Robot ---------- */
var STRAT = {
  sma: ['Croisement de moyennes (5 et 20)', 'Achète quand la moyenne rapide passe au-dessus de la lente, vend à découvert quand elle passe dessous. Bonne en tendance, mauvaise en marché latéral (faux signaux).'],
  rsi: ['RSI : survente et surachat', 'Achète quand le RSI passe sous 30 (le prix a trop baissé), vend quand il dépasse 70. Bonne en marché latéral, dangereuse en forte tendance.'],
  boll: ['Rebond sur les bandes de Bollinger', 'Achète quand le prix sort sous la bande basse, vend quand il sort au-dessus de la bande haute, et sort au milieu. Rebonds en marché calme, pertes en forte tendance.'],
  cass: ['Cassure des 20 dernières bougies', 'Achète quand le prix dépasse le plus haut des 20 dernières bougies, vend quand il passe sous le plus bas. Suit les départs de tendance, mais subit de fausses cassures.'],
  haz: ['🎲 Hasard (point de comparaison)', 'Achète ou vend au hasard. Sert de témoin : une stratégie qui ne bat pas le hasard n’a aucun intérêt.']
};
function rlog(msg) {
  if (S.rlog.length && S.rlog[0].m === msg) return;
  S.rlog.unshift({ t: Date.now(), m: msg }); if (S.rlog.length > 30) S.rlog.length = 30;
  majRobot();
}
function signal(st, b, c, pos) {
  var n = c.length - 1, s = { open: 0, exit: false, why: '' }, f, l, up, dn, r, bb, hh, ll, i, m10;
  if (st === 'sma') {
    f = sma(c, 5); l = sma(c, 20); up = f[n - 1] <= l[n - 1] && f[n] > l[n]; dn = f[n - 1] >= l[n - 1] && f[n] < l[n];
    if (pos) { if ((pos.dir > 0 && dn) || (pos.dir < 0 && up)) { s.exit = true; s.why = 'la moyenne rapide a recroisé la lente dans l’autre sens : la tendance semble finie.'; } }
    else if (up) { s.open = 1; s.why = 'la moyenne rapide (5) vient de passer au-dessus de la lente (20) : début possible de hausse.'; }
    else if (dn) { s.open = -1; s.why = 'la moyenne rapide (5) vient de passer sous la lente (20) : début possible de baisse.'; }
  } else if (st === 'rsi') {
    r = rsi(c, 14)[n];
    if (pos) { if ((pos.dir > 0 && r >= 50) || (pos.dir < 0 && r <= 50)) { s.exit = true; s.why = 'le RSI est revenu vers 50 (' + Math.round(r) + ') : le rebond attendu a eu lieu.'; } }
    else if (r < 30) { s.open = 1; s.why = 'RSI à ' + Math.round(r) + ' (sous 30) : le prix a beaucoup baissé, un rebond est possible.'; }
    else if (r > 70) { s.open = -1; s.why = 'RSI à ' + Math.round(r) + ' (au-dessus de 70) : le prix a beaucoup monté, un recul est possible.'; }
  } else if (st === 'boll') {
    bb = boll(c, 20, 2);
    if (pos) { if ((pos.dir > 0 && c[n] >= bb.mid[n]) || (pos.dir < 0 && c[n] <= bb.mid[n])) { s.exit = true; s.why = 'le prix est revenu au milieu des bandes : objectif du rebond atteint.'; } }
    else if (c[n] < bb.lo[n]) { s.open = 1; s.why = 'le prix est sorti sous la bande basse de Bollinger : rebond possible vers le milieu.'; }
    else if (c[n] > bb.up[n]) { s.open = -1; s.why = 'le prix est sorti au-dessus de la bande haute : retour possible vers le milieu.'; }
  } else if (st === 'cass') {
    hh = -Infinity; ll = Infinity; for (i = n - 20; i < n; i++) { hh = Math.max(hh, b[i][1]); ll = Math.min(ll, b[i][2]); }
    m10 = sma(c, 10)[n];
    if (pos) { if ((pos.dir > 0 && c[n] < m10) || (pos.dir < 0 && c[n] > m10)) { s.exit = true; s.why = 'le prix est repassé de l’autre côté de la moyenne de 10 : l’élan s’essouffle.'; } }
    else if (c[n] > hh) { s.open = 1; s.why = 'le prix dépasse le plus haut des 20 dernières bougies : cassure haussière possible.'; }
    else if (c[n] < ll) { s.open = -1; s.why = 'le prix passe sous le plus bas des 20 dernières bougies : cassure baissière possible.'; }
  } else {
    R.cnt++;
    if (pos) { if (T - pos.T0 >= 3 * R.tf) { s.exit = true; s.why = 'le hasard décide de sortir après 3 bougies.'; } }
    else if (R.cnt % 3 === 0) { s.open = Math.random() < 0.5 ? 1 : -1; s.why = 'tirage au sort : ' + (s.open > 0 ? 'pile' : 'face') + '.'; }
  }
  return s;
}
function robot() {
  var m = M[R.inst], I = m.I, b = bougies(m, R.tf, 140), c = cl4(b), pos = null, sig, slp, tpp, lev, marge, r;
  if (c.length < 30) return;
  S.pos.forEach(function (p) { if (p.src === 'rob' && p.inst === R.inst) pos = p; });
  if (equite() < R.eq0 * 0.8) { R.on = false; rlog('🛑 Disjoncteur : le capital a perdu 20 % depuis l’activation. Je m’arrête, comme un gestionnaire prudent.'); majRobot(); return; }
  sig = signal(R.strat, b, c, pos);
  if (pos) { if (sig.exit) { rlog('Je ferme ' + I.nom + ' : ' + sig.why); fermer(pos, 'rob'); } return; }
  if (!sig.open) return;
  if (sig.open < 0 && !I.sh) { rlog('Signal de vente ignoré : pas de vente à découvert sur ' + I.nom + ' (seulement acheter).'); return; }
  slp = Math.min(stopConseille(m, b, R.tf), 60); tpp = slp * 2;
  lev = Math.min(R.lev, I.lm);
  marge = Math.floor(Math.min(equite() * R.risque / 100 / (slp / 100) / lev, S.solde * 0.3));
  if (marge < 500) { rlog('Mise calculée trop petite (' + Fm(marge) + ') : je passe mon tour.'); return; }
  r = ouvrir(R.inst, sig.open, marge, lev, slp, tpp, 'rob', R.strat);
  if (r.err) rlog('Ordre refusé : ' + r.err);
  else rlog('Je ' + (sig.open > 0 ? 'ACHÈTE' : 'VENDS') + ' ' + I.nom + ' : ' + sig.why + ' Mise ' + Fm(marge) + ' ×' + lev + ', stop à ' + n1(slp) + ' %, objectif à ' + n1(tpp) + ' % (ratio 1:2). Risque ≈ ' + Fm(marge * lev * slp / 100) + '.');
}

/* ---------- Boucle : un pas par seconde et par niveau de vitesse ---------- */
function etape() {
  var k, i, q;
  T++;
  for (k in M) pas(M[k]);
  if (T >= prochain) { evenement(); prochain = T + 70 + Math.floor(Math.random() * 90); }
  for (i = pend.length - 1; i >= 0; i--) if (T >= pend[i].t) { q = pend[i]; pend.splice(i, 1); dump(q); }
  surveiller();
  if (R.on && T % R.tf === 0) robot();
}

/* ---------- École : leçons, quiz, glossaire ---------- */
var LECONS = [
  ['1. Qu’est-ce que le trading ?', 'Débutant', 'Trader, c’est acheter un produit (action, devise, bitcoin, or, cacao…) en espérant le revendre plus cher, ou le vendre en espérant le racheter moins cher.\nCe n’est pas un salaire : les chiffres que les courtiers européens doivent afficher montrent que souvent 7 à 8 particuliers sur 10 perdent de l’argent en CFD. Ici tu t’entraînes avec de l’argent fictif, autant que tu veux.\n🎯 À faire : regarde le graphique une minute sans rien faire. Le prix monte et descend sans prévenir.'],
  ['2. Acheter (long) et vendre (short)', 'Débutant', 'Acheter (position « long ») : tu gagnes si le prix MONTE. Vendre à découvert (« short ») : tu gagnes si le prix BAISSE.\nExemple : tu achètes à 10 000 F et ça monte à 10 500 F : +5 %. Tu vends à 10 000 F et ça descend à 9 500 F : +5 %. Si le prix va dans l’autre sens, tu perds.\nSur les actions de la BRVM, on achète en général seulement (long) ; le short existe surtout sur forex, crypto et matières, via des courtiers en ligne.\n🎯 À faire : achète 1 000 F d’Orange CI, regarde le gain ou la perte bouger, puis ferme.'],
  ['3. Lire une bougie', 'Débutant', 'Une bougie résume une période : le corps va de l’ouverture à la clôture, les mèches montrent le plus haut et le plus bas.\nVerte : le prix a fini plus haut qu’il n’a commencé. Rouge : plus bas. Une longue mèche haute dit : « les acheteurs ont essayé, les vendeurs ont repoussé ».\nChange la durée des bougies (5 s, 15 s, 1 min) : plus elle est longue, moins il y a de bruit.\n🎯 À faire : trouve 3 bougies vertes, 3 rouges et une grande mèche.'],
  ['4. Le spread et les frais', 'Débutant', 'Tu achètes un peu plus cher (prix « ask ») que tu ne revends (prix « bid ») : cet écart est le spread. Certains marchés ajoutent des frais de courtage.\nDès l’ouverture tu es légèrement en perte : le prix doit bouger assez pour couvrir ces coûts. Plus tu trades souvent, plus tu paies. C’est pourquoi trader 50 fois par jour ruine beaucoup de débutants.\n🎯 À faire : ouvre un trade et ferme-le tout de suite : regarde ce que ça coûte.'],
  ['5. Stop-loss et take-profit', 'Débutant', 'Le stop-loss ferme ton trade si la perte atteint un niveau choisi AVANT. Le take-profit le ferme quand le gain voulu est atteint. Le stop te protège de toi-même (espoir, panique).\nAttention : lors d’un gros saut de prix (annonce), le stop peut s’exécuter à un prix pire : c’est le glissement (slippage).\nRègle d’or : ne jamais ouvrir un trade sans savoir où tu sors si tu as tort.\n🎯 À faire : ouvre un trade avec stop et objectif, et laisse-les agir.'],
  ['6. Gérer le risque : la règle des 1 à 2 %', 'Intermédiaire', 'Avant chaque trade, décide combien tu acceptes de perdre : 1 à 2 % de ton capital. Avec 100 000 F, c’est 1 000 à 2 000 F.\nLa perte au stop = mise × levier × distance du stop. L’aperçu de l’ordre la calcule pour toi.\nAvec 1 % par trade, il faut 100 pertes de suite pour tout perdre ; avec 20 % par trade, 5 pertes suffisent. Et si tu perds 50 %, il faut gagner 100 % pour revenir au départ.\n🎯 À faire : fais 5 trades avec un risque de 1 % chacun.'],
  ['7. Le ratio gain / risque', 'Intermédiaire', 'Si tu risques 1 000 F pour viser 2 000 F, ton ratio est 1:2. Avec 1:2, tu peux perdre 6 trades sur 10 et rester gagnant (4 × 2 000 − 6 × 1 000 = +2 000 F, avant frais).\nAvec 1:0,5 (risquer 1 000 pour gagner 500), il faut gagner 2 trades sur 3 juste pour être à zéro.\nLe taux de réussite seul ne dit rien : l’espérance compte (gain moyen × taux − perte moyenne × (1 − taux)). La carte « Statistiques » la calcule.\n🎯 À faire : vise toujours au moins 1:2.'],
  ['8. Le levier et la marge', 'Intermédiaire', 'Avec un levier ×10, 1 000 F de marge te donnent une position de 10 000 F : +1 % du prix = +10 % sur ta marge… mais −1 % aussi.\nÀ ×10, une baisse de 9 à 10 % efface la marge : le courtier ferme ta position (liquidation). Le levier n’augmente pas tes chances de gagner, seulement la taille des gains ET des pertes.\nLes débutants qui prennent le levier maximum sont ceux qui perdent le plus vite. Pour apprendre : ×1 à ×3.\n🎯 À faire : compare le même trade en ×1 et en ×10.'],
  ['9. Tendance, support et résistance', 'Intermédiaire', 'Tendance haussière : sommets et creux de plus en plus hauts. Baissière : de plus en plus bas. Latérale : le prix rebondit entre un plancher (support) et un plafond (résistance).\nUn support est un niveau où des acheteurs sont déjà intervenus ; une résistance, un niveau où des vendeurs ont arrêté la hausse. Quand un niveau cède (cassure), il change souvent de rôle.\n« La tendance est ton amie » : suivre le courant est plus facile que le combattre. Mais personne ne sait combien de temps elle dure.\n🎯 À faire : trace dans ta tête un support et une résistance sur le graphique.'],
  ['10. Les moyennes mobiles', 'Intermédiaire', 'Une moyenne mobile lisse le prix : MM 5 = moyenne des 5 dernières clôtures, MM 20 = des 20 dernières.\nQuand la rapide (5) passe au-dessus de la lente (20), certains y voient un début de hausse ; dans l’autre sens, un début de baisse. En tendance ça marche ; en marché latéral ça donne beaucoup de faux signaux.\nLes moyennes sont en retard par nature : elles résument le passé. Le robot « Croisement de moyennes » les utilise.\n🎯 À faire : active-les et repère un croisement.'],
  ['11. Le RSI : surachat et survente', 'Intermédiaire', 'Le RSI (de 0 à 100) compare la force des dernières hausses à celle des baisses. Au-dessus de 70 : « surachat » (beaucoup monté). Sous 30 : « survente » (beaucoup baissé).\nCe n’est PAS un signal automatique : dans une forte tendance, le RSI peut rester à 80 très longtemps. Il sert surtout en marché latéral.\nCombine-le avec la tendance et un stop-loss.\n🎯 À faire : coche « RSI » et observe-le avant un retournement.'],
  ['12. Les bandes de Bollinger', 'Avancé', 'Deux bandes entourent la moyenne de 20, à 2 écarts-types. Le prix reste entre les bandes la plupart du temps.\nQuand les bandes se resserrent, le marché est calme : un gros mouvement peut suivre. Un prix qui touche la bande basse peut rebondir (marché latéral) ou continuer à descendre en « marchant » sur la bande (forte tendance baissière).\n🎯 À faire : active « Bollinger » et compare un marché calme et un marché agité.'],
  ['13. Psychologie : peur, cupidité, revanche', 'Avancé', 'Trois pièges : (1) la peur de rater (FOMO) : acheter après une forte hausse parce que « tout le monde en parle » ; (2) la cupidité : retirer ton objectif pour « gagner plus » ; (3) le trading de revanche : après une perte, doubler la mise pour « se refaire ». C’est comme ça qu’on vide un compte.\nRemèdes : plan écrit, risque fixe, pause après 2 pertes, journal de trades. Le coach signale ces comportements.\n🎯 À faire : après une perte, attends 1 minute avant de rouvrir.'],
  ['14. Fausses promesses et arnaques', 'Avancé', 'En Côte d’Ivoire comme ailleurs, de faux « traders » sur WhatsApp, Facebook ou TikTok promettent « 30 % par semaine garanti », demandent un dépôt par Wave ou Orange Money, puis bloquent les retraits ou disparaissent.\nAucun rendement n’est garanti. Signaux d’alerte : gain garanti, pression pour déposer vite, « coach » qui gère ton compte, retrait impossible sans nouveau dépôt, courtier introuvable.\nAvant de déposer un franc, vérifie que l’intermédiaire est agréé (AMF-UMOA, le régulateur du marché financier de l’UEMOA, ou le régulateur de son pays). Ne donne jamais ton code secret Wave.\n🎯 À faire : fais le quiz sur ce sujet.'],
  ['15. Investir pour de vrai à la BRVM', 'Avancé', 'La BRVM (Bourse Régionale des Valeurs Mobilières) est basée à Abidjan et commune aux pays de l’UEMOA. Pour acheter une vraie action, on passe par une SGI (société de gestion et d’intermédiation) agréée : on ouvre un compte-titres, on dépose des fonds, on donne un ordre.\nIl y a des frais de courtage, et il y a moins d’échanges que sur les grandes places : revendre vite peut être difficile.\nCe simulateur n’est pas relié à la BRVM et ses cours sont fictifs. Renseigne-toi auprès d’une SGI agréée sur les frais, la fiscalité et les montants minimums.\n🎯 À faire : liste 3 questions à poser à une SGI.'],
  ['16. Ton plan de trading et ton journal', 'Expert', 'Un plan répond à : quel marché ? quelle stratégie (entrée, sortie, stop) ? quel risque par trade (1 %) ? combien de trades maximum par jour ? quand je m’arrête ?\nNote chaque trade : raison, résultat, émotion. Après 50 trades, regarde tes statistiques : taux de réussite, espérance, pire série de pertes (drawdown).\nSi ta stratégie ne bat pas le robot Hasard après 50 trades, ne la passe pas en argent réel.\n🎯 À faire : écris ton plan en 5 lignes, puis respecte-le 20 trades.'],
  ['17. Avant l’argent réel', 'Expert', 'Même avec de bons résultats ici, le vrai marché est plus dur : émotions réelles, glissement des prix, pannes de réseau, coupures de courant. Les cours de ce simulateur sont générés au hasard : une stratégie qui gagne ici peut perdre sur un vrai marché.\nCommence avec une somme que tu peux perdre sans conséquence, jamais l’argent du loyer, de la scolarité ou d’un emprunt. Passe d’abord du temps sur un compte démo d’un courtier régulé, puis tout petit montant.\nAucune stratégie ne garantit un gain, y compris celles de ce simulateur.\n🎯 À faire : fixe par écrit la somme maximale que tu peux perdre.']
];
var QUIZ = [
  ['Tu ouvres un ACHAT (long). Tu gagnes si…', ['le prix monte', 'le prix baisse', 'le spread augmente'], 0, 'Un achat est un pari sur la hausse. La vente à découvert est le pari inverse.'],
  ['À quoi sert un stop-loss ?', ['À garantir un gain', 'À fermer le trade si la perte atteint un niveau choisi', 'À doubler la mise'], 1, 'Il limite la perte. Ce n’est pas une garantie de prix : un gros saut peut le faire exécuter plus loin.'],
  ['Avec 200 000 F de capital et la règle des 1 %, tu risques au maximum…', ['2 000 F par trade', '20 000 F par trade', '100 000 F par trade'], 0, '1 % de 200 000 F = 2 000 F.'],
  ['Levier ×10 : le prix baisse de 5 % contre toi. Ta marge perd environ…', ['5 %', '10 %', '50 %'], 2, '5 % × 10 = 50 % de ta marge. Le levier amplifie aussi les pertes.'],
  ['Un RSI à 85 signifie forcément que le prix va baisser.', ['Vrai', 'Faux'], 1, 'Surachat ne veut pas dire retournement : en forte tendance le RSI reste haut longtemps.'],
  ['Ratio gain/risque de 1:2, tu gagnes 4 trades sur 10 (hors frais). Résultat ?', ['Perdant', 'À zéro', 'Gagnant'], 2, '4 × 2 − 6 × 1 = +2 unités de risque : gagnant, avant frais.'],
  ['Après deux pertes, tu veux doubler la mise pour te refaire. C’est…', ['Une bonne stratégie', 'Du trading de revanche, très dangereux', 'Obligatoire pour gagner'], 1, 'Doubler après une perte est la façon la plus rapide de vider un compte.'],
  ['Un « coach » WhatsApp promet 30 % par semaine garanti pour un dépôt Wave. Tu…', ['Déposes vite avant la fin de l’offre', 'Fuis : aucun gain n’est garanti', 'Déposes un petit montant pour tester'], 1, 'Gain garanti et pression pour déposer sont les signes classiques d’une arnaque.'],
  ['Pourquoi le cacao intéresse-t-il particulièrement la Côte d’Ivoire ?', ['C’est le premier producteur mondial', 'Elle n’en produit pas', 'Il fixe le prix du pétrole'], 0, 'La récolte ivoirienne pèse lourd sur le prix mondial.'],
  ['Le spread, c’est…', ['L’écart entre prix d’achat et prix de vente', 'Un impôt de l’État', 'Le nom d’un robot'], 0, 'Tu achètes au prix « ask » et tu revends au prix « bid » : l’écart est un coût.'],
  ['La moyenne mobile 5 passe sous la moyenne 20. Beaucoup y voient…', ['Un début de baisse possible', 'Une hausse garantie', 'Un bug'], 0, 'C’est un signal de tendance, jamais une garantie.'],
  ['À quoi sert le robot Hasard ?', ['À gagner de l’argent', 'De point de comparaison : une stratégie doit le battre', 'À tricher'], 1, 'Si une stratégie ne bat pas le hasard, elle n’apporte rien.'],
  ['Tu perds 50 % de ton capital. Quelle hausse faut-il pour revenir au départ ?', ['50 %', '100 %', '25 %'], 1, '50 000 F → 100 000 F demande de doubler : +100 %.']
];
var GLOSS = [
  ['Long / Short', 'Long : acheter en espérant la hausse. Short : vendre à découvert en espérant la baisse.'],
  ['Bid / Ask', 'Bid : prix auquel tu revends. Ask : prix auquel tu achètes. Ask est un peu plus haut.'],
  ['Spread', 'Écart entre ask et bid. C’est un coût à chaque trade.'],
  ['Marge', 'La somme que tu immobilises pour ouvrir une position.'],
  ['Levier', 'Multiplicateur de la taille de ta position par rapport à ta marge.'],
  ['Liquidation', 'Fermeture forcée quand la perte dépasse presque toute la marge.'],
  ['Stop-loss', 'Ordre qui ferme le trade quand la perte atteint un niveau choisi.'],
  ['Take-profit', 'Ordre qui ferme le trade quand le gain voulu est atteint.'],
  ['Glissement (slippage)', 'Exécution à un prix moins bon que prévu, souvent lors d’un gros saut de prix.'],
  ['Volatilité', 'Intensité des mouvements du prix. Plus elle est forte, plus les gains et les pertes sont rapides.'],
  ['Liquidité', 'Facilité à acheter ou revendre vite sans faire bouger le prix.'],
  ['Bougie', 'Résumé d’une période : ouverture, plus haut, plus bas, clôture.'],
  ['Support / Résistance', 'Plancher et plafond où le prix a déjà rebondi ou buté.'],
  ['Moyenne mobile (MM)', 'Moyenne des N dernières clôtures. Elle lisse le prix et arrive toujours en retard.'],
  ['RSI', 'Indicateur de 0 à 100 de la force récente du prix. Sous 30 : survente. Au-dessus de 70 : surachat.'],
  ['Bandes de Bollinger', 'Deux bandes autour de la moyenne de 20 qui montrent si le prix est inhabituellement haut ou bas.'],
  ['Ratio gain/risque', 'Gain visé divisé par la perte acceptée. 1:2 = viser le double de ce que tu risques.'],
  ['Espérance', 'Résultat moyen attendu par trade. Positive = stratégie gagnante sur la durée.'],
  ['Drawdown', 'Baisse maximale du capital depuis son plus haut. Mesure la douleur de la stratégie.'],
  ['FOMO', 'Peur de rater un mouvement : pousse à acheter trop tard et trop cher.'],
  ['Pump and dump', 'Hausse artificielle par rumeurs, puis vente massive au sommet. Les derniers acheteurs perdent.'],
  ['BRVM', 'Bourse Régionale des Valeurs Mobilières : la Bourse de l’UEMOA, basée à Abidjan.'],
  ['SGI', 'Société de gestion et d’intermédiation : l’intermédiaire agréé qui passe tes ordres à la BRVM.'],
  ['Ordre limite', 'Ordre qui s’exécute seulement à un prix choisi (non simulé ici : les ordres sont au prix du marché).']
];

/* ================= INTERFACE ================= */
function bouton(nom, fn, c) { var b = el('button', nom, c); b.type = 'button'; b.onclick = fn; return b; }
function sel(opts, val, fn) {
  var s = el('select'); opts.forEach(function (o) { var e = el('option', o[1]); e.value = o[0]; s.appendChild(e); });
  s.value = String(val); s.onchange = fn; return s;
}
function nbLus() { return Object.keys(S.lus).length; }
function rang() {
  var l = nbLus(), q = S.quiz;
  if (l >= LECONS.length && q.n >= 10 && q.ok / q.n >= 0.8 && S.hist.length >= 30) return '🏆 Expert du simulateur';
  return l >= 12 ? 'Avancé' : l >= 7 ? 'Confirmé' : l >= 3 ? 'Débutant' : 'Apprenti';
}

/* --- 1. En-tête --- */
var hSolde = el('div', null, 'gros'), hEq = el('div'), hRang = el('div'), hBarI = el('i'), hBar = mettre(el('div', null, 'barre'), hBarI);
carte(el('h3', '📈 Trader CI : simulateur d’entraînement'), hSolde, hEq, hRang, hBar,
  el('div', '🔒 Argent 100 % fictif, cours simulés : aucun vrai marché, aucun lien avec Wave, la BRVM ou un courtier. Le marché ne tourne que pendant que cet onglet est ouvert. Le simulateur te forme ; il ne promet aucun gain.', 'note'));
function majHeader() {
  var e = equite(), r = e - S.depots;
  txt(hSolde, '💰 Disponible : ' + Fm(S.solde));
  txt(hEq, '📊 Valeur totale : ' + Fm(e) + ' · Résultat : ' + FS(r)); cls(hEq, r >= 0 ? 'up' : 'dn');
  txt(hRang, '🏅 ' + rang() + ' · Leçons ' + nbLus() + '/' + LECONS.length + ' · Quiz ' + S.quiz.ok + '/' + S.quiz.n);
  hBarI.style.width = Math.round(100 * nbLus() / LECONS.length) + '%';
}

/* --- 2. Leçon --- */
var lTitre = el('h3'), lNiv = el('div', null, 'dim'), lTexte = el('div', null, 'txt');
function lecon(d) {
  var L; S.lecon = Math.max(0, Math.min(LECONS.length - 1, S.lecon + d)); L = LECONS[S.lecon];
  txt(lTitre, '🎓 Leçon ' + L[0]); txt(lNiv, 'Niveau : ' + L[1] + (S.lus[S.lecon] ? ' · ✅ lue' : '')); txt(lTexte, L[2]); sauver();
}
carte(lTitre, lNiv, lTexte, bouton('◀ Leçon', function () { lecon(-1); }), bouton('Leçon ▶', function () { lecon(1); }),
  bouton('✅ J’ai compris', function () { S.lus[S.lecon] = 1; lecon(S.lecon < LECONS.length - 1 ? 1 : 0); majHeader(); }, 'on'));

/* --- 3. Recharge Wave (simulation) --- */
var wNum = el('input'), wMont = el('input'), wMsg = el('div', null, 'txt'), wListe = el('div', null, 'dim'), wBusy = false;
wNum.type = 'tel'; wNum.placeholder = 'Numéro Wave (ex. 07 01 02 03 04)'; wNum.value = S.num || '';
wMont.type = 'number'; wMont.value = 10000; wMont.step = 1000;
function majWave() { txt(wListe, S.rech.length ? S.rech.slice(0, 5).map(function (r) { return FS(r.m) + ' · ' + r.n + ' · ' + hms(r.t); }).join('\n') : ''); }
function wave(sens) {
  var m = Math.floor(num(wMont.value)), n = wNum.value.replace(/[\s.\-]/g, '').replace(/^\+?225/, '');
  if (wBusy) return;
  if (!/^(01|05|07)\d{8}$/.test(n)) { txt(wMsg, 'Numéro invalide : 10 chiffres qui commencent par 01, 05 ou 07 (ex. 07 01 02 03 04).'); return; }
  if (m < 1000 || m > 500000) { txt(wMsg, 'Montant : entre 1 000 F et 500 000 F par opération.'); return; }
  if (sens > 0 && S.solde + m > 10000000) { txt(wMsg, 'Plafond du simulateur : 10 000 000 F de solde.'); return; }
  if (sens < 0 && m > S.solde) { txt(wMsg, 'Retrait impossible : il te reste ' + Fm(S.solde) + ' de disponible (les positions ouvertes immobilisent de la marge).'); return; }
  S.num = wNum.value; wBusy = true; txt(wMsg, '📲 Ouverture de Wave…');
  setTimeout(function () {
    txt(wMsg, '🔐 Confirme ' + (sens > 0 ? 'le dépôt' : 'le retrait') + ' de ' + Fm(m) + ' dans Wave. (Simulation : aucun code demandé. Dans la vraie vie, ne tape jamais ton code secret Wave ailleurs que dans l’app Wave officielle.)');
    setTimeout(function () {
      var perte = (equite() - S.depots) / S.depots;
      S.solde += sens * m; S.depots += sens * m; S.rech.unshift({ t: Date.now(), m: sens * m, n: n.slice(0, 2) + '******' + n.slice(-2) }); if (S.rech.length > 10) S.rech.length = 10;
      txt(wMsg, '✅ ' + (sens > 0 ? 'Dépôt de ' + Fm(m) + ' reçu' : 'Retrait de ' + Fm(m) + ' envoyé') + '. Disponible : ' + Fm(S.solde) + '.');
      if (sens > 0 && perte < -0.3) coach('⚠️ Tu recharges après avoir perdu plus de 30 %. En vrai, recharger pour « se refaire » est un piège classique : fixe-toi une somme maximale que tu peux perdre et tiens-t’y.');
      wBusy = false; sauver(); majWave(); majHeader();
    }, 900);
  }, 600);
}
var wRap = mettre(el('div', null, 'wave'), el('b', '🌊 Wave Côte d’Ivoire · SIMULATION'), el('div', 'Dépose de l’argent FICTIF sur ton solde, comme un dépôt chez un courtier. Rien n’est débité de ton vrai compte Wave.'));
var wRapide = el('div');
[5000, 10000, 25000, 50000, 100000].forEach(function (v) { wRapide.appendChild(bouton(Fm(v), function () { wMont.value = v; }, 'mini')); });
carte(el('h3', '💳 Recharger mon solde'), wRap, el('div', 'Numéro Wave', 'lb'), wNum, el('div', 'Montant (F fictifs)', 'lb'), wMont, wRapide,
  bouton('🌊 Recharger avec Wave', function () { wave(1); }, 'wv wide'), bouton('↩ Retirer vers Wave', function () { wave(-1); }, 'mini'), wMsg, wListe);

/* --- 4. Marché et graphique --- */
var mNom = el('h3'), mPrix = el('div', null, 'gros'), mInfo = el('div', null, 'dim'), chipsF = el('div', null, 'chips'), chips = el('div', null, 'chips'), CH = {}, FB = {};
var cv = el('canvas'), cv2 = el('canvas'); cv.width = 700; cv.height = 300; cv2.width = 700; cv2.height = 90;
var pause = false, bTf = {}, bVit = {};
CATS.forEach(function (c) { var b = bouton(c[1], function () { S.ui.groupe = c[0]; filtrer(); sauver(); }, 'mini'); FB[c[0]] = b; chipsF.appendChild(b); });
INST.forEach(function (I) {
  var b = bouton('', function () { S.ui.inst = I.id; choisir(); sauver(); }, 'chip'), l1 = el('div', I.id), l2 = el('div'), l3 = el('div');
  l1.style.fontWeight = '800'; mettre(b, l1, l2, l3); chips.appendChild(b); CH[I.id] = { b: b, p: l2, c: l3 };
});
function filtrer() {
  CATS.forEach(function (c) { cls(FB[c[0]], 'mini' + (S.ui.groupe === c[0] ? ' on' : '')); });
  INST.forEach(function (I) { CH[I.id].b.style.display = (S.ui.groupe === 'tout' || S.ui.groupe === I.cat || I.id === S.ui.inst) ? '' : 'none'; });
}
function coche(nom, cle) {
  var l = el('label', null, 'k'), c = el('input'); c.type = 'checkbox'; c.checked = !!S.ui[cle];
  c.onchange = function () { S.ui[cle] = c.checked; cv2.style.display = S.ui.rsi ? 'block' : 'none'; dessiner(); sauver(); };
  return mettre(l, c, document.createTextNode(nom));
}
var rTfs = el('div'), rVit = el('div'), bPause;
[[5, 'Bougies 5 s'], [15, '15 s'], [60, '1 min']].forEach(function (t) { var b = bouton(t[1], function () { S.ui.tf = t[0]; majTf(); dessiner(); sauver(); }, 'mini'); bTf[t[0]] = b; rTfs.appendChild(b); });
[1, 2, 5, 10].forEach(function (v) { var b = bouton('×' + v, function () { S.ui.vit = v; majTf(); sauver(); }, 'mini'); bVit[v] = b; rVit.appendChild(b); });
bPause = bouton('⏸ Pause', function () { pause = !pause; majTf(); }, 'mini'); rVit.appendChild(bPause);
function majTf() {
  [5, 15, 60].forEach(function (t) { cls(bTf[t], 'mini' + (S.ui.tf === t ? ' on' : '')); });
  [1, 2, 5, 10].forEach(function (v) { cls(bVit[v], 'mini' + (S.ui.vit === v ? ' on' : '')); });
  txt(bPause, pause ? '▶ Reprendre' : '⏸ Pause');
}
carte(el('h3', '🌍 Marchés'), chipsF, chips, mNom, mPrix, cv, cv2, rTfs,
  coche('MM 5', 'm5'), coche('MM 20', 'm20'), coche('Bollinger', 'bb'), coche('RSI', 'rsi'),
  el('div', 'Vitesse du temps simulé', 'lb'), rVit, mInfo,
  el('div', 'Cours générés par ordinateur (marche aléatoire avec phases de hausse, baisse, calme et agitation). Ils ne reproduisent pas les vrais prix.', 'dim'));

function lab(I, v) { return v.toLocaleString('fr-FR', { minimumFractionDigits: I.d, maximumFractionDigits: I.d }); }
function dessiner() {
  var m = M[S.ui.inst], I = m.I, W = 700, H = 300, G = 66, show = 56, b = bougies(m, S.ui.tf, 140), c = cl4(b), k = Math.min(show, b.length), v = b.slice(-k), off = b.length - k,
    x = cv.getContext('2d'), bb = S.ui.bb ? boll(c, 20, 2) : null, f5 = S.ui.m5 ? sma(c, 5) : null, f20 = S.ui.m20 ? sma(c, 20) : null,
    lo = Infinity, hi = -Infinity, rg, i, cw = (W - G) / show, xc, yy, pv;
  function Y(p) { return 10 + (hi - p) / rg * (H - 20); }
  function ligne(a, col) {
    var go = false; x.strokeStyle = col; x.lineWidth = 2; x.beginPath();
    for (i = 0; i < k; i++) { if (a[off + i] == null) continue; if (go) x.lineTo(i * cw + cw / 2, Y(a[off + i])); else { x.moveTo(i * cw + cw / 2, Y(a[off + i])); go = true; } }
    x.stroke(); x.lineWidth = 1;
  }
  function niveau(p, col, nom) {
    if (!p || p > hi || p < lo) return;
    x.strokeStyle = col; x.fillStyle = col; x.setLineDash([6, 4]); x.beginPath(); x.moveTo(0, Y(p)); x.lineTo(W - G, Y(p)); x.stroke(); x.setLineDash([]);
    x.font = 'bold 12px sans-serif'; x.fillText(nom, 6, Y(p) - 3);
  }
  for (i = 0; i < k; i++) {
    lo = Math.min(lo, v[i][2]); hi = Math.max(hi, v[i][1]);
    if (bb && bb.up[off + i] != null) { hi = Math.max(hi, bb.up[off + i]); lo = Math.min(lo, bb.lo[off + i]); }
  }
  rg = hi - lo || hi * 0.001;
  S.pos.forEach(function (p) { if (p.inst !== I.id) return; [p.entry, p.sl, p.tp].forEach(function (y) { if (y > hi && y - hi < rg) hi = y; if (y && y < lo && lo - y < rg) lo = y; }); });
  rg = (hi - lo) || rg; hi += rg * 0.06; lo -= rg * 0.06; rg = hi - lo;
  x.clearRect(0, 0, W, H); x.fillStyle = '#0B1B2B'; x.fillRect(0, 0, W, H);
  x.lineWidth = 1; x.font = '13px sans-serif'; x.textAlign = 'left';
  for (i = 0; i <= 4; i++) {
    yy = 10 + i * (H - 20) / 4; pv = hi - i * rg / 4; x.strokeStyle = 'rgba(255,255,255,.09)'; x.beginPath(); x.moveTo(0, yy); x.lineTo(W - G, yy); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.65)'; x.fillText(lab(I, pv), W - G + 4, yy + 4);
  }
  if (bb) { ligne(bb.up, 'rgba(140,200,255,.8)'); ligne(bb.lo, 'rgba(140,200,255,.8)'); ligne(bb.mid, 'rgba(140,200,255,.4)'); }
  for (i = 0; i < k; i++) {
    xc = i * cw + cw / 2; x.strokeStyle = x.fillStyle = v[i][3] >= v[i][0] ? '#1DB954' : '#FF4D6D';
    x.beginPath(); x.moveTo(xc, Y(v[i][1])); x.lineTo(xc, Y(v[i][2])); x.stroke();
    yy = Y(Math.max(v[i][0], v[i][3])); x.fillRect(xc - cw * 0.3, yy, cw * 0.6, Math.max(1.5, Y(Math.min(v[i][0], v[i][3])) - yy));
  }
  if (f5) ligne(f5, '#FFD166'); if (f20) ligne(f20, '#FF8C42');
  S.pos.forEach(function (p) { if (p.inst === I.id) { niveau(p.entry, '#FFFFFF', 'Entrée'); niveau(p.sl, '#FF4D6D', 'Stop'); niveau(p.tp, '#1DB954', 'Objectif'); } });
  x.strokeStyle = '#4DA3FF'; x.fillStyle = '#4DA3FF'; x.beginPath(); x.moveTo(0, Y(m.p)); x.lineTo(W - G, Y(m.p)); x.stroke();
  x.fillRect(W - G, Y(m.p) - 10, G, 20); x.fillStyle = '#fff'; x.fillText(lab(I, m.p), W - G + 3, Y(m.p) + 4);
  if (S.ui.rsi) dessinerRsi(c, off, k);
}
function dessinerRsi(c, off, k) {
  var x = cv2.getContext('2d'), r = rsi(c, 14), cw = (700 - 66) / 56, i, go = false;
  function Y(p) { return 8 + (100 - p) / 100 * 74; }
  x.clearRect(0, 0, 700, 90); x.fillStyle = '#0B1B2B'; x.fillRect(0, 0, 700, 90);
  x.fillStyle = 'rgba(255,77,109,.12)'; x.fillRect(0, Y(100), 634, Y(70) - Y(100)); x.fillStyle = 'rgba(29,185,84,.12)'; x.fillRect(0, Y(30), 634, Y(0) - Y(30));
  x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 1;
  [30, 70].forEach(function (l) { x.beginPath(); x.moveTo(0, Y(l)); x.lineTo(634, Y(l)); x.stroke(); });
  x.strokeStyle = '#C792EA'; x.lineWidth = 2; x.beginPath();
  for (i = 0; i < k; i++) { if (r[off + i] == null) continue; if (go) x.lineTo(i * cw + cw / 2, Y(r[off + i])); else { x.moveTo(i * cw + cw / 2, Y(r[off + i])); go = true; } }
  x.stroke(); x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '12px sans-serif'; x.fillText('RSI 14 : ' + (r[r.length - 1] == null ? '…' : Math.round(r[r.length - 1])) + '  (sous 30 survente · au-dessus de 70 surachat)', 6, 86);
}
function choisir() {
  var I = M[S.ui.inst] ? M[S.ui.inst].I : INST[0], prev = oLev.value, o = [];
  S.ui.inst = I.id; filtrer();
  INST.forEach(function (J) { cls(CH[J.id].b, 'chip' + (J.id === I.id ? ' sel' : '')); });
  txt(mNom, I.nom + ' (' + I.id + ')'); txt(mInfo, 'ℹ️ ' + I.info); txt(oTitre, '🧾 Ordre sur ' + I.nom);
  [1, 2, 3, 5, 10, 20].forEach(function (l) { if (l <= I.lm) o.push([l, '×' + l]); });
  oLev.textContent = ''; o.forEach(function (e) { var op = el('option', e[1]); op.value = e[0]; oLev.appendChild(op); });
  oLev.value = prev && +prev <= I.lm ? prev : 1;
  oSell.disabled = !I.sh; oSell.style.opacity = I.sh ? '1' : '.4';
  txt(oVente, I.sh ? '' : 'Vente à découvert non disponible sur les actions (comme à la BRVM en pratique) : tu peux seulement acheter.');
  apercu(); majMarche(); dessiner();
}
function majMarche() {
  var m = M[S.ui.inst], I = m.I;
  INST.forEach(function (J) { var q = M[J.id], r = q.p / q.o - 1; txt(CH[J.id].p, px(J, q.p)); txt(CH[J.id].c, (r >= 0 ? '▲ ' : '▼ ') + pc(r).replace(/^[+−]/, '')); cls(CH[J.id].c, r >= 0 ? 'up' : 'dn'); });
  txt(mPrix, px(I, m.p) + '   ' + (m.p >= m.o ? '▲ ' : '▼ ') + pc(m.p / m.o - 1).replace(/^[+−]/, '')); cls(mPrix, 'gros ' + (m.p >= m.o ? 'up' : 'dn'));
}

/* --- 5. Coach --- */
var cBox = el('div', null, 'coach'), cListe = el('div', null, 'dim');
carte(el('h3', '🧑‍🏫 Coach du simulateur'), cBox, cListe);
function majCoach() {
  txt(cBox, S.cl.length ? S.cl[0].m : '');
  txt(cListe, S.cl.slice(1, 4).map(function (c) { return '· ' + hms(c.t) + ' : ' + c.m; }).join('\n')); cListe.style.whiteSpace = 'pre-wrap';
}

/* --- 6. Ordre --- */
var oTitre = el('h3'), oMise = el('input'), oLev = el('select'), oSl = el('input'), oTp = el('input'), oApercu = el('div', null, 'txt'), oMsg = el('div', null, 'txt'), oVente = el('div', null, 'dim');
var oBuy = bouton('📈 ACHETER', function () { passer(1); }, 'buy wide'), oSell = bouton('📉 VENDRE', function () { passer(-1); }, 'sell wide'), oPct = el('div');
oMise.type = oSl.type = oTp.type = 'number'; oMise.value = 5000; oMise.step = 500; oSl.value = 1; oTp.value = 2; oSl.step = oTp.step = 0.1; oSl.placeholder = oTp.placeholder = 'vide = aucun';
[5, 10, 25].forEach(function (p) { oPct.appendChild(bouton(p + ' % du solde', function () { oMise.value = Math.floor(S.solde * p / 100); apercu(); }, 'mini')); });
oPct.appendChild(bouton('🎯 Stop et objectif conseillés', function () {
  var m = M[S.ui.inst], s = stopConseille(m, bougies(m, S.ui.tf, 30), S.ui.tf);
  oSl.value = s.toFixed(2); oTp.value = (s * 2).toFixed(2); apercu();
  txt(oMsg, 'Stop placé à 1,5 × l’amplitude moyenne des bougies (ATR), jamais en dessous de 3 × les frais aller-retour ; objectif au double : ratio 1:2.');
}, 'mini'));
function apercu() {
  var I = M[S.ui.inst].I, mi = Math.floor(num(oMise.value)), lev = +oLev.value || 1, sl = num(oSl.value), tp = num(oTp.value), ex = mi * lev, fee = ex * I.fr, eq = equite(), a = [], r, g;
  a.push('Taille de la position : ' + Fm(ex) + ' (mise ' + Fm(mi) + ' × ' + lev + '). Frais d’ouverture : ' + Fm(fee) + ' · spread ' + (I.sp * 100).toFixed(2).replace('.', ',') + ' %.');
  if (sl > 0) { r = ex * sl / 100 + fee; a.push('🛑 Stop touché : −' + Fm(r) + ' (' + n1(r / eq * 100) + ' % de ton capital)' + (r / eq > 0.05 ? ' ⚠️ trop risqué : vise 1 à 2 %.' : r / eq <= 0.02 ? ' ✅ dans la règle des 1 à 2 %.' : '.')); }
  else a.push('⚠️ Sans stop-loss, ta perte n’est limitée que par la liquidation (−90 % de la mise).');
  if (tp > 0) { g = ex * tp / 100 - fee; a.push('🎯 Objectif touché : +' + Fm(g) + (sl > 0 ? ' · ratio gain/risque 1:' + n1(tp / sl) + (tp / sl < 1.5 ? ' (vise au moins 1:2)' : '') : '') + '.'); }
  if (lev > 1) a.push('⚡ Levier ×' + lev + ' : une baisse de ' + n1(90 / lev) + ' % te liquide.');
  txt(oApercu, a.join('\n'));
}
function passer(dir) {
  var r = ouvrir(S.ui.inst, dir, num(oMise.value), +oLev.value || 1, num(oSl.value), num(oTp.value), 'toi');
  if (r.err) { txt(oMsg, '❌ ' + r.err); return; }
  txt(oMsg, '✅ Ordre exécuté au prix ' + px(M[r.p.inst].I, r.p.entry) + '.'); coachOuvre(r.p); majAll();
}
[oMise, oLev, oSl, oTp].forEach(function (e) { e.oninput = e.onchange = apercu; });
carte(oTitre, el('div', 'Mise (F fictifs)', 'lb'), oMise, oPct, el('div', 'Levier', 'lb'), oLev,
  mettre(el('div', null, 'row'), mettre(el('div'), el('div', 'Stop-loss (% du prix)', 'lb'), oSl), mettre(el('div'), el('div', 'Objectif (% du prix)', 'lb'), oTp)),
  oApercu, oVente, oBuy, oSell, oMsg);

/* --- 7. Positions --- */
var pBox = el('div'), pRef = {}, pTout = bouton('⏹ Tout fermer', function () { S.pos.slice().forEach(function (p) { fermer(p, 'man'); }); majAll(); }, 'mini');
carte(el('h3', '📂 Mes positions ouvertes'), pBox, pTout);
function renderPos() {
  pBox.textContent = ''; pRef = {};
  if (!S.pos.length) { pBox.appendChild(el('div', 'Aucune position ouverte. Passe un petit ordre pour t’entraîner.', 'dim')); pTout.style.display = 'none'; return; }
  pTout.style.display = '';
  S.pos.forEach(function (p) {
    var d = el('div', null, 'pos'), l1 = el('div'), l2 = el('div', null, 'dim'), l3 = el('div');
    l1.style.fontWeight = '800';
    mettre(l3, bouton('Fermer', function () { fermer(p, 'man'); majAll(); }, 'mini'), bouton('🛡 Stop à l’entrée', function () {
      var x = sortie(p.inst, p.dir);
      if (p.dir > 0 ? x > p.entry : x < p.entry) { p.sl = p.entry; coach('🛡 Stop déplacé à ton prix d’entrée : si le prix revient, tu sors sans perte (hors frais). C’est ainsi qu’on protège un gain en cours.'); sauver(); majAll(); }
      else coach('Tu ne peux déplacer le stop à l’entrée que si le trade est déjà en gain.');
    }, 'mini'));
    mettre(d, l1, l2, l3); pBox.appendChild(d); pRef[p.id] = { l1: l1, l2: l2 };
  });
  majPos();
}
function majPos() {
  S.pos.forEach(function (p) {
    var r = pRef[p.id], I = M[p.inst].I, x, g;
    if (!r) return; x = sortie(p.inst, p.dir); g = brut(p, x) - p.marge * p.lev * I.fr - p.fee;
    txt(r.l1, (p.dir > 0 ? '▲ ACHAT ' : '▼ VENTE ') + I.nom + ' ×' + p.lev + (p.src === 'rob' ? ' 🤖' : '') + ' : ' + FS(g)); cls(r.l1, g >= 0 ? 'up' : 'dn');
    txt(r.l2, 'Mise ' + Fm(p.marge) + ' · entrée ' + px(I, p.entry) + ' · maintenant ' + px(I, x) + ' · stop ' + (p.sl ? px(I, p.sl) : 'aucun') + ' · objectif ' + (p.tp ? px(I, p.tp) : 'aucun'));
  });
}

/* --- 8. Actualités --- */
var nBox = el('div');
carte(el('h3', '📰 Actualités du marché'), el('div', 'Une nouvelle arrive toutes les 1 à 3 minutes (plus vite si tu accélères). Observe comment le prix réagit et lis l’explication.', 'dim'), nBox);
function renderNews() {
  nBox.textContent = '';
  if (!NEWS.length) { nBox.appendChild(el('div', 'Pas encore d’actualité.', 'dim')); return; }
  NEWS.forEach(function (n) { var d = el('div', null, 'pos'); mettre(d, el('b', '📰 ' + hms(n.t) + ' · ' + M[n.id].I.nom + ' · ' + pc(n.imp)), el('div', n.txt), el('div', '💡 ' + n.why, 'dim')); nBox.appendChild(d); });
}

/* --- 9. Robot --- */
var rStrat = sel(Object.keys(STRAT).map(function (k) { return [k, STRAT[k][0]]; }), R.strat, function () { R.strat = rStrat.value; majRobot(); sauver(); });
var rInst = sel(INST.map(function (I) { return [I.id, I.nom]; }), R.inst, function () { R.inst = rInst.value; majRobot(); sauver(); });
var rRisq = sel([[0.5, '0,5 % du capital par trade'], [1, '1 %'], [2, '2 %'], [3, '3 %'], [5, '5 % (élevé)']], R.risque, function () { R.risque = +rRisq.value; sauver(); });
var rLev = sel([[1, '×1'], [2, '×2'], [3, '×3'], [5, '×5'], [10, '×10 (dangereux)']], R.lev, function () { R.lev = +rLev.value; sauver(); });
var rTf = sel([[5, 'Bougies de 5 s'], [15, '15 s'], [60, '1 min']], R.tf, function () { R.tf = +rTf.value; sauver(); });
var rExp = el('div', null, 'note'), rEtat = el('div', null, 'txt'), rJ = el('div', null, 'dim'), rBtn = bouton('', function () {
  if (!R.on) { R.on = true; R.eq0 = equite(); R.cnt = 0; rlog('🤖 Robot activé sur ' + M[R.inst].I.nom + ' (' + STRAT[R.strat][0] + '). Je décide à chaque bougie fermée de ' + R.tf + ' s.'); }
  else { R.on = false; rlog('⏹ Robot désactivé. Mes positions restent ouvertes : tu peux les fermer ou les laisser.'); }
  majRobot();
}, 'wide');
rJ.style.whiteSpace = 'pre-wrap';
carte(el('h3', '🤖 Robot trader (argent fictif)'), el('div', 'Stratégie', 'lb'), rStrat, rExp, el('div', 'Marché du robot', 'lb'), rInst,
  el('div', 'Risque par trade', 'lb'), rRisq, el('div', 'Levier', 'lb'), rLev, el('div', 'Durée des bougies', 'lb'), rTf, rBtn, rEtat,
  el('div', 'Le robot calcule sa mise pour risquer le pourcentage choisi, pose un stop (1,5 × ATR) et un objectif (ratio 1:2), et s’arrête si le capital perd 20 % depuis son activation. Il ne travaille que pendant que cet onglet est ouvert. Compare-le au robot Hasard : une stratégie qui ne le bat pas ne vaut rien.', 'dim'),
  el('h3', '📓 Journal du robot'), rJ);
function majRobot() {
  var n = R.tf - (T % R.tf);
  txt(rExp, '📖 ' + STRAT[R.strat][1]); txt(rBtn, R.on ? '⏹ Désactiver le robot' : '▶ Activer le robot'); cls(rBtn, R.on ? 'sell wide' : 'buy wide');
  txt(rEtat, R.on ? '🟢 Actif sur ' + M[R.inst].I.nom + ' · prochaine décision dans ~' + n + ' pas (' + Math.ceil(n / Math.max(1, S.ui.vit)) + ' s)' : '⚪ Robot arrêté');
  txt(rJ, S.rlog.slice(0, 12).map(function (l) { return hms(l.t) + ' · ' + l.m; }).join('\n'));
}

/* --- 10. Statistiques --- */
var sBox = el('div', null, 'txt'), cvE = el('canvas'); cvE.width = 700; cvE.height = 140;
carte(el('h3', '📊 Statistiques'), sBox, el('div', 'Courbe de ta valeur totale', 'lb'), cvE);
function resume(a) {
  var w = a.filter(function (t) { return t.net > 0; }), l = a.filter(function (t) { return t.net <= 0; }), gp = 0, gl = 0, net = 0;
  w.forEach(function (t) { gp += t.net; }); l.forEach(function (t) { gl -= t.net; }); net = gp - gl;
  return { n: a.length, w: w.length, gp: gp, gl: gl, net: net, tx: a.length ? w.length / a.length : 0, esp: a.length ? net / a.length : 0, pf: gl ? gp / gl : gp ? 99 : 0,
    mg: w.length ? gp / w.length : 0, mp: l.length ? gl / l.length : 0, best: a.length ? Math.max.apply(null, a.map(function (t) { return t.net; })) : 0, worst: a.length ? Math.min.apply(null, a.map(function (t) { return t.net; })) : 0 };
}
function majStats() {
  var all = resume(S.hist), toi = resume(S.hist.filter(function (t) { return t.src === 'toi'; })), fr = 0, dd = 0, pic = 0, a = [], i;
  S.hist.forEach(function (t) { fr += t.fee; });
  for (i = 0; i < S.courbe.length; i++) { pic = Math.max(pic, S.courbe[i]); if (pic > 0) dd = Math.max(dd, (pic - S.courbe[i]) / pic); }
  if (!all.n) a.push('Aucun trade fermé pour l’instant. Les statistiques apparaissent après ton premier trade.');
  else {
    a.push('Trades fermés : ' + all.n + ' · Réussite : ' + Math.round(all.tx * 100) + ' % · Résultat net : ' + FS(all.net));
    a.push('Gain moyen : ' + Fm(all.mg) + ' · Perte moyenne : ' + Fm(all.mp) + ' · Facteur de profit : ' + n1(all.pf) + (all.pf >= 1 ? '' : ' (sous 1 = perdant)'));
    a.push('Espérance par trade : ' + FS(all.esp) + (all.esp > 0 ? ' (positive)' : ' (négative : sur la durée, tu perds)') + ' · Frais payés : ' + Fm(fr));
    a.push('Meilleur : ' + FS(all.best) + ' · Pire : ' + FS(all.worst) + ' · Baisse maximale du capital : ' + n1(dd * 100) + ' %');
    a.push('\nToi (manuel) : ' + toi.n + ' trades · ' + Math.round(toi.tx * 100) + ' % · ' + FS(toi.net));
    Object.keys(STRAT).forEach(function (k) {
      var s = resume(S.hist.filter(function (t) { return t.src === 'rob' && t.st === k; }));
      if (s.n) a.push('🤖 ' + STRAT[k][0] + ' : ' + s.n + ' trades · ' + Math.round(s.tx * 100) + ' % · ' + FS(s.net));
    });
  }
  txt(sBox, a.join('\n')); courbe();
}
function courbe() {
  var x = cvE.getContext('2d'), c = S.courbe, lo = Math.min.apply(null, c), hi = Math.max.apply(null, c), i, rg;
  x.clearRect(0, 0, 700, 140); x.fillStyle = '#0B1B2B'; x.fillRect(0, 0, 700, 140);
  if (c.length < 2) return;
  rg = (hi - lo) || 1; x.strokeStyle = c[c.length - 1] >= c[0] ? '#1DB954' : '#FF4D6D'; x.lineWidth = 2; x.beginPath();
  for (i = 0; i < c.length; i++) { if (i) x.lineTo(i * 700 / (c.length - 1), 125 - (c[i] - lo) / rg * 110); else x.moveTo(0, 125 - (c[i] - lo) / rg * 110); }
  x.stroke(); x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '12px sans-serif'; x.fillText(Fm(hi), 6, 14); x.fillText(Fm(lo), 6, 136);
}

/* --- 11. Quiz --- */
var qT = el('div', null, 'txt'), qOpt = el('div'), qExp = el('div', null, 'txt'), qNext = bouton('Question suivante ▶', function () { question(); }, 'on'), qi = -1;
qT.style.fontWeight = '700';
carte(el('h3', '🧠 Quiz : teste-toi'), qT, qOpt, qExp, qNext);
function question() {
  var k, Q, bs = [];
  do { k = Math.floor(Math.random() * QUIZ.length); } while (k === qi && QUIZ.length > 1);
  qi = k; Q = QUIZ[k]; txt(qT, '❓ ' + Q[0]); qOpt.textContent = ''; txt(qExp, ''); qNext.style.display = 'none';
  Q[1].forEach(function (o, i) {
    var b = bouton(o, function () {
      if (b.disabled) return;
      bs.forEach(function (e) { e.disabled = true; });
      S.quiz.n++; if (i === Q[2]) { S.quiz.ok++; b.style.background = '#BFF0CF'; } else { b.style.background = '#FFC9D3'; bs[Q[2]].style.background = '#BFF0CF'; }
      txt(qExp, (i === Q[2] ? '✅ Bonne réponse. ' : '❌ Pas tout à fait. ') + Q[3]); qNext.style.display = ''; sauver(); majHeader();
    });
    b.style.display = 'block'; b.style.width = '100%'; b.style.textAlign = 'left'; b.style.marginRight = '0'; bs.push(b); qOpt.appendChild(b);
  });
}

/* --- 12. Glossaire --- */
var gG = carte(el('h3', '📚 Glossaire du trader'));
GLOSS.forEach(function (g) { var d = el('details'); mettre(d, el('summary', g[0]), el('div', g[1], 'txt')); gG.appendChild(d); });

/* --- 13. Historique --- */
var hBox = el('div', null, 'txt');
carte(el('h3', '🧾 Mes derniers trades'), hBox);
function majHist() {
  var R2 = { sl: 'stop', tp: 'objectif', liq: 'liquidation', man: 'manuel', rob: 'robot' };
  txt(hBox, S.hist.length ? S.hist.slice(0, 15).map(function (t) { return hms(t.t) + ' · ' + (t.dir > 0 ? '▲' : '▼') + ' ' + M[t.inst].I.nom + ' ×' + t.lev + ' · ' + FS(t.net) + ' · ' + R2[t.r] + (t.src === 'rob' ? ' 🤖' : ''); }).join('\n') : 'Aucun trade fermé.');
}

/* --- 14. Remise à zéro --- */
var zOk = false, zBtn = bouton('↺ Tout remettre à zéro (100 000 F)', function () {
  if (!zOk) { zOk = true; txt(zBtn, '⚠️ Touche encore pour confirmer'); setTimeout(function () { zOk = false; txt(zBtn, '↺ Tout remettre à zéro (100 000 F)'); }, 4000); return; }
  zOk = false; R.on = false; S.solde = 100000; S.depots = 100000; S.pos = []; S.hist = []; S.courbe = []; S.rech = []; S.rlog = []; S.cl = [];
  coach('Compteurs remis à zéro. Tes leçons et ton quiz sont conservés : repars avec un plan.');
  txt(zBtn, '↺ Tout remettre à zéro (100 000 F)'); sauver(); renderPos(); majHist(); majStats(); majRobot(); majWave(); majAll();
}, 'mini');
carte(el('h3', '⚙️ Réglages'), zBtn, el('div', 'Remet le solde, les positions, l’historique et les statistiques à zéro. Les leçons lues et le quiz sont conservés.', 'dim'));

/* ================= BOUCLE ================= */
function majAll() { majHeader(); majMarche(); dessiner(); majPos(); majRobot(); }
var cyc = 0, tip = 0;
function actif() { return host.classList.contains('active') && !document.hidden; }
function boucle() {
  var i;
  if (!actif() || pause) return;
  for (i = 0; i < S.ui.vit; i++) etape();
  cyc++;
  if (cyc % 5 === 0) { S.courbe.push(Math.round(equite())); if (S.courbe.length > 240) S.courbe.shift(); majStats(); }
  majAll();
  if (cyc % 10 === 0) sauver();
  if (++tip >= 50) { tip = 0; if (Date.now() - (S.cl[0] ? S.cl[0].t : 0) > 40000) coach('💡 ' + alea(TIPS)); }
}
S.pos.forEach(function (p) { p.T0 = T; });
if (!S.courbe.length) S.courbe.push(Math.round(equite()));
if (!S.cl.length) coach('👋 Bienvenue ! Étape 1 : lis la leçon 1. Étape 2 : ouvre un petit achat de 1 000 F sur Orange CI avec un stop-loss. Étape 3 : regarde le gain ou la perte bouger, puis ferme. Tu peux accélérer le temps avec ×2, ×5 ou ×10.');
lecon(0); majTf(); renderPos(); renderNews(); majCoach(); majHist(); majStats(); majWave(); question(); choisir(); majRobot(); majHeader();
cv2.style.display = S.ui.rsi ? 'block' : 'none';
setInterval(boucle, 1000);
var tb = document.querySelector('[data-tab="trader"]');
if (tb) tb.addEventListener('click', function () { setTimeout(majAll, 30); });
window.addEventListener('pagehide', sauver);
})();

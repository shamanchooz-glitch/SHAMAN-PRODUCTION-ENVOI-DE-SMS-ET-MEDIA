/* SHAMAN SMS : onglet « 🎙️ Vocal & Son » (analyse faite sur le téléphone, sans internet) */
(function () {
'use strict';
var host = document.getElementById('tab-vocal'); if (!host) return;
var st = document.createElement('style');
st.textContent = '.vx-c{background:#F3FAFF;color:#102A3A;border:1px solid #B8DCEC;border-radius:22px;padding:16px;margin-bottom:14px;font-size:14px}.vx-c h3{margin:0 0 8px;font-size:17px}.vx-b{padding:11px 16px;margin:4px 6px 4px 0;border:1px solid #B8DCEC;border-radius:30px;background:#fff;color:#102A3A;font-weight:700}.vx-t{height:12px;border-radius:9px;background:#C9E6F2;overflow:hidden;margin:4px 0 12px}.vx-t i{display:block;height:100%}.vx-c canvas{width:100%;height:150px}.vx-c textarea{width:100%;box-sizing:border-box;min-height:90px;font:inherit}.vx-c audio,.vx-c input[type=range],.vx-c select{width:100%}';
document.head.appendChild(st);
function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function card(titre) { var c = el('div', 'vx-c'); if (titre) c.appendChild(el('h3', null, titre)); return c; }
function ligne(c, k, v) { var d = el('div', null, k + ' : '); d.appendChild(el('b', null, v)); c.appendChild(d); }
function f(x, n) { return Number(x).toFixed(n == null ? 1 : n).replace('.', ','); }
function borne(x) { return Math.max(-1, Math.min(1, x || 0)); }

var R = { sens: 30, pause: 300, type: 'auto' };
try { Object.assign(R, JSON.parse(localStorage.getItem('vx-reglages') || '{}')); } catch (e) {}

var haut = card('🎙️ Enregistrement vocal et son audio'), rec = el('button', 'vx-b', '⏺ Enregistrer'), imp = el('button', 'vx-b', '📂 Importer un audio');
var fic = el('input'); fic.type = 'file'; fic.accept = 'audio/*'; fic.hidden = true;
var lecteur = el('audio'); lecteur.controls = true; lecteur.hidden = true;
var etat = el('div', null, 'Enregistrez un vocal ou importez un son (WhatsApp, musique, bruit…).');
[rec, imp, fic, etat, lecteur].forEach(function (e) { haut.appendChild(e); });
var reg = el('details', 'vx-c'); reg.appendChild(el('summary', null, '⚙ Réglages de l’analyse'));
function curseur(nom, cle, min, max, unite) {
  var l = el('div', null, nom + ' : ' + R[cle] + unite), i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.value = R[cle];
  i.oninput = function () { R[cle] = +i.value; l.textContent = nom + ' : ' + i.value + unite; };
  i.onchange = relancer; reg.appendChild(l); reg.appendChild(i);
}
curseur('Seuil de silence sous la voix', 'sens', 15, 50, ' dB');
curseur('Durée minimale d’une pause', 'pause', 150, 1500, ' ms');
var sel = el('select');
[['auto', 'Type : détection automatique'], ['voix', 'Voix parlée'], ['musique', 'Musique'], ['bruit', 'Bruit / ambiance']].forEach(function (o) { var x = el('option', null, o[1]); x.value = o[0]; sel.appendChild(x); });
sel.value = R.type; sel.onchange = function () { R.type = sel.value; relancer(); }; reg.appendChild(sel);
var sortie = el('div'); host.appendChild(haut); host.appendChild(reg); host.appendChild(sortie);

var son = null, micro = null, url = null;
function relancer() {
  try { localStorage.setItem('vx-reglages', JSON.stringify(R)); } catch (e) {}
  if (son) afficher(analyser(son));
}
imp.onclick = function () { fic.value = ''; fic.click(); };
fic.onchange = function () { if (fic.files[0]) charger(fic.files[0], fic.files[0].name); };
rec.onclick = function () {
  if (micro) { micro.stop(); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { etat.textContent = 'Micro indisponible sur ce téléphone : utilisez Importer.'; return; }
  rec.disabled = true;
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (flux) {
    var bouts = []; micro = new MediaRecorder(flux); lecteur.pause();
    micro.ondataavailable = function (e) { bouts.push(e.data); };
    micro.onstop = function () {
      flux.getTracks().forEach(function (t) { t.stop(); });
      var type = micro.mimeType; micro = null; rec.textContent = '⏺ Enregistrer';
      charger(new Blob(bouts, { type: type }), 'Vocal enregistré');
    };
    micro.start(); rec.disabled = false; rec.textContent = '⏹ Arrêter'; etat.textContent = '🔴 Enregistrement en cours…';
  }).catch(function () { rec.disabled = false; etat.textContent = 'Autorisez le micro, puis touchez à nouveau Enregistrer.'; });
};
document.querySelectorAll('.tab-btn').forEach(function (b) {
  b.addEventListener('click', function () { if (b.getAttribute('data-tab') !== 'vocal') { if (micro) micro.stop(); lecteur.pause(); } });
});
function charger(blob, nom) {
  if (blob.size > 25e6) { etat.textContent = 'Fichier trop lourd (25 Mo maximum).'; return; }
  etat.textContent = 'Analyse en cours…'; son = null; sortie.textContent = '';
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(blob); lecteur.src = url; lecteur.hidden = false;
  var ac = new (window.AudioContext || window.webkitAudioContext)();
  blob.arrayBuffer().then(function (ab) { return ac.decodeAudioData(ab); }).then(function (a) {
    son = { a: a, nom: nom, taille: blob.size, type: blob.type || 'inconnu' };
    afficher(analyser(son)); etat.textContent = '✅ Analyse terminée : ' + nom;
  }).catch(function () { son = null; etat.textContent = 'Format audio illisible sur ce téléphone (essayez MP3, M4A, OGG, OPUS ou WAV).'; })
    .then(function () { ac.close(); });
}

function fft(re) {
  var n = re.length, im = new Float64Array(n), i, j, k, b, t;
  for (i = 1, j = 0; i < n; i++) { for (b = n >> 1; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (b = 2; b <= n; b <<= 1) for (i = 0; i < n; i += b) for (k = 0; k < b / 2; k++) {
    var w = -2 * Math.PI * k / b, c = Math.cos(w), s = Math.sin(w), p = i + k, q = p + b / 2;
    var x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c;
    re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y;
  }
  return re.map(function (v, m) { return v * v + im[m] * im[m]; }).subarray(0, n / 2);
}
function hauteur(x, sr) {
  var min = Math.floor(sr / 500), max = Math.ceil(sr / 60), r = [], best = 0, L, i;
  for (L = min; L <= max; L++) {
    var s = 0, a = 0, b = 0;
    for (i = 0; i + L < x.length; i++) { s += x[i] * x[i + L]; a += x[i] * x[i]; b += x[i + L] * x[i + L]; }
    r[L] = s / (Math.sqrt(a * b) || 1); if (r[L] > best) best = r[L];
  }
  if (best < 0.5) return 0;
  for (L = min + 1; L < max; L++) if (r[L] >= 0.9 * best && r[L] >= r[L - 1] && r[L] >= r[L + 1]) return sr / L;
  return 0;
}
function centile(t, p) { var s = t.slice().sort(function (a, b) { return a - b; }); return s.length ? s[Math.floor(p * (s.length - 1))] : 0; }
function moy(t) { return t.length ? t.reduce(function (a, b) { return a + b; }, 0) / t.length : 0; }

function analyser(s) {
  var a = s.a, sr0 = a.sampleRate, n0 = Math.min(a.length, sr0 * 300), pas = Math.max(1, Math.floor(sr0 / 16000)), sr = sr0 / pas;
  var m = new Float32Array(Math.floor(n0 / pas)), crete = 0, sat = 0, carre = 0, c, i, j;
  for (c = 0; c < a.numberOfChannels; c++) {
    var d = a.getChannelData(c);
    for (i = 0; i < n0; i++) { var v = Math.abs(d[i]); if (v > crete) crete = v; if (v > 0.99) sat++; carre += d[i] * d[i]; var k = Math.floor(i / pas); if (k < m.length) m[k] += d[i] / (pas * a.numberOfChannels); }
  }
  var N = 1024, H = 512, nf = Math.max(1, Math.floor((m.length - N) / H) + 1), db = [];
  for (i = 0; i < nf; i++) { var e = 0; for (j = 0; j < N; j++) { var u = m[i * H + j] || 0; e += u * u; } db.push(10 * Math.log10(e / N + 1e-10)); }
  var fort = centile(db, 0.95), fond = centile(db, 0.1), seuil = Math.max(-60, fort - R.sens);
  var actif = db.map(function (x) { return x > seuil; }), debut = actif.indexOf(true), fin = actif.lastIndexOf(true);
  var dt = H / sr, pauses = [], run = 0, syll = 0, creux = 999, monte = false, sommet = -999;
  for (i = debut; i >= 0 && i <= fin; i++) {
    if (!actif[i]) run++; else { if (run * dt * 1000 >= R.pause) pauses.push(run * dt); run = 0; }
    var x = (db[i] + (db[i - 1] || db[i]) + (db[i + 1] || db[i])) / 3;
    if (!monte) { creux = Math.min(creux, x); if (x > creux + 2 && actif[i]) { monte = true; syll++; sommet = x; } }
    else { sommet = Math.max(sommet, x); if (x < sommet - 2) { monte = false; creux = x; } }
  }
  var saut = Math.max(1, Math.ceil(nf / 1200)), f0 = [], courbe = [], cen = [], plat = [], roll = [], zcr = [], bandes = [0, 0, 0], vus = 0;
  for (i = 0; i < nf; i += saut) {
    if (!actif[i]) { courbe.push(0); continue; }
    var x0 = new Float64Array(N), w = new Float64Array(N), z = 0;
    for (j = 0; j < N; j++) { x0[j] = m[i * H + j] || 0; w[j] = x0[j] * (0.5 - 0.5 * Math.cos(2 * Math.PI * j / (N - 1))); if (j && (x0[j] < 0) !== (x0[j - 1] < 0)) z++; }
    var P = fft(w), tot = 0, pond = 0, lg = 0, cumul = 0;
    for (j = 1; j < P.length; j++) { var hz = j * sr / N; tot += P[j]; pond += hz * P[j]; lg += Math.log(P[j] + 1e-12); bandes[hz < 300 ? 0 : hz < 2000 ? 1 : 2] += P[j]; }
    for (j = 1; j < P.length && cumul < 0.85 * tot; j++) cumul += P[j];
    cen.push(pond / (tot || 1)); plat.push(Math.exp(lg / (P.length - 1)) / (tot / (P.length - 1) || 1)); roll.push(j * sr / N); zcr.push(z * sr / N);
    var h = hauteur(x0, sr); courbe.push(h); if (h) f0.push(h); vus++;
  }
  var parle = actif.filter(Boolean).length * dt, sb = bandes[0] + bandes[1] + bandes[2] || 1, dba = db.filter(function (_, q) { return actif[q]; });
  var mdb = moy(dba), modul = Math.sqrt(moy(dba.map(function (y) { return (y - mdb) * (y - mdb); })));
  var med = centile(f0, 0.5), demi = f0.map(function (y) { return 12 * Math.log2(y / (med || 1)); });
  var r = {
    duree: a.duration, analyse: n0 / sr0, sr: sr0, canaux: a.numberOfChannels,
    crete: 20 * Math.log10(crete + 1e-10), rms: 10 * Math.log10(carre / (n0 * a.numberOfChannels) + 1e-10), sat: 100 * sat / (n0 * a.numberOfChannels),
    fond: fond, snr: fort - fond, silence: 100 * (1 - actif.filter(Boolean).length / nf), pauses: pauses, debit: parle ? syll / parle : 0,
    f0: med, bas: centile(f0, 0.05), hautf: centile(f0, 0.95), etendue: centile(demi, 0.9) - centile(demi, 0.1), voise: vus ? f0.length / vus : 0,
    cen: moy(cen), plat: moy(plat), roll: moy(roll), zcr: moy(zcr), bandes: bandes.map(function (y) { return 100 * y / sb; }), modul: modul,
    signal: m, courbe: courbe, muet: debut < 0 || fort < -55, bpm: 0
  };
  r.genre = R.type !== 'auto' ? R.type : r.muet ? 'silence' : r.duree < 1 ? 'bref' : r.voise < 0.2 ? 'bruit' : (r.silence < 8 && r.voise > 0.6 && modul < 7) ? 'musique' : 'voix';
  if (r.genre === 'musique') {
    var att = db.map(function (y, q) { return q ? Math.max(0, y - db[q - 1]) : 0; }), mieux = 0;
    for (var bpm = 60; bpm <= 180; bpm++) { var lag = 60 / bpm / dt, sc = 0; for (i = Math.ceil(lag); i < att.length; i++) { var p = i - lag, q = Math.floor(p); sc += att[i] * (att[q] + (p - q) * (att[q + 1] - att[q])); } if (sc > mieux) { mieux = sc; r.bpm = bpm; } }
  }
  return r;
}

var NOMS = { voix: '🗣 Voix parlée (vocal)', musique: '🎵 Musique ou son tonal', bruit: '🌬 Bruit / ambiance', silence: '🔇 Silence ou presque', bref: '💥 Son très bref' };
var NOTES = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
function couleur(r) {
  if (r.muet) return { css: '#8A9BA8', nom: 'gris (silence)' };
  var teinte = Math.round(Math.max(0, Math.min(1, Math.log2(Math.max(r.cen, 200) / 200) / 4)) * 280);
  var noms = [[20, 'rouge'], [50, 'orange'], [70, 'jaune'], [165, 'vert'], [200, 'turquoise'], [250, 'bleu'], [281, 'violet']];
  return { css: 'hsl(' + teinte + ',' + Math.round(85 - Math.min(1, r.plat * 2) * 45) + '%,' + Math.round(Math.max(32, Math.min(55, 55 + (r.rms + 15) * 0.6))) + '%)', nom: noms.filter(function (t) { return teinte < t[0]; })[0][1] };
}
function u(x) { return Math.max(0, Math.min(1, x || 0)); }
function barre(c, nom, v, note, col) {
  var d = el('div', null, nom + ' : '); d.appendChild(el('b', null, f(v * 100, 0) + ' %')); if (note) d.appendChild(el('small', null, ' · ' + note)); c.appendChild(d);
  var tr = el('div', 'vx-t'), b = el('i'); b.style.width = v * 100 + '%'; b.style.background = col; tr.appendChild(b); c.appendChild(tr);
}
var MOTS = [
  ['❤️ Amour', /\b(je t aime|je vous aime|amour|amoureu\w*|cheri\w*|mon coeur|bisous?|tu me manques|je t adore)\b/g],
  ['😠 Colère', /\b(enerv\w*|colere|fachee?|furieu\w*|j en ai marre|idiot\w*|imbecile|deteste\w*|degage)\b/g],
  ['🤝 Sympathie', /\b(desole pour toi|condoleances|retablissement|felicitations?|gentil\w*|je suis avec toi|bon courage|prends soin)\b/g],
  ['🦁 Courage', /\b(courage\w*|on va y arriver|tiens bon|determine\w*|pas peur|je vais me battre)\b/g],
  ['😨 Peur, inquiétude', /\b(peur|inquiet\w*|stress\w*|angoiss\w*|danger\w*|au secours|panique\w*)\b/g],
  ['😳 Honte, gêne', /\b(honte\w*|genee?|humili\w*|ridicule)\b/g],
  ['😀 Joie', /\b(content\w*|heureu\w*|joie|super|genial\w*|youpi)\b/g],
  ['😢 Tristesse', /\b(triste\w*|pleur\w*|decue?|chagrin|deprime\w*|mal au coeur)\b/g],
  ['🙏 Regret, excuses', /\b(pardon\w*|desolee?|excuse\w*|regret\w*|ma faute)\b/g],
  ['💐 Gratitude', /\b(merci|reconnaissant\w*)\b/g],
  ['🌱 Espoir', /\b(j espere|inch ?allah|si dieu veut|ca va aller)\b/g],
  ['🎩 Respect, politesse', /\b(bonjour|bonsoir|s il vous plait|s il te plait|svp|monsieur|madame)\b/g],
  ['⚠️ Menace', /\b(tu vas voir|tu vas le regretter|tu vas regretter|attention a toi)\b/g],
  ['⏱ Urgence', /\b(urgent\w*|urgence|vite|tout de suite|immediatement)\b/g],
  ['💸 Argent', /\b(argent|transfert|wave|orange money|momo|fcfa|francs|code secret)\b/g]
];
function lire(texte) {
  var props = String(texte || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’]/g, ' ').split(/[.!?,;\n]+/);
  return MOTS.map(function (m) {
    var trouves = [];
    props.forEach(function (p) {
      (p.match(m[1]) || []).forEach(function (x) { if (!/\b(pas|jamais|aucune?)\b/.test(p.replace(x, ''))) trouves.push(x); });
    });
    return { nom: m[0], mots: trouves };
  }).filter(function (x) { return x.mots.length; });
}
function emotions(r, col) {
  var L = u((r.rms + 36) / 24), V = u((r.debit - 2) / 4), I = u(r.etendue / 12), H = u((r.f0 - 100) / 200), P = u(r.silence / 50), E = u(r.modul / 14);
  var voix = [['😠 Colère', (2 * L + V + E) / 4], ['😀 Joie, enthousiasme', (2 * I + V + H) / 4], ['😢 Tristesse', (3 - L - V - I + P) / 4],
    ['😨 Peur, nervosité', (2 * H + V + P) / 4], ['🦁 Courage, assurance', (L + 2 * (1 - P) + 1 - E) / 4], ['🥰 Douceur, tendresse', (2 * (1 - L) + I + 1 - V) / 4],
    ['😌 Calme', 1 - (L + V + I) / 3], ['🤔 Hésitation', (2 * P + 1 - V) / 3]];
  var c = card('🎭 Émotions dans la voix (indices)');
  voix.forEach(function (x) { barre(c, x[0], u(x[1]), '', col.css); });
  c.appendChild(el('small', null, 'Estimations tirées du ton, pas des certitudes. L’amour, la honte ou la sympathie se lisent surtout dans les mots.'));
  sortie.appendChild(c);
  var p = card('💬 Émotions dans les paroles'), ta = el('textarea'), ok = el('button', 'vx-b', 'Analyser les paroles');
  ta.placeholder = 'Écoutez, puis écrivez ou dictez (🎤 du clavier) ce qui est dit'; ta.value = son.texte || '';
  ta.oninput = function () { son.texte = ta.value; };
  ok.onclick = function () { afficher(r); };
  p.appendChild(ta); p.appendChild(ok); sortie.appendChild(p);
  var mots = lire(son.texte), noms = mots.map(function (x) { return x.nom; });
  mots.forEach(function (x) { barre(p, x.nom, u(x.mots.length / 3), x.mots.join(', '), col.css); });
  if (son.texte && !mots.length) p.appendChild(el('p', null, 'Aucun mot d’émotion reconnu.'));
  var faits = (son.texte || '').match(/\d[\d .]*\s?(?:fcfa|francs|f\b|h\d*)?|\b(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|hier|demain|aujourd[’']hui)\b/gi);
  var v = card('⚖️ Mensonge et vérité : non mesurable');
  v.appendChild(el('p', null, 'Ni la voix ni les mots ne prouvent qu’une personne ment ou dit vrai. Une hésitation ou un stress peuvent venir de la peur, de la timidité ou de la fatigue.'));
  v.appendChild(el('p', null, faits ? 'À vérifier dans les faits : ' + faits.map(function (x) { return x.trim(); }).join(' · ') : 'Écrivez les paroles pour repérer les montants, dates et heures à vérifier.'));
  sortie.appendChild(v);
  var tri = voix.slice().sort(function (a, b) { return b[1] - a[1]; });
  var res = ['Indices les plus marqués dans la voix : ' + tri[0][0].slice(3) + ' et ' + tri[1][0].slice(3) + '.'];
  if (noms.length) res.push('Dans les paroles : ' + noms.join(', ') + '.');
  if (noms.indexOf('💸 Argent') >= 0 && noms.indexOf('⏱ Urgence') >= 0) {
    res.push('⚠️ Demande urgente liée à l’argent : rappelez la personne sur son numéro habituel avant tout envoi.');
    v.appendChild(el('p', null, res[res.length - 1]));
  }
  res.push('Mensonge ou vérité : impossible à déterminer, vérifiez les faits.');
  return res;
}
function afficher(r) {
  sortie.textContent = '';
  var col = couleur(r), np = r.pauses.length, longue = np ? Math.max.apply(null, r.pauses) : 0;
  var g = card('🧬 Génome analytique du son'); g.style.borderTop = '8px solid ' + col.css; sortie.appendChild(g);
  ligne(g, 'Type', NOMS[r.genre]); ligne(g, 'Couleur du son', col.nom + ' (grave → rouge, aigu → violet)');
  var cv = el('canvas'); cv.width = 700; cv.height = 150; g.appendChild(cv);
  var x = cv.getContext('2d'), i, j, bloc = Math.max(1, Math.floor(r.signal.length / 700));
  x.fillStyle = col.css;
  for (i = 0; i < 700; i++) { var mx = 0; for (j = i * bloc; j < (i + 1) * bloc; j += 4) mx = Math.max(mx, Math.abs(r.signal[j] || 0)); x.fillRect(i, 75 - mx * 72, 1, Math.max(1, mx * 144)); }
  x.fillStyle = '#102A3A';
  r.courbe.forEach(function (h, k) { if (h) x.fillRect(k * 700 / r.courbe.length, 148 - Math.min(1, Math.log2(h / 60) / 3.1) * 145, 3, 3); });
  g.appendChild(el('small', null, 'Couleur : onde sonore · points foncés : mélodie (hauteur)'));
  var genes = [
    ['Volume', (r.rms + 24) / 18, r.rms < -35 ? 'très faible' : r.rms < -24 ? 'faible' : r.rms < -12 ? 'correct' : 'fort'],
    ['Hauteur', r.f0 ? Math.log2(r.f0 / 170) : 0, !r.f0 ? 'aucune note nette' : r.f0 < 140 ? 'grave' : r.f0 < 230 ? 'médium' : 'aiguë'],
    ['Intonation', (r.etendue - 5) / 5, r.etendue < 3 ? 'monotone' : r.etendue < 8 ? 'naturelle' : 'très expressive'],
    ['Débit', (r.debit - 4) / 2, r.debit < 3 ? 'lent' : r.debit <= 5 ? 'moyen' : 'rapide'],
    ['Pauses', (r.silence - 25) / 25, f(r.silence, 0) + ' % de silence'],
    ['Énergie (variations)', (r.modul - 8) / 6, r.modul < 6 ? 'régulière' : 'contrastée'],
    ['Clarté (voix / bruit de fond)', (r.snr - 25) / 20, r.snr < 15 ? 'bruit gênant' : r.snr < 30 ? 'acceptable' : 'nette'],
    ['Brillance du timbre', Math.log2(Math.max(r.cen, 1) / 1000), r.cen < 700 ? 'sourd' : r.cen < 2000 ? 'équilibré' : 'brillant'],
    ['Harmonie', 2 * r.voise - 1, r.voise > 0.5 ? 'sons chantants ou voisés' : 'plutôt bruité'],
    ['Saturation', r.sat / 0.5 - 1, r.sat < 0.05 ? 'aucune' : 'le son grésille']
  ];
  if (!r.muet) genes.forEach(function (t) {
    var v = borne(t[1]), d = el('div', null, t[0] + ' : '); d.appendChild(el('b', null, f(v, 2))); d.appendChild(el('small', null, ' · ' + t[2])); g.appendChild(d);
    var tr = el('div', 'vx-t'), b = el('i'); b.style.width = Math.max(3, Math.abs(v) * 100) + '%'; b.style.background = col.css; tr.appendChild(b); g.appendChild(tr);
  });
  var plus = r.muet || r.genre !== 'voix' ? [] : emotions(r, col);
  var d = el('details', 'vx-c'); d.appendChild(el('summary', null, '🔬 Toutes les mesures')); sortie.appendChild(d);
  ligne(d, 'Fichier', son.nom + ' · ' + son.type + ' · ' + f(son.taille / 1024, 0) + ' Ko');
  ligne(d, 'Durée', f(r.duree) + ' s' + (r.duree > r.analyse ? ' (5 premières minutes analysées)' : ''));
  ligne(d, 'Échantillonnage', r.sr + ' Hz · ' + r.canaux + ' canal(aux)');
  ligne(d, 'Niveau moyen / crête', f(r.rms) + ' / ' + f(r.crete) + ' dBFS');
  ligne(d, 'Bruit de fond / écart voix-bruit', f(r.fond) + ' dBFS / ' + f(r.snr) + ' dB');
  ligne(d, 'Saturation', f(r.sat, 2) + ' %');
  ligne(d, 'Pauses', np + ' (la plus longue : ' + f(longue) + ' s)');
  ligne(d, 'Débit estimé', f(r.debit) + ' syllabes/s');
  if (r.f0) {
    var midi = Math.round(69 + 12 * Math.log2(r.f0 / 440));
    ligne(d, 'Hauteur médiane', f(r.f0, 0) + ' Hz (' + NOTES[((midi % 12) + 12) % 12] + ')');
    ligne(d, 'Étendue', f(r.bas, 0) + ' à ' + f(r.hautf, 0) + ' Hz · ' + f(r.etendue) + ' demi-tons');
  }
  ligne(d, 'Graves / médiums / aigus', r.bandes.map(function (b) { return f(b, 0) + ' %'; }).join(' / '));
  ligne(d, 'Centre du spectre / limite à 85 %', f(r.cen, 0) + ' / ' + f(r.roll, 0) + ' Hz');
  ligne(d, 'Platitude / passages par zéro', f(r.plat, 2) + ' / ' + f(r.zcr, 0) + ' par s');
  if (r.bpm) ligne(d, 'Tempo estimé', r.bpm + ' BPM');

  var t = [NOMS[r.genre].slice(3) + ' de ' + f(r.duree) + ' s, couleur ' + col.nom + '.'];
  if (r.muet) t.push('Presque aucun son audible : vérifiez le micro ou le fichier.');
  else {
    t.push('Volume ' + genes[0][2] + ', ' + (r.snr < 15 ? 'avec un bruit de fond gênant.' : 'qualité d’écoute ' + genes[6][2] + '.'));
    if (r.genre === 'voix') {
      t.push('Voix ' + genes[1][2] + ', débit ' + genes[3][2] + ', intonation ' + genes[2][2] + ', ' + np + ' pause(s).');
      t.push('Impression d’écoute (indice, pas une certitude) : ' + (r.debit > 5 && r.etendue > 6 ? 'ton animé, peut-être pressé ou excité.' : r.debit < 3 && r.etendue < 5 ? 'ton posé, peut-être fatigué ou hésitant.' : r.etendue > 8 ? 'ton vivant et expressif.' : 'ton calme et ordinaire.'));
    }
    var conseils = [];
    if (r.rms < -30) conseils.push('rapprochez-vous du micro');
    if (r.snr < 15) conseils.push('choisissez un endroit plus calme');
    if (r.sat > 0.1) conseils.push('éloignez un peu le micro pour éviter le grésillement');
    t.push('Bilan : ' + (conseils.length ? 'à améliorer : ' + conseils.join(', ') + '.' : 'son exploitable, aucun défaut majeur détecté.'));
  }
  t.push.apply(t, plus);
  var bilan = card('📋 Résumé, conclusion et bilan'); bilan.style.borderLeft = '8px solid ' + col.css;
  t.forEach(function (p) { bilan.appendChild(el('p', null, p)); });
  bilan.appendChild(el('small', null, 'L’application ne transcrit pas seule les paroles : ajoutez-les dans « Émotions dans les paroles ».'));
  var cp = el('button', 'vx-b', '📋 Copier le bilan');
  cp.onclick = function () { navigator.clipboard.writeText(t.join('\n')).then(function () { cp.textContent = '✅ Copié'; }, function () { cp.textContent = 'Copie impossible'; }); };
  bilan.appendChild(el('br')); bilan.appendChild(cp); sortie.appendChild(bilan);
}
window.ShamanVocal = { analyser: analyser, lire: lire };
})();

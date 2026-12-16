/* SHAMAN : Coach Trader CI en direct (BRVM, heure d'Abidjan, voix, formation, maths, 119 matières). */
(function () {
'use strict';
var host = document.getElementById('tab-trader'); if (!host) return;
var N = window.ShamanNative, K = 'coach-ci';
var D = { voix: true, cours: {}, idx: [], maj: 0, actu: [], vu: {}, ecart: 0, frais: 1, niv: 'Débutant', fait: {}, hist: [], mat: '' };
try { Object.assign(D, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) {}
if (!D.fait || typeof D.fait !== 'object') D.fait = {};
if (!Array.isArray(D.hist)) D.hist = [];
function garder() { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} }
function el(t, x, p) { var e = document.createElement(t); if (x != null) e.textContent = x; if (p) p.appendChild(e); return e; }
function btn(x, f, p, c) { var b = el('button', x, p); b.type = 'button'; b.onclick = f; if (c) b.className = c; return b; }
function actif() { return host.classList.contains('active') && !document.hidden; }
function sans(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

/* ---- Heure d'Abidjan (UTC+0 toute l'année) ---- */
function maintenant() { return new Date(Date.now() + D.ecart); }
function heure() { return maintenant().toLocaleString('fr-FR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
var FERIES = ['2026-12-25', '2027-01-01', '2027-03-29', '2027-05-06', '2027-05-17', '2027-11-01'];
function seance() {
  var d = maintenant(), j = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes();
  if (j === 0 || j === 6 || FERIES.indexOf(d.toISOString().slice(0, 10)) >= 0) return ['Fermé', 'Pas de séance aujourd’hui : profite pour apprendre et préparer ton plan.'];
  if (m < 540) return ['Pas encore ouvert', 'Pré-ouverture à 9 h. Lis l’actualité et fixe tes prix limites.'];
  if (m < 585) return ['Pré-ouverture', 'Les ordres s’accumulent ; premier cours à 9 h 45.'];
  if (m < 840) return ['Ouvert (continu)', 'Observe les volumes et utilise toujours un prix limite.'];
  if (m < 870) return ['Pré-clôture', 'Dernière ligne droite avant le cours de clôture de 14 h 30.'];
  if (m < 900) return ['Au dernier cours', 'On échange au cours de clôture jusqu’à 15 h.'];
  return ['Fermé', 'Fais ton bilan : cours, actualités, journal de trading.'];
}

/* ---- Voix ---- */
var dernier = '';
function taire() { if (N && N.ttsStop) N.ttsStop(); else if (window.speechSynthesis) speechSynthesis.cancel(); }
function dire(t) {
  dernier = t;
  if (!D.voix || !actif()) return;
  t = t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(/BRVM/g, 'B R V M').replace(/FCFA/g, 'francs');
  if (t.length > 1500) t = t.slice(0, 1500) + ' … la suite est à lire à l’écran.';
  if (N && N.ttsSpeak) N.ttsSpeak(t, false);
  else if (window.speechSynthesis) { taire(); var u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; speechSynthesis.speak(u); }
}

/* ---- Lecture en direct ---- */
var attente = {}, num = 0;
window.__traderHttpDone = function (id, code, date, corps) { var f = attente[id]; delete attente[id]; if (f) f(code, date, corps); };
function lire(url, f) {
  if (!N || !N.traderHttpAsync) { f(0, 0, N ? 'application à mettre à jour' : 'disponible seulement dans l’application Android'); return; }
  var id = 'c' + (++num); attente[id] = f; N.traderHttpAsync(id, url);
}
var etat = 'Synchronisation en attente', tCours = 0, tActu = 0;
function lireCours() {
  tCours = Date.now();
  lire('https://www.brvm.org/fr/horaires-de-cotation', function (code, date, h) {
    if (date > 0) D.ecart = date - Date.now();
    var s = h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
    var re = /\b([A-Z]{3,6}) (\d{1,3}(?: \d{3})*) (-?\d{1,2},\d{2}) ?%/g, m, c = {}, n = 0;
    while ((m = re.exec(s))) if (!c[m[1]]) { c[m[1]] = [+m[2].replace(/ /g, ''), +m[3].replace(',', '.')]; n++; }
    if (code !== 200 || n < 10) etat = '⚠️ Cours BRVM indisponibles (' + (code === 200 ? 'page non reconnue' : code || h) + ')';
    else {
      D.cours = c; D.maj = Date.now(); D.idx = [];
      ['BRVM-C', 'BRVM-30', 'BRVM-PRES'].forEach(function (k) { var x = s.match(new RegExp(k + ' (\\d+,\\d+) (-?\\d+,\\d+) ?%')); if (x) D.idx.push(k + ' : ' + x[1] + ' points (' + x[2] + ' %)'); });
      etat = '✅ Cours synchronisés avec brvm.org'; garder();
    }
    afficher();
  });
}
function lireActu() {
  tActu = Date.now();
  lire('https://news.google.com/rss/search?hl=fr&gl=CI&ceid=CI:fr&q=' + encodeURIComponent('(BRVM OR "bourse d\'Abidjan" OR BCEAO OR "AMF-UMOA") when:7d'), function (code, date, x) {
    if (code !== 200) return;
    var a = [].map.call(new DOMParser().parseFromString(x, 'text/xml').querySelectorAll('item'), function (i) {
      var g = function (n) { var e = i.querySelector(n); return e ? e.textContent : ''; };
      return { t: g('title'), d: Date.parse(g('pubDate')) || 0 };
    }).sort(function (p, q) { return q.d - p.d; }).slice(0, 8);
    if (a.length) { D.actu = a; garder(); afficher(); }
  });
}
function expliquer(t) {
  var r = [[/dividende/i, 'Part du bénéfice versée aux actionnaires : regarde la date de détachement.'], [/résultat|bénéfice|chiffre d.affaires/i, 'Compare avec la même période de l’an dernier.'], [/bceao|taux|inflation/i, 'Les taux pèsent sur les entreprises endettées et sur le prix des obligations : regarde les secteurs concernés.']];
  for (var i = 0; i < r.length; i++) if (r[i][0].test(t)) return r[i][1];
  return 'Demande-toi quelle société est concernée et si le cours a déjà réagi.';
}

/* ---- Le point ---- */
function classes() { return Object.keys(D.cours).sort(function (a, b) { return D.cours[b][1] - D.cours[a][1]; }); }
function ligne(k) { var c = D.cours[k]; return k + ' ' + c[0].toLocaleString('fr-FR') + ' FCFA (' + (c[1] > 0 ? '+' : '') + String(c[1]).replace('.', ',') + ' %)'; }
function point() {
  var s = seance(), t = classes(), up = 0, dn = 0, a = ['Séance : ' + s[0] + '. ' + s[1]];
  if (!t.length) return a[0] + ' Je n’ai pas encore les cours.';
  t.forEach(function (k) { if (D.cours[k][1] > 0) up++; else if (D.cours[k][1] < 0) dn++; });
  a.push('Données lues le ' + new Date(D.maj + D.ecart).toLocaleString('fr-FR', { timeZone: 'UTC' }) + ' (publication différée possible).');
  a = a.concat(D.idx);
  a.push(up + ' valeurs montent, ' + dn + ' baissent : tendance ' + (up > dn * 1.3 ? 'acheteuse.' : dn > up * 1.3 ? 'vendeuse, patience.' : 'partagée.'));
  a.push('Plus fortes hausses : ' + t.slice(0, 3).map(ligne).join(' ; ') + '.');
  a.push('Plus fortes baisses : ' + t.slice(-3).reverse().map(ligne).join(' ; ') + '.');
  a.push('À étudier, pas à acheter les yeux fermés : une forte hausse ne se poursuit pas forcément, et une forte baisse a souvent une raison. Vérifie actualité, résultats et volume. Limite du jour : plus ou moins 7,5 %.');
  return a.join('\n');
}

/* ---- Cours de maths, physique, analyse, probabilités, statistiques (très simples, avec exemples en FCFA) ----
   Chaque chapitre : [module, niveau, titre, idée simple, exemple chiffré, lien avec le trading, mots-clés (sans accents)] */
var MOD = { base: '🔢 Maths de base', analyse: '📈 Calcul et analyse', proba: '🎲 Probabilités', stat: '📊 Statistiques', phys: '⚙️ Physique et marchés' };
var MATIERE_LIEE = { base: 'Analyse mathématique', analyse: 'Analyse mathématique', proba: 'Probabilités et statistiques', stat: 'Probabilités et statistiques', phys: 'Physique mécanique' };
var M = [
['base', 'Débutant', 'Les pourcentages',
 'Un pourcentage est une part sur 100. Pour trouver 5 % d’un nombre, tu le multiplies par 5 puis tu divises par 100. Pour une variation : (nouveau prix − ancien prix) ÷ ancien prix.',
 'Une action passe de 10 000 à 10 500 FCFA. Variation : (10 500 − 10 000) ÷ 10 000 = 0,05, donc +5 %. Et 5 % de 20 000 FCFA, c’est 20 000 × 5 ÷ 100 = 1 000 FCFA.',
 'Compare toujours une performance en pourcentage, pas en francs seuls : gagner 500 FCFA sur 5 000 FCFA (10 %) n’est pas la même chose que 500 FCFA sur 500 000 FCFA (0,1 %).',
 'pourcent|variation|performance'],
['base', 'Débutant', 'Le piège des gains et des pertes',
 'Un pourcentage s’applique toujours au dernier prix, pas au prix de départ. C’est pour ça que +10 % puis −10 % ne te ramène pas au point de départ.',
 'Départ 10 000 FCFA. Après +10 % : 11 000. Après −10 % : 11 000 × 0,9 = 9 900 FCFA, soit −1 % au total. Après une perte de 50 %, il faut un gain de +100 % pour revenir au départ (5 000 → 10 000).',
 'Plus une perte est grande, plus elle est difficile à rattraper. C’est la raison numéro un de couper une perte tôt et de ne risquer qu’une petite part de ton capital.',
 'perte|rattraper|piege|gain puis perte'],
['base', 'Débutant', 'Proportions et règle de trois',
 'Quand deux quantités évoluent dans le même rapport, on trouve la valeur manquante par un produit en croix : on divise pour avoir « le prix d’un », puis on multiplie.',
 '10 actions coûtent 85 000 FCFA. Une action : 85 000 ÷ 10 = 8 500 FCFA. 25 actions : 8 500 × 25 = 212 500 FCFA.',
 'Tu l’utilises pour savoir combien d’actions tu peux acheter avec un budget : budget ÷ prix d’une action, en gardant de la place pour les frais.',
 'regle de trois|proportion|combien d actions|budget'],
['base', 'Débutant', 'Moyenne simple et prix de revient moyen',
 'Moyenne simple : on additionne tout et on divise par le nombre de valeurs. Mais quand les quantités diffèrent, il faut pondérer : on additionne les montants dépensés et on divise par le total d’actions.',
 'Tu achètes 10 actions à 1 000 FCFA puis 30 actions à 800 FCFA. Dépensé : 10 000 + 24 000 = 34 000 FCFA pour 40 actions. Prix moyen : 34 000 ÷ 40 = 850 FCFA (et non 900, la moyenne simple de 1 000 et 800).',
 'Ton prix de revient moyen te dit à partir de quel cours tu es en gain (avant frais). Acheter en plusieurs fois peut le baisser, mais ne rend pas une mauvaise société meilleure.',
 'prix de revient|pondere|prix moyen|moyenne ponderee'],
['base', 'Intermédiaire', 'Les ratios : PER et rendement du dividende',
 'Un ratio est une division qui compare deux nombres. PER = cours ÷ bénéfice par action : combien d’années de bénéfices tu paies. Rendement du dividende = dividende ÷ cours.',
 'Cours 5 000 FCFA, bénéfice par action 500 FCFA : PER = 5 000 ÷ 500 = 10. Dividende de 400 FCFA : rendement = 400 ÷ 5 000 = 0,08, soit 8 %.',
 'Compare toujours un PER ou un rendement avec ceux d’autres sociétés du même secteur et avec l’historique de la même société. Un rendement très élevé peut annoncer un dividende qui sera réduit.',
 'per |ratio|rendement|dividende|fraction'],
['base', 'Intermédiaire', 'Puissances et intérêts composés',
 'Une puissance, c’est une multiplication répétée : 1,08³ = 1,08 × 1,08 × 1,08. Avec des intérêts composés, chaque année tu gagnes sur le capital ET sur les gains passés. Capital final = capital × (1 + taux)^années.',
 '100 000 FCFA à 8 % par an : après 1 an = 108 000 ; après 2 ans = 116 640 ; après 10 ans = 100 000 × 1,08^10 ≈ 215 900 FCFA. Règle de 72 : 72 ÷ 8 = 9 ans pour doubler, à peu près.',
 'Le temps est ton meilleur allié, et les frais sont ton pire ennemi. Un rendement de 8 % n’est jamais garanti : c’est un exemple de calcul.',
 'puissance|interets compose|compose|doubler|regle de 72'],
['base', 'Avancé', 'Logarithme et exponentielle',
 'L’exponentielle fait croître (e^x), le logarithme fait l’opération inverse (ln). Intérêt : les rendements en logarithme s’additionnent, alors que les pourcentages ne s’additionnent pas. ln(1 + r) est proche de r quand r est petit.',
 '+10 % puis −10 % : ln(1,10) ≈ 0,0953 et ln(0,90) ≈ −0,1054. Somme ≈ −0,0101, donc e^(−0,0101) ≈ 0,99 : tu es à −1 %, comme dans le chapitre sur les pièges des pourcentages.',
 'Les professionnels utilisent les rendements logarithmiques pour cumuler des périodes et mesurer la volatilité plus proprement.',
 'logarithme|ln |exponentielle|rendement log'],

['analyse', 'Débutant', 'Fonction : le cours dessiné',
 'Une fonction est une machine : tu mets un nombre à l’entrée (x), il en sort un autre (f(x)). Le cours d’une action est une fonction du temps : on note P(t).',
 'f(x) = 2x + 1. Entrée 3 → sortie 2 × 3 + 1 = 7. Pour un cours : P(lundi) = 1 000 FCFA, P(mardi) = 1 020 FCFA.',
 'Un graphique de cours n’est que le dessin d’une fonction. Savoir le lire (monte, baisse, plat) est la première étape de l’analyse.',
 'fonction|courbe|graphique|variable'],
['analyse', 'Débutant', 'La pente : vitesse de variation',
 'La pente mesure à quelle vitesse quelque chose change : variation du prix ÷ variation du temps. Pente positive : ça monte. Négative : ça descend. Zéro : c’est plat.',
 'Le cours passe de 1 000 à 1 060 FCFA en 3 séances. Pente = (1 060 − 1 000) ÷ 3 = +20 FCFA par séance.',
 'Une tendance, c’est une pente qui garde le même signe pendant un certain temps. Compare toujours la pente à la volatilité habituelle du titre.',
 'pente|tendance|taux de variation|vitesse de variation'],
['analyse', 'Intermédiaire', 'Limites : se rapprocher sans toucher',
 'Une limite dit vers quelle valeur on se rapproche quand on avance de plus en plus loin, même si on ne l’atteint jamais. On l’écrit lim.',
 '1 ÷ n devient 0,1 puis 0,01 puis 0,001 quand n grandit : sa limite est 0. Autre exemple : 100 000 FCFA à 8 % capitalisés sans arrêt (en continu) donnent 100 000 × e^0,08 ≈ 108 329 FCFA, tout près des 108 000 FCFA de la capitalisation annuelle.',
 'Les limites servent à définir la dérivée et l’intégrale. Elles te rappellent aussi que beaucoup de phénomènes (prix, volumes) se stabilisent vers un niveau sans l’atteindre exactement.',
 'limite|lim |tend vers|capitalisation continue'],
['analyse', 'Intermédiaire', 'La dérivée : la pente à un instant précis',
 'La dérivée est la pente à un point précis de la courbe (la vitesse « à cet instant »). Règles faciles : la dérivée d’une constante est 0 ; celle de x^n est n × x^(n−1) ; celle de a × x est a.',
 'f(x) = x². Sa dérivée est 2x. En x = 3, la pente vaut 2 × 3 = 6. En x = 0, la pente est 0 : c’est le bas de la courbe.',
 'Dérivée positive : la courbe monte. Négative : elle descend. Nulle : sommet ou creux possible. C’est l’idée derrière les indicateurs de « momentum ».',
 'derivee|deriver|tangente|momentum'],
['analyse', 'Avancé', 'Dérivée seconde : accélération et essoufflement',
 'La dérivée seconde est la dérivée de la dérivée. Elle dit si la pente augmente (la montée accélère) ou diminue (la montée ralentit).',
 'f(x) = x³. Dérivée 3x², dérivée seconde 6x. En x = 2 : pente 12, accélération 12 : ça monte de plus en plus vite. Une voiture qui roule à 60 puis à 50 km/h avance encore, mais ralentit.',
 'Un cours qui monte de moins en moins vite montre un essoufflement : c’est un signal à surveiller avec le volume et l’actualité, jamais un ordre de vendre à lui seul.',
 'derivee seconde|acceleration|courbure|essouffl'],
['analyse', 'Avancé', 'Maximum et minimum : trouver le meilleur point',
 'Le sommet ou le creux d’une courbe se trouve là où la dérivée vaut 0. On résout dérivée = 0, puis on vérifie avec la dérivée seconde : négative = maximum, positive = minimum.',
 'Modèle simplifié : gain G(x) = −x² + 60x (x en dizaines d’actions). G’(x) = −2x + 60 = 0, donc x = 30. G(30) = −900 + 1 800 = 900. La dérivée seconde vaut −2 : c’est bien un maximum.',
 'Les professionnels cherchent le meilleur compromis entre taille de position, risque et frais. Un modèle reste une simplification : la réalité change toujours un peu les chiffres.',
 'maximum|minimum|optimis|meilleur compromis'],
['analyse', 'Avancé', 'L’intégrale : le cumul, l’aire sous la courbe',
 'L’intégrale additionne de très petits morceaux : c’est l’aire sous une courbe. Si tu connais la vitesse, l’intégrale te donne la distance parcourue. Intégrale d’une valeur constante a pendant une durée t = a × t.',
 'Un gain régulier de 20 FCFA par séance pendant 5 séances donne un cumul de 20 × 5 = 100 FCFA. Pour une vitesse qui monte régulièrement de 0 à 10 sur 4 séances, le cumul est l’aire du triangle : 4 × 10 ÷ 2 = 20.',
 'La somme de tes gains et pertes jour après jour est un cumul : c’est ta courbe de capital. Le volume cumulé d’une journée est aussi une intégrale.',
 'integrale|aire sous|cumul|primitive'],
['analyse', 'Expert', 'Croissance continue et temps de doublement',
 'Quand la croissance est proportionnelle à la valeur, on a C(t) = C0 × e^(rt). La dérivée de e^x est e^x, celle de ln(x) est 1 ÷ x. Temps de doublement : t = ln 2 ÷ r ≈ 0,693 ÷ r.',
 'Avec r = 8 % (0,08) : t = 0,693 ÷ 0,08 ≈ 8,7 ans. Capital de 100 000 FCFA après 5 ans en continu : 100 000 × e^0,4 ≈ 149 182 FCFA.',
 'C’est le moteur des intérêts composés et de la valeur de l’argent dans le temps. Utilise-le pour comparer deux placements sur la même durée, pas pour promettre un rendement.',
 'croissance|doublement|exponentielle continue'],

['proba', 'Débutant', 'Qu’est-ce qu’une probabilité ?',
 'Une probabilité mesure la chance qu’un événement arrive, entre 0 (impossible) et 1 (certain), ou entre 0 % et 100 %. Formule de base : cas favorables ÷ cas possibles.',
 'Dé à 6 faces : probabilité d’obtenir 6 = 1 ÷ 6 ≈ 16,7 %. Probabilité d’un nombre pair = 3 ÷ 6 = 50 %.',
 'Aucune action ne monte « à coup sûr ». Les bons traders raisonnent en probabilités et en scénarios (si le cours fait ceci, alors cela), jamais en certitudes.',
 'probabilit|chance|hasard'],
['proba', 'Débutant', 'Événements indépendants',
 'Deux événements sont indépendants si l’un ne change pas la chance de l’autre. Alors P(A et B) = P(A) × P(B).',
 'Pile trois fois de suite : 0,5 × 0,5 × 0,5 = 0,125, soit 12,5 %. Mais après 5 piles, la chance d’avoir pile au tirage suivant reste de 50 % : la pièce n’a pas de mémoire.',
 'Après 5 pertes de suite, rien ne dit que la 6e sera gagnante (erreur du joueur). Sur les marchés, les événements ne sont pas toujours indépendants : vérifie avant de le supposer.',
 'independant|de suite|erreur du joueur'],
['proba', 'Intermédiaire', 'L’espérance : le gain moyen attendu',
 'L’espérance est la moyenne des gains possibles pondérée par leurs probabilités : E = somme de (probabilité × gain). Si E est positive après frais, la stratégie est favorable en moyenne.',
 'Un trade : 40 % de chances de gagner 3 000 FCFA, 60 % de perdre 1 500 FCFA. E = 0,4 × 3 000 − 0,6 × 1 500 = 1 200 − 900 = +300 FCFA par trade en moyenne.',
 'Ne juge jamais un trade isolé : juge l’espérance sur beaucoup de trades, après avoir retiré les frais de chaque opération.',
 'esperance|gain moyen|attendu'],
['proba', 'Intermédiaire', 'Gagner souvent ne veut pas dire gagner de l’argent',
 'Ce qui compte, c’est le taux de réussite ET le rapport entre gain moyen et perte moyenne. On peut avoir raison 7 fois sur 10 et perdre de l’argent.',
 'Réussite 70 %, gain 1 000 FCFA, perte 3 000 FCFA : E = 0,7 × 1 000 − 0,3 × 3 000 = 700 − 900 = −200 FCFA par trade. À l’inverse, 40 % de réussite avec un gain de 3 000 et une perte de 1 000 : E = 1 200 − 600 = +600 FCFA.',
 'Fixe à l’avance ta sortie en cas d’erreur et ton objectif. Un plan qui accepte de petites pertes et laisse courir les gains peut rester rentable avec peu de réussites.',
 'taux de reussite|ratio gain|rapport gain|winrate'],
['proba', 'Intermédiaire', 'Probabilité conditionnelle et Bayes',
 'P(A|B) se lit « probabilité de A sachant B ». La formule de Bayes sert à mettre à jour une probabilité quand tu apprends une nouvelle information.',
 'Le marché monte 50 % du temps. Un signal apparaît dans 80 % des hausses et 30 % des baisses. Quand le signal apparaît : P(hausse | signal) = (0,8 × 0,5) ÷ (0,8 × 0,5 + 0,3 × 0,5) = 0,40 ÷ 0,55 ≈ 73 %.',
 'Une nouvelle (résultats, dividende) change les probabilités, mais rarement jusqu’à la certitude. Ne confonds pas « le signal apparaît souvent avant les hausses » avec « après le signal, ça monte presque toujours ».',
 'bayes|conditionnel|sachant|nouvelle information'],
['proba', 'Avancé', 'Variance et écart-type : mesurer le risque',
 'La variance est la moyenne des carrés des écarts à la moyenne ; l’écart-type est sa racine carrée. Plus il est grand, plus les résultats sont dispersés, donc plus le risque est élevé.',
 'Rendements : 2 %, 4 %, 6 %. Moyenne 4 %. Écarts : −2, 0, +2. Carrés : 4, 0, 4. Variance = 8 ÷ 3 ≈ 2,67. Écart-type ≈ 1,63 point.',
 'Deux titres de même rendement moyen n’ont pas le même risque. L’écart-type des rendements s’appelle la volatilité.',
 'variance|ecart-type|ecart type|risque'],
['proba', 'Avancé', 'La loi normale et la règle 68-95-99,7',
 'Beaucoup de données se répartissent en cloche autour de la moyenne. Environ 68 % des valeurs sont à moins de 1 écart-type de la moyenne, 95 % à moins de 2, 99,7 % à moins de 3.',
 'Rendement journalier moyen 0 %, écart-type 1 % : environ 95 % des séances sont entre −2 % et +2 %. Une séance à −5 % serait à 5 écarts-types, théoriquement très rare.',
 'Attention : sur les marchés, les gros chocs arrivent plus souvent que la cloche ne le prévoit (on dit « queues épaisses »). Sur la BRVM, la variation d’une séance est aussi limitée, ce qui peut bloquer des ordres.',
 'loi normale|cloche|gauss|queue'],
['proba', 'Expert', 'Grands nombres, loi binomiale et risque de ruine',
 'Loi des grands nombres : plus tu répètes, plus la moyenne observée se rapproche de l’espérance. Loi binomiale : probabilité d’avoir k succès sur n essais, P = C(n,k) × p^k × (1 − p)^(n − k).',
 '10 trades avec 50 % de chance chacun : P(exactement 5 gagnants) = 252 ÷ 1 024 ≈ 24,6 %. Si tu risques 50 % de ton capital par trade, 3 pertes de suite (probabilité 12,5 %) le ramènent à 12,5 % du départ. Avec 2 % par trade : 0,98³ ≈ 94 % du capital.',
 'Il faut beaucoup de trades pour juger une méthode, et une petite mise par trade pour survivre aux mauvaises séries. C’est la base de la gestion du risque.',
 'grands nombres|binomiale|ruine|serie de pertes'],
['proba', 'Expert', 'Le critère de Kelly : quelle part du capital risquer',
 'Kelly calcule la part du capital qui fait croître le capital le plus vite à long terme : f = p − (1 − p) ÷ b, où p est la probabilité de gagner et b le rapport gain ÷ perte.',
 'p = 55 % et b = 1 (gain égal à la perte) : f = 0,55 − 0,45 ÷ 1 = 0,10, soit 10 %. Si p = 50 % et b = 1 : f = 0, ne mise rien, il n’y a aucun avantage.',
 'Kelly suppose que tu connais exactement p, ce qui est faux en pratique : les professionnels utilisent une fraction (la moitié ou moins), et un débutant reste à 1 ou 2 % du capital par idée.',
 'kelly|taille de position|combien miser|part du capital'],

['stat', 'Débutant', 'Moyenne, médiane et mode',
 'Moyenne : somme ÷ nombre de valeurs. Médiane : valeur du milieu quand on range les données. Mode : valeur la plus fréquente. La médiane résiste aux valeurs extrêmes.',
 'Cours sur 5 séances : 1 000 ; 1 020 ; 1 010 ; 990 ; 1 480. Moyenne = 5 500 ÷ 5 = 1 100. Rangés : 990 ; 1 000 ; 1 010 ; 1 020 ; 1 480 → médiane = 1 010.',
 'Un pic isolé tire la moyenne vers le haut. Regarde les deux avant de juger ce qu’est un « cours normal ».',
 'mediane|mode |moyenne'],
['stat', 'Débutant', 'Dispersion : l’écart-type d’un échantillon',
 'Sur un échantillon (une partie des données), l’écart-type se calcule avec n − 1 : on additionne les carrés des écarts à la moyenne, on divise par n − 1, puis on prend la racine carrée.',
 'Série A : 98 ; 100 ; 102 ; 99 ; 101 (moyenne 100). Carrés des écarts : 4 + 0 + 4 + 1 + 1 = 10 ; 10 ÷ 4 = 2,5 ; racine ≈ 1,58. Série B : 90 ; 110 ; 80 ; 120 ; 100 (moyenne 100) : somme des carrés = 1 000 ; ÷ 4 = 250 ; racine ≈ 15,8.',
 'Même moyenne, mais B est environ 10 fois plus dispersée que A, donc beaucoup plus risquée. (Sur un échantillon on divise par n − 1, sur une population entière par n.)',
 'dispersion|echantillon|etendue|ecart-type'],
['stat', 'Intermédiaire', 'Rendements et volatilité',
 'Rendement d’une séance : (prix du jour − prix de la veille) ÷ prix de la veille. La volatilité est l’écart-type de ces rendements. Pour passer du jour à l’année : multiplie par √250 environ (≈ 15,8), car il y a environ 250 séances par an.',
 'Prix 1 000 puis 1 030 : rendement = 30 ÷ 1 000 = +3 %. Si l’écart-type des rendements journaliers est 1 %, la volatilité annuelle est environ 1 % × 15,8 ≈ 15,8 %.',
 'La volatilité mesure l’amplitude habituelle des mouvements. Elle t’aide à placer une sortie réaliste plutôt qu’un chiffre pris au hasard.',
 'volatilite|rendement|annualis'],
['stat', 'Intermédiaire', 'La corrélation',
 'La corrélation va de −1 à +1. +1 : les deux séries bougent ensemble. 0 : aucun lien en ligne droite. −1 : elles bougent en sens inverse. Corrélation n’est pas causalité.',
 'Deux banques cotées avec une corrélation de 0,9 : quand l’une monte, l’autre monte presque toujours. Détenir les deux diversifie très peu ton portefeuille.',
 'Pour diversifier, cherche des titres de secteurs différents dont la corrélation est faible. En cas de crise, les corrélations montent souvent.',
 'correlation|diversif'],
['stat', 'Intermédiaire', 'Régression : la droite de tendance',
 'La régression linéaire trace la droite y = a × x + b qui passe au plus près d’un nuage de points (méthode des moindres carrés). a est la pente, b la valeur de départ.',
 'Points (jour ; cours) : (1 ; 100), (2 ; 102), (3 ; 104), (4 ; 106). La droite est y = 2x + 98 : pente de 2 FCFA par jour. Prévision pour le jour 5 : 2 × 5 + 98 = 108 FCFA.',
 'La droite résume une tendance passée ; elle ne garantit rien pour demain. Plus les points sont dispersés autour de la droite, moins elle est fiable.',
 'regression|droite de tendance|moindres carres|prevision'],
['stat', 'Intermédiaire', 'Échantillon trop petit et biais',
 'Un petit échantillon donne des conclusions fragiles. Biais classiques : ne regarder que les réussites (biais du survivant), choisir après coup ce qui a marché, tester sur les mêmes données qui ont servi à construire la méthode.',
 'Une méthode a gagné 4 fois sur 5. Pourtant, avec une pièce normale (50 %), obtenir 4 gains ou plus sur 5 arrive 6 fois sur 32, soit environ 19 % du temps, par pur hasard.',
 'Avant de croire une méthode, demande-toi combien de trades la prouvent et si ce n’est pas de la chance. Tiens un journal pour avoir assez de données.',
 'echantillon trop|biais|survivant|chance ou competence'],
['stat', 'Avancé', 'Intervalle de confiance',
 'L’intervalle de confiance donne une fourchette raisonnable pour la vraie moyenne : moyenne ± 2 × (écart-type ÷ √n), pour environ 95 % de confiance.',
 '36 trades, gain moyen 500 FCFA, écart-type 1 800. Erreur standard = 1 800 ÷ 6 = 300. Intervalle ≈ 500 ± 600, donc de −100 à +1 100 FCFA. Il contient 0 : on ne peut pas affirmer que la méthode est vraiment gagnante.',
 'Plus tu as de trades (n grand), plus l’intervalle se resserre. C’est un outil d’honnêteté : il montre ce que tes chiffres prouvent vraiment.',
 'intervalle de confiance|confiance|erreur standard'],
['stat', 'Expert', 'Test d’hypothèse et chasse aux faux signaux',
 'On part de H0 (« pas d’effet »). La p-valeur est la probabilité d’obtenir un résultat aussi fort si H0 était vraie. Sous 5 %, on rejette H0. Statistique z = moyenne ÷ erreur standard ; seuil habituel 1,96.',
 'Avec l’exemple précédent : z = 500 ÷ 300 ≈ 1,67, sous 1,96 : résultat non significatif. Piège : tester 20 méthodes au seuil de 5 % donne au moins une fausse « réussite » avec la probabilité 1 − 0,95^20 ≈ 64 %.',
 'Plus tu testes de méthodes sur les mêmes données, plus tu trouveras de fausses « bonnes » méthodes. Vérifie sur des données différentes de celles de la construction avant de croire un backtest.',
 'test d hypothese|hypothese|p-valeur|backtest|signification'],

['phys', 'Débutant', 'Vitesse = variation ÷ temps',
 'En physique, vitesse = distance ÷ temps. Sur un marché, la « vitesse » du prix est sa variation ÷ le temps. Le taux de variation sur n jours (ROC) = (prix du jour − prix d’il y a n jours) ÷ prix d’il y a n jours.',
 'Un cours de 1 000 FCFA il y a 10 séances est à 1 080 aujourd’hui : ROC(10) = 80 ÷ 1 000 = +8 %, soit environ 0,8 % par séance en moyenne.',
 'Les indicateurs de momentum mesurent la vitesse du prix. Une vitesse élevée peut durer ou s’inverser : c’est une information, pas une promesse.',
 'vitesse|roc |momentum|distance'],
['phys', 'Débutant', 'Inertie et accélération (une image)',
 'Un objet lancé continue sur sa lancée tant qu’aucune force ne l’arrête : c’est l’inertie. Si sa vitesse change, il accélère ou ralentit. C’est une image utile pour les tendances, mais les marchés ne suivent pas des lois exactes.',
 'Un camion roule à 60 km/h : il ne s’arrête pas d’un coup. Un cours qui monte depuis 3 mois peut continuer, puis ralentir peu à peu avant de se retourner, ou se retourner d’un coup après une mauvaise nouvelle.',
 'Une tendance établie a tendance à continuer, mais une nouvelle inattendue peut la casser. D’où l’importance d’un plan de sortie.',
 'inertie|accelerat|lancee'],
['phys', 'Intermédiaire', 'Équilibre des forces : offre et demande',
 'Un objet est en équilibre quand les forces se compensent. Un prix d’échange s’établit là où la quantité que les acheteurs veulent acheter est égale à celle que les vendeurs veulent vendre.',
 'À 1 000 FCFA, 500 titres sont demandés et 800 offerts : les vendeurs sont pressés, le prix baisse. À 950 FCFA, 700 demandés et 700 offerts : équilibre, l’échange se fait à ce prix.',
 'Le carnet d’ordres montre ces forces. Beaucoup de vendeurs et peu d’acheteurs : le prix baisse ; l’inverse : il monte. Sur un titre peu échangé, un seul gros ordre peut tout changer.',
 'offre|demande|equilibre|carnet'],
['phys', 'Intermédiaire', 'Frottements : les frais',
 'En mécanique, les frottements font perdre de l’énergie à chaque mouvement. En trading, les frais (courtage, commissions, dépositaire) font perdre un petit pourcentage à chaque achat et chaque vente.',
 'Frais de 1,3 % par opération (1 % de courtage + 0,3 % de commissions). L’aller-retour coûte environ 2,6 %. Seuil de gain : (1,013 ÷ 0,987) − 1 ≈ 2,6 % : le cours doit monter de 2,6 % rien que pour ne rien perdre.',
 'Plus tu fais d’opérations, plus la friction grignote tes gains. Acheter et vendre sans arrêt, c’est un coût certain pour un gain incertain.',
 'frais|frottement|friction|courtage|seuil de gain'],
['phys', 'Avancé', 'Le ressort : retour vers la moyenne',
 'Plus on étire un ressort, plus il tire pour revenir. Image du retour à la moyenne : un prix très éloigné de sa moyenne récente a parfois tendance à s’en rapprocher. On mesure l’écart en écarts-types (z-score).',
 'Moyenne sur 20 jours = 10 000 FCFA, écart-type 200. Cours à 10 500 : z = (10 500 − 10 000) ÷ 200 = 2,5, un écart important. Un z proche de 0 : le cours est proche de sa moyenne.',
 'Un ressort peut aussi casser : un prix très éloigné peut l’être pour une bonne raison (résultats, dividende, scandale). Vérifie l’actualité avant d’agir.',
 'ressort|retour a la moyenne|z-score|ecart a la moyenne'],
['phys', 'Avancé', 'Signal et bruit : lisser avec une moyenne mobile',
 'Un signal est l’information utile, le bruit est l’agitation au hasard autour. Une moyenne mobile lisse le bruit : plus la fenêtre est longue, plus la courbe est lisse, mais plus le retard est grand.',
 'Clôtures : 100 ; 102 ; 101 ; 103 ; 104. Moyenne mobile sur 5 séances = (100 + 102 + 101 + 103 + 104) ÷ 5 = 510 ÷ 5 = 102. Le prix de 104 est au-dessus de 102 : il est plus haut que sa moyenne récente.',
 'Choisis ta fenêtre selon ton horizon. Une moyenne mobile ne prédit rien : elle résume le passé avec un retard.',
 'bruit|signal|moyenne mobile|lisser'],
['phys', 'Expert', 'Marche au hasard et racine du temps',
 'Quand un mouvement est fait de petits pas au hasard (comme avancer en tirant à pile ou face), l’écart typique après n pas grandit comme √n, pas comme n. La volatilité croît avec la racine du temps.',
 'Écart-type journalier 1 %. Sur 4 séances : 1 % × √4 = 2 %. Sur 25 séances : 1 % × √25 = 5 %. Sur 100 séances : 10 %.',
 'Pour savoir de combien un cours peut raisonnablement s’écarter sur un horizon donné, multiplie la volatilité journalière par la racine du nombre de séances. Les marchés réels ont des chocs plus gros que ce modèle.',
 'marche aleatoire|marche au hasard|racine du temps|diffusion'],
['phys', 'Expert', 'Cycles : période et amplitude',
 'Un cycle se décrit par sa période (durée d’un aller-retour), son amplitude (hauteur) et sa fréquence (nombre de cycles par durée). En finance, certains rythmes sont réguliers (publication de résultats, dividendes), d’autres sont des illusions.',
 'Un cours oscille entre 950 et 1 050 FCFA avec un aller-retour toutes les 10 séances : amplitude 50 FCFA de chaque côté de 1 000, période de 10 séances. Mais sur peu de cycles, c’est vite du hasard.',
 'Ne cherche des cycles que sur de longues périodes, avec une explication économique (résultats, saison agricole, calendrier), et vérifie-les sur des données différentes.',
 'cycle|periode|amplitude|saisonn|oscill']
];
function nomMod(k) { return MOD[k].replace(/^\S+\s+/, ''); }
var CH = {}, MN = {};
M.forEach(function (c) { var k = c[0]; MN[k] = (MN[k] || 0); c.id = k + '-' + MN[k]; MN[k]++; CH[c.id] = c; });
function texteChapitre(c) {
  return 'CHAPITRE : ' + c[2] + '\n(' + c[1] + ' · ' + MOD[c[0]] + ')\n\nL’IDÉE SIMPLE\n' + c[3] + '\n\nEXEMPLE EN FCFA\n' + c[4] + '\n\nEN TRADING\n' + c[5];
}
function vus() { return Object.keys(D.fait).filter(function (k) { return CH[k]; }).map(function (k) { return CH[k][2]; }); }
function chercherChap(q) {
  var n = sans(q), best = null, sc = 0;
  M.forEach(function (c) { var s = 0; c[6].split('|').forEach(function (m) { if (m && n.indexOf(m) >= 0) s += m.length; }); if (s > sc) { sc = s; best = c; } });
  return sc >= 5 ? best : null;
}

/* ---- Les 119 matières universitaires de l'appli (15 facultés) : [faculté, [[matière, [notions]]]] ---- */
var U = [["Médecine et santé",[["Anatomie",["squelette et articulations","système nerveux","appareil cardiovasculaire"]],["Physiologie",["homéostasie","système respiratoire","système endocrinien"]],["Biochimie médicale",["métabolisme du glucose","enzymes","protéines et acides nucléiques"]],["Pharmacologie",["pharmacocinétique","interactions médicamenteuses","effets indésirables"]],["Pathologie et diagnostic",["raisonnement clinique","examens complémentaires","diagnostic différentiel"]],["Santé publique et épidémiologie",["incidence et prévalence","prévention","vaccination et dépistage"]],["Soins infirmiers et obstétricaux",["hygiène et asepsie","surveillance du patient","suivi de grossesse"]],["Odontologie",["caries et parodontopathies","prévention","soins conservateurs"]],["Nutrition et diététique",["besoins énergétiques","macronutriments et micronutriments","malnutrition"]]]],["Sciences fondamentales",[["Analyse mathématique",["limites et continuité","dérivation","intégration"]],["Algèbre linéaire",["systèmes linéaires","matrices et déterminants","valeurs propres"]],["Probabilités et statistiques",["lois de probabilité","estimation","tests d'hypothèses"]],["Physique mécanique",["lois de Newton","énergie et travail","oscillations"]],["Électromagnétisme",["loi de Coulomb","induction","équations de Maxwell"]],["Physique quantique",["dualité onde-corpuscule","équation de Schrödinger","principe d'incertitude"]],["Chimie générale",["structure atomique","liaisons chimiques","équilibres chimiques"]],["Chimie organique",["groupes fonctionnels","mécanismes réactionnels","stéréochimie"]],["Biologie cellulaire",["membrane et organites","division cellulaire","communication cellulaire"]],["Génétique",["lois de Mendel","ADN et ARN","mutations"]],["Géologie et sciences de la Terre",["tectonique des plaques","roches et minéraux","ressources et risques naturels"]]]],["Ingénierie et technologie",[["Génie civil",["résistance des matériaux","béton armé","géotechnique"]],["Génie électrique",["circuits électriques","machines électriques","réseaux de distribution"]],["Génie mécanique",["statique et dynamique","thermodynamique","conception assistée par ordinateur"]],["Génie chimique",["bilans matière et énergie","réacteurs","opérations unitaires"]],["Électronique et télécommunications",["composants électroniques","traitement du signal","réseaux et antennes"]],["Informatique et algorithmique",["structures de données","complexité","programmation"]],["Intelligence artificielle et science des données",["apprentissage supervisé","évaluation des modèles","éthique de l'IA"]],["Cybersécurité",["cryptographie","gestion des vulnérabilités","sensibilisation des utilisateurs"]],["Génie logiciel",["analyse des besoins","tests","méthodes agiles"]],["Énergies renouvelables",["solaire et éolien","stockage","efficacité énergétique"]],["Génie industriel et logistique",["planification","gestion des stocks","qualité et amélioration continue"]]]],["Droit et sciences politiques",[["Droit civil",["personnes et famille","contrats","responsabilité civile"]],["Droit pénal",["légalité des délits et des peines","présomption d'innocence","procédure pénale"]],["Droit constitutionnel",["séparation des pouvoirs","droits fondamentaux","contrôle de constitutionnalité"]],["Droit des affaires",["sociétés commerciales","contrats commerciaux","procédures collectives"]],["Droit du travail",["contrat de travail","rupture du contrat","santé et sécurité"]],["Droit international public",["sources du droit international","droits de l'homme","règlement des différends"]],["Droit de l'environnement",["principe de précaution","pollueur-payeur","études d'impact"]],["Relations internationales",["théories des relations internationales","organisations internationales","coopération et conflits"]],["Sciences politiques et administration publique",["systèmes politiques","politiques publiques","gouvernance locale"]]]],["Économie et gestion",[["Microéconomie",["offre et demande","élasticité","concurrence"]],["Macroéconomie",["PIB et croissance","chômage","politique monétaire et budgétaire"]],["Économie du développement",["indicateurs de développement","microfinance","politiques publiques"]],["Comptabilité",["partie double","bilan et compte de résultat","amortissements"]],["Finance d'entreprise",["valeur actuelle nette","coût du capital","gestion du risque"]],["Marketing",["segmentation et ciblage","mix marketing","étude de marché"]],["Management et ressources humaines",["recrutement et intégration","motivation","évaluation des performances"]],["Entrepreneuriat",["modèle économique","plan d'affaires","financement"]],["Audit et contrôle de gestion",["tableaux de bord","contrôle interne","analyse des écarts"]],["Commerce international",["incoterms","paiements internationaux","réglementation douanière"]],["Gestion de projet",["planification","gestion des risques","suivi et clôture"]]]],["Lettres, langues et communication",[["Linguistique",["phonétique","syntaxe","sémantique"]],["Littérature française",["genres littéraires","courants et mouvements","analyse de texte"]],["Littératures africaines et comparées",["oralité et écriture","littérature postcoloniale","analyse comparée"]],["Langue anglaise",["grammaire","expression orale","rédaction"]],["Traduction et interprétation",["techniques de traduction","terminologie","interprétation consécutive"]],["Journalisme",["vérification des faits","écriture journalistique","déontologie"]],["Communication des organisations",["stratégie de communication","relations presse","gestion de crise"]],["Rhétorique et argumentation",["structure d'un discours","arguments et contre-arguments","sophismes"]],["Espagnol et langues romanes",["grammaire comparée","expression","civilisation"]],["Langues et cultures arabes",["écriture et phonologie","grammaire","littérature"]]]],["Sciences humaines et sociales",[["Histoire",["critique des sources","chronologie","histoire de l'Afrique et du monde"]],["Géographie",["cartographie","géographie humaine","aménagement"]],["Sociologie",["socialisation","inégalités","méthodes d'enquête"]],["Anthropologie",["parenté","rituels et symboles","terrain ethnographique"]],["Psychologie clinique",["entretien clinique","évaluation","éthique du soin"]],["Psychologie du développement",["stades du développement","attachement","adolescence"]],["Psychologie sociale",["stéréotypes et préjugés","conformité","attitudes"]],["Philosophie",["logique","éthique","philosophie politique"]],["Archéologie",["fouille","datation","conservation"]],["Démographie",["natalité et mortalité","migrations","pyramide des âges"]],["Travail social",["écoute et accompagnement","intervention communautaire","droits sociaux"]]]],["Éducation et formation",[["Pédagogie",["objectifs pédagogiques","méthodes actives","gestion de classe"]],["Didactique des disciplines",["obstacles d'apprentissage","progression","activités"]],["Psychologie de l'éducation",["motivation","styles d'apprentissage","difficultés scolaires"]],["Évaluation des apprentissages",["évaluation formative","grilles critériées","rétroaction"]],["Technologies éducatives",["plateformes d'apprentissage","ressources ouvertes","enseignement hybride"]],["Éducation inclusive",["différenciation pédagogique","accessibilité","partenariat avec les familles"]]]],["Arts, culture et patrimoine",[["Arts plastiques",["composition","couleur","techniques"]],["Musicologie",["théorie musicale","histoire de la musique","ethnomusicologie"]],["Théâtre et cinéma",["dramaturgie","mise en scène","langage cinématographique"]],["Histoire de l'art",["périodes artistiques","iconographie","analyse d'œuvre"]],["Design graphique",["typographie","mise en page","identité visuelle"]],["Danse",["rythme","technique","chorégraphie"]],["Patrimoine et muséologie",["conservation","médiation culturelle","scénographie"]],["Photographie et audiovisuel",["exposition et cadrage","montage","narration visuelle"]]]],["Agronomie, environnement et vétérinaire",[["Agronomie",["fertilisation","rotation des cultures","amélioration des plantes"]],["Productions animales",["alimentation animale","reproduction","santé animale"]],["Sciences du sol",["texture et structure","matière organique","érosion"]],["Foresterie",["inventaire forestier","sylviculture","agroforesterie"]],["Sciences de l'environnement",["biodiversité","pollution","changement climatique"]],["Hydrologie et gestion de l'eau",["cycle de l'eau","assainissement","irrigation"]],["Agroalimentaire",["procédés de transformation","qualité et sécurité","emballage"]],["Climatologie",["circulation atmosphérique","mesures climatiques","adaptation"]],["Médecine vétérinaire",["diagnostic animal","zoonoses","prévention et vaccination"]]]],["Architecture et urbanisme",[["Architecture",["programme et site","composition","construction"]],["Urbanisme",["plan d'urbanisme","mobilité","espaces publics"]],["Aménagement du territoire",["développement local","infrastructures","planification"]],["Topographie et géomatique",["levés","systèmes d'information géographique","télédétection"]],["Design d'intérieur",["ergonomie","lumière","matériaux"]]]],["Religions et éthique",[["Sciences des religions comparées",["méthode comparée","rituels et textes","religion et société"]],["Théologie chrétienne",["Bible et exégèse","histoire de l'Église","éthique chrétienne"]],["Études islamiques",["Coran et sciences associées","histoire de l'islam","jurisprudence"]],["Histoire des religions",["religions traditionnelles africaines","religions du monde","sécularisation"]],["Éthique et philosophie morale",["théories éthiques","bioéthique","éthique des affaires"]]]],["Sport et sciences du mouvement",[["Physiologie de l'exercice",["filières énergétiques","endurance et force","récupération"]],["Entraînement sportif",["périodisation","charge d'entraînement","prévention des blessures"]],["Management du sport",["organisation","financement","communication"]],["Biomécanique",["cinématique","forces","analyse gestuelle"]],["Éducation physique et sportive",["motricité","sécurité","pédagogie sportive"]]]],["Tourisme et hôtellerie",[["Gestion hôtelière",["accueil","gestion des revenus","qualité de service"]],["Tourisme durable",["écotourisme","impact local","valorisation du patrimoine"]],["Gastronomie et arts culinaires",["techniques de base","hygiène","gestion de cuisine"]],["Événementiel",["planification","budget","logistique"]]]],["Sciences de la vie",[["Microbiologie",["bactéries et virus","stérilisation","antibiotiques et résistance"]],["Biotechnologie",["fermentation","génie génétique","bioéthique"]],["Biologie moléculaire",["réplication","transcription","PCR"]],["Zoologie",["classification","comportement","adaptations"]],["Botanique",["anatomie des plantes","photosynthèse","systématique"]]]]];

/* ---- Formation (12 leçons) ; le 4e élément liste les chapitres de maths à revoir pour cette leçon ---- */
var L = [
['Débutant', 'La bourse et la BRVM', 'Une action est une part d’entreprise. La BRVM, à Abidjan, est la bourse commune des 8 pays de l’UEMOA. Tu gagnes si le prix monte ou par les dividendes, et tu peux perdre.', ['base-0']],
['Débutant', 'Ouvrir ton compte', 'Seule une SGI agréée passe tes ordres. Vérifie-la sur brvm.org, demande sa grille de frais et ne verse jamais d’argent sur un compte personnel.', []],
['Débutant', 'Acheter et vendre', 'Donne le sens, le symbole, la quantité, un prix limite et la durée. Limite : ton maximum à l’achat, ton minimum à la vente. Règlement à J+2.', ['base-2', 'base-3']],
['Intermédiaire', 'Frais et seuil de gain', 'Commissions BRVM 0,2 % et dépositaire 0,1 %, plus le courtage de ta SGI, à l’achat et à la vente. Le cours doit d’abord couvrir ces frais.', ['base-0', 'phys-3']],
['Intermédiaire', 'Liquidité', 'Certaines actions s’échangent très peu : difficile de revendre. Regarde le volume avant d’acheter.', ['phys-2']],
['Intermédiaire', 'Gérer le risque', 'Ne risque que 1 à 2 % de ton capital par idée. Fixe avant d’acheter le prix où tu reconnais ton erreur. Diversifie.', ['base-1', 'proba-5', 'proba-7', 'proba-8']],
['Avancé', 'Analyser une société', 'Regarde le bénéfice sur plusieurs années, le PER (cours divisé par bénéfice par action) comparé au secteur, et le rendement du dividende.', ['base-4', 'stat-0']],
['Avancé', 'Tendance et niveaux', 'Sommets et creux qui montent : tendance haussière. Support : plancher. Résistance : plafond. Sur un titre peu échangé, ces signaux sont fragiles.', ['analyse-1', 'analyse-3', 'phys-5']],
['Avancé', 'Repérer une opportunité', 'Entreprise rentable, prix raisonnable, volume suffisant, nouvelle pas encore intégrée, et plan de sortie. S’il manque un point, attends.', ['proba-2', 'proba-4']],
['Expert', 'Portefeuille', 'Répartis entre plusieurs secteurs, garde des liquidités et compare ta performance nette à l’indice BRVM Composite.', ['stat-3', 'proba-5']],
['Expert', 'Journal et psychologie', 'Note pourquoi tu achètes, ton prix, ta sortie et ton émotion. Pas d’achat par peur de rater, pas de revanche après une perte.', ['proba-1', 'stat-5']],
['Expert', 'Arnaques', 'Fuis tout gain garanti. Forex et crypto en ligne n’offrent pas la protection du marché agréé UEMOA : le risque de tout perdre est réel.', ['proba-2', 'stat-7']]];

/* ---- Questions ---- */
var reponses = {};
window.__traderCoachDone = function (id, j) { var f = reponses[id]; delete reponses[id]; if (f) f(j); };
function moteur(t) {
  try {
    var r = N && N.moteurRepondre ? N.moteurRepondre(t, true) : '';
    var j = r ? JSON.parse(r) : null;
    return j && j.m && j.m.length ? j.m.join('\n\n') : '';
  } catch (e) { return ''; }
}
function local(q, o) {
  o = o || {};
  if (o.mode === 'cours') {
    if (o.chap && CH[o.chap]) return texteChapitre(CH[o.chap]) + '\n\n(Cours détaillé par l’IA indisponible : voici la version courte.)';
    var m = moteur('cours de ' + (o.chapitre || o.matiere || q));
    if (m) return m;
  }
  var t = classes().filter(function (k) { return new RegExp('\\b' + k + '\\b', 'i').test(q); });
  if (t.length) return t.map(ligne).join(' ; ') + '. Vérifie ses résultats, son volume et l’actualité avant de décider.';
  var c = chercherChap(q);
  if (c) return texteChapitre(c);
  if (/heure|date|ouvert|horaire|séance/i.test(q)) return 'Il est ' + heure() + ' à Abidjan. ' + seance().join('. ');
  if (/point|march|hausse|baisse|opportun/i.test(q)) return point();
  var mots = [[/acheter|vendre|ordre/i, 2], [/sgi|compte|commencer/i, 1], [/frais|gain|gagner/i, 3], [/risque|stop|perd/i, 5], [/arnaque|crypto|forex/i, 11], [/analys|per\b|dividende/i, 6]];
  for (var i = 0; i < mots.length; i++) if (mots[i][0].test(q)) return L[mots[i][1]][2];
  var mm = moteur(q);
  if (mm) return mm;
  return 'Sans clé IA je réponds sur les cours, les horaires, les bases et les chapitres de maths. Pour les questions libres, ajoute une clé dans l’assistant, onglet « Cours détaillés ».';
}
var lec = D.lec || 0;
function direct() {
  return ('Heure Abidjan : ' + heure() + '\n' + point() + '\nCours : ' + classes().map(ligne).join(' ; ') + '\nTitres : ' + D.actu.map(function (a) { return a.t; }).join(' | ')).slice(0, 2600);
}
function une(t) { return String(t).replace(/[\r\n]+/g, ' ').replace(/=/g, ' ').trim(); }
function entete(o) {
  var h = ['MODE=' + (o.mode === 'cours' ? 'cours' : 'question'), 'NIVEAU=' + (o.niveau || D.niv)], mat = o.matiere || D.mat, v = vus();
  if (mat) h.push('MATIERE=' + une(mat));
  if (o.chapitre) h.push('CHAPITRE=' + une(o.chapitre));
  h.push('PARCOURS=' + une('Leçon ' + (lec + 1) + ' sur ' + L.length + ' (' + L[lec][0] + ' : ' + L[lec][1] + ') ; chapitres de maths compris : ' + v.length + ' sur ' + M.length + (v.length ? ' (' + v.slice(-8).join(', ') + ')' : '')));
  if (D.hist.length) h.push('HISTORIQUE=' + une(D.hist.map(function (x) { return 'Q : ' + x[0] + ' R : ' + x[1]; }).join(' || ')));
  return h.join('\n') + '\n---\n';
}
function memo(q, r) {
  D.hist.push([q.slice(0, 160), r.replace(/\s+/g, ' ').slice(0, 220)]);
  while (D.hist.length > 3) D.hist.shift();
  garder();
}
function demander(q, f, o) {
  o = o || {};
  if (!N || !N.traderCoachAsync) { f(local(q, o)); return; }
  var id = 'q' + (++num), fini = false;
  function fin(x) { if (fini) return; fini = true; f(x); }
  reponses[id] = function (j) {
    var r = {}; try { r = JSON.parse(j); } catch (e) {}
    if (r.ok) { if (o.mode !== 'cours') memo(q, r.texte); fin(r.texte); }
    else fin(local(q, o) + (r.err ? '\n(IA indisponible : ' + r.err + ')' : ''));
  };
  setTimeout(function () { if (!fini) { delete reponses[id]; fin(local(q, o) + '\n(L’IA n’a pas répondu à temps : réessaie dans un instant.)'); } }, 150000);
  N.traderCoachAsync(id, q, entete(o) + direct());
}

/* ---- Interface ---- */
var box = el('div'); box.className = 'tc'; host.insertBefore(box, host.firstChild);
el('h3', '🧑🏾‍🏫 Coach Trader CI en direct', box);
var hor = el('b', '', box), sea = el('div', '', box), syn = el('div', '', box); syn.className = 'dim';
var bVoix = btn('', function () { D.voix = !D.voix; if (!D.voix) taire(); garder(); majVoix(); }, box);
function majVoix() { bVoix.textContent = D.voix ? '🔊 Voix activée' : '🔇 Voix désactivée'; }
btn('🔁 Écouter', function () { dire(dernier || point()); }, box); btn('⏹ Stop', taire, box);
var menu = el('div', null, box), vue = el('div', '', box); vue.style.whiteSpace = 'pre-wrap';
var onglet = 'point', sortie = '';
var mv = { mod: 'base', ch: '', ia: '' }, mq = '', mo = null, miaTexte = '';
var LIBRES = ['maths', 'mat', 'calc', 'q'];
[['point', '📊 Le point'], ['actu', '📰 Actu'], ['form', '🎓 Formation'], ['maths', '🧮 Maths'], ['mat', '📚 Matières'], ['calc', '🧾 Ordre'], ['q', '💬 Question']].forEach(function (o) {
  btn(o[1], function () { onglet = o[0]; afficher(true); if (o[0] === 'point') dire(point()); }, menu, 'mini');
});
function champ(nom, v) { el('div', nom, vue); var i = el('input', null, vue); i.value = v; return i; }
function ouvrir(id) { var c = CH[id]; if (!c) return; onglet = 'maths'; mv.mod = c[0]; mv.ch = id; mv.ia = ''; afficher(true); }
function niveaux(p) {
  var r = el('div', null, p);
  ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'].forEach(function (n) { btn(n, function () { D.niv = n; garder(); afficher(true); }, r, D.niv === n ? 'mini on' : 'mini'); });
}
function zone(p, texte) { var z = el('div', texte || '', p); z.style.whiteSpace = 'pre-wrap'; if (texte) z.className = 'coach'; return z; }

function vueMaths() {
  var n = vus().length;
  el('div', 'Maths, physique, calcul d’analyse, probabilités et statistiques expliqués très simplement, avec des exemples en FCFA. Du débutant à l’expert. Chapitres compris : ' + n + ' sur ' + M.length + '.', vue);
  var mm = el('div', null, vue);
  Object.keys(MOD).forEach(function (k) { btn(MOD[k], function () { mv.mod = k; mv.ch = ''; mv.ia = ''; afficher(true); }, mm, k === mv.mod ? 'mini on' : 'mini'); });
  if (!mv.ch || !CH[mv.ch]) {
    M.forEach(function (c) {
      if (c[0] !== mv.mod) return;
      var b = btn((D.fait[c.id] ? '✅ ' : '▫️ ') + c[1] + ' · ' + c[2], function () { ouvrir(c.id); }, vue, 'wide');
      b.style.textAlign = 'left';
    });
    return;
  }
  var c = CH[mv.ch], t = texteChapitre(c), b = el('div', t, vue); b.className = 'pos'; b.style.whiteSpace = 'pre-wrap';
  var rep = zone(vue, mv.ia);
  btn('🔊 Écouter', function () { dire(t); }, vue, 'mini');
  btn(D.fait[c.id] ? '✅ Compris (retirer)' : '✅ J’ai compris', function () { if (D.fait[c.id]) delete D.fait[c.id]; else D.fait[c.id] = 1; garder(); afficher(true); }, vue, 'mini');
  btn('🤖 Cours détaillé', function () {
    rep.className = 'coach'; rep.textContent = 'Le coach prépare ton cours détaillé… (10 à 40 secondes)';
    demander('Donne-moi le cours détaillé et très simple sur : ' + c[2] + '.', function (x) { mv.ia = x; rep.className = 'coach'; rep.textContent = x; dire(x); }, { mode: 'cours', chap: c.id, niveau: c[1], matiere: MATIERE_LIEE[c[0]], chapitre: nomMod(c[0]) + ' : ' + c[2] });
  }, vue, 'mini');
  btn('❓ Poser une question', function () { sortie = ''; onglet = 'q'; mv.ia = ''; afficher(true); }, vue, 'mini');
  var idx = M.filter(function (x) { return x[0] === c[0]; }).indexOf(c), liste = M.filter(function (x) { return x[0] === c[0]; });
  btn('◀', function () { ouvrir(liste[(idx + liste.length - 1) % liste.length].id); }, vue, 'mini');
  btn('📋 Liste', function () { mv.ch = ''; mv.ia = ''; afficher(true); }, vue, 'mini');
  btn('▶', function () { ouvrir(liste[(idx + 1) % liste.length].id); }, vue, 'mini');
}

function vueMat() {
  el('div', 'Les 119 matières universitaires (15 facultés) sont branchées sur le coach : il s’en sert pour répondre à tes questions et à tes cours, tout au long de la formation. Touche une matière, puis une notion pour demander un cours relié au trading.', vue);
  if (D.mat) { var cur = el('div', '🎯 Matière utilisée pour tes questions : ' + D.mat, vue); cur.className = 'note'; btn('✖ Ne plus fixer', function () { D.mat = ''; garder(); afficher(true); }, vue, 'mini'); }
  if (mo) {
    var d = mo, h = el('div', d[0] + ' — ' + d[2], vue); h.className = 'pos';
    var rep = zone(vue, miaTexte);
    d[1].forEach(function (nt) {
      btn('📖 ' + nt, function () {
        rep.className = 'coach'; rep.textContent = 'Le coach prépare le cours « ' + nt + ' »… (10 à 40 secondes)';
        demander('Donne-moi le cours détaillé et très simple sur « ' + nt + ' » (matière : ' + d[0] + '), puis explique en quoi cela aide à comprendre le trading et les marchés.', function (x) { miaTexte = x; rep.className = 'coach'; rep.textContent = x; dire(x); }, { mode: 'cours', matiere: d[0], chapitre: d[0] + ' : ' + nt });
      }, vue, 'wide');
    });
    btn(D.mat === d[0] ? '🎯 Matière fixée' : '🎯 Utiliser pour mes questions', function () { D.mat = D.mat === d[0] ? '' : d[0]; garder(); afficher(true); }, vue, 'mini');
    btn('📋 Retour aux matières', function () { mo = null; miaTexte = ''; afficher(true); }, vue, 'mini');
    return;
  }
  var i = el('input', null, vue); i.placeholder = 'Chercher une matière (ex. probabilités, droit, finance)'; i.value = mq;
  var lst = el('div', '', vue);
  function remplir() {
    lst.textContent = '';
    var n = sans(mq.trim()), nb = 0;
    U.forEach(function (f) {
      var ms = f[1].filter(function (m) { return !n || sans(m[0] + ' ' + m[1].join(' ') + ' ' + f[0]).indexOf(n) >= 0; });
      if (!ms.length) return;
      nb += ms.length;
      var dt = el('details', null, lst), sm = el('summary', f[0] + ' (' + ms.length + ')', dt);
      if (n) dt.open = true;
      ms.forEach(function (m) { btn(m[0], function () { mo = [m[0], m[1], f[0]]; miaTexte = ''; afficher(true); }, dt, 'mini'); });
    });
    if (!nb) el('div', 'Aucune matière trouvée.', lst);
  }
  i.oninput = function () { mq = i.value; remplir(); };
  remplir();
}

function afficher(force) {
  if (!force && LIBRES.indexOf(onglet) >= 0) return;
  vue.textContent = '';
  if (onglet === 'point') { el('div', point(), vue); btn('🔄 Actualiser', function () { lireCours(); lireActu(); }, vue, 'mini'); }
  if (onglet === 'actu') D.actu.forEach(function (a) { var t = a.t + '\n' + new Date(a.d).toLocaleString('fr-FR', { timeZone: 'UTC' }) + '\n💡 ' + expliquer(a.t); var d = el('div', t, vue); d.className = 'pos'; d.onclick = function () { dire(t); }; });
  if (onglet === 'actu' && !D.actu.length) el('div', 'Actualités pas encore reçues.', vue);
  if (onglet === 'form') {
    var l = L[lec], t = 'Leçon ' + (lec + 1) + ' sur ' + L.length + ' (' + l[0] + ') : ' + l[1] + '.\n' + l[2];
    el('div', t, vue);
    if (l[3] && l[3].length) {
      el('div', '🧮 Maths à connaître pour cette leçon :', vue);
      l[3].forEach(function (id) { if (CH[id]) btn((D.fait[id] ? '✅ ' : '▫️ ') + CH[id][2], function () { ouvrir(id); }, vue, 'mini'); });
    }
    btn('◀', function () { lec = (lec + L.length - 1) % L.length; D.lec = lec; garder(); afficher(true); }, vue, 'mini');
    btn('🔊 Explique', function () { dire(t); }, vue, 'mini');
    btn('Suivante ▶', function () { lec = (lec + 1) % L.length; D.lec = lec; garder(); afficher(true); dire('Leçon suivante : ' + L[lec][1] + '. ' + L[lec][2]); }, vue, 'mini');
  }
  if (onglet === 'maths') vueMaths();
  if (onglet === 'mat') vueMat();
  if (onglet === 'calc') {
    var s = champ('Symbole (ex. SNTS)', 'SNTS'), p = champ('Prix limite (vide = dernier cours)', ''), qte = champ('Quantité', 10), fr = champ('Courtage de ta SGI en %', D.frais), r = el('div', '', vue);
    btn('Calculer achat et vente', function () {
      var k = s.value.trim().toUpperCase(), c = D.cours[k], px = +p.value || (c && c[0]), n = +qte.value, f = (+String(fr.value).replace(',', '.') + 0.3) / 100;
      if (!px || !(n > 0)) { r.textContent = 'Indique un symbole connu ou un prix, et une quantité.'; return; }
      D.frais = +String(fr.value).replace(',', '.'); garder();
      var F = function (x) { return Math.round(x).toLocaleString('fr-FR') + ' FCFA'; };
      r.textContent = 'Achat : ' + F(px * n * (1 + f)) + ' frais compris (hors taxes éventuelles).\nTu ne gagnes qu’en revendant au-dessus de ' + F(px * (1 + f) / (1 - f)) + ' l’action.\nVente à ce prix d’achat : tu récupères ' + F(px * n * (1 - f)) + '.';
      dire(r.textContent);
    }, vue, 'mini');
  }
  if (onglet === 'q') {
    el('div', 'Pose n’importe quelle question : trading, maths, physique, probabilités, statistiques ou une des 119 matières. Niveau de tes réponses :', vue);
    niveaux(vue);
    if (D.mat) { var cm = el('div', '🎯 Matière fixée : ' + D.mat, vue); cm.className = 'note'; btn('✖ Ne plus fixer', function () { D.mat = ''; garder(); afficher(true); }, vue, 'mini'); }
    var i = champ('Ta question au coach', ''), rep = zone(vue, sortie), occupe = false;
    btn('Demander', function () {
      if (!i.value.trim() || occupe) return;
      occupe = true; rep.className = 'coach'; rep.textContent = 'Le coach réfléchit…';
      demander(i.value.trim(), function (x) { occupe = false; sortie = x; rep.className = 'coach'; rep.textContent = x; dire(x); });
    }, vue, 'mini');
    el('div', 'Questions rapides :', vue);
    ['Explique-moi la dérivée très simplement', 'Comment calculer l’espérance d’un trade ?', 'C’est quoi l’écart-type et pourquoi ça mesure le risque ?', 'Pourquoi les frais comptent autant ?', 'Comment lire un graphique de cours ?'].forEach(function (x) {
      btn(x, function () { i.value = x; }, vue, 'mini');
    });
  }
}

/* ---- Synchronisation ---- */
var phase = '';
function tic() {
  if (!actif()) return;
  var s = seance(), now = Date.now(), ouvert = s[0] !== 'Fermé' && s[0] !== 'Pas encore ouvert';
  hor.textContent = '🕒 Abidjan : ' + heure(); sea.textContent = 'BRVM : ' + s[0]; syn.textContent = etat;
  if (now - tCours > (ouvert ? 60000 : 900000)) lireCours();
  if (now - tActu > 300000) lireActu();
  if (phase && phase !== s[0]) { dire('BRVM : ' + s.join('. ')); afficher(); }
  phase = s[0];
}
setInterval(tic, 1000);
window.addEventListener('trader-coach', function (e) { if (e.detail.indexOf('💡') !== 0) dire(e.detail); });
[].forEach.call(document.querySelectorAll('.tab-btn'), function (b) { b.addEventListener('click', function () { if (b.getAttribute('data-tab') !== 'trader') taire(); else setTimeout(tic, 50); }); });
majVoix(); afficher(true); tic();
})();

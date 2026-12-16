/* Forme, buts, absences et actualités pour le robot Betclic (v2).
   Sources non officielles et sans clé : ESPN (matchs, forme, classements, blessés NBA/NFL/NHL/MLB), Fantasy Premier League (blessés
   et suspendus de Premier League), Google Actualités édition Côte d'Ivoire (titres de presse, notés blessure / suspension / retour).
   Une donnée introuvable reste absente, rien n'est inventé. Les dates et heures sont celles d'Abidjan (heure du serveur Betclic).
   Le résultat (window.BetclicStats.pour()) est lu par analyserMatch() dans index.html :
     pm  = chances estimées par le modèle de buts (1, N, 2) · w = poids du modèle dans le mélange avec les cotes
     a/s = signal simple (matchs sans modèle : tennis, basket…) · alD/alE = alerte forte sur l'équipe à domicile / à l'extérieur */
(function(w){
  'use strict';
  const R = w.BetclicRobot; if(!R) return;
  const ESPN = 'https://site.api.espn.com/apis/site/v2/sports/', ESPN2 = 'https://site.api.espn.com/apis/v2/sports/';
  const US = ['basketball/nba', 'football/nfl', 'hockey/nhl', 'baseball/mlb'];
  const LIGUES = ['eng.1','esp.1','ita.1','ger.1','fra.1','uefa.champions','uefa.europa','uefa.europa.conf','ned.1','por.1','eng.2','tur.1','bel.1','sco.1','usa.1','bra.1','arg.1','mex.1','cyp.1','den.1','fra.2','gre.1','isr.1',
    'eng.3','esp.2','ita.2','ger.2','aus.1','ksa.1','jpn.1','chn.1','sui.1','aut.1','nor.1','swe.1','cze.1','rou.1','rus.1','col.1','chi.1','uru.1',
    'rsa.1','ind.1','irl.1','fin.1','par.1','per.1','ecu.1','tha.1',
    'sco.2','sco.3','sco.4','eng.4'];
  // retirés d'après les diagnostics du 15/12/2026 : ESPN n'a pas de classement à ces codes (kor.1, pol.1, cro.1, srb.1, alg.1, egy.1, mar.1, tun.1, ltu.1, lva.1, est.1, ukr.1, bul.1, hun.1, svk.1, svn.1, uae.1, qat.1)
  const SOCCER = ['eng.1','esp.1','ita.1','ger.1','fra.1','uefa.champions','uefa.europa','uefa.europa.conf','ned.1','por.1','eng.2','tur.1','caf.champions'].map(x => 'soccer/' + x);
  const FR = { naples:'napoli', 'seville':'sevilla', barcelone:'barcelona', francfort:'eintracht frankfurt', cologne:'koln', mayence:'mainz', fribourg:'freiburg', genes:'genoa', come:'como', rome:'roma', venise:'venezia', parme:'parma', copenhague:'copenhagen', salzbourg:'salzburg', 'bruges':'club brugge', gerone:'girona', majorque:'mallorca', valence:'valencia', hambourg:'hamburg', breme:'werder bremen', augsbourg:'augsburg', 'paris sg':'paris saint germain', olympiakos:'olympiacos', 'la gantoise':'gent',
    saragosse:'real zaragoza', 'real saragosse':'real zaragoza', carthagene:'cartagena', bologne:'bologna', palerme:'palermo', 'la corogne':'deportivo la coruna', cadix:'cadiz', bale:'basel', nuremberg:'nurnberg', hanovre:'hannover', brunswick:'braunschweig', 'saint gall':'st gallen',
    'dynamo kiev':'dynamo kyiv', 'chakhtar donetsk':'shakhtar donetsk', 'spartak moscou':'spartak moscow', 'slavia prague':'slavia praha', 'sparta prague':'sparta praha', 'legia varsovie':'legia warszawa', cracovie:'cracovia', 'etoile rouge belgrade':'red star belgrade' };
  const GN = 'https://news.google.com/rss/', LOC = 'hl=fr&gl=CI&ceid=CI:fr';
  const CORE = 'https://sports.core.api.espn.com/v2/sports/soccer/leagues/', BBC = 'https://feeds.bbci.co.uk/sport/';
  // actualités du monde, tous sports : BBC Sport (RSS), ESPN (JSON, un flux par sport) et Google Actualités (requêtes par sport)
  const FLUX_BBC = [['Tous les sports', ''], ['Football', 'football/'], ['Football africain', 'africa/'], ['Tennis', 'tennis/'], ['Basket', 'basketball/'], ['Rugby', 'rugby-union/'], ['Cricket', 'cricket/'], ['Formule 1', 'formula1/'], ['Golf', 'golf/'], ['Boxe', 'boxing/'], ['Athlétisme', 'athletics/'], ['Cyclisme', 'cycling/']];
  const FLUX_ESPN = [['Football', 'soccer/eng.1'], ['Football', 'soccer/esp.1'], ['Football', 'soccer/ita.1'], ['Football', 'soccer/ger.1'], ['Football', 'soccer/fra.1'], ['Football', 'soccer/uefa.champions'], ['Basket', 'basketball/nba'], ['Tennis', 'tennis/atp'], ['Tennis', 'tennis/wta'],
    ['Football américain', 'football/nfl'], ['Hockey', 'hockey/nhl'], ['Baseball', 'baseball/mlb'], ['MMA', 'mma/ufc'], ['Formule 1', 'racing/f1'], ['Golf', 'golf/pga']];
  const FLUX_GN = [['Tennis', 'tennis when:1d'], ['Basket', 'basketball OR NBA OR EuroLeague when:1d'], ['Rugby', 'rugby when:1d'], ['Cricket', 'cricket when:1d'], ['MMA', 'UFC OR MMA OR boxe OR boxing when:1d'], ['Formule 1', 'Formule 1 OR MotoGP OR Formula 1 when:1d'],
    ['Football africain', 'CAF OR « football africain » OR Éléphants when:1d'], ['Mercato', 'mercato OR transfert OR transfer when:1d'], ['Handball et volley', 'handball OR volleyball when:1d'], ['Cyclisme et athlétisme', 'cyclisme OR athlétisme when:1d']];
  const H_DOMICILE = 1.12;            // avantage du terrain sur les buts (≈ 1,25 fois plus de buts à domicile qu'à l'extérieur)
  const RHO = -0.1;                   // Dixon-Coles : les 0-0 et 1-1 sont un peu plus fréquents qu'avec des tirs indépendants
  const MIN = 60000;

  const now = () => w.BetclicJournal && w.BetclicJournal.maintenant ? w.BetclicJournal.maintenant() : Date.now();
  const abj = (t, o) => new Intl.DateTimeFormat('fr-FR', Object.assign({ timeZone:'Africa/Abidjan', day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' }, o)).format(new Date(t));
  const hms = t => abj(t, { day: undefined, month: undefined, second: '2-digit' });
  const ilya = t => { const m = Math.max(0, Math.round((now() - t) / MIN)); return m < 1 ? 'à l’instant' : m < 60 ? 'il y a ' + m + ' min' : m < 1440 ? 'il y a ' + Math.floor(m / 60) + ' h' : 'il y a ' + Math.floor(m / 1440) + ' j'; };
  const fr1 = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');
  const pc = x => Math.round(x * 100) + ' %';
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));

  let ligueParId = {}, slugsAjoutes = [], echecClassements = [], n = 0, infoClassement = '', matchs = [], data = {}, news = {}, general = [], maj = 0, majActus = 0, occupe = false, derniereTentative = 0, sansClassement = [], echantillon = '', nbLeagues = 0, nbMem = 0, nbCore = 0, nbStand = 0, nbTrouves = 0, nbIdentifies = 0, nbHors = 0, dernierEv = [], coreRefus = [], monde = [], majMonde = 0, enCours = null;
  const attentes = {}, cache = {}, diag = {}, pauseJusqua = {}, slugsKO = {}, pauseHote = {};
  const CLE_REFUS = 'shaman.stats.refus.v1', DEUX_JOURS = 2 * 86400000;
  // championnats dont ESPN ne fournit pas le classement (HTTP 400 / 404) : mémorisés 2 jours (même après redémarrage), jamais redemandés à chaque tour, et pas comptés comme des pannes
  try{ const j = JSON.parse(w.localStorage.getItem(CLE_REFUS) || '{}'); Object.keys(j).forEach(k => { if(typeof j[k] === 'number' && j[k] > Date.now() && /^[a-z0-9._-]+$/i.test(k)) slugsKO[k] = j[k]; }); }catch(e){}
  const sauverRefus = () => { try{ w.localStorage.setItem(CLE_REFUS, JSON.stringify(slugsKO)); }catch(e){} };
  const pause = ms => new Promise(r => setTimeout(r, ms));
  w.__statsHttpDone = (id, st, corps) => { if(attentes[id]) attentes[id](st, corps); };

  function noter(src, ok, info){
    const d = diag[src] || (diag[src] = { ok: 0, ko: 0, info: '', tOk: 0, tKo: 0, dernier: true });
    if(ok){ d.ok++; d.tOk = now(); } else { d.ko++; d.tKo = now(); d.info = info || d.info; }
    d.dernier = !!ok;
  }
  const erreur = (msg, st) => Object.assign(new Error(msg), { status: st || 0 });
  function lire(url, ttl, src, opt){
    const c = cache[url]; if(c && c.ko && now() - c.t < 15 * MIN) return Promise.reject(erreur('échec récent', c.st));
    if(c && !c.ko && now() - c.t < ttl) return Promise.resolve(c.v);
    const hote = (/^https:\/\/([^\/?#]+)/.exec(url) || [])[1] || '';
    if(pauseHote[hote] && now() < pauseHote[hote]) return Promise.reject(erreur('pause (trop de demandes)', 429));      // le serveur a dit « trop de demandes » : on le laisse tranquille
    return new Promise((ok, ko) => {
      const fin = (st, corps) => {
        if(st >= 200 && st < 300){ cache[url] = { t: now(), v: corps }; noter(src, true); ok(corps); return; }
        if(st === 429){ delete cache[url]; pauseHote[hote] = now() + 10 * MIN; noter(src, false, 'HTTP 429 (trop de demandes : pause de 10 min)'); }      // la pause de 10 min suffit : pas de blocage de 15 min en plus
        else cache[url] = { t: now(), ko: true, st: st };
        if(st === 429){ /* déjà noté */ }
        else if(!(opt && opt.refusPermis && (st === 400 || st === 404))) noter(src, false, 'HTTP ' + st + (st >= 300 && st < 400 && corps ? ' → ' + ((/^https?:\/\/([^\/?#]+)/.exec(String(corps)) || [])[1] || 'ailleurs') : ''));
        ko(erreur('HTTP ' + st, st));
      };
      const N = w.ShamanNative;
      if(N && N.statsHttpAsync){
        const id = 's' + (++n), t = setTimeout(() => { delete attentes[id]; cache[url] = { t: now(), ko: true }; noter(src, false, 'délai dépassé'); ko(new Error('délai')); }, 20000);
        attentes[id] = (st, corps) => { clearTimeout(t); delete attentes[id]; fin(st, corps); };
        N.statsHttpAsync(id, url);
      } else fetch(url).then(r => r.text().then(x => fin(r.status, x))).catch(e => { noter(src, false, 'réseau'); ko(e); });
    });
  }
  const json = (url, ttl, src, opt) => lire(url, ttl, src, opt).then(x => { try{ return JSON.parse(x); }catch(e){ noter(src, false, 'JSON illisible'); return null; } }).catch(() => null);
  async function parallele(liste, k, fn){
    let i = 0;
    await Promise.all(Array.from({ length: Math.min(k, liste.length) }, async () => { while(i < liste.length){ const x = liste[i++]; try{ await fn(x); }catch(e){} } }));
  }

  /* ---------- noms d'équipes ---------- */
  const nom = s => { const k = String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); return FR[k] || s; };
  const marque = s => /(\(f\)|\bwomen\b|\bfem|\bu1\d\b|\bu2\d\b|\bii\b)/i.test(s);
  const meme = (bc, t) => !!t && marque(bc) === marque(t.displayName || '') && [t.displayName, t.shortDisplayName, t.name, t.location].some(x => x && R.memeEquipe(nom(bc), x));
  const sans = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  /* ---------- forme et bilan (ESPN) ---------- */
  function forme(f, foot){ const l = String(f || '').toUpperCase().replace(/[^WDL]/g, ''); return l ? { txt: l.replace(/W/g,'V ').replace(/D/g,'N ').replace(/L/g,'D ').trim(), v: [...l].reduce((t, x) => t + (x === 'W' ? (foot ? 3 : 1) : x === 'D' && foot ? 1 : 0), 0) / (l.length * (foot ? 3 : 1)), n: l.length } : null; }
  function bilan(c, foot){
    const r = (c.records || []).find(x => x.type === 'total') || (c.records || [])[0]; if(!r || !r.summary) return null;
    const a = r.summary.split('-').map(Number), tot = a.reduce((x, y) => x + y, 0); if(a.length < 2 || !(tot >= 4)) return null;
    return { txt: r.summary, v: foot ? (3 * a[0] + (a[1] || 0)) / (3 * tot) : a[0] / tot };
  }

  // numéro de championnat d'un match ESPN : lu dans l'identifiant du match, puis de la compétition, puis du championnat (« s:600~l:700~e:… »)
  const idLigue = e => {
    const c = [e && e.uid, e && e.competitions && e.competitions[0] && e.competitions[0].uid, e && e.league && e.league.uid];
    for(const u of c){ const m = /(?:^|~)l:(\d+)/.exec(String(u || '')); if(m) return m[1]; }
    return e && e.league && /^\d+$/.test(String(e.league.id)) ? String(e.league.id) : undefined;
  };
  /* ---------- 1) matchs du jour et des jours suivants : forme + bilan ---------- */
  async function scoreboards(){
    const jours = [-1,0,1,2,3].map(i => new Date(now() + i * 86400000).toISOString().slice(0, 10).replace(/-/g, ''));
    const events = [], prendre = (j, s) => {
      ((j && j.leagues) || []).forEach(l => { if(l && l.id != null && l.slug && !ligueParId[String(l.id)]){ ligueParId[String(l.id)] = String(l.slug); nbLeagues++; } });
      if(j && s === 'soccer/all' && !echantillon) echantillon = 'soccer/all : champ leagues = ' + (Array.isArray(j.leagues) ? j.leagues.length + ' entrée(s)' + (j.leagues[0] ? ' (clés ' + Object.keys(j.leagues[0]).slice(0, 8).join('/') + ')' : '') : 'absent') + ' · ' + ((j.events || []).length) + ' match(s) lus';
      ((j && j.events) || []).forEach(e => events.push({ e: e, s: s, lg: idLigue(e) }));
    };
    const US_OK = matchs.some(m => /basket|nba|nfl|am[ée]ric|hockey|baseball/i.test(m.sport + ' ' + m.ligue));
    for(const d of jours){
      const all = await json(ESPN + 'soccer/all/scoreboard?limit=400&dates=' + d, 5 * MIN, 'matchs ESPN');
      if(all) prendre(all, 'soccer/all');
      else for(const s of SOCCER) prendre(await json(ESPN + s + '/scoreboard?dates=' + d, 5 * MIN, 'matchs ESPN'), s);
      if(US_OK) for(const s of US) prendre(await json(ESPN + s + '/scoreboard?dates=' + d, 5 * MIN, 'matchs ESPN'), s);
    }
    dernierEv = events;
    return events;
  }

  /* ---------- 2) classements : buts marqués et encaissés (base du modèle) ---------- */
  const val = (a, b) => isFinite(a) ? a : b;
  // championnats des matchs suivis qui ne sont pas dans la liste fixe : lus d'après ce que dit ESPN pour chaque match
  function evenementDe(m, events){
    for(const x of events){
      const c = ((x.e.competitions || [])[0] || {}).competitors || [];
      const h = c.find(y => y.homeAway === 'home'), a = c.find(y => y.homeAway === 'away');
      if(!h || !a || !h.team || !a.team || Math.abs(Date.parse(x.e.date) - m.debut) > 3 * 3600000) continue;
      if((meme(m.dom, h.team) && meme(m.ext, a.team)) || (meme(m.dom, a.team) && meme(m.ext, h.team))) return x;
    }
    return null;
  }
  // secours : ESPN ne donne pas toujours le nom des championnats dans la liste des matchs du jour. Le numéro de championnat de chaque match suivi
  // (ex. 18505) est alors cherché dans la mémoire du téléphone, puis sur la fiche du championnat chez ESPN (réponse mémorisée, jamais redemandée)
  const CLE_LIGUES = 'shaman.stats.ligues.v1', ligueMem = {}, ligueKO = {};
  try{ const j = JSON.parse(w.localStorage.getItem(CLE_LIGUES) || '{}'); Object.keys(j).forEach(k => { if(/^\d+$/.test(k) && typeof j[k] === 'string' && /^[a-z0-9._-]+$/i.test(j[k])) ligueMem[k] = j[k]; }); }catch(e){}
  const sauverLigues = () => { try{ w.localStorage.setItem(CLE_LIGUES, JSON.stringify(ligueMem)); }catch(e){} };
  async function completerLigues(events){
    const ids = new Set();
    matchs.forEach(m => { const x = evenementDe(m, events); if(x && x.lg && !ligueParId[x.lg]) ids.add(x.lg); });
    const aFaire = [...ids].filter(id => {
      if(ligueMem[id]){ ligueParId[id] = ligueMem[id]; nbMem++; return false; }
      return !(ligueKO[id] && now() < ligueKO[id]);
    }).slice(0, 8);
    await parallele(aFaire, 3, async id => {
      let j = null;
      try{ j = JSON.parse(await lire(CORE + id, 7 * 86400000, 'championnats ESPN', { refusPermis: true })); }
      catch(e){ if(e && (e.status === 400 || e.status === 404)) ligueKO[id] = now() + DEUX_JOURS; if(coreRefus.length < 6 && !coreRefus.some(t => t.indexOf('n°' + id + ' ') === 0)) coreRefus.push('n°' + id + ' : ' + (e && e.status ? 'HTTP ' + e.status : e && e.name === 'SyntaxError' ? 'réponse illisible' : 'pas de réponse')); return; }
      const slug = j && typeof j.slug === 'string' ? j.slug : '';
      if(/^[a-z0-9._-]+$/i.test(slug)){ ligueParId[id] = slug; ligueMem[id] = slug; nbCore++; sauverLigues(); } else { ligueKO[id] = now() + DEUX_JOURS; if(coreRefus.length < 6) coreRefus.push('n°' + id + ' : réponse sans code de championnat'); }
    });
  }
  function slugsSupplementaires(events){
    const set = new Set();
    matchs.forEach(m => {
      if(m.issues.length !== 3) return;
      const x = evenementDe(m, events), slug = x && x.lg ? ligueParId[x.lg] : null;
      if(slug && !LIGUES.includes(slug) && /^[a-z0-9._-]+$/i.test(slug) && !/^(fifa|uefa\.nations|conmebol\.sudamericana)/.test(slug)) set.add(slug);
    });
    return [...set].slice(0, 12);
  }
  async function classements(extra, seulExtra){
    const out = []; if(!seulExtra){ echecClassements = []; slugsAjoutes = []; } if(extra && extra.length) slugsAjoutes = extra;
    await parallele((seulExtra ? [] : LIGUES).concat(extra || []), 4, async slug => {
      if(slugsKO[slug] && now() < slugsKO[slug]){ echecClassements.push(slug); return; }   // ESPN n'a pas de classement pour ce championnat : on ne le redemande pas avant 2 jours
      let j = null;
      try{ j = JSON.parse(await lire(ESPN2 + 'soccer/' + slug + '/standings', 6 * 3600000, 'classements ESPN', { refusPermis: true })); }
      catch(e){
        if(e && (e.status === 400 || e.status === 404)){ slugsKO[slug] = now() + DEUX_JOURS; sauverRefus(); echecClassements.push(slug); }
        else if(e && e.name === 'SyntaxError') noter('classements ESPN', false, 'JSON illisible');
        return;                          // panne passagère (réseau, 429…) : on réessaiera au prochain tour
      }
      if(!j) return;
      const uidL = /(?:^|~)l:(\d+)/.exec(String(j.uid || ''));
      if(uidL && !ligueParId[uidL[1]]){ ligueParId[uidL[1]] = slug; ligueMem[uidL[1]] = slug; nbStand++; sauverLigues(); }
      const entrees = [], marche = x => { if(!x) return; if(x.standings && x.standings.entries) entrees.push(...x.standings.entries); (x.children || []).forEach(marche); };
      marche(j);
      const eq = entrees.map(e => {
        const st = {}; (e.stats || []).forEach(s => { st[s.name] = Number(s.value); if(s.abbreviation) st['@' + s.abbreviation] = Number(s.value); });
        const gp = val(st.gamesPlayed, st['@GP']), gf = val(st.pointsFor, val(st.goalsFor, st['@F'])), ga = val(st.pointsAgainst, val(st.goalsAgainst, st['@A']));
        return e.team && gp > 0 && isFinite(gf) && isFinite(ga) ? { team: e.team, gp: gp, gf: gf, ga: ga, pts: val(st.points, st['@P']) } : null;
      }).filter(Boolean);
      if(entrees.length && eq.length < 6 && !infoClassement) infoClassement = slug + ' : colonnes reçues = ' + (entrees[0].stats || []).map(x => x.name + (x.abbreviation ? '/' + x.abbreviation : '')).join(', ').slice(0, 300);
      if(eq.length >= 6){ const sgp = eq.reduce((t, x) => t + x.gp, 0), sgf = eq.reduce((t, x) => t + x.gf, 0); if(sgp > 0 && sgf > 0) out.push({ slug: slug, equipes: eq, mu: sgf / sgp }); }
    });
    return out;
  }
  function poisson(l){ const p = [Math.exp(-l)]; for(let i = 1; i <= 10; i++) p[i] = p[i - 1] * l / i; return p; }
  // chances 1 / N / 2 à partir des buts attendus (Poisson corrigé Dixon-Coles)
  function p1x2(lh, la){
    const ph = poisson(lh), pa = poisson(la); let H = 0, X = 0, A = 0;
    for(let i = 0; i <= 10; i++) for(let j = 0; j <= 10; j++){
      let p = ph[i] * pa[j];
      if(i === 0 && j === 0) p *= 1 - lh * la * RHO; else if(i === 0 && j === 1) p *= 1 + lh * RHO; else if(i === 1 && j === 0) p *= 1 + la * RHO; else if(i === 1 && j === 1) p *= 1 - RHO;
      if(i > j) H += p; else if(i === j) X += p; else A += p;
    }
    const t = H + X + A; return [H / t, X / t, A / t];
  }

  /* ---------- 3) absences : Premier League (Fantasy), NBA / NFL / NHL / MLB (ESPN) ---------- */
  async function absences(){
    const out = [];
    const f = await json('https://fantasy.premierleague.com/api/bootstrap-static/', 30 * MIN, 'blessés Premier League');
    if(f && f.teams && f.elements) f.teams.forEach(t => {
      const js = f.elements.filter(p => p.team === t.id), max = Math.max(1, ...js.map(p => p.minutes));
      const abs = js.filter(p => 'ids'.includes(p.status)).map(p => ({ nom: p.web_name, pos: p.element_type, raison: p.news || '', poids: (p.status === 'd' ? 1 - (p.chance_of_playing_next_round == null ? 50 : p.chance_of_playing_next_round) / 100 : 1) * Math.min(1, Math.max(p.minutes / max, (p.now_cost - 45) / 55, 0)) })).filter(p => p.poids > 0.2);
      out.push({ s: 'soccer', equipe: { displayName: t.name, shortDisplayName: t.short_name }, abs: abs });
    });
    if(matchs.some(m => /basket|nba|nfl|am[ée]ric|hockey|baseball/i.test(m.sport + ' ' + m.ligue))) for(const s of US){
      const j = await json(ESPN + s + '/injuries', 15 * MIN, 'blessés ' + s.split('/')[1].toUpperCase());
      ((j && j.injuries) || []).forEach(t => out.push({ s: s, equipe: { displayName: t.displayName }, abs: (t.injuries || []).map(i => ({ nom: (i.athlete && i.athlete.displayName) || '?', raison: i.status || '', poids: /out|reserve|doubtful/i.test(i.status) ? 0.6 : 0.25 })) }));
    }
    return out;
  }

  /* ---------- 4) actualités (Google Actualités, édition Côte d'Ivoire) ---------- */
  const ent = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, '\'').replace(/&amp;/g, '&');
  function rss(xml){
    const items = [], re = /<item>([\s\S]*?)<\/item>/g; let m;
    while((m = re.exec(String(xml || '')))){
      const b = m[1], g = tag => { const x = new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>').exec(b); return x ? ent(x[1]).replace(/<[^>]+>/g, '').trim() : ''; };
      let titre = g('title'); const src = g('source');
      if(src && titre.endsWith(' - ' + src)) titre = titre.slice(0, -(src.length + 3));
      items.push({ titre: titre, lien: g('link'), t: Date.parse(g('pubDate')) || 0, src: src });
    }
    return items.sort((a, b) => b.t - a.t);
  }
  // note d'un titre pour l'équipe dont il parle : −1 (forfait, blessure grave) … +0,6 (retour)
  const NEG = [[/forfait|ruled out|will miss|manquera|ecarte du groupe|absent|indisponible/, -1], [/bless|injur|ligament|croise|fracture|entorse|elongation|claquage|dechirure|tendon|operat|opere |surgery/, -0.9], [/suspendu|suspension|suspended|expulse|carton rouge|red card|banned/, -0.8], [/incertain|doubtful|questionable|pas certain|en doute/, -0.4]];
  const POS = /de retour|retour de blessure|retour apres|apres (sa|une|la) (blessure|suspension)|returns|back in training|reintegre|recupere|retabli|gueri|apte |fit again|cleared to|retour (dans le groupe|a l.entrainement|de blessure|sur les terrains)|retrouve le groupe/;
  function noteTitre(titre){
    const t = sans(titre).replace(/match retour|manche retour|aller.retour|billet retour|retour (au|a la) (pays|maison)|(apres|de retour de|retour de|retour apres) (sa|une|la|son)? ?(blessure|suspension|operation)/g, ' '); let neg = 0;
    NEG.forEach(([re, v]) => { if(re.test(t)) neg = Math.min(neg, v); });
    const pos = POS.test(t) ? 0.6 : 0;
    return neg + pos === 0 ? 0 : borne(neg + pos, -1, 0.6);
  }
  const cle = q => R.normEquipe(q);
  // rang du mot où le titre parle de l'équipe (−1 si absente) : nom complet, sinon groupe de 1 à 3 mots reconnu comme la même équipe (« PSG »)
  function position(t, q){
    const a = sans(t), k = cle(q);
    const rang = i => a.slice(0, i).split(/[^a-z0-9]+/).filter(Boolean).length;
    if(k && a.indexOf(k) >= 0) return rang(a.indexOf(k));
    const j = sans(q); if(j.length >= 4 && a.indexOf(j) >= 0) return rang(a.indexOf(j));
    const mots = a.split(/[^a-z0-9]+/).filter(Boolean);
    for(let i = 0; i < mots.length; i++) for(let L = 1; L <= 3 && i + L <= mots.length; L++){
      const g = mots.slice(i, i + L).join(' ');
      if(g.length >= 3 && R.memeEquipe(g, q)) return i;
    }
    return -1;
  }
  async function actus(){
    const q = t => 'search?q=' + encodeURIComponent(t) + '&' + LOC;
    const requetes = [
      ['ci', q('("Côte d\'Ivoire" OR ivoirien OR ivoirienne OR Éléphants OR ASEC OR "Africa Sports" OR "Ligue 1 ivoirienne") (football OR sport) when:2d')],
      ['afrique', q('(CAN OR "Coupe d\'Afrique" OR "Ligue des champions CAF" OR "Coupe de la Confédération" OR "football africain") when:2d')],
      ['grandes', q('("Ligue des champions" OR "Premier League" OR LaLiga OR "Serie A" OR Bundesliga OR "Ligue 1" OR "Ligue Europa") when:1d')],
      ['betclic', q('Betclic Côte d\'Ivoire when:7d')]
    ];
    const g = [];
    await parallele(requetes, 2, async ([k, u]) => { const l = rss(await lire(GN + u, 5 * MIN, 'actualités sport CI')); l.forEach(a => g.push(Object.assign({ k: k }, a))); });
    // la presse ivoirienne et africaine d'abord, puis les grandes compétitions ; le football régional ou amateur étranger est écarté
    const RANG = { ci: 0, afrique: 1, grandes: 2, betclic: 3 }, MAX = { ci: 6, afrique: 4, grandes: 4, betclic: 2 }, BRUIT = /f[ée]minine|\bU ?1\d\b|\bU ?2[0-3]\b|amateur|r[ée]gional|district|national [23]\b|\bN[23]\b|coupe de france f/i;
    const vus = new Set(), nb = {};
    general = g.filter(a => a.titre && !(a.k !== 'ci' && a.k !== 'betclic' && BRUIT.test(a.titre))).sort((a, b) => (RANG[a.k] - RANG[b.k]) || (b.t - a.t))
      .filter(a => { const c = sans(a.titre).slice(0, 40); if(vus.has(c)) return false; vus.add(c); nb[a.k] = (nb[a.k] || 0) + 1; return nb[a.k] <= MAX[a.k]; });
    if(pauseJusqua.actus && now() < pauseJusqua.actus) return;           // Google refuse trop de demandes : on patiente
    const proches = new Map();
    matchs.forEach(m => { const d = m.debut - now(); [m.dom, m.ext].forEach(q => { if(!proches.has(q) || d < proches.get(q)) proches.set(q, d); }); });
    const equipes = [...proches.keys()].slice(0, 14);
    let echecs = 0;
    await parallele(equipes, 2, async q => {
      if(pauseHote['news.google.com'] && now() < pauseHote['news.google.com']) return;      // pause « trop de demandes » en cours : ce n'est pas une panne
      const ttl = proches.get(q) < 2 * 3600000 ? 4 * MIN : 10 * MIN;
      let xml;
      try{ xml = await lire(GN + 'search?q=' + encodeURIComponent('"' + q + '" (blessure OR forfait OR suspendu OR absent OR indisponible OR incertain OR retour OR injury OR injured OR suspended) when:4d') + '&' + LOC, ttl, 'actualités équipes'); }
      catch(e){ if(!(e && e.status === 429)) echecs++; return; }
      finally { await pause(250); }
      const adv = matchs.filter(m => m.dom === q || m.ext === q).map(m => m.dom === q ? m.ext : m.dom);
      const vus2 = new Set(), arts = [];
      rss(xml).forEach(a => {
        const p = position(a.titre, q); if(p < 0 || now() - a.t > 4 * 86400000 || a.t > now() + 3600000) return;
        if(adv.some(o => { const po = position(a.titre, o); return po >= 0 && po < p; })) return;        // le titre parle d'abord de l'adversaire
        const s = noteTitre(a.titre); if(!s) return;
        const c = sans(a.titre).split(/\W+/).filter(x => x.length > 3).slice(0, 5).join(' '); if(vus2.has(c)) return; vus2.add(c);
        arts.push(Object.assign({ s: s, poids: Math.pow(0.5, (now() - a.t) / 86400000) }, a));
      });
      const note = borne(arts.reduce((t, a) => t + a.s * a.poids, 0), -1, 0.6);
      news[q] = { s: note, arts: arts.slice(0, 3), toutes: arts, t: now() };
    });
    if(equipes.length >= 3 && echecs >= equipes.length) pauseJusqua.actus = now() + 15 * MIN;
    majActus = now();
  }

  /* ---------- 4 bis) actualités du monde, tous sports : BBC Sport, ESPN, Google Actualités ---------- */
  async function actusMonde(){
    const g = [];
    const ajouter = (sport, src, l) => l.forEach(a => { if(a && a.titre && a.t) g.push(Object.assign({}, a, { sport: sport, src: a.src || src })); });
    await parallele(FLUX_BBC, 3, async ([sport, chemin]) => {
      try{ ajouter(sport, 'BBC Sport', rss(await lire(BBC + chemin + 'rss.xml', 5 * MIN, 'actualités monde BBC', { refusPermis: true }))); }catch(e){}
    });
    await parallele(FLUX_ESPN, 3, async ([sport, chemin]) => {
      const j = await json(ESPN + chemin + '/news?limit=12', 5 * MIN, 'actualités monde ESPN', { refusPermis: true });
      ((j && j.articles) || []).forEach(a => {
        const titre = String(a.headline || a.title || ''), lien = a.links && a.links.web && a.links.web.href;
        if(titre) g.push({ sport: sport, src: 'ESPN', titre: titre, lien: lien || '', t: Date.parse(a.published || a.lastModified || '') || 0 });
      });
    });
    if(!(pauseHote['news.google.com'] && now() < pauseHote['news.google.com'])){
      await parallele(FLUX_GN, 2, async ([sport, q]) => {
        try{ ajouter(sport, 'Google Actualités', rss(await lire(GN + 'search?q=' + encodeURIComponent(q) + '&' + LOC, 10 * MIN, 'actualités monde Google'))); }
        catch(e){} finally { await pause(250); }
      });
    }
    const vus = new Set();
    monde = g.filter(a => a.t && now() - a.t < 36 * 3600000 && a.t < now() + 3600000).sort((a, b) => b.t - a.t)
      .filter(a => { const c = sans(a.titre).replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 45); if(!c || vus.has(c)) return false; vus.add(c); return true; }).slice(0, 150);
    majMonde = now();
  }
  // un titre du monde qui parle d'une équipe suivie (blessure, suspension, retour…) compte comme les actualités propres à cette équipe
  function fusionnerMonde(){
    if(!monde.length) return;
    const equipes = new Set(); matchs.forEach(m => { equipes.add(m.dom); equipes.add(m.ext); });
    equipes.forEach(q => {
      const adv = matchs.filter(m => m.dom === q || m.ext === q).map(m => m.dom === q ? m.ext : m.dom);
      const base = news[q] && news[q].toutes ? news[q].toutes : [], vus = new Set(base.map(a => sans(a.titre).split(/\W+/).filter(x => x.length > 3).slice(0, 5).join(' '))), nouveaux = [];
      monde.forEach(a => {
        if(now() - a.t > 4 * 86400000 || a.t > now() + 3600000) return;
        const p = position(a.titre, q); if(p < 0) return;
        if(adv.some(o => { const po = position(a.titre, o); return po >= 0 && po < p; })) return;
        const sc = noteTitre(a.titre); if(!sc) return;
        const c = sans(a.titre).split(/\W+/).filter(x => x.length > 3).slice(0, 5).join(' '); if(vus.has(c)) return; vus.add(c);
        nouveaux.push(Object.assign({ s: sc, poids: Math.pow(0.5, (now() - a.t) / 86400000) }, a));
      });
      if(!nouveaux.length) return;
      const tous = base.concat(nouveaux).sort((a, b) => b.t - a.t);
      news[q] = { s: borne(tous.reduce((t, a) => t + a.s * a.poids, 0), -1, 0.6), arts: tous.slice(0, 3), toutes: tous, t: now() };
    });
  }

  /* ---------- 5) calcul : un résumé par match ---------- */
  const COUPE = /coupe|copa|cup\b|pokal|coppa|ta[cç]a|beker|barrage|play.?off|qualif|amical|friendly/i;
  // pourquoi un match n'a pas de classement où les deux équipes figurent : coupe, divisions différentes, équipe non couverte…
  function raisonSansClassement(m, evx, tables){
    const dans = q => tables.filter(t => t.equipes.some(e => meme(q, e.team))).map(t => t.slug);
    const a = dans(m.dom), b = dans(m.ext);
    if(COUPE.test(String(m.ligue || ''))) return a.length && b.length ? 'coupe, pas de classement commun (' + a[0] + ' / ' + b[0] + ')' : 'coupe : une équipe (ou les deux) hors des classements lus';
    if(a.length && b.length) return 'divisions différentes (' + a[0] + ' / ' + b[0] + ') : pas de modèle de buts';
    if(a.length || b.length) return (a.length ? m.ext : m.dom) + ' absent des classements lus';
    if(!evx) return 'hors couverture ESPN : cotes seules';
    const slug = evx.lg && ligueParId[evx.lg];
    return slug ? slug + ' : équipes absentes du classement' : 'championnat n°' + (evx.lg || '?') + ' non reconnu';
  }
  function calculer(events, abs, tables){
    const res = {}; sansClassement = []; nbTrouves = 0; nbIdentifies = 0; nbHors = 0;
    matchs.forEach(m => {
      let dom, ext, foot, evx;
      for(const x of events){
        const c = ((x.e.competitions || [])[0] || {}).competitors || [];
        const h = c.find(y => y.homeAway === 'home'), a = c.find(y => y.homeAway === 'away');
        if(!h || !a || !h.team || !a.team || Math.abs(Date.parse(x.e.date) - m.debut) > 3 * 3600000) continue;
        if(meme(m.dom, h.team) && meme(m.ext, a.team)){ dom = h; ext = a; foot = x.s.startsWith('soccer'); evx = x; break; }
        if(meme(m.dom, a.team) && meme(m.ext, h.team)){ dom = a; ext = h; foot = x.s.startsWith('soccer'); evx = x; break; }
      }
      const trois = m.issues.length === 3;
      if(evx){ nbTrouves++; if(evx.lg && ligueParId[evx.lg]) nbIdentifies++; } else nbHors++;
      const cote = (c, q) => {
        const l = abs.find(t => meme(q, t.equipe));
        const nw = news[q] && now() - news[q].t < 3 * 3600000 ? news[q] : null;
        return { forme: c ? forme(c.form, foot) : null, bilan: c ? bilan(c, foot) : null, abs: l ? l.abs : null, news: nw };
      };
      const D = cote(dom, m.dom), E = cote(ext, m.ext);
      // table de classement où les deux équipes figurent (celle avec le plus de matchs joués)
      let T = null, td = null, te = null;
      if(trois) tables.forEach(t => {
        const a = t.equipes.find(e => meme(m.dom, e.team)), b = t.equipes.find(e => meme(m.ext, e.team));
        if(a && b && (!T || Math.min(a.gp, b.gp) > Math.min(td.gp, te.gp))){ T = t; td = a; te = b; }
      });
      // le championnat du match est celui du classement qui contient les deux équipes (jamais pour une coupe, jamais mémorisé : sert à l'affichage)
      if(evx && evx.lg && T && !ligueParId[evx.lg] && !COUPE.test(String(m.ligue || ''))){ ligueParId[evx.lg] = T.slug; nbStand++; nbIdentifies++; }
      if(trois && !T) sansClassement.push(m.dom + ' – ' + m.ext + ' [' + raisonSansClassement(m, evx, tables) + ']');
      D.table = td; E.table = te;
      const nsD = D.news ? D.news.s : 0, nsE = E.news ? E.news.s : 0;
      if(!dom && !D.abs && !E.abs && !T && !D.news && !E.news) return;
      const poids = x => Math.min(4, (x || []).reduce((t, p) => t + p.poids, 0));
      // signal simple entre −1 et +1 (positif = avantage à l'équipe à domicile)
      let s = 0;
      if(D.forme && E.forme && Math.min(D.forme.n, E.forme.n) >= 3) s += 0.6 * (D.forme.v - E.forme.v);
      if(D.bilan && E.bilan) s += 0.6 * (D.bilan.v - E.bilan.v);
      if(D.abs && E.abs) s += 0.2 * (poids(E.abs) - poids(D.abs));
      s += 0.25 * (nsD - nsE);
      s = borne(s, -1, 1);
      const r = { a: 0.08 * s, s: s, dom: D, ext: E, t: now(),
        alD: poids(D.abs) >= 2.5 || nsD <= -0.6, alE: poids(E.abs) >= 2.5 || nsE <= -0.6 };
      // modèle de buts (football seulement) : buts marqués / encaissés + forme + absences + actualités
      if(trois && T && td.gp >= 4 && te.gp >= 4){
        const mu = T.mu, k = 6;
        const att = x => ((x.gf + k * mu) / (x.gp + k)) / mu, def = x => ((x.ga + k * mu) / (x.gp + k)) / mu;
        const saison = (x, b) => x.pts != null && x.gp ? x.pts / (3 * x.gp) : b ? b.v : null;
        const adj = (own, opp, ownT, ownB, ownNs, oppNs) => {
          const vs = saison(ownT, ownB), fo = own.forme && own.forme.n >= 3 ? own.forme.v : null;
          const part = (l, pos) => (l || []).filter(p => pos.includes(p.pos)).reduce((t, p) => t + p.poids, 0);
          const sansPos = l => (l || []).filter(p => !p.pos).reduce((t, p) => t + p.poids, 0) / 2;
          const A = Math.min(3, part(own.abs, [3, 4]) + sansPos(own.abs)), Dd = Math.min(3, part(opp.abs, [1, 2]) + sansPos(opp.abs));
          return borne((fo != null && vs != null ? borne(0.12 * (fo - vs), -0.1, 0.1) : 0) - 0.03 * A + 0.03 * Dd + 0.04 * ownNs - 0.02 * oppNs, -0.25, 0.25);
        };
        const lh = borne(mu * att(td) * def(te) * H_DOMICILE * Math.exp(adj(D, E, td, D.bilan, nsD, nsE)), 0.2, 4.5);
        const la = borne(mu * att(te) * def(td) / H_DOMICILE * Math.exp(adj(E, D, te, E.bilan, nsE, nsD)), 0.2, 4.5);
        const gp = Math.min(td.gp, te.gp), plafond = /uefa|caf/.test(T.slug) ? 0.15 : 0.25;
        r.pm = p1x2(lh, la); r.w = plafond * Math.min(1, gp / 18); r.modele = { lh: lh, la: la, mu: mu, slug: T.slug };
      }
      res[m.id] = r;
    });
    return res;
  }

  // une seule lecture à la fois : un deuxième appel (bouton, minuteur) reçoit la lecture déjà en cours et attend sa fin
  function actualiser(force){
    if(enCours) return enCours;
    if(occupe || !matchs.length) return Promise.resolve();
    enCours = lancer(force).then(() => { enCours = null; }, () => { enCours = null; });
    return enCours;
  }
  // force === true : tout est relu (classements compris) · force === 'rapide' : scores, absences et actualités sont relus, les classements gardés en mémoire
  async function lancer(force){
    occupe = true; derniereTentative = now();
    if(force){
      Object.keys(cache).forEach(k => { if(force === true || !(k.indexOf('/apis/v2/') >= 0 || k.indexOf('sports.core.api') >= 0)) delete cache[k]; });
      if(force === true){ delete pauseJusqua.actus; Object.keys(pauseHote).forEach(k => delete pauseHote[k]); }
    }
    dessiner();
    try{
      const ev = await scoreboards();
      let tables = await classements([]);
      await completerLigues(ev);
      const extra = slugsSupplementaires(ev);
      if(extra.length){ slugsAjoutes = extra; tables = tables.concat(await classements(extra, true)); }
      const ab = await absences();
      data = calculer(ev, ab, tables); maj = now();
      if(w.BetclicUI) w.BetclicUI.recalculer();
      await actusMonde(); await actus(); fusionnerMonde();
      data = calculer(ev, ab, tables); maj = now();
      if(w.BetclicUI) w.BetclicUI.recalculer();
    } catch(e){ noter('général', false, String(e && e.message || e)); }
    finally { occupe = false; dessiner(); }
  }

  /* ---------- affichage ---------- */
  function ligne(mid){
    const m = matchs.find(x => x.id === mid); if(!m) return '';
    const d = data[mid], out = [];
    [['dom', m.dom], ['ext', m.ext]].forEach(([k, q]) => {
      const t = d && d[k], p = [];
      if(t && t.forme) p.push('forme ' + t.forme.txt);
      if(t && t.bilan) p.push('saison ' + t.bilan.txt);
      if(t && t.table) p.push('⚽ ' + fr1(t.table.gf / t.table.gp) + ' marqués, ' + fr1(t.table.ga / t.table.gp) + ' encaissés par match');
      if(t && t.abs && t.abs.length) p.push('🚑 ' + t.abs.slice(0, 4).map(x => x.nom).join(', '));
      if(p.length) out.push(q + ' : ' + p.join(' · '));
      const nw = news[q]; if(nw && now() - nw.t < 3 * 3600000) nw.arts.forEach(a => out.push((a.s < 0 ? '⚠️ ' : '✅ ') + abj(a.t) + ' — ' + a.titre));
    });
    if(d && d.pm) out.push('📈 Modèle de buts : ' + (m.issues.length === 3 ? '1 ' + pc(d.pm[0]) + ' · N ' + pc(d.pm[1]) + ' · 2 ' + pc(d.pm[2]) : '') + ' (poids ' + pc(d.w) + ' dans l’estimation)');
    return out.join('\n') || 'Stats et absences : non disponibles pour ce match';
  }
  function diagnostic(){
    const l = ['Stats Betclic v2 — heure d’Abidjan : ' + hms(now()) + (w.BetclicJournal && w.BetclicJournal.heureVerifiee && w.BetclicJournal.heureVerifiee() ? ' (vérifiée avec Betclic)' : ' (horloge du téléphone)'),
      'Dernière lecture : ' + (maj ? hms(maj) : 'jamais') + ' · matchs suivis : ' + matchs.length + ' · avec données : ' + matchs.filter(m => data[m.id]).length + ' · avec modèle de buts : ' + matchs.filter(m => data[m.id] && data[m.id].pm).length];
    Object.keys(diag).forEach(k => { const d = diag[k]; l.push((d.ok ? '✅ ' : '⚠️ ') + k + ' : ' + d.ok + ' lecture(s) ok' + (d.tOk ? ' (dernière ' + hms(d.tOk) + ')' : '') + ', ' + d.ko + ' échec(s)' + (d.ko && d.info ? ' (' + d.info + (d.tKo ? ' à ' + hms(d.tKo) : '') + ')' : '')); });
    if(infoClassement) l.push('Classement illisible — ' + infoClassement);
    if(slugsAjoutes.length) l.push('Championnats ajoutés d’après ESPN : ' + slugsAjoutes.join(', '));
    l.push('Championnats identifiés chez ESPN : ' + nbIdentifies + ' sur ' + nbTrouves + ' match(s) suivi(s) trouvé(s) chez ESPN · ' + nbHors + ' match(s) hors couverture ESPN (cotes seules) · ' + Object.keys(ligueParId).length + ' numéro(s) connu(s) (liste ESPN ' + nbLeagues + ' · classements ' + nbStand + ' · mémoire du téléphone ' + nbMem + ' · fiche ESPN ' + nbCore + ')');
    const refus = coreRefus.filter(t => !ligueParId[(/^n°(\d+)/.exec(t) || [])[1]]);
    if(refus.length) l.push('Fiche ESPN sans réponse utile (sans gravité : le championnat est alors reconnu par son classement, ou pas du tout pour une coupe) : ' + refus.join(' ; '));
    if(echantillon) l.push('Réponse ESPN — ' + echantillon);
    l.push('Actualités du monde : ' + monde.length + ' titre(s) sur ' + new Set(monde.map(a => a.sport)).size + ' sport(s)' + (majMonde ? ' · lues à ' + hms(majMonde) + ' (Abidjan)' : ''));
    if(echecClassements.length) l.push('Classements indisponibles chez ESPN (normal, redemandés dans 2 jours) : ' + echecClassements.slice(0, 12).join(', ') + (echecClassements.length > 12 ? ' … (+' + (echecClassements.length - 12) + ')' : ''));
    if(sansClassement.length) l.push('Sans classement trouvé : ' + sansClassement.slice(0, 12).join(' ; '));
    return l.join('\n');
  }
  let ouvert = false;
  function el(tag, txt, style){ const x = document.createElement(tag); if(txt != null) x.textContent = txt; if(style) x.style.cssText = style; return x; }
  function dessiner(){
    const e = document.getElementById('bcInfosEtat'), l = document.getElementById('bcInfosListe'); if(!e || !l) return;
    const nbMod = matchs.filter(m => data[m.id] && data[m.id].pm).length;
    e.textContent = occupe ? '⏳ Lecture des stats et actualités… (heure d’Abidjan ' + hms(now()) + ')'
      : maj ? '🕐 ' + hms(now()) + ' à Abidjan · stats lues à ' + hms(maj) + ' (' + ilya(maj) + ') · ' + matchs.filter(m => data[m.id]).length + ' match(s) sur ' + matchs.length + ' avec données, ' + nbMod + ' avec modèle de buts · mise à jour toute seule toutes les 5 min'
      : 'En attente des matchs Betclic CI.';
    l.textContent = '';
    if(maj){
      l.appendChild(el('div', 'Ces infos (buts, forme, absences, actualités) affinent les chances estimées, mais aucun pari n’est sûr : les cotes contiennent déjà l’essentiel de ces informations.', 'margin-top:8px;opacity:.75;font-size:12px;'));
      const alertes = matchs.filter(m => data[m.id] && (data[m.id].alD || data[m.id].alE)).slice(0, 8);
      if(alertes.length){
        l.appendChild(el('div', '⚠️ Alertes avant de jouer', 'font-weight:700;margin-top:10px;'));
        alertes.forEach(m => { const d = data[m.id]; l.appendChild(el('div', m.dom + ' – ' + m.ext + ' : ' + [d.alD ? m.dom + ' affaibli (absences ou actualité)' : '', d.alE ? m.ext + ' affaibli (absences ou actualité)' : ''].filter(Boolean).join(' · '), 'margin-top:4px;')); });
      }
    }
    l.appendChild(el('div', '📰 Actualités sport — Côte d’Ivoire, Afrique et grandes compétitions (heure d’Abidjan)', 'font-weight:700;margin-top:10px;'));
    if(!general.length) l.appendChild(el('div', occupe ? 'Chargement…' : 'Aucune actualité lue pour le moment.', 'margin-top:4px;opacity:.75;'));
    general.forEach(a => {
      const x = el('div', null, 'margin-top:6px;'); const t = el('span', ({ ci: '🇨🇮 ', afrique: '🌍 ', grandes: '⚽ ', betclic: '🎰 ' }[a.k] || '') + abj(a.t) + ' (' + ilya(a.t) + ') — ', 'opacity:.75;'); x.appendChild(t);
      if(/^https:\/\//.test(a.lien)){ const lien = el('a', a.titre); lien.href = a.lien; lien.target = '_blank'; lien.rel = 'noopener'; x.appendChild(lien); } else x.appendChild(el('span', a.titre));
      if(a.src) x.appendChild(el('span', ' · ' + a.src, 'opacity:.6;font-size:12px;'));
      l.appendChild(x);
    });
    blocMonde(l);
    const det = document.createElement('details'); det.open = ouvert; det.style.marginTop = '12px';
    det.addEventListener('toggle', () => { ouvert = det.open; });
    det.appendChild(el('summary', '⚙️ Diagnostic des sources'));
    det.appendChild(el('pre', diagnostic(), 'white-space:pre-wrap;font-size:11.5px;margin:6px 0;user-select:text;-webkit-user-select:text;'));
    const b = el('button', '📋 Copier le diagnostic'); b.type = 'button'; b.className = 'btn btn-secondary btn-small'; b.style.width = '100%';
    b.addEventListener('click', () => {
      const t = diagnostic();
      try{ navigator.clipboard.writeText(t).then(() => { b.textContent = '✅ Copié'; }, () => { copierSecours(t, b); }); }catch(err){ copierSecours(t, b); }
    });
    det.appendChild(b); l.appendChild(det);
  }
  // actualités du monde, rangées par sport (le sport touché le plus récemment en premier) ; les sports ouverts le restent à chaque rafraîchissement
  const sportsOuverts = new Set();
  function blocMonde(l){
    l.appendChild(el('div', '🌍 Actualités du monde — tous les sports (heure d’Abidjan)', 'font-weight:700;margin-top:12px;'));
    if(!monde.length){ l.appendChild(el('div', occupe ? 'Chargement…' : 'Aucune actualité du monde lue pour le moment.', 'margin-top:4px;opacity:.75;')); return; }
    const parSport = {}; monde.forEach(a => (parSport[a.sport] = parSport[a.sport] || []).push(a));
    Object.keys(parSport).sort((a, b) => parSport[b][0].t - parSport[a][0].t).forEach(sp => {
      const d = document.createElement('details'); d.open = sportsOuverts.has(sp); d.style.marginTop = '6px';
      d.addEventListener('toggle', () => { if(d.open) sportsOuverts.add(sp); else sportsOuverts.delete(sp); });
      d.appendChild(el('summary', sp + ' (' + parSport[sp].length + ') · dernière ' + ilya(parSport[sp][0].t)));
      parSport[sp].slice(0, 6).forEach(a => {
        const x = el('div', null, 'margin-top:6px;'); x.appendChild(el('span', abj(a.t) + ' (' + ilya(a.t) + ') — ', 'opacity:.75;'));
        if(/^https:\/\//.test(a.lien)){ const lien = el('a', a.titre); lien.href = a.lien; lien.target = '_blank'; lien.rel = 'noopener'; x.appendChild(lien); } else x.appendChild(el('span', a.titre));
        if(a.src) x.appendChild(el('span', ' · ' + a.src, 'opacity:.6;font-size:12px;'));
        d.appendChild(x);
      });
      l.appendChild(d);
    });
  }
  function copierSecours(t, b){
    const z = document.createElement('textarea'); z.value = t; z.style.cssText = 'position:fixed;opacity:0;'; document.body.appendChild(z); z.select();
    try{ document.execCommand('copy'); b.textContent = '✅ Copié'; }catch(e){ b.textContent = 'Copie impossible : sélectionne le texte ci-dessus'; }
    document.body.removeChild(z);
  }

  /* ---------- suivi des matchs du robot ---------- */
  // le robot annonce les matchs de ses coupons d'abord, puis les autres à venir
  let planifie = 0;
  function suivre(o){
    if(!o) return;
    const ids = new Set(o.combos.flatMap(c => c.selections.map(s => s.mid)));
    const l = o.analyses.filter(a => a.debut > now()).sort((a, b) => ids.has(b.id) - ids.has(a.id) || a.debut - b.debut).slice(0, 60);
    const nouveaux = l.some(a => !matchs.some(x => x.id === a.id));
    matchs = l;
    const suivis = new Set(l.map(a => a.id)); Object.keys(data).forEach(k => { if(!suivis.has(k)) delete data[k]; });      // un match commencé ou retiré ne garde plus de statistiques
    // nouveaux matchs : lecture rapide (au plus une fois par minute), sans attendre le prochain tour de 5 minutes
    if(l.length && (!maj || nouveaux) && !planifie && now() - derniereTentative > MIN){ planifie = setTimeout(() => { planifie = 0; actualiser(false); }, 1500); }
  }
  const actif = () => { const p = document.getElementById('tab-betclic'); return !!p && p.classList.contains('active') && !document.hidden; };
  setInterval(() => { if(!actif()) return; if(now() - maj > 5 * MIN && now() - derniereTentative > MIN) actualiser(false); else if(!occupe && !ouvert) dessiner(); }, 30000);
  document.addEventListener('click', e => { if(e.target.id === 'bcInfosBtn') actualiser(true); });
  w.BetclicStats = { suivre: suivre, ligne: ligne, actualiser: actualiser, diagnostic: diagnostic, pour: () => maj && now() - maj < 6 * 3600000 ? data : {},
    monde: () => monde, majMonde: () => majMonde,
    _test: { p1x2: p1x2, noteTitre: noteTitre, rss: rss, actusMonde: actusMonde, fusionnerMonde: fusionnerMonde, completerLigues: completerLigues, ligues: () => ligueParId, nouvelles: () => news } };
  if(w.BetclicUI) w.BetclicUI.recalculer();
})(window);

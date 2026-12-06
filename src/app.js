/* Interface du simulateur : formulaire des hypothèses, indicateurs, vues et graphiques. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
   Lit les données (data.js), appelle le moteur (engine.js), dessine avec charts.js.
   Aucune règle de retraite n'est codée ici. */
(function () {
'use strict';
const D = window.RETRAITE_DATA, X = window.RETRAITE_ENGINE, C = window.RETRAITE_CHARTS;
if (!D || !X) {
  const box = document.querySelector('.layout'); box.replaceChildren();
  const card = document.createElement('div'); card.className = 'card'; box.appendChild(card);
  card.innerHTML = '<h3>Les données ne sont pas encore assemblées</h3><p class="sub">Lancez <code>npm run build</code> dans le dossier du projet, puis rechargez la page. Les données sont dans <code>data/</code> ; un navigateur ne peut pas lire ces fichiers directement depuis le disque.</p>';
  return;
}
const Y0 = D.Y0, SC = D.SCENARIOS;

/* ---------- formatage ---------- */
const NB = '\u00a0'; // espace insécable : « 22 % » et « 1 706 € » ne se coupent pas en fin de ligne
const nf0 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits:0});
const nf1 = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:1, maximumFractionDigits:1});
const nf2 = new Intl.NumberFormat('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const eur = v => nf0.format(Math.round(v)) + NB + '€';
const eurK = v => { const a = Math.abs(v); return a >= 1e6 ? nf1.format(v / 1e6) + NB + 'M€' : a >= 1e4 ? nf0.format(v / 1e3) + NB + 'k€' : eur(v); };
const pct = (v, d = 1) => (d === 0 ? nf0 : d === 2 ? nf2 : nf1).format(v) + NB + '%';
// « 1,5 point », « 2,7 points » : pluriel à partir de 2
const pts = v => nf1.format(v) + NB + (Math.abs(+nf1.format(v).replace(',', '.')) >= 2 ? 'points' : 'point');
const sgnPct = (v, d = 1) => (v > 0.0001 ? '+' : v < -0.0001 ? '−' : '') + (d === 0 ? nf0 : nf1).format(Math.abs(v)) + NB + '%';
const numFr = v => v.toLocaleString('fr-FR', {maximumFractionDigits:2}); // 1,5 et non 1,50
const irrTxt = v => v === -Infinity ? '< −20' + NB + '%' : v === Infinity ? '> 30' + NB + '%' : sgnPct(v * 100);
const ageTxt = a => { const y = Math.floor(a + 1e-9), m = Math.round((a - y) * 12); return m ? `${y} ans ${m} mois` : `${y} ans`; };
const axisEur = v => v >= 1e6 ? nf1.format(v / 1e6) + ' M' : v >= 1e4 ? nf0.format(v / 1e3) + ' k' : nf0.format(v);
const $ = id => document.getElementById(id);
function el(tag, attrs, parent) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (parent) parent.appendChild(e);
  return e;
}
const html = (node, str) => { node.innerHTML = str; return node; }; // seulement pour nos propres textes

/* ---------- état ---------- */
const state = {
  profile:'median', situation:'pre15', birth:1977, customBirth:1985,
  net:2000, smic:false, primes:0, slope:0.12, start:21, retire:64, gaps:0,
  legal:64, q:172, best:25, taux:50, dec:1.25, annul:67, indexW:false, under:0, primesInBase:false, realEmployer:false,
  death:86, couple:true, survive:5, rev:28, propRules:false,
  scen:'real', pi:1.8, g:0.7,
  placement:'equil', r:3.0, fees:0.6, vol:9, rd:1.0, mix:0, incEmp:true, allege:false,
  taxMode:'bareme', parts:1, taxA:5, taxR:4, csgMode:'auto',
  defl:'ipc', unit:'real', tab:'cycle', owner:true, rent:700, demoRatio:1.7, demoRate:28, demoTarget:48,
};
const VIEW_KEYS = ['unit', 'tab', 'owner', 'rent', 'demoRatio', 'demoRate', 'demoTarget'];
const RULE_KEYS = ['legal', 'q', 'best', 'taux', 'dec', 'annul'];
let defaults = {};
const prof = () => X.profileById(state.profile);
const kindNow = () => D.REGIMES[prof().regime].kind;
const params = () => { const p = Object.assign({}, state); VIEW_KEYS.forEach(k => delete p[k]); if (state.propRules) p.prop = propCfg(); return p; };

function applyRules() { const r = X.rulesFor(state.birth, prof().regime, state.propRules ? propCfg() : null); RULE_KEYS.forEach(k => { state[k] = r[k]; }); }
// la proposition « retour à 62 ans » : premier pas l'année start + age62Lag de l'onglet Système mixte ; taux du régime de
// base qui garde la pension moyenne quand elle est calculée sur toute la carrière (salaire médian, deux générations)
let PROP_TAUX = null;
function propTaux() {
  if (PROP_TAUX) return PROP_TAUX;
  const E = X.econ(Object.assign({defl:'ipc'}, SC.real)), base = Object.assign({}, params(), {propRules:false, prop:null});
  const nt = (id, sit) => X.neutralTaux(X.profileParams(X.profileById(id), Object.assign({}, base, {situation:sit})), E);
  PROP_TAUX = {prive:Math.round((nt('median', 'pre15') + nt('median', 'career10')) / 2), fp:Math.round((nt('prof', 'pre15') + nt('prof', 'career10')) / 2)};
  return PROP_TAUX;
}
const propCfg = () => ({from:mixState.start + mixState.age62Lag, tauxPrive:propTaux().prive});
// l'âge au décès suit l'espérance de vie de la génération, sauf s'il a été réglé à la main
function setBirth(b) {
  const keep = state.death != null && state.death !== X.deathDefault(prof(), state.birth);
  state.birth = b; if (!keep) state.death = X.deathDefault(prof(), b);
}
function applySituation(sit) {
  state.situation = sit;
  setBirth(X.birthForSituation(sit, {start:state.start, regime:prof().regime}, state.customBirth));
  applyRules();
  state.retire = X.defaultRetire(state.start, X.rulesFor(state.birth, prof().regime));
}
function applyProfile(id) {
  state.profile = id; const p = prof();
  Object.assign(state, {net:p.net, smic:!!p.smic, primes:p.primes || 0, slope:p.slope, start:p.start, gaps:p.gaps || 0, death:null, rev:Math.round(D.REGIMES[p.regime].rev * D.P.REVERSION_PART)});
  applySituation(state.situation);
  defaults = JSON.parse(JSON.stringify(state));
}
function placementR(id, scen) { const pl = D.PLACEMENTS.find(p => p.id === id) || D.PLACEMENTS[3]; return +(pl.r + SC[scen].rShift).toFixed(1); }
function applyScenario(id) { const s = SC[id]; Object.assign(state, {scen:id, pi:s.pi, g:s.g, under:s.under, r:placementR(state.placement, id)}); }
function applyPlacement(id) { const pl = D.PLACEMENTS.find(p => p.id === id); Object.assign(state, {placement:id, r:placementR(id, state.scen), fees:pl.fees, vol:pl.vol}); }

/* ---------- formulaire ---------- */
const slopeTxt = s => '×' + nf1.format((1 + s) / (1 - 2 * s));
const FIELDS = {
  career:[
    {key:'net', label:() => (kindNow() === 'cnbf' || kindNow() === 'msa') ? 'Revenu net mensuel moyen' : 'Salaire net mensuel moyen', min:900, max:15000, step:10, numbox:true, when:() => !state.smic,
      hint:'En niveau de salaire 2026, avant impôt sur le revenu. Les années passées suivent la croissance réelle des salaires de chaque époque.'},
    {key:'smic', type:'check', label:'Payé·e au SMIC toute la carrière', when:() => kindNow() === 'prive'},
    {key:'primes', label:'Part des primes', min:0, max:50, step:1, fmt:v => pct(v, 0), when:() => kindNow() === 'fp', hint:'Les primes ne comptent pas dans la pension, sauf via la RAFP, un petit régime par points.'},
    {key:'slope', label:'Progression de carrière', min:0, max:0.35, step:0.01, fmt:slopeTxt, when:() => !state.smic, hint:'Rapport entre le dernier et le premier salaire, à salaire moyen identique.'},
    {key:'start', label:'Âge du premier emploi', min:16, max:30, step:1, fmt:v => v + ' ans', hint:'Pour votre génération. L’onglet Générations décale cet âge selon l’âge moyen de la première année cotisée de chaque génération (Drees) : 19 ans pour les générations 1946 à 1950, 22,7 ans à partir de 1976.'},
    {key:'retire', label:'Âge de départ', min:50, max:72, step:1, fmt:v => v + ' ans'},
    {key:'gaps', label:'Années sans salaire', min:0, max:15, step:1, fmt:v => v ? v + ' an' + (v > 1 ? 's' : '') : 'aucune', hint:'Chômage indemnisé : trimestres validés, aucun salaire porté au compte.'},
  ],
  rules:[
    {key:'propRules', type:'check', label:'Règles proposées : retour à 62 ans, 164 trimestres, toute la carrière'},
    {key:'legal', label:'Âge légal', min:55, max:67, step:0.25, fmt:ageTxt},
    {key:'q', label:'Trimestres pour le taux plein', min:120, max:180, step:1, fmt:v => v + ' trim.'},
    {key:'best', label:'Salaires retenus', min:0, max:43, step:1, when:() => kindNow() !== 'cnbf', fmt:v => v <= 0 ? 'dernier salaire' : v >= 43 ? 'toute la carrière' : v + ' meilleures années'},
    {key:'taux', label:() => kindNow() === 'fp' ? 'Taux plein (du dernier traitement)' : kindNow() === 'cnbf' ? 'Part du forfait CNBF' : 'Taux plein du régime de base', min:20, max:100, step:1, fmt:v => pct(v, 0)},
    {key:'dec', label:'Décote par trimestre manquant', min:0, max:3, step:0.125, fmt:v => pct(v, 2)},
    {key:'annul', label:"Âge d'annulation de la décote", min:60, max:70, step:0.25, fmt:ageTxt},
    {key:'indexW', type:'seg', label:'Revalorisation future des pensions', opts:[[false, 'Sur les prix'], [true, 'Sur les salaires']], hint:'Depuis 1987, pensions et salaires portés au compte suivent les prix ; avant, ils suivaient les salaires.'},
    {key:'under', label:'Sous-indexation future', min:0, max:1.5, step:0.1, fmt:v => v ? '−' + nf1.format(v) + ' pt/an' : 'aucune'},
    {key:'realEmployer', type:'seg', label:'Cotisation employeur public', when:() => kindNow() === 'fp', opts:[[false, 'Taux du privé'], [true, 'Taux réel']],
      hint:"Taux réel 2026 : 82,28 % (État), 37,65 % (CNRACL), 37,51 % (SNCF). Il équilibre le régime et n'ouvre pas de droits."},
    {key:'primesInBase', type:'check', label:'Intégrer les primes au calcul de la pension', when:() => kindNow() === 'fp'},
  ],
  life:[
    {key:'death', label:'Âge au décès', min:65, max:100, step:1, fmt:v => v + ' ans', hint:`Par défaut, l'espérance de vie à 60 ans de votre génération (Insee, moyenne des femmes et des hommes ; après 2025, l'hypothèse basse de l'Insee), plus l'écart de votre profil ; l'onglet Générations décale cet âge selon l'espérance de vie de chaque époque. C'est une moyenne : la moitié des personnes de 60 ans vivent au-delà de ${nf1.format(D.P.AGE_DECES_MEDIAN_60)} ans, un tiers meurent avant 82 ans. Insee : 13 ans d'espérance de vie à la naissance séparent les 5 % d'hommes les plus aisés des 5 % les plus modestes.`},
    {key:'couple', type:'check', label:'Un conjoint touche une réversion'},
    {key:'survive', label:'Années de survie du conjoint', min:0, max:25, step:1, fmt:v => v + ' an' + (v > 1 ? 's' : ''), when:() => state.couple},
    {key:'rev', label:'Taux de réversion', min:0, max:100, step:1, fmt:v => pct(v, 0), when:() => state.couple, hint:'Privé : 54 % pour la base (sous conditions de ressources), 60 % pour Agirc-Arrco. Fonction publique : 50 %. Par défaut, la moitié du taux du régime (28 % au privé) : toutes les pensions n’ont pas un conjoint survivant qui y a droit.'},
  ],
  eco:[
    {key:'scen', type:'seg', label:'Projection après 2026', opts:[['pess', 'Pessimiste'], ['real', 'Réaliste'], ['opt', 'Optimiste']]},
    {key:'pi', label:'Inflation', min:0, max:6, step:0.1, fmt:v => pct(v) + '/an'},
    {key:'g', label:'Croissance réelle des salaires', min:-1, max:3, step:0.1, fmt:v => sgnPct(v) + '/an', hint:'Elle fait le rendement de la répartition. Avant 2026, inflation, SMIC et salaires sont les séries historiques (Insee).'},
  ],
  capi:[
    {key:'placement', type:'chips', label:'Placement', opts:D.PLACEMENTS.map(p => [p.id, p.name])},
    {key:'r', label:'Rendement réel annuel', min:-1, max:8, step:0.1, fmt:v => sgnPct(v)},
    {key:'fees', label:'Frais de gestion', min:0, max:3, step:0.05, fmt:v => pct(v, 2)},
    {key:'vol', label:'Volatilité', min:0, max:25, step:0.5, fmt:v => pct(v), hint:'Dispersion des rendements annuels : elle donne la fourchette P10–P90 (400 tirages).'},
    {key:'rd', label:'Rendement pendant la rente', min:0, max:4, step:0.1, fmt:v => pct(v), hint:"Taux technique de l'assureur qui convertit le capital en rente viagère."},
    {key:'mix', label:"Part de l'effort capitalisée", min:0, max:100, step:5, fmt:v => v ? pct(v, 0) : 'aucune', hint:'Système mixte : le reste des cotisations finance la répartition.'},
    {key:'incEmp', type:'check', label:"Compter la part employeur dans l'effort"},
    {key:'allege', type:'check', label:'Allègements de charges sous 1,6 SMIC (vue de l’employeur)'},
  ],
  tax:[
    {key:'taxMode', type:'seg', label:'Impôt sur le revenu', opts:[['bareme', 'Barème 2026'], ['fixe', 'Taux fixe']]},
    {key:'parts', label:'Parts fiscales', min:1, max:4, step:0.5, fmt:v => nf1.format(v), when:() => state.taxMode === 'bareme', hint:'Une part par personne : célibataire, ou couple aux revenus proches.'},
    {key:'taxA', label:'Taux moyen pendant la carrière', min:0, max:40, step:0.5, fmt:v => pct(v), when:() => state.taxMode === 'fixe'},
    {key:'taxR', label:'Taux moyen à la retraite', min:0, max:40, step:0.5, fmt:v => pct(v), when:() => state.taxMode === 'fixe'},
    {key:'csgMode', type:'seg', label:'CSG sur la pension', opts:[['auto', 'Selon le revenu'], ['plein', 'Taux plein 9,1 %']]},
  ],
};
const GROUPS = [
  {id:'who', title:'Profil', open:true},
  {id:'when', title:'Époque', open:true},
  {id:'career', title:'Carrière', open:true},
  {id:'eco', title:'Économie', open:true},
  {id:'rules', title:'Règles de la répartition', scope:'rep', open:false},
  {id:'capi', title:'Capitalisation', scope:'cap', open:false},
  {id:'life', title:'Durée de vie et conjoint', open:false},
  {id:'tax', title:'Impôts et prélèvements', open:false},
];
const ALL_FIELDS = Object.values(FIELDS).flat();

const NARROW = window.matchMedia('(max-width: 900px)').matches;
function buildInputs() {
  const host = $('groups');
  for (const g of GROUPS) {
    const d = el('details', {class:'group', id:'grp-' + g.id}, host); d.open = g.open && (!NARROW || g.id === 'who' || g.id === 'when');
    const s = el('summary', {}, d); el('h3', {text:g.title}, s);
    if (g.scope) { const sc = el('span', {class:'scope'}, s); el('i', {class:'dot', style:`--c:var(--${g.scope})`}, sc); sc.append(g.scope === 'rep' ? 'répartition' : 'capitalisation'); }
    el('span', {class:'chev', 'aria-hidden':'true'}, s);
    const body = el('div', {class:'gbody'}, d);
    if (g.id === 'who') buildWho(body);
    if (g.id === 'when') buildWhen(body);
    if (g.id === 'rules') { const rb = el('div', {class:'rulebar'}, body); el('span', {id:'rules-label'}, rb); const bt = el('button', {type:'button', id:'btn-rules', text:'Rétablir'}, rb); bt.addEventListener('click', () => { applyRules(); refresh(); }); }
    for (const f of FIELDS[g.id] || []) buildField(body, f);
  }
}
function buildWho(body) {
  const grid = el('div', {class:'profiles', role:'group', 'aria-label':'Profil type'}, body);
  for (const p of D.PROFILES) {
    const bt = el('button', {class:'pbtn', type:'button', id:'prof-' + p.id, 'aria-pressed':'false'}, grid);
    el('b', {text:p.name}, bt); el('small', {text:p.smic ? 'SMIC' : eur(p.net) + ' net'}, bt);
    bt.addEventListener('click', () => { applyProfile(p.id); refresh(); });
  }
  el('p', {class:'pdesc', id:'prof-desc'}, body);
}
function buildWhen(body) {
  const f = el('div', {class:'field'}, body);
  el('div', {class:'frow'}, f).append(el('span', {class:'lbl', text:'Où en est cette personne en 2026 ?'}));
  const sits = el('div', {class:'sits', role:'group', 'aria-label':'Situation dans le temps'}, f);
  for (const s of D.SITUATIONS) {
    const bt = el('button', {class:'sbtn', type:'button', id:'sit-' + s.id, 'aria-pressed':'false'}, sits);
    el('b', {text:s.name}, bt); el('small', {id:'sit-y-' + s.id}, bt);
    bt.addEventListener('click', () => { applySituation(s.id); refresh(); });
  }
  const fb = el('div', {class:'field'}, body), row = el('div', {class:'frow'}, fb);
  el('label', {for:'in-birth', text:'Année de naissance'}, row); el('span', {class:'val', id:'out-birth'}, row);
  const r = el('input', {type:'range', id:'in-birth', min:1930, max:2006, step:1}, fb);
  r.addEventListener('input', () => {
    Object.assign(state, {customBirth:+r.value, situation:'custom'}); setBirth(+r.value); applyRules();
    state.retire = X.defaultRetire(state.start, X.rulesFor(state.birth, prof().regime)); refresh();
  });
}
function hintButton(row, f) {
  if (!f.hint) return;
  const b = el('button', {type:'button', class:'info', 'aria-label':'Explication', 'aria-expanded':'false', 'aria-describedby':'pop-' + f.key, text:'?'}, row);
  el('span', {class:'pop', role:'tooltip', id:'pop-' + f.key, text:f.hint}, row);
  b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'));
  b.addEventListener('blur', () => b.setAttribute('aria-expanded', 'false'));
}
const labelOf = f => typeof f.label === 'function' ? f.label() : f.label;
function buildField(body, f) {
  const wrap = el('div', {class:'field', id:'fld-' + f.key}, body);
  if (f.type === 'check') {
    const l = el('label', {class:'check'}, wrap); const c = el('input', {type:'checkbox', id:'in-' + f.key}, l); el('span', {id:'lbl-' + f.key, text:labelOf(f)}, l);
    c.addEventListener('change', () => { state[f.key] = c.checked; changed(f.key, true); });
    return;
  }
  const row = el('div', {class:'frow'}, wrap);
  if (f.type === 'seg' || f.type === 'chips') {
    el('span', {class:'lbl', id:'lbl-' + f.key, text:labelOf(f)}, row); hintButton(row, f); el('span', {class:'val', id:'out-' + f.key}, row);
    const box = el('div', {class:f.type === 'seg' ? 'seg' : 'chips', role:'group', 'aria-label':labelOf(f)}, wrap);
    f.opts.forEach(([val, txt], i) => {
      const bt = el('button', {type:'button', class:f.type === 'chips' ? 'chip' : '', id:`in-${f.key}-${i}`, 'aria-pressed':'false', text:txt}, box);
      bt.addEventListener('click', () => {
        if (f.key === 'scen') applyScenario(val); else if (f.key === 'placement') applyPlacement(val); else state[f.key] = val;
        changed(f.key, true);
      });
    });
    return;
  }
  el('label', {for:'in-' + f.key, id:'lbl-' + f.key, text:labelOf(f)}, row); hintButton(row, f);
  if (f.numbox) {
    const nb = el('input', {type:'number', class:'numbox', id:'nb-' + f.key, min:f.min, max:f.max, step:f.step, 'aria-label':labelOf(f) + ', en euros'}, row);
    nb.addEventListener('change', () => { state[f.key] = Math.min(f.max, Math.max(f.min, +nb.value || f.min)); changed(f.key, true); });
  } else el('span', {class:'val', id:'out-' + f.key}, row);
  const r = el('input', {type:'range', id:'in-' + f.key, min:f.min, max:f.max, step:f.step, 'aria-label':labelOf(f)}, wrap);
  r.addEventListener('input', () => { state[f.key] = +r.value; paint(r); writeValue(f); changed(f.key, false); });
}
function changed(key, full) {
  if (key === 'start' && state.situation === 'career10') { state.birth = X.birthForSituation('career10', {start:state.start, regime:prof().regime}, state.customBirth); applyRules(); full = true; }
  if (key === 'smic' && state.smic) state.slope = 0;
  if (key === 'propRules') { applyRules(); state.retire = X.defaultRetire(state.start, X.rulesFor(state.birth, prof().regime, state.propRules ? propCfg() : null)); full = true; }
  if (['couple', 'taxMode', 'smic', 'start'].includes(key)) full = true;
  if (full) syncInputs(); else markChanges();
  schedule();
}
const paint = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
function writeValue(f) {
  const o = $('out-' + f.key); if (o && f.fmt) o.textContent = f.fmt(state[f.key]);
  const nb = $('nb-' + f.key); if (nb && document.activeElement !== nb) nb.value = Math.round(state[f.key]);
}
function markChanges() {
  for (const f of ALL_FIELDS) {
    const l = $('lbl-' + f.key); if (!l || f.key === 'scen' || f.key === 'placement') continue;
    const diff = defaults[f.key] !== undefined && JSON.stringify(defaults[f.key]) !== JSON.stringify(state[f.key]);
    let m = l.querySelector('.mod');
    if (diff && !m) { m = el('i', {class:'mod', title:'Modifié par rapport au profil'}); l.appendChild(m); } else if (!diff && m) m.remove();
  }
  const r = X.rulesFor(state.birth, prof().regime), custom = RULE_KEYS.some(k => Math.abs(r[k] - state[k]) > 1e-6);
  $('rules-label').textContent = custom ? `Règles modifiées (génération ${state.birth})` : `Règles de la génération ${state.birth}`;
  $('btn-rules').hidden = !custom;
  const s = SC[state.scen], tuned = ['pi', 'g', 'under'].some(k => Math.abs(s[k] - state[k]) > 1e-9);
  $('out-scen').textContent = tuned ? 'ajusté' : '';
}
function syncInputs() {
  for (const p of D.PROFILES) $('prof-' + p.id).setAttribute('aria-pressed', String(p.id === state.profile));
  $('prof-desc').textContent = prof().desc;
  for (const s of D.SITUATIONS) {
    $('sit-' + s.id).setAttribute('aria-pressed', String(s.id === state.situation));
    const b = s.id === state.situation ? state.birth : X.birthForSituation(s.id, {start:state.start, regime:prof().regime}, state.customBirth);
    $('sit-y-' + s.id).textContent = 'né·e en ' + b;
  }
  const rb = $('in-birth'); rb.value = state.birth; paint(rb); $('out-birth').textContent = `${state.birth} · ${Y0 - state.birth} ans en 2026`;
  for (const f of ALL_FIELDS) {
    const wrap = $('fld-' + f.key); wrap.hidden = f.when ? !f.when() : false;
    const lbl = $('lbl-' + f.key); if (lbl && lbl.firstChild && lbl.firstChild.nodeType === 3) lbl.firstChild.nodeValue = labelOf(f);
    if (f.type === 'check') $('in-' + f.key).checked = !!state[f.key];
    else if (f.type === 'seg' || f.type === 'chips') f.opts.forEach(([val], i) => $(`in-${f.key}-${i}`).setAttribute('aria-pressed', String(state[f.key] === val)));
    else { const r = $('in-' + f.key); r.value = state[f.key]; paint(r); writeValue(f); }
  }
  markChanges();
}
function refresh() { syncInputs(); schedule(); }

/* ---------- calcul ---------- */
let ECON = X.econ(Object.assign({defl:'ipc'}, SC.real)), SIM = null, RANGE = {};
let raf = 0;
function schedule() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; update(); }); }
function update() {
  ECON = X.econ({pi:state.pi, g:state.g, defl:state.defl});
  const S = X.prepare(params(), ECON);
  SIM = X.simulate(S, ECON, {mc:true});
  RANGE = {};
  for (const id of ['pess', 'opt']) {
    const s = SC[id], E2 = X.econ({pi:s.pi, g:s.g, defl:state.defl});
    const S2 = Object.assign({}, S, {pi:s.pi, g:s.g, under:s.under, r:placementR(state.placement, id)});
    RANGE[id] = X.simulate(S2, E2, {});
  }
  renderSummary(); renderView();
}
// première pension nette mensuelle, en euros 2026 selon l'indice choisi
const firstNet = s => s.ret[0] ? X.mixNet(s.ret[0], s.S).net / 12 * s.E.k(s.L) : 0;
const kL = s => s.E.k(s.L); // conversion à l'année du départ
// nom court de l'indice choisi, dans une phrase
const deflName = (id = state.defl) => ({ipc:'prix Insee', logement:'prix + logement', salaire:'salaire moyen'})[id];
// moyenne annuelle de la hausse d'un indice entre deux années
const avgRise = (f, a, b) => { let p = 1; for (let y = a + 1; y <= b; y++) p *= 1 + f(y); return Math.pow(p, 1 / Math.max(1, b - a)) - 1; };

/* ---------- résumé : contexte, indicateurs, points d'attention ---------- */
function renderSummary() {
  const s = SIM, S = s.S, p = prof(), sit = D.SITUATIONS.find(x => x.id === state.situation);
  $('ctx-title').textContent = `${p.name} · ${sit.id === 'custom' ? 'né·e en ' + s.b : sit.name.toLowerCase()}`;
  const t = s.aToday, phase = t < s.a0 ? `pas encore en activité en 2026` : t < s.aR ? `${t} ans en 2026, en activité` : t < s.aD ? `${t} ans en 2026, à la retraite` : `décédé·e avant 2026 selon l'hypothèse`;
  $('ctx-line').textContent = `${D.REGIMES[p.regime].name} · né·e en ${s.b} · carrière ${s.yS}–${s.L} · départ à ${s.aR} ans · ${phase}`;

  const r0 = s.ret[0] || {gross:0, compl:0, capG:0}, m = X.mixNet(r0, S);
  const cap = X.netPension(r0.capG, 0, S).net * kL(s), rep = X.netPension(r0.gross, r0.compl, S).net, d = rep ? cap / kL(s) / rep - 1 : 0;
  const k = $('kpis'); k.replaceChildren();
  const card = (c, label, value, unit, sub) => {
    const e = el('div', {class:'kpi'}, k), l = el('div', {class:'kpi-l'}, e); el('i', {class:'dot', style:`--c:${c}`}, l); l.append(label);
    const v = el('div', {class:'kpi-v', text:value}, e); if (unit) el('span', {class:'u', text:unit}, v);
    html(el('div', {class:'kpi-s'}, e), sub);
  };
  const future = s.L > Y0;
  card('var(--rep)', S.mix ? `Pension nette (système mixte)` : 'Pension nette', eur(firstNet(s)), '/mois',
    `<b>${pct(s.tr * 100, 0)}</b> du dernier salaire net` + (future ? `<br>${eur(firstNet(RANGE.pess))} à ${eur(firstNet(RANGE.opt))} selon le scénario` : ''));
  card('var(--cap)', 'Si tout était capitalisé', eur(cap / 12), '/mois',
    `<span class="pill neutral">${sgnPct(d * 100, 0)}</span> ` + (s.rentePct ? `selon les marchés, 8 fois sur 10 entre ${eur(X.netPension(s.rentePct[0], 0, S).net / 12 * kL(s))} et ${eur(X.netPension(s.rentePct[2], 0, S).net / 12 * kL(s))}` : ''));
  card('var(--rep)', 'Rendement réel des cotisations', irrTxt(s.irrRep), '/an', `Par an, hausse ${state.defl === 'salaire' ? 'des salaires' : 'des prix'} déduite. Si les mêmes cotisations avaient été placées : <b>${irrTxt(s.irrCap)}</b>`);
  card('var(--rep)', 'Pour 1 € cotisé, reçu', nf2.format(s.paid ? s.recv / s.paid : 0) + NB + '€', '', `En euros constants 2026 (${deflName()}). <b>${nf2.format(s.paidN ? s.recvN / s.paidN : 0)} €</b> en euros de l'époque (courants), sans tenir compte de la hausse des prix`);

  const st = $('strip'); st.replaceChildren();
  const cell = (label, value, extra) => { const c = el('div', {}, st); el('span', {class:'sl', text:label}, c); const v = el('span', {class:'sv', text:value}, c); if (extra) { v.append(' '); v.insertAdjacentHTML('beforeend', extra); } };
  cell('Cotisé → reçu (€ constants 2026)', `${eurK(s.paid)} → ${eurK(s.recv)}`);
  cell('Mise récupérée à', s.breakeven ? Math.floor(s.breakeven) + ' ans' : 'jamais', s.breakeven ? '' : '<span class="pill bad">non récupérée</span>');
  cell('Épargne accumulée si placée', eurK(s.K * kL(s)));
  cell('Trimestres validés', `${s.Q} / ${S.q}`, s.decQ ? `<span class="pill warn">décote −${pct((1 - s.decF) * 100, 0)}</span>` : s.surQ ? `<span class="pill good">surcote +${pct((s.surF - 1) * 100, 0)}</span>` : '<span class="pill good">taux plein</span>');

  const notes = $('notes'); notes.replaceChildren();
  // classes n-info / n-warn : « info » seul est la classe du bouton d'aide (?) et l'écraserait à 16 px
  const add = (sev, txt) => { const li = el('li', {class:'n-' + sev}, notes); el('span', {class:'ic', 'aria-hidden':'true', text:sev === 'warn' ? '!' : 'i'}, li); el('span', {text:txt}, li); };
  if (s.aR < S.legal) add('warn', `Départ avant l'âge légal (${ageTxt(S.legal)}) : possible seulement en carrière longue ou catégorie active.`);
  if (s.decQ) add('warn', `Décote de ${s.decQ} trimestre${s.decQ > 1 ? 's' : ''} : pension de base réduite de ${pct((1 - s.decF) * 100, 1)} à vie.`);
  if (S.regime === 'sncf') add('warn', `Régime fermé depuis 2020 : 3,2 Md€ de subvention d'équilibre par an pour 2,0 Md€ de cotisations (COR). Les régimes spéciaux, aux règles plus favorables, devraient disparaître progressivement : onglet Propositions.`);
  if (s.kind === 'prive' && s.lastB > D.P.PASS * ECON.W(s.L - 1)) add('info', `Au-dessus du plafond de la Sécurité sociale, seule Agirc-Arrco ouvre des droits.`);
  if (s.kind === 'prive' && (S.smic || S.brutRef < 1.6 * D.P.SMIC_BRUT_M * 12)) add('info', S.allege ? `Salaire sous 1,6 SMIC : l'employeur bénéficie des allègements généraux de charges, compensés aux caisses par l'impôt ; ses cotisations retraite comptées ici sont réduites d'autant (case « Allègements » dans Carrière).` : `Salaire sous 1,6 SMIC : cotisations patronales comptées au taux légal. L'employeur bénéficie d'allègements, mais l'État les compense aux caisses avec une part de la TVA, payée surtout par les actifs : le coût de la retraite reste la cotisation légale (case « Allègements » dans Carrière pour la seule vue de l'employeur).`);
  if (s.mico0 > 0) add('info', `Minimum contributif appliqué à la pension de base.`);
  if (s.kind === 'fp') add('info', S.realEmployer ? `Taux employeur réel : il comble le déséquilibre du régime et fait baisser le rendement apparent.` : `Employeur public compté au taux du privé ; le taux réel 2026 est de ${S.regime === 'fpe' ? '82,28' : S.regime === 'cnracl' ? '37,65' : '37,51'} %.`);
  if (s.kind === 'msa' && s.floorOn) add('info', `Pension portée au minimum agricole (85 % du SMIC net, loi Chassaigne).`);
  if (s.kind === 'cnbf') add('info', `Base CNBF forfaitaire : 19 154 € par an pour une carrière complète, quel que soit le revenu.`);
  if (s.yS < 1967) add('info', `Avant octobre 1967, la cotisation vieillesse est estimée.`);
  // au décès : la répartition s'arrête (réversion limitée) ; la capitalisation laisse son reste à la famille, ou manque
  // si la vie dure plus que prévu (plan de lissage : mensualité plus basse dès le départ, pour durer plus longtemps)
  if (s.ret.length && s.K > 0) {
    const early = s.ret.find(r => r.a === s.aD - 5), v = 1 / (1 + S.rd / 100), rv = S.rev / 100, N1 = s.aD - s.aR, N2 = S.couple ? S.survive : 0;
    const fac = n => { let f = 0; for (let k = 0; k < n; k++) f += Math.pow(v, k); for (let k = n; k < n + N2; k++) f += rv * Math.pow(v, k); return f; };
    const cut = 1 - fac(N1) / fac(N1 + 5);
    add('info', `Au décès : en répartition, la pension s'arrête${N2 ? ` ; seule la réversion (${pct(S.rev, 0)} pendant ${N2} ans) revient au conjoint` : ''}, rien n'est transmis. En capitalisation, le capital restant revient à la famille : ${early ? `${eurK(early.K * ECON.k(early.y))} pour un décès à ${s.aD - 5} ans au lieu de ${s.aD}` : 'ce qui reste'}. Si la vie dure 5 ans de plus (${s.aD + 5} ans), le capital, calculé pour durer jusqu'à ${s.aD} ans, s'épuise avant : il faut lisser, avec une mensualité plus basse de ${pct(cut * 100, 0)} dès le départ (plan proposé par l'État), ou une rente viagère qui mutualise ce risque.`);
  }
}

/* ---------- vues ---------- */
const VIEWS = {cycle:viewCycle, rend:viewRend, gen:viewGen, ctx:viewCtx, cost:viewCost, demo:viewDemo, mix:viewMix, regles:viewRegles, prof:viewProf, table:viewTable, meth:viewMeth};
function renderView() { if (SIM && VIEWS[state.tab]) { VIEWS[state.tab](); clampSubs($('view-' + state.tab)); } }
// Textes d'introduction des cartes : trois lignes, puis « Lire la suite » (le texte reste entier dans la page)
const openSubs = new Set();
function clampSubs(root) {
  root.querySelectorAll('.card p.sub').forEach((p, i) => {
    const key = p.id || root.id + ':' + i, open = openSubs.has(key);
    p.classList.toggle('open', open);
    let b = p.nextElementSibling; if (!b || !b.classList.contains('more')) b = null;
    const lh = parseFloat(getComputedStyle(p).lineHeight) || 19, long = open ? p.clientHeight > 3.3 * lh : p.scrollHeight > p.clientHeight + 2;
    if (!long) { if (b) b.remove(); return; }
    if (!b) {
      b = el('button', {type:'button', class:'more'}); p.after(b);
      b.addEventListener('click', () => { if (openSubs.has(key)) openSubs.delete(key); else openSubs.add(key); renderView(); });
    }
    b.textContent = open ? 'Réduire' : 'Lire la suite'; b.setAttribute('aria-expanded', String(open));
  });
}
function legend(host, items) {
  host.replaceChildren();
  for (const it of items) { const s = el('span', {}, host); el('i', {class:'sw' + (it.line ? ' line' : '') + (it.dash ? ' dash' : ''), style:`--c:${it.c}` + (it.op ? `;opacity:${it.op}` : '')}, s); s.append(it.t); }
}
const nominal = () => state.unit === 'nom';
// les calculs sont en euros constants IPC : conversion vers les euros courants, ou vers l'indice choisi
const conv = (v, y) => nominal() ? v * ECON.P(y) : v * ECON.k(y);

// 1. Cycle de vie
const STACKS = [
  {key:'net', color:'var(--seg-net)'},
  {key:'pr', color:'var(--rep)'},
  {key:'pc', color:'var(--cap)'},
  {key:'tax', color:'var(--seg-tax)'},
  {key:'cs', color:'var(--rep)'},
  {key:'cp', color:'var(--rep-2)'},
  {key:'cc', color:'var(--cap)'},
];
let flowsChart = null, stockChart = null;
function viewCycle() {
  const s = SIM, S = s.S, rows = X.monthlyRows(s).map(r => Object.assign({x:r.a}, r));
  const lastW = s.work.filter(w => !w.gap).slice(-1)[0];
  const lastDisp = lastW ? (lastW.c.net - lastW.ir) / 12 * ECON.k(lastW.y) : 0, m0 = firstNet(s), cap0 = s.ret[0] ? X.netPension(s.ret[0].capG, 0, S).net / 12 * kL(s) : 0;
  const share = lastW ? (lastW.c.retSal + lastW.c.retPat) / (lastW.B + lastW.c.retPat + lastW.c.othPat) : 0;
  html($('flows-sub'), `À ${s.aR} ans, le revenu disponible passe de <b>${eur(lastDisp)}</b> à <b>${eur(m0)}</b> par mois ; placées, les mêmes cotisations donneraient <b>${eur(cap0)}</b>. En fin de carrière, les cotisations retraite représentent ${pct(share * 100, 0)} de ce que coûte le salaire à l'employeur (salaire brut et cotisations patronales).`);
  const leg = [{c:'var(--seg-net)', t:'Revenu disponible (net, après impôt)'}, {c:'var(--seg-tax)', t:'Impôt et autres prélèvements'}, {c:'var(--rep)', t:'Cotisations salarié, puis pension'}, {c:'var(--rep-2)', t:'Cotisations employeur'}];
  if (S.mix) leg.push({c:'var(--cap)', t:'Part capitalisée'});
  leg.push({c:'var(--cap)', t:'Rente si 100 % capitalisé', line:true});
  if (S.mix) leg.push({c:'var(--rep)', t:'Pension si 100 % répartition', line:true});
  legend($('flows-legend'), leg);
  const markers = [{x:s.aR, label:`Départ à ${s.aR} ans`}, {x:s.aD, label:`Décès à ${s.aD} ans`}];
  if (s.aToday >= s.a0 && s.aToday <= s.aD + s.N2) markers.push({x:s.aToday, label:'Aujourd’hui', strong:true});
  const projFrom = Math.max(s.a0, s.aToday), projLabel = `Projection, scénario ${SC[state.scen].name.toLowerCase()}`;
  const unit = nominal() ? '€ courants' : '€/mois';
  const surv = rows.filter(r => r.phase === 'surv');
  flowsChart = C.columns($('plot-flows'), {
    rows, stacks:STACKS, value:(r, k) => conv(r.seg[k], r.y), faded:(r, k) => k === 'pr' && r.phase === 'surv',
    lines:[{color:'var(--cap)', value:r => r.phase === 'work' ? null : conv(r.cap100, r.y)}].concat(S.mix ? [{color:'var(--rep)', value:r => r.phase === 'work' ? null : conv(r.rep100, r.y)}] : []),
    markers, projFrom, projLabel, yFmt:axisEur, yUnit:unit, xTick:r => [String(r.x), String(r.y)], xLabels:['âge', 'année'],
    annotations:surv.length ? [{x0:surv[0].x, x1:surv[surv.length - 1].x + 1, y:Math.max(...surv.map(r => conv(r.seg.pr + r.seg.tax, r.y))), text:'réversion'}] : [],
    aria:'Revenus et prélèvements mensuels, une colonne par année de vie',
    tip:r => {
      const f = v => eur(conv(v, r.y)), g = r.seg, head = `${r.x} ans · ${r.y} · ${r.phase === 'work' ? (r.y < Y0 ? 'activité' : 'activité, projetée') : r.phase === 'ret' ? 'retraite' : 'réversion'}`;
      if (r.phase === 'work') return {head, rows:[
        {color:'var(--rep)', box:true, value:f(g.cs + g.cp + g.cc), label:'cotisations retraite'},
        ...(g.cc ? [{color:'var(--cap)', box:true, value:f(g.cc), label:'dont placées'}] : []),
        {color:'var(--seg-tax)', box:true, value:f(g.tax), label:'impôt et autres prélèvements'},
        {color:'var(--seg-net)', box:true, value:f(g.net), label:'revenu disponible'},
        {sep:true}, {value:f(r.B), label:'salaire brut'}, {value:f(r.net), label:'salaire net avant impôt'}]};
      return {head, rows:[
        {color:'var(--rep)', box:true, faded:r.phase === 'surv', value:f(g.pr), label:r.phase === 'surv' ? 'réversion nette' : 'pension nette'},
        ...(g.pc ? [{color:'var(--cap)', box:true, value:f(g.pc), label:'rente nette'}] : []),
        {color:'var(--seg-tax)', box:true, value:f(g.tax), label:'CSG, CRDS, Casa, impôt'},
        {sep:true}, {color:'var(--cap)', value:f(r.cap100), label:'si 100 % capitalisé'}, ...(S.mix ? [{color:'var(--rep)', value:f(r.rep100), label:'si 100 % répartition'}] : [])]};
    },
    onHover:i => { if (stockChart) { if (i == null) stockChart.hide(); else stockChart.show(i + 1); } },
  });
  // stock : cumuls et capital, aux fins d'année
  const xs = [s.a0], capV = [0], lo = [0], hi = [0], paid = [0], recv = [0]; let cp = 0, cr = 0;
  s.work.forEach((w, j) => { cp += conv(w.C, w.y); xs.push(w.a + 1); paid.push(cp); recv.push(cr); capV.push(conv(s.Kw[j], w.y)); lo.push(s.band ? conv(s.band[j][0], w.y) : null); hi.push(s.band ? conv(s.band[j][2], w.y) : null); });
  const kl = s.KL || [s.K, s.K, s.K];
  s.ret.forEach(r => { cr += conv(r.gross, r.y); const Kn = Math.max(0, (r.K - r.capG) * (1 + S.rd / 100)), ratio = s.K ? Kn / s.K : 0;
    xs.push(r.a + 1); paid.push(cp); recv.push(cr); capV.push(conv(Kn, r.y)); lo.push(conv(kl[0] * ratio, r.y)); hi.push(conv(kl[2] * ratio, r.y)); });
  const a1 = s.aD + s.N2, host = $('plot-stock'), every = (host.clientWidth - 70) / (a1 - s.a0) * 5 >= 40 ? 5 : 10;
  html($('stock-sub'), s.breakeven ? `En euros constants, les pensions rattrapent les cotisations à <b>${Math.floor(s.breakeven)} ans</b>. Placé, le même effort aurait formé <b>${eurK(s.K * kL(s))}</b> au départ, et moins de ${eurK(kl[0] * kL(s))} une fois sur dix, si les marchés tournent mal.` : `En euros constants, les pensions ne rattrapent pas les cotisations avant le décès supposé. Placé, le même effort aurait formé <b>${eurK(s.K * kL(s))}</b>.`);
  legend($('stock-legend'), [{c:'var(--cap)', t:'Capital si les cotisations étaient placées', line:true}, {c:'var(--cap-2)', t:'Une chance sur dix au-dessus ou en dessous'}, {c:'var(--text)', t:'Cotisations versées, cumul', line:true}, {c:'var(--rep)', t:'Pensions reçues, cumul', line:true}]);
  const capMax = Math.max(...capV, ...paid, ...recv);
  stockChart = C.lines(host, {
    xs, xDomain:[s.a0, a1], xTick2:true, tickEvery:every, xTick:v => [String(v), String(s.b + v)], xLabels:['âge', 'année'],
    series:[{label:'capital médian si placé', color:'var(--cap)', values:capV, area:true}, {label:'cotisations versées', color:'var(--text)', values:paid}, {label:'pensions reçues', color:'var(--rep)', values:recv}],
    band:s.band ? {lo, hi:hi.map(v => v == null ? null : Math.min(v, capMax * 1.5)), color:'var(--cap)'} : null,
    yMax:Math.min(Math.max(...hi.filter(v => v != null), capMax), capMax * 1.5), yMin:0,
    yFmt:axisEur, tipFmt:eurK, yUnit:nominal() ? '€ courants' : '€', markers, projFrom, projLabel,
    margins:{l:56, r:14, t:30, b:40},
    dots:s.breakeven && !nominal() ? [{x:s.breakeven + 1, y:paid[paid.length - 1], color:'var(--rep)', label:`mise récupérée à ${Math.floor(s.breakeven)} ans`}] : [],
    tipHead:i => `fin ${s.b + xs[i] - 1} · ${xs[i] - 1} ans`,
    tipExtra:i => hi[i] != null && i > 0 ? [{color:'var(--cap-2)', box:true, value:`${eurK(lo[i])} – ${eurK(hi[i])}`, label:'8 fois sur 10 entre'}] : [],
    aria:'Cumul des cotisations et des pensions, et capital',
    onHover:i => { if (flowsChart) { if (i == null || i < 1) flowsChart.hide(); else flowsChart.show(Math.min(rows.length - 1, i - 1)); } },
  });
}

// 2. Rendement
function viewRend() {
  const s = SIM, S = s.S, end = s.b + s.aD, span = Math.max(1, end - s.yS), gAvg = Math.pow(ECON.W(end) * ECON.k(end) / (ECON.W(s.yS) * ECON.k(s.yS)), 1 / span) - 1;
  // écart moyen entre l'indice choisi et l'IPC sur la période : les rendements « réels » saisis sont mesurés contre l'IPC
  const gap = (1 + avgRise(ECON.DPI, s.yS, end)) / (1 + avgRise(ECON.PI, s.yS, end)) - 1, adj = r => ((1 + r / 100) / (1 + gap) - 1) * 100;
  const items = [
    {l:'Répartition : vos cotisations', sub:'rendement annuel moyen, réversion comprise', v:s.irrRep * 100, c:'var(--rep)'},
    {l:'Capitalisation : le même effort', sub:`placé à ${sgnPct(adj(s.rn * 100))} net de frais, rente à ${pct(adj(S.rd))}`, v:s.irrCap * 100, c:'var(--cap)'},
    {l:'Croissance réelle des salaires', sub:`moyenne ${s.yS}–${end}`, v:gAvg * 100, c:'var(--text-3)'},
    {sep:`Placements de référence : rendement net de frais au-dessus de l'indice choisi (${deflName()}), ordres de grandeur long terme`},
    ...D.PLACEMENTS.map(p => ({l:p.name, sub:p.note, v:adj(((1 + p.r / 100) * (1 - p.fees / 100) - 1) * 100), c:'var(--seg-net)', id:p.id})),
  ];
  const vals = items.filter(i => !i.sep).map(i => isFinite(i.v) ? i.v : 0), lo = Math.min(-1, ...vals), hi = Math.max(5.5, ...vals);
  const xp = v => (v - lo) / (hi - lo) * 100, host = $('rend-bars'); host.replaceChildren();
  for (const it of items) {
    if (it.sep) { el('div', {class:'sep', text:it.sep}, host); continue; }
    const l = el('div', {class:'bl'}, host); l.append(it.l);
    if (it.id) { const b = el('button', {class:'use', type:'button', text:'utiliser'}, l); b.addEventListener('click', () => { applyPlacement(it.id); refresh(); }); }
    el('small', {text:it.sub}, l);
    const t = el('div', {class:'bt'}, host); el('i', {class:'z', style:`left:${xp(0)}%`}, t);
    const v = isFinite(it.v) ? it.v : (it.v > 0 ? hi : lo);
    el('i', {class:'b', style:`--c:${it.c};left:${Math.min(xp(0), xp(v))}%;width:${Math.abs(xp(v) - xp(0))}%;border-radius:${v >= 0 ? '0 4px 4px 0' : '4px 0 0 4px'}`}, t);
    el('div', {class:'bv', text:isFinite(it.v) ? sgnPct(it.v) : irrTxt(it.v / 100)}, host);
  }
  const pl = D.PLACEMENTS.find(p => p.id === state.placement) || {};
  html($('rend-sub'), `Vos cotisations rapportent l'équivalent d'un placement à <b>${irrTxt(s.irrRep)} par an</b> au-dessus de la hausse de l'indice choisi (${deflName()}), et ${irrTxt(s.irrNom)} en euros courants. ` +
    (s.irrCap > s.irrRep ? `Un placement « ${pl.name} » sans accident de marché aurait rapporté davantage.` : `C'est mieux que le placement choisi, net de frais.`));
  html($('rend-aaron'), `<h3>La règle d'Aaron (1966)</h3>
    <p>À long terme, la répartition rapporte <b>la croissance de la masse salariale</b> : hausse des salaires réels et du nombre de cotisants. La capitalisation rapporte <b>le rendement du capital</b>, moins les frais.</p>
    <p>Sur votre période, les salaires réels progressent de <b>${sgnPct(gAvg * 100)} par an</b> en moyenne. Les générations qui ont cotisé pendant les Trente Glorieuses ont payé des taux bas, avec des salaires en hausse de 4 à 5 % par an, puis touché des pensions financées par des taux élevés : un rendement que les suivantes ne retrouveront pas.</p>
    <p>Quand le rendement du capital dépasse durablement la croissance, la capitalisation rapporte plus en moyenne, avec un risque individuel (la fourchette de l'onglet Cycle de vie) et un coût de transition.</p>`);
}

// 3. Générations
let genCache = {key:'', data:null};
function genSweep() {
  const p = params(); delete p.situation; delete p.customBirth;
  const key = JSON.stringify(p); // l'année de naissance reste dans la clé : l'âge au décès des autres générations en dépend if (genCache.key === key) return genCache.data;
  const xs = [], rep = [], cap = [], tr = [], death = [], start = [], per = [];
  for (let b = 1930; b <= 2006; b++) { const s = X.forBirth(params(), b, ECON); xs.push(b); rep.push(isFinite(s.irrRep) ? s.irrRep * 100 : null); cap.push(isFinite(s.irrCap) ? s.irrCap * 100 : null); tr.push(s.tr * 100); death.push(s.death || s.aD); start.push(s.startAge ?? s.a0); per.push(s.paid ? s.recv / s.paid : null); }
  // croisement : première génération pour qui le même effort placé rapporte plus que la répartition
  const iX = xs.findIndex((b, i) => rep[i] != null && cap[i] != null && cap[i] > rep[i]);
  genCache = {key, data:{xs, rep, cap, tr, death, start, per, cross:iX < 0 ? null : xs[iX]}}; return genCache.data;
}
function viewGen() {
  const d = genSweep(), s = SIM, p = prof();
  const sits = ['retired15', 'pre15', 'career10'].map(id => ({id, b:X.birthForSituation(id, {start:state.start, regime:p.regime}, state.customBirth)}));
  const cards = $('gen-cards'); cards.replaceChildren();
  for (const it of sits) {
    const t = X.forBirth(params(), it.b, ECON);
    const bt = el('button', {class:'gcard', type:'button', 'aria-pressed':String(state.situation === it.id)}, cards);
    el('b', {text:`${D.SITUATIONS.find(x => x.id === it.id).name} · ${it.b}`}, bt);
    const dl = el('dl', {}, bt), row = (k, v) => { el('dt', {text:k}, dl); el('dd', {text:v}, dl); };
    row('Carrière', `${t.yS}–${t.L}`); row('Pension nette', eur(firstNet(t)) + '/mois'); row('Remplacement', pct(t.tr * 100, 0));
    row('Rendement réel', irrTxt(t.irrRep)); row('Pour 1 € cotisé', nf2.format(t.paid ? t.recv / t.paid : 0) + ' €');
    bt.addEventListener('click', () => { applySituation(it.id); refresh(); });
  }
  const markers = sits.filter(it => Math.abs(it.b - s.b) > 3).map(it => ({x:it.b, label:it.id === 'retired15' ? 'retraité·e' : it.id === 'pre15' ? '−15 ans' : '10 ans'}));
  markers.push({x:s.b, label:'vous', strong:true});
  const common = {xs:d.xs, markers, projFrom:Y0 - 64, tickEvery:10, tipHead:i => `né·e en ${d.xs[i]}, premier emploi à ${nf1.format(d.start[i])} ans, décès à ${nf1.format(d.death[i])} ans`};
  C.lines($('plot-gen1'), Object.assign({}, common, {series:[{label:'répartition', color:'var(--rep)', values:d.rep}, {label:'capitalisation, même effort', color:'var(--cap)', values:d.cap}], yFmt:v => nf1.format(v) + ' %', tipFmt:v => sgnPct(v), zero:true, aria:'Rendement réel selon l’année de naissance'}));
  C.lines($('plot-gen2'), Object.assign({}, common, {series:[{label:'taux de remplacement net', color:'var(--rep)', values:d.tr}], yMin:0, yMax:100, yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v, 0), aria:'Taux de remplacement selon l’année de naissance'}));
  legend($('gen-legend1'), [{c:'var(--rep)', t:'Répartition', line:true}, {c:'var(--cap)', t:'Capitalisation, même effort', line:true}]);
  const iMax = d.rep.reduce((bi, v, i) => v != null && v > (d.rep[bi] == null ? -99 : d.rep[bi]) ? i : bi, 0), at = y => { const v = d.rep[d.xs.indexOf(y)]; return v == null ? '—' : sgnPct(v); };
  html($('gen-sub1'), `Pour ce profil, le rendement culmine pour les personnes nées vers <b>${d.xs[iMax]}</b> (${sgnPct(d.rep[iMax])}). Né·e en 1950 : ${at(1950)} ; en 2000 : ${at(2000)}. À droite de la zone claire, les départs ont lieu après 2026 et dépendent du scénario. Chaque génération garde son histoire : la croissance des salaires et l'inflation de son époque (les Trente Glorieuses pour les aînés), les taux de cotisation de chaque année, ses règles de départ, son âge moyen d'entrée dans la vie active (Drees : premier emploi à ${nf1.format(d.start[d.xs.indexOf(1950)])} ans pour une personne née en 1950, ${nf1.format(d.start[d.xs.indexOf(2000)])} ans en 2000, pour ${state.start} ans dans votre génération) et l'espérance de vie à 60 ans de son époque (Insee : décès à ${nf1.format(d.death[d.xs.indexOf(1950)])} ans en 1950, ${nf1.format(d.death[d.xs.indexOf(2000)])} ans en 2000, pour ${state.death} ans dans votre génération).`);
  const leG = (y, k) => (D.LIFE_EXP_60_HF.find(r => r[0] === y) || [y, 0, 0])[k];
  const eurPer = y => { const v = d.per[d.xs.indexOf(y)]; return v == null ? '—' : nf2.format(v) + NB + '€'; };
  const cross = d.cross ? `Pour ce profil, la répartition rapporte plus qu'un placement prudent jusqu'aux personnes nées en ${d.cross - 1}, moins ensuite ; l'année exacte dépend du rendement supposé du placement, l'écart entre générations n'en dépend pas. ` : '';
  html($('gen-callout'), `<b>Les « boomers » ont été les mieux servis.</b> Leurs cotisations ont rapporté ${at(1950)} par an (personne née en 1950), contre ${at(1980)} pour une personne née en 1980 et ${at(2000)} pour une personne née en 2000 : c'est cet écart qui compte. En euros d'aujourd'hui, pour 1 € cotisé : ${eurPer(1930)} reçus par la génération 1930, ${eurPer(1950)} par celle de 1950, ${eurPer(1980)} par celle de 1980. ${cross}Leurs enfants et petits-enfants, qui financent aujourd'hui leurs pensions, n'obtiendront pas un tel rendement de la même répartition. Le point de départ date de 1983 : la retraite à 60 ans au lieu de 65, cinq années de pension accordées sans épargne en face, pendant que l'espérance de vie à 60 ans gagnait encore ${nf1.format(leG(1995, 1) - leG(1981, 1))} ans (hommes) et ${nf1.format(leG(1995, 2) - leG(1981, 2))} ans (femmes) sur les deux septennats de François Mitterrand, puis ${nf1.format(leG(2025, 1) - leG(1983, 1))} et ${nf1.format(leG(2025, 2) - leG(1983, 2))} ans depuis 1983. Nous appelons cela un <b>hold-up social</b> : celui des générations nées avant 1960. Pour les suivantes, la répartition seule rapporte moins qu'un placement ; seules la cigale et la fourmi ensemble, un système mixte qui garde la répartition et y ajoute une part d'épargne, peuvent rendre à terme une retraite rentable pour tous.`);
  html($('gen-sub2'), `Le taux de remplacement est la part du dernier salaire que l'on garde une fois à la retraite : la première pension nette divisée par le dernier salaire net. Pour vous : un dernier salaire de <b>${eur(s.lastNet / 12 * kL(s))}</b> net par mois et une première pension de <b>${eur(s.tr * s.lastNet / 12 * kL(s))}</b> net (après CSG), soit <b>${pct(s.tr * 100, 0)}</b>. Plus il est bas, plus le revenu baisse au moment du départ.`);
  $('gen-hint2').textContent = `Chaque génération applique ses propres règles (âge de départ, trimestres, 10 puis 25 meilleures années, décote) et part à l'âge du taux plein. Les variations avant 1960 viennent des réformes successives.`;
  viewAt30();
  viewWealth();
  viewParents();
}
// Le patrimoine des ménages selon l'âge (Insee, 2015, 2021, 2024) et sa hausse depuis 1998 (séries longues chaînées en 2010)
function viewWealth() {
  const host = $('gen-wealth'); host.replaceChildren(); const draws = [];
  const mini = (title, sub, xs, series, opt) => {
    const c = el('div', {class:'card mini'}, host); el('h3', {text:title}, el('div', {class:'card-head'}, c)); html(el('p', {class:'sub'}, c), sub);
    legend(el('div', {class:'legend'}, c), series.map(se => ({c:se.color, t:se.label, line:true})));
    const p = el('div', {class:'plot', tabindex:'0'}, c);
    draws.push(() => C.lines(p, Object.assign({xs, series, margins:{l:58, t:12, b:26}, aria:title}, opt)));
  };
  const ages = D.WEALTH_AGE.map(r => +r[0]), col = k => D.WEALTH_AGE.map(r => r[k]), at = (age, k) => (D.WEALTH_AGE.find(r => +r[0] === age) || [])[k];
  const keur = v => nf0.format(Math.round(v / 1000)) + NB + 'k€', grow = (age, a, b) => sgnPct((at(age, b) / at(age, a) - 1) * 100, 0);
  const iTop = col(3).reduce((bi, v, i, arr) => v > arr[bi] ? i : bi, 0);
  mini('Patrimoine moyen selon l’âge', `Patrimoine brut moyen des ménages selon l'âge de la personne de référence, en euros 2024 (Insee). Début 2024 : ${keur(at(30, 3))} à 30 ans, ${keur(at(45, 3))} à 45 ans, ${keur(at(60, 3))} à 60 ans, jusqu'à ${keur(col(3)[iTop])} à ${ages[iTop]} ans : les ménages nés entre 1950 et 1965 détiennent les patrimoines les plus élevés. De 2015 à 2024, en euros constants : ${grow(30, 1, 3)} à 30 ans, ${grow(45, 1, 3)} à 45 ans, ${grow(60, 1, 3)} à 60 ans.`,
    ages, [{label:'2015', color:'var(--text-3)', values:col(1)}, {label:'2021', color:'var(--rep)', values:col(2)}, {label:'2024', color:'var(--cap)', values:col(3)}],
    {yMin:0, tickEvery:10, tickFrom:30, yFmt:v => nf0.format(v / 1000) + ' k€', tipHead:i => `${ages[i]} ans`, tipFmt:v => eur(v)});
  // patrimoine par tranche d'âge de 1950 à 2024, en euros constants : enquêtes de l'Insee de 1998 à 2024 (interpolées
  // entre deux enquêtes) ; avant 1998, estimation : chaque tranche suit le patrimoine moyen par adulte de la WID
  // (Garbinti, Goupille-Lebret et Piketty), le profil d'âge de 1998 restant inchangé
  const B = D.WEALTH_BANDS, A = D.WEALTH_ADULT, y0 = B[0][0], real = (v, y) => v / ECON.P(y) * ECON.k(y);
  const ys = []; for (let y = 1950; y <= B[B.length - 1][0]; y++) ys.push(y);
  const band = k => { const pts = B.map(r => [r[0], real(r[k], r[0])]), v0 = pts[0][1];
    return ys.map(y => y >= y0 ? X.interp(pts, y) : v0 * X.interp(A, y) / X.interp(A, y0)); };
  const b30 = band(1), b45 = band(2), b60 = band(3), vAt = (arr, y) => arr[ys.indexOf(y)];
  mini('Patrimoine moyen par âge, de 1950 à 2024', `Patrimoine brut moyen des ménages (immobilier, financier, professionnel) selon l'âge de la personne de référence, en euros constants ${Y0}. Enquêtes de l'Insee de ${y0} à 2024 (points) ; avant ${y0}, estimation (zone claire) : chaque âge suit la hausse du patrimoine moyen par adulte mesurée par Garbinti, Goupille-Lebret et Piketty (base WID), avec le profil d'âge de ${y0}. À 30-34 ans : ${keur(vAt(b30, 1980))} en 1980 (génération 1948), ${keur(vAt(b30, 2010))} en 2010 (génération 1978), ${keur(vAt(b30, 2024))} en 2024. À 60-64 ans : ${keur(vAt(b60, 1980))} en 1980, ${keur(vAt(b60, y0))} en ${y0}, ${keur(vAt(b60, 2010))} en 2010 (génération 1948) : la flambée de l'immobilier après 2000 a surtout enrichi ceux qui possédaient déjà.`,
    ys, [{label:'30-34 ans', color:'var(--rep)', values:b30}, {label:'45-49 ans', color:'var(--c3)', values:b45}, {label:'60-64 ans', color:'var(--cap)', values:b60}],
    {yMin:0, tickEvery:10, tickFrom:1950, yFmt:v => nf0.format(v / 1000) + ' k€', tipHead:i => `${ys[i]}${ys[i] < y0 ? ' (estimation)' : ''} · nés vers ${ys[i] - 32}, ${ys[i] - 47}, ${ys[i] - 62}`, tipFmt:v => eur(v),
      bands:[{x0:1950, x1:y0, color:'var(--proj)', opacity:0.5, label:'estimation'}], dots:B.flatMap(r => [[1, 'var(--rep)'], [2, 'var(--c3)'], [3, 'var(--cap)']].map(([k, c]) => ({x:r[0], y:real(r[k], r[0]), color:c, r:3.5})))});
  html($('gen-wealth-sub'), `L'autre gain des aînés : le patrimoine. Les enquêtes de l'Insee le mesurent par âge depuis 1998 ; avant, il est estimé à partir des comptes nationaux distribués de Garbinti, Goupille-Lebret et Piketty, qui remontent au-delà de 1950. La flambée de l'immobilier après 2000 a valorisé le patrimoine de ceux qui possédaient déjà leur logement : les générations nées avant 1975.`);
  requestAnimationFrame(() => draws.forEach(f => f()));
}
// À 30 ans : l'inflation, le prix d'un logement et le pouvoir d'achat du salaire, selon l'année de naissance. Les chocs de
// 1973 ou de 2003-2008 ne se voient pas dans un rendement sur toute une vie : ils se voient à un âge donné
function viewAt30() {
  const bs = []; for (let b = 1930; b <= Y0 - 30; b++) bs.push(b);
  const at = f => bs.map(b => f(b + 30)), EL = X.econ({pi:state.pi, g:state.g, defl:'logement'});
  const house = y => y >= 1965 && y <= Y0 ? X.interp(D.FRIGGIT, y) * D.YEARS_OF_INCOME_AT_1 : null;
  const wage = (y, k) => D.P.NETMOY_M * ECON.WN(y) * k(y);
  const mk = [{x:1943, label:'30 ans en 1973'}, {x:1978, label:'en 2008'}];
  const host = $('gen-minis'); host.replaceChildren(); const draws = [];
  const mini = (title, sub, series, opt) => {
    const c = el('div', {class:'card mini'}, host); el('h3', {text:title}, el('div', {class:'card-head'}, c)); html(el('p', {class:'sub'}, c), sub);
    if (series.length > 1) legend(el('div', {class:'legend'}, c), series.map(se => ({c:se.color, t:se.label, line:true})));
    const p = el('div', {class:'plot', tabindex:'0'}, c);
    draws.push(() => C.lines(p, Object.assign({xs:bs, series, markers:mk, tickEvery:10, tickFrom:1930, margins:{l:50, t:16, b:26}, tipHead:i => `né·e en ${bs[i]}, 30 ans en ${bs[i] + 30}`, aria:title}, opt)));
  };
  const inf = at(y => D.INFL[y] ?? null), hs = at(house), wI = at(y => wage(y, () => 1)), wL = at(y => wage(y, EL.k));
  const v = (arr, b) => arr[bs.indexOf(b)];
  mini('L’inflation de l’année', `Hausse des prix l'année des 30 ans (Insee) : ${pct(v(inf, 1943), 1)} pour la génération 1943 (30 ans en 1973), jusqu'à ${pct(Math.max(...inf.filter(x => x != null)), 1)} au plus fort, ${pct(v(inf, 1978), 1)} pour la génération 1978. L'inflation a rongé l'épargne, mais elle a effacé les emprunts : les aînés ont acheté à crédit, et l'inflation a payé une partie de leur logement.`,
    [{label:'inflation', color:'var(--c4)', values:inf}], {yFmt:x => nf0.format(x) + ' %', tipFmt:x => pct(x, 1), zero:true});
  mini('Un logement, en années de revenu', `Prix d'un logement rapporté au revenu d'un ménage, l'année des 30 ans (indice de J. Friggit, depuis 1965) : ${nf1.format(v(hs, 1950))} ans pour la génération 1950, ${nf1.format(v(hs, 1973))} pour celle de 1973 (30 ans en 2003), ${nf1.format(v(hs, 1978))} pour celle de 1978 (2008), ${nf1.format(v(hs, Y0 - 30))} pour celle de ${Y0 - 30}.`,
    [{label:'années de revenu', color:'var(--c3)', values:hs}], {yMin:0, yFmt:x => nf0.format(x), tipFmt:x => nf1.format(x) + ' ans'});
  const iMax = wL.reduce((bi, x, i) => x != null && x > wL[bi] ? i : bi, 0);
  mini('Le salaire, face au coût de la vie', `Salaire net moyen par mois l'année des 30 ans, en euros constants ${Y0}, mesuré avec les seuls prix (bleu) ou avec les prix et l'achat du logement (orange). Logement compris, le salaire d'un trentenaire ne progresse plus depuis la génération ${bs[iMax]} (${eur(wL[iMax])}) : ${eur(v(wL, 1978))} pour la génération 1978, ${eur(v(wL, Y0 - 30))} pour celle de ${Y0 - 30}. En prix seuls, il semble encore monter, de ${eur(v(wI, 1950))} pour la génération 1950 à ${eur(v(wI, Y0 - 30))} : la différence, c'est le logement.`,
    [{label:'prix seuls', color:'var(--rep)', values:wI}, {label:'logement compris', color:'var(--cap)', values:wL}], {yMin:0, yFmt:x => nf0.format(x), tipFmt:x => eur(x)});
  html($('gen-at30-sub'), `Une moyenne sur toute une vie lisse les chocs ; ils se voient à un âge donné. Les trois graphiques ci-dessous suivent les mêmes années de naissance que le rendement : chaque point est l'année des 30 ans de la génération, l'âge où l'on s'installe et où l'on achète. Repères : la génération 1943 a 30 ans au premier choc pétrolier (1973), celle de 1978 au sommet de la flambée des prix du logement (2008).`);
  requestAnimationFrame(() => draws.forEach(f => f()));
}
function viewParents() {
  const s = SIM, gens = [{t:'Vous', b:s.b}, {t:'Vos parents', b:s.b - 30}, {t:'Vos grands-parents', b:s.b - 60}].filter(g => g.b + 30 >= 1950);
  const sims = gens.map(g => g.b >= 1930 ? X.forBirth(params(), g.b, ECON) : null);
  const tbl = $('par-table'); tbl.replaceChildren();
  const trh = el('tr', {}, el('thead', {}, tbl)); el('th', {text:'À 30 ans, puis à la retraite'}, trh); gens.forEach(g => el('th', {text:`${g.t} (${g.b})`}, trh));
  const tb = el('tbody', {}, tbl);
  const row = (label, f) => { const tr = el('tr', {}, tb); el('td', {text:label}, tr); gens.forEach((g, i) => el('td', {text:f(g.b + 30, sims[i])}, tr)); };
  const infl10 = y => { let a = 0; for (let k = y; k < y + 10; k++) a += ECON.DPI(k) * 100; return a / 10; };
  row('Année des 30 ans', y => String(y));
  row('SMIC brut mensuel (€ constants 2026)', y => eur(ECON.smicM(y) * ECON.k(y)));
  row('Salaire net moyen (€ constants 2026)', y => eur(D.P.NETMOY_M * ECON.WN(y) * ECON.k(y)));
  row('Cotisation retraite, salarié + employeur', y => pct(X.totalT1(Math.min(y, Y0))));
  row(state.defl === 'ipc' ? 'Inflation cette année-là' : 'Hausse de l’indice choisi cette année-là', y => pct(ECON.DPI(y) * 100));
  row('Taux du crédit immobilier', y => D.MORTGAGE[y] != null ? pct(D.MORTGAGE[y]) : '—');
  row('Taux réel du crédit (10 ans)', y => D.MORTGAGE[y] != null ? sgnPct(D.MORTGAGE[y] - infl10(y)) : '—');
  row('Logement, en années de revenu', y => y >= 1965 && y <= Y0 ? nf1.format(X.interp(D.FRIGGIT, y) * D.YEARS_OF_INCOME_AT_1) + ' ans' : '—');
  row('Livret A, rendement réel', y => D.LIVRET_A[y] != null ? sgnPct(D.LIVRET_A[y] - ECON.DPI(y) * 100) : '—');
  row('Cotisants par retraité', y => nf1.format(y <= Y0 ? X.interp(D.RATIO_DEMO, y) : X.interp([[Y0, 1.7], [2070, SC[state.scen].demo2070]], y)));
  row('Départ au taux plein', (y, t) => t ? `${t.aR} ans, en ${t.L}` : '—');
  row('Pension nette, 1re année', (y, t) => t ? eur(firstNet(t)) + '/mois' : '—');
  row('Rendement réel de la répartition', (y, t) => t ? irrTxt(t.irrRep) : '—');
  row('Pour 1 € cotisé, reçu', (y, t) => t && t.paid ? nf2.format(t.recv / t.paid) + ' €' : '—');
  $('par-title').textContent = `Au même âge, vous et vos aînés (profil ${prof().name.toLowerCase()})`;
}

// 4. Contexte économique
const ctxUnits = {smic:'real', cot:'pct'};
function viewCtx() {
  const s = SIM, sc = SC[state.scen], xs = []; for (let y = 1950; y <= 2070; y++) xs.push(y);
  html($('ctx-sub'), `Séries réelles de 1950 à 2026 (Insee sauf mention contraire), puis projection du scénario <b>${sc.name.toLowerCase()}</b> (trait plus clair). En bleu pâle, votre carrière (${s.yS}–${s.L}) ; en gris, votre retraite. Survolez un graphique pour lire les valeurs.`);
  const bands = [{x0:s.yS, x1:s.L, color:'var(--rep)', opacity:0.07, label:'carrière'}, {x0:s.L, x1:s.b + s.aD, color:'var(--text-3)', opacity:0.08, label:'retraite'}];
  const host = $('minis'), focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.toggle : null;
  host.replaceChildren();
  const val = (f, from = 1950, to = 2070) => xs.map(y => y < from || y > to ? null : f(y));
  const mini = (title, sub, series, opt, toggle) => {
    const c = el('div', {class:'card mini'}, host), head = el('div', {class:'card-head'}, c);
    el('h3', {text:title}, el('div', {}, head));
    if (toggle) {
      const seg = el('div', {class:'seg small', role:'group', 'aria-label':'Unité : ' + title}, head);
      for (const [v, t] of toggle.opts) {
        const b = el('button', {type:'button', text:t, 'aria-pressed':String(ctxUnits[toggle.key] === v), 'data-toggle':toggle.key + ':' + v}, seg);
        b.addEventListener('click', () => { ctxUnits[toggle.key] = v; viewCtx(); });
      }
    }
    html(el('p', {class:'sub'}, c), sub);
    if (series.length > 1) legend(el('div', {class:'legend'}, c), series.map(se => ({c:se.color, t:se.label, line:true})));
    const p = el('div', {class:'plot', tabindex:'0'}, c);
    // dessin après la création de toutes les cartes : chaque graphique prend alors la hauteur finale de sa rangée
    draws.push(() => C.lines(p, Object.assign({xs, series:series.map(se => Object.assign({projFrom:Y0}, se)), bands, tickEvery:20, tickFrom:1950, margins:{l:50, t:12, b:26}, aria:title}, opt)));
  };
  const draws = [];
  const nomF = y => ECON.P(y), money = v => eur(v);
  const highs = xs.filter(y => y >= 1970 && y <= 1990 && ECON.PI(y) >= 0.09);
  mini('Inflation', `Hausse moyenne des prix chaque année, mesurée par l'indice des prix à la consommation (IPC) de l'Insee. Plus de 9 % par an de ${highs[0]} à ${highs[highs.length - 1]} ; ${pct(ECON.PI(2022) * 100)} en 2022 ; environ ${pct(ECON.PI(Y0) * 100)} en ${Y0} (estimation sur dix mois, tirée par l'énergie).`,
    [{label:'prix à la consommation (IPC)', color:'var(--text)', values:val(y => ECON.PI(y) * 100)}].concat(state.defl === 'ipc' ? [] : [{label:'indice choisi : ' + deflName(), color:'var(--c2)', values:val(y => ECON.DPI(y) * 100)}]),
    {yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v), zero:true});
  const smicR = y => ECON.smicNetM(y) * ECON.k(y), salR = y => D.P.NETMOY_M * ECON.WN(y) * ECON.k(y);
  const smicNom = ctxUnits.smic === 'nom';
  mini('SMIC et salaire moyen, nets',
    smicNom
      ? `En euros courants, c'est-à-dire les montants de l'époque (francs convertis en euros) : le SMIC net valait ${money(ECON.smicNetM(1951) * nomF(1951))} par mois en 1951 et ${money(D.P.SMIC_NET_M)} en décembre ${Y0}. Ces chiffres semblent sans commune mesure parce que les prix ont été multipliés par ${nf0.format(1 / nomF(1951))} depuis : seuls les euros constants permettent de comparer les époques.`
      : `En euros constants ${Y0} (${deflName()}), hausse ${state.defl === 'salaire' ? 'des salaires' : 'des prix'} retirée : le SMIC net est passé d'environ ${money(smicR(1951))} par mois en 1951 à ${money(D.P.SMIC_NET_M)} en décembre ${Y0}, un pouvoir d'achat multiplié par ${nf1.format(D.P.SMIC_NET_M / smicR(1951))}. Le salaire moyen a progressé vite jusqu'en 1980, beaucoup plus lentement ensuite.`,
    [{label:'SMIC net', color:'var(--teal)', values:val(y => smicNom ? ECON.smicNetM(y) * nomF(y) : smicR(y))}, {label:'salaire net moyen', color:'var(--text)', values:val(y => smicNom ? D.P.NETMOY_M * ECON.WN(y) * nomF(y) : salR(y))}],
    {yFmt:v => nf0.format(v), tipFmt:v => eur(v), fromZero:true, yUnit:smicNom ? '€ courants' : '€ 2026'},
    {key:'smic', opts:[['real', '€ constants'], ['nom', '€ courants']]});
  const cu = ctxUnits.cot, cotM = (y, f) => f(Math.min(y, Y0)) / 100 * ECON.brutMoyM(y) * (cu === 'nom' ? nomF(y) : ECON.k(y));
  mini('Cotisation retraite du privé',
    cu === 'pct'
      ? `Part du salaire brut versée pour la retraite par le salarié et l'employeur (salaire sous le plafond de la Sécurité sociale, base et complémentaire) : ${pct(X.totalT1(1950), 0)} en 1950, ${pct(X.totalT1(Y0), 0)} en ${Y0}. Elle a presque triplé. Avant 1967, la part retraite des cotisations est estimée.`
      : `Montant versé chaque mois pour la retraite sur un salaire moyen (salarié et employeur), en euros ${cu === 'nom' ? 'courants, ceux de l\'époque' : 'constants ' + Y0} : ${money(cotM(1950, X.totalT1))} en 1950, ${money(cotM(Y0, X.totalT1))} en ${Y0}. Les salaires ayant aussi beaucoup augmenté, la hausse est bien plus forte qu'en pourcentage.`,
    cu === 'pct'
      ? [{label:'total', color:'var(--rep)', values:val(y => X.totalT1(Math.min(y, Y0)))}, {label:'dont salarié', color:'var(--text-3)', values:val(y => X.employeeT1(Math.min(y, Y0)))}]
      : [{label:'total', color:'var(--rep)', values:val(y => cotM(y, X.totalT1))}, {label:'dont salarié', color:'var(--text-3)', values:val(y => cotM(y, X.employeeT1))}],
    cu === 'pct' ? {yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v), fromZero:true} : {yFmt:v => nf0.format(v), tipFmt:v => eur(v) + '/mois', fromZero:true, yUnit:cu === 'nom' ? '€ courants' : '€ 2026'},
    {key:'cot', opts:[['pct', '%'], ['real', '€ constants'], ['nom', '€ courants']]});
  mini('Crédit immobilier', 'Le taux réel est le taux du crédit moins l’inflation : c’est ce que l’emprunt coûte vraiment, une fois retirée la hausse des prix et des salaires. Dans les années 1970, il était proche de zéro, voire négatif : l’inflation faisait fondre des mensualités fixes face à des salaires qui montaient. Calcul avec l’inflation moyenne des dix années suivantes ; taux avant 2003 : ordres de grandeur.',
    [{label:'taux du crédit', color:'var(--text)', values:val(y => D.MORTGAGE[y] != null ? D.MORTGAGE[y] : null, 1965, Y0)}, {label:'taux réel (moins la hausse des prix)', color:'var(--teal)', values:val(y => { if (D.MORTGAGE[y] == null) return null; let a = 0; for (let k = y; k < y + 10; k++) a += ECON.DPI(k) * 100; return D.MORTGAGE[y] - a / 10; }, 1965, Y0)}],
    {yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v), zero:true});
  mini('Prix des logements', 'Prix d’achat d’un logement rapporté au revenu des ménages (indice Friggit) : environ 2,5 années de revenu de 1965 à 2000, plus de 4 depuis 2007.',
    [{label:'années de revenu', color:'var(--text)', values:val(y => X.interp(D.FRIGGIT, y) * D.YEARS_OF_INCOME_AT_1, 1965, Y0)}], {yFmt:v => nf1.format(v), tipFmt:v => nf1.format(v) + ' ans de revenu'});
  mini('Livret A', 'Taux du Livret A et taux réel (taux moins l’inflation de l’année). Quand le taux réel est négatif, l’épargne perd du pouvoir d’achat : ce fut le cas presque sans interruption de 1974 à 1985.',
    [{label:'taux', color:'var(--text)', values:val(y => D.LIVRET_A[y] != null ? D.LIVRET_A[y] : null, 1950, Y0)}, {label:'taux réel', color:'var(--teal)', values:val(y => D.LIVRET_A[y] != null ? D.LIVRET_A[y] - ECON.DPI(y) * 100 : null, 1950, Y0)}], {yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v), zero:true});
  mini('Cotisants par retraité', 'Tous régimes, ordres de grandeur du COR. Projection selon le scénario. L’onglet Démographie donne le détail par âge.',
    [{label:'cotisants par retraité', color:'var(--rep)', values:val(y => y <= Y0 ? X.interp(D.RATIO_DEMO, y) : X.interp([[Y0, 1.7], [2070, sc.demo2070]], y))}], {yFmt:v => nf1.format(v), tipFmt:v => nf1.format(v), fromZero:true});
  const le = Object.fromEntries(D.LIFE_EXP_60_HF.map(r => [r[0], r])), leLast = D.LIFE_EXP_60_HF[D.LIFE_EXP_60_HF.length - 1];
  mini('Espérance de vie à 60 ans', `Nombre moyen d’années qui restent à vivre à 60 ans (Insee) : ${nf1.format(le[1950][1])} ans pour les hommes et ${nf1.format(le[1950][2])} pour les femmes en 1950 ; ${nf1.format(leLast[1])} et ${nf1.format(leLast[2])} en ${leLast[0]}. Chaque génération passe donc beaucoup plus d’années à la retraite que la précédente.`,
    [{label:'hommes', color:'var(--c5)', values:val(y => le[y] ? le[y][1] : null, 1950, leLast[0])}, {label:'femmes', color:'var(--c4)', values:val(y => le[y] ? le[y][2] : null, 1950, leLast[0])}], {yFmt:v => nf0.format(v), tipFmt:v => nf1.format(v) + ' ans'});
  mini('Niveau de vie des retraités', 'Niveau de vie moyen des retraités, en % de celui de toute la population. COR : 100,2 % en 2023, 90,3 % en 2070 dans son scénario de référence.',
    [{label:'niveau de vie relatif', color:'var(--rep)', values:val(y => y <= Y0 ? X.interp(D.RETIREE_LIVING_STD, y) : X.interp([[Y0, 99.5], [2070, sc.living2070]], y), 1970)}], {yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v)});
  clampSubs($('view-ctx'));   // les « Lire la suite » d'abord : ils changent la hauteur des rangées, donc des graphiques
  draws.forEach(d => d());
  if (focused) { const b = host.querySelector(`[data-toggle="${focused}"]`); if (b) b.focus(); }
}

// 5. Coût de la vie
let priceStart = 2000;
const PRICE_SERIES = [
  {key:'ensemble', label:'Ensemble des prix (IPC)', short:'Ensemble (IPC)', color:'var(--text)', width:3},
  {key:'alimentation', label:'Alimentation', short:'Alimentation', color:'var(--c1)', fem:true},
  {key:'energie', label:'Énergie (électricité, gaz, carburants…)', short:'Énergie', color:'var(--c2)', fem:true},
  {key:'loyers', label:'Loyers', short:'Loyers', color:'var(--c3)', plural:true},
  {key:'logements', label:'Achat d’un logement', short:'Achat logement', color:'var(--c4)'},
  {key:'smic', label:'SMIC horaire brut', short:'SMIC', color:'var(--c5)'},
];
const fmtMult = v => '×' + (v >= 10 ? nf0 : v >= 2 ? nf1 : nf2).format(v);
const fmtTick = v => '×' + (Math.abs(v - Math.round(v)) < 1e-9 ? nf0 : nf1).format(v);
function viewDeflators() {
  const tbl = $('defl-table'); tbl.replaceChildren();
  const trh = el('tr', {}, el('thead', {}, tbl));
  ['Indice', 'Ce qu’il mesure', 'Hausse par an depuis 1950', 'depuis 2000', '1 000 € de 1975 valent', ''].forEach(h => el('th', {text:h}, trh));
  const tb = el('tbody', {}, tbl);
  const what = {ipc:'Les prix d’un panier moyen de consommation. Référence officielle, mais sans l’achat du logement.',
    logement:'Les mêmes prix, avec l’achat du logement pesant 18 % (convention de la Banque de France). Indice proposé par ce simulateur.',
    salaire:'Le salaire net moyen : montants rapportés au niveau de vie des actifs de chaque époque.'};
  for (const id of Object.keys(X.DEFLATORS)) {
    const E = id === state.defl ? ECON : X.econ({pi:state.pi, g:state.g, defl:id});
    const tr = el('tr', {class:id === state.defl ? 'sel' : ''}, tb);
    el('td', {text:X.DEFLATORS[id].name}, tr); el('td', {text:what[id], style:'white-space:normal;min-width:260px;text-align:left'}, tr);
    el('td', {text:sgnPct(avgRise(E.DPI, 1950, Y0) * 100)}, tr); el('td', {text:sgnPct(avgRise(E.DPI, 2000, Y0) * 100)}, tr);
    el('td', {text:eur(1000 / E.D(1975)) + ' de 2026'}, tr);
    const c = el('td', {}, tr);
    if (id === state.defl) el('span', {class:'pill good', text:'utilisé'}, c);
    else { const b = el('button', {type:'button', class:'btn-ghost', text:'Utiliser'}, c); b.addEventListener('click', () => setDefl(id)); }
  }
  html($('defl-sub'), `Pour comparer des montants d'époques différentes, le simulateur les convertit en euros constants 2026 en retirant la hausse d'un indice. Le résultat dépend de l'indice : l'indice officiel de l'Insee ne compte pas l'achat du logement, et ne dit rien de l'écart avec les revenus des actifs. Le choix en haut à droite recalcule tous les montants, rendements et graphiques.`);
  $('defl-hint').textContent = `Prix + logement : prix d'achat des logements de la Banque des règlements internationaux depuis 1970 (Insee et notaires depuis 1996) ; avant 1970 et dans la projection, ils suivent les revenus, comme de 1965 à 2000. Salaire moyen : un rendement « réel » nul veut dire que l'on a exactement suivi le niveau de vie des actifs.`;
}
function viewCost() {
  const s = SIM, S = s.S;
  viewDeflators();
  // 1. prix par poste, en multiplicateur depuis l'année choisie
  document.querySelectorAll('#seg-prices button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.y === priceStart)));
  const rows = D.PRICES.filter(r => r.annee >= priceStart), r0 = rows[0], xs = rows.map(r => r.annee), last = rows[rows.length - 1];
  const lastFull = D.PRICES.filter(r => r.statut === 'officiel').slice(-1)[0].annee;
  const val = (r, k) => k === 'smic' ? D.SMIC_H[r.annee] : r[k];
  // une série qui commence après l'année de départ (loyers 1957, logements 1970) part du niveau de l'ensemble des prix cette année-là
  const first = {}; for (const se of PRICE_SERIES) { const f = rows.find(r => val(r, se.key)); first[se.key] = f; }
  const idx = (r, k) => { const v = val(r, k), f = first[k]; if (!v || !f) return null; return v / val(f, k) * (f.ensemble / r0.ensemble); };
  const logY = priceStart <= 1990;
  C.lines($('plot-prices'), {xs, series:PRICE_SERIES.map(se => ({label:se.label, short:se.short, color:se.color, width:se.width, projFrom:lastFull, values:rows.map(r => idx(r, se.key))})),
    logY, logTicks:[1, 1.5, 2, 3, 5, 10, 20, 30, 50, 100, 200], endLabels:true, margins:{l:46, r:104, t:16, b:28}, refLines:[{y:1}], tickFrom:priceStart <= 1990 ? priceStart : null,
    yFmt:fmtTick, tipFmt:fmtMult, tipHead:i => `${xs[i]}${rows[i].statut === 'estimé' ? ' (provisoire)' : ''} · par rapport à ${priceStart}`, aria:'Prix par poste depuis ' + priceStart});
  legend($('prices-legend'), PRICE_SERIES.map(se => ({c:se.color, t:se.label, line:true})));
  const m = k => idx(last, k), own = k => val(last, k) / val(first[k], k), since = k => first[k].annee, evo = (se, v) => v >= 2 ? `multiplié${se.fem ? 'e' : ''}${se.plural ? 's' : ''} par ${(v >= 10 ? nf0 : nf1).format(v)}` : `en hausse de ${pct((v - 1) * 100, 0)}`;
  const S_ = Object.fromEntries(PRICE_SERIES.map(se => [se.key, se]));
  html($('prices-sub'), `Ce qui coûtait 1 € en ${priceStart} coûte en moyenne <b>${nf2.format(m('ensemble'))} €</b> en ${last.annee} : c'est la hausse de l'indice des prix à la consommation (IPC) de l'Insee, celle que retirent les euros constants « prix ». Mais les postes ont évolué très différemment : l'énergie ${evo(S_.energie, m('energie'))}, l'achat d'un logement ${evo(S_.logements, own('logements'))}${since('logements') > priceStart ? ' depuis ' + since('logements') : ''}, le SMIC horaire ${evo(S_.smic, m('smic'))}.${logY ? ' Échelle logarithmique : chaque graduation multiplie les prix, et une même pente veut dire une même hausse en pourcentage.' : ''}`);
  const pre = D.PREENGAGED, pFirst = pre[0], pLast = pre[pre.length - 1];
  const why = [
    `<b>C'est une moyenne.</b> Depuis ${priceStart}, l'ensemble des prix est ${evo(S_.ensemble, m('ensemble'))}, mais l'énergie ${evo(S_.energie, m('energie'))} et l'alimentation ${evo(S_.alimentation, m('alimentation'))}. Un ménage qui consacre une grande part de son budget au chauffage, au carburant ou aux courses subit une hausse bien plus forte que la moyenne.`,
    `<b>L'achat d'un logement n'y figure pas.</b> L'Insee le compte comme un investissement, pas comme une consommation. Or l'achat d'un logement est ${evo(S_.logements, own('logements'))} depuis ${since('logements')}, contre ${evo(S_.ensemble, val(last, 'ensemble') / val(first.logements, 'ensemble'))} pour l'ensemble des prix : devenir propriétaire coûte beaucoup plus d'années de revenu qu'avant. L'indice « prix + logement » en tient compte.`,
    `<b>Les dépenses contraintes pèsent plus lourd.</b> Loyer, énergie, assurances et abonnements prennent ${nf1.format(pLast[1])} % du revenu des ménages en ${pLast[0]}, contre ${nf1.format(pFirst[1])} % en ${pFirst[0]} (Insee). L'argent qui reste vraiment libre augmente moins vite que le revenu.`,
    `<b>On remarque surtout les achats fréquents.</b> Le pain, le carburant ou l'électricité se voient tout de suite ; les baisses de prix des téléviseurs, des ordinateurs ou des abonnements téléphoniques, qui comptent aussi dans l'indice, se remarquent beaucoup moins.`,
    `<b>L'indice tient compte de la qualité.</b> Un téléphone plus puissant vendu au même prix compte comme une baisse de prix, même si la dépense reste la même.`,
  ];
  const ul = $('why-list'); ul.replaceChildren(); why.forEach(t => html(el('li', {}, ul), t));
  $('prices-hint').textContent = `Indices de l'Insee (bases 1980, 1990 et 2025 chaînées), prix des logements de la Banque des règlements internationaux et SMIC horaire. Loyers suivis depuis 1957 et achat de logement depuis 1970 : avant, leur courbe part du niveau de l'ensemble des prix. ${last.statut === 'estimé' ? last.annee + ' : moyenne des mois déjà publiés, provisoire.' : ''}`;

  // 2. pouvoir d'achat de la pension
  const rs = s.ret.filter(r => !r.surv); if (!rs.length) return;
  const g0 = rs[0].gross, pxs = rs.map(r => r.y), y0 = rs[0].y;
  const real = rs.map(r => r.gross * ECON.k(r.y) / (g0 * ECON.k(y0)) * 100), nom = rs.map(r => r.gross * ECON.P(r.y) / (g0 * ECON.P(y0)) * 100), rel = rs.map(r => (r.gross / ECON.W(r.y)) / (g0 / ECON.W(y0)) * 100);
  C.lines($('plot-cost'), {xs:pxs, series:[{label:'en euros courants', color:'var(--text-3)', values:nom}, {label:'en euros constants', color:'var(--rep)', values:real}, {label:'rapportée au salaire moyen', color:'var(--teal)', values:rel}],
    yFmt:v => nf0.format(v), tipFmt:v => nf0.format(v), tipHead:i => `${pxs[i]} · ${pxs[i] - s.b} ans · base 100 au départ`, projFrom:Y0, aria:'Pouvoir d’achat de la pension'});
  legend($('cost-legend'), [{c:'var(--text-3)', t:'en euros courants (montant versé)', line:true}, {c:'var(--rep)', t:`en euros constants (${deflName()})`, line:true}, {c:'var(--teal)', t:'rapportée au salaire moyen des actifs', line:true}]);
  const lastI = rs.length - 1;
  html($('cost-sub'), `Base 100 la première année de retraite. Après ${lastI} ans, la pension vaut <b>${nf0.format(real[lastI])}</b> en pouvoir d'achat et <b>${nf0.format(rel[lastI])}</b> par rapport aux salaires des actifs : revalorisée sur les prix et non sur les salaires, elle décroche du niveau de vie des actifs.`);
  const f = $('cost-facts'); f.replaceChildren();
  const fact = (v, l) => { const d = el('div', {class:'fact'}, f); el('span', {class:'fv', text:v}, d); el('span', {class:'fl', text:l}, d); };
  const yRef = Math.min(Math.max(s.yS + 10, 1965), Y0);
  const dn = deflName();
  fact('×' + nf1.format(ECON.D(s.L) / ECON.D(s.yS)), `Hausse de l'indice choisi (${dn}) entre votre premier salaire (${s.yS}) et votre départ (${s.L}).`);
  fact(eur(1000 / ECON.D(s.yS)), `Valeur en euros constants 2026 (${dn}) de 1 000 € gagnés en ${s.yS}.`);
  fact(eur(1000 * ECON.D(s.b + s.aD)), `Équivalent en ${s.b + s.aD} de 1 000 € de 2026 (${dn}, scénario ${SC[state.scen].name.toLowerCase()}).`);
  fact('×' + nf1.format(ECON.smicM(Y0) * ECON.k(Y0) / (ECON.smicM(1950) * ECON.k(1950))), `Pouvoir d'achat du salaire minimum entre 1950 et 2026 (${dn}).`);
  fact(eur(ECON.smicM(s.yS) * ECON.k(s.yS)), `SMIC brut mensuel de ${s.yS}, en euros constants 2026 (${dn}).`);
  fact(nf1.format(X.interp(D.FRIGGIT, yRef) * D.YEARS_OF_INCOME_AT_1) + ' ans', `De revenu d’un ménage pour un logement moyen en ${yRef}.`);
  fact(nf0.format(pLast[1]) + ' %', `Du revenu des ménages part chaque mois en dépenses contraintes en ${pLast[0]}, contre ${nf0.format(pFirst[1])} % en ${pFirst[0]}.`);
  // budget
  const net = firstNet(s), colors = ['var(--text-2)', 'var(--rep)', 'var(--teal)', 'var(--cap)', 'var(--text-3)', 'var(--rep-2)'], dark = [false, false, false, true, false, true];
  const items = D.BUDGET.map((b, i) => ({n:b.id === 'logement' ? (state.owner ? 'Logement (taxe foncière, charges)' : 'Loyer et charges') : b.name, v:b.id === 'logement' ? (state.owner ? b.owner : state.rent + b.tenantExtra) : b.v, c:colors[i], dark:dark[i]}));
  const tot = items.reduce((a, b) => a + b.v, 0), rest = net - tot, scale = Math.max(net, tot);
  const bar = $('budget-bar'); bar.replaceChildren(); const wrap = el('div', {class:'budget'}, bar);
  for (const it of items) { const d = el('div', {class:it.dark ? 'dark' : '', title:`${it.n} : ${eur(it.v)}`, style:`--c:${it.c};width:${it.v / scale * 100}%`}, wrap); if (it.v / scale > 0.09) d.textContent = eur(it.v); }
  if (rest > 0) { const d = el('div', {class:'dark', title:`Reste : ${eur(rest)}`, style:`--c:var(--seg-net);width:${rest / scale * 100}%`}, wrap); if (rest / scale > 0.09) d.textContent = eur(rest); }
  legend($('budget-legend'), items.map(i => ({c:i.c, t:`${i.n} ${eur(i.v)}`})).concat(rest > 0 ? [{c:'var(--seg-net)', t:`Reste ${eur(rest)}`}] : []));
  html($('budget-sub'), rest >= 0 ? `Avec <b>${eur(net)}</b> net par mois, il reste <b>${eur(rest)}</b> après ${eur(tot)} de dépenses courantes : loisirs, aide aux proches, imprévus.` : `Avec <b>${eur(net)}</b> net par mois, il manque <b>${eur(-rest)}</b> pour couvrir ${eur(tot)} de dépenses courantes. Aides au logement et Aspa existent pour ces situations.`);
}

// 6. Démographie
const PYR_YEARS = Object.keys(D.PYRAMID).map(Number).sort((a, b) => a - b);
const PYR_MAX = PYR_YEARS.reduce((m, y) => Math.max(m, ...D.PYRAMID[y].H, ...D.PYRAMID[y].F), 0);
let pyrYear = PYR_YEARS[PYR_YEARS.length - 1], pyrTimer = null, birthsMode = 'n';
function pyrStats(y) {
  const p = D.PYRAMID[y], all = p.H.map((h, i) => h + p.F[i]);
  let tot = 0, o60 = 0, a2059 = 0; all.forEach((v, a) => { tot += v; if (a >= 60) o60 += v; else if (a >= 20) a2059 += v; });
  let c = 0, med = 0; for (let a = 0; a < all.length; a++) { c += all[a]; if (c >= tot / 2) { med = a; break; } }
  return {tot, o60, a2059, med};
}
function viewPyramid() {
  const y = pyrYear, p = D.PYRAMID[y], st = pyrStats(y);
  $('out-pyr-year').textContent = y; const r = $('in-pyr-year'); r.value = y; paint(r);
  const b0 = y - 1965, b1 = y - 1947; // âges au 1er janvier des personnes nées de 1946 à 1964
  C.pyramid($('plot-pyr'), {men:p.H, women:p.F, max:PYR_MAX, fmt:v => v ? nf0.format(v / 1000) + ' k' : '0',
    colorOf:a => a < 20 ? 'var(--py-young)' : a < 60 ? 'var(--py-active)' : 'var(--rep)',
    bracket:b1 >= 0 ? {from:Math.max(0, b0), to:Math.min(100, b1), label:'baby-boom', color:'var(--teal)'} : null,
    tip:a => ({head:`${a === 100 ? '100 ans ou plus' : a + ' ans'} au 1er janvier ${y} · né·e en ${a === 100 ? 'avant ' + (y - 100) : y - a - 1}`, rows:[{value:nf0.format(p.H[a]), label:'hommes'}, {value:nf0.format(p.F[a]), label:'femmes'}]}),
    aria:`Pyramide des âges au 1er janvier ${y}`});
  legend($('pyr-legend'), [{c:'var(--py-young)', t:'Moins de 20 ans'}, {c:'var(--py-active)', t:'De 20 à 59 ans'}, {c:'var(--rep)', t:'60 ans et plus'}, {c:'var(--teal)', t:'Baby-boom : nés de 1946 à 1964', line:true}]);
  const f = $('pyr-facts'); f.replaceChildren();
  const fact = (v, l) => { const d = el('div', {class:'fact'}, f); el('span', {class:'fv', text:v}, d); el('span', {class:'fl', text:l}, d); };
  fact(nf1.format(st.tot / 1e6) + ' M', 'habitants');
  fact(pct(st.o60 / st.tot * 100, 0), 'ont 60 ans ou plus');
  fact(nf1.format(st.a2059 / st.o60), 'adultes de 20 à 59 ans pour une personne de 60 ans ou plus');
  fact(st.med + ' ans', 'âge médian : la moitié de la population est plus jeune');
  const boom = b1 < 0 ? 'Les boomers ne sont pas encore tous nés.' : b0 >= 60 ? `Tous les boomers ont 60 ans ou plus.` : `En ${y}, les boomers ont entre ${Math.max(0, b0)} et ${b1} ans.`;
  html($('pyr-sub'), `Nombre d'hommes (à gauche) et de femmes (à droite) à chaque âge, au 1er janvier ${y}. Faites défiler les années : la « bosse » du baby-boom monte dans la pyramide et atteint 60 ans à partir de 2006. ${boom}`);
  $('pyr-note').textContent = `Âge au 1er janvier. Source : Eurostat, d'après l'Insee. ${p.champ === 'metropole' ? 'France métropolitaine jusqu\'en 1990' : 'France entière depuis 1991 (France métropolitaine avant, environ 2 millions d\'habitants de moins)'}. Les données âge par âge commencent en 1960 ; pour 1950, voir le graphique des grands groupes d'âges ci-dessous.`;
  const chips = $('pyr-years');
  if (!chips.childElementCount) [1960, 1975, 1990, 2005, 2025].forEach(v => { const b = el('button', {type:'button', class:'chip', text:String(v), 'data-y':v}, chips); b.addEventListener('click', () => { stopPyr(); pyrYear = v; viewPyramid(); }); });
  [...chips.children].forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.y === y)));
}
function stopPyr() { if (pyrTimer) { clearInterval(pyrTimer); pyrTimer = null; } const b = $('pyr-play'); b.textContent = 'Lecture'; b.setAttribute('aria-pressed', 'false'); }
function togglePyr() {
  if (pyrTimer) { stopPyr(); return; }
  if (pyrYear >= PYR_YEARS[PYR_YEARS.length - 1]) pyrYear = PYR_YEARS[0];
  const b = $('pyr-play'); b.textContent = 'Pause'; b.setAttribute('aria-pressed', 'true');
  pyrTimer = setInterval(() => { if (pyrYear >= PYR_YEARS[PYR_YEARS.length - 1]) { stopPyr(); return; } pyrYear++; viewPyramid(); }, 180);
  viewPyramid();
}
function viewDemoCharts() {
  const g = D.POP_GROUPS, gx = g.map(r => r[0]), ratio = g.map(r => r[2] / (r[3] + r[4])), rAt = y => ratio[gx.indexOf(y)];
  C.lines($('plot-ratio'), {xs:gx, series:[{label:'adultes de 20 à 59 ans pour une personne de 60 ans ou plus', color:'var(--rep)', values:ratio, area:true}], fromZero:true, tickEvery:20, tickFrom:1950,
    bands:[{x0:2006, x1:2024, color:'var(--teal)', opacity:0.1, label:'boomers à 60 ans'}], yFmt:v => nf1.format(v), tipFmt:v => nf2.format(v), tipHead:i => `1er janvier ${gx[i]}`, aria:'Adultes par personne de 60 ans ou plus'});
  const lastG = gx[gx.length - 1];
  html($('ratio-sub'), `Nombre de personnes de 20 à 59 ans pour une personne de 60 ans ou plus (France métropolitaine, Insee) : <b>${nf1.format(rAt(1950))}</b> en 1950, ${nf1.format(rAt(2005))} en 2005, <b>${nf1.format(rAt(lastG))}</b> en ${lastG}. La chute depuis 2006 vient de l'arrivée des boomers à 60 ans et de l'allongement de la vie.`);

  const b = D.BIRTHS, bx = b.map(r => r[0]), bAt = y => b.find(r => r[0] === y), avg = (a, z, k) => { const v = b.filter(r => r[0] >= a && r[0] <= z).map(r => r[k]); return v.reduce((s, x) => s + x, 0) / v.length; };
  ['births-n', 'births-icf'].forEach(id => $(id).setAttribute('aria-pressed', String((id === 'births-n') === (birthsMode === 'n'))));
  const boomBand = [{x0:1946, x1:1964, color:'var(--teal)', opacity:0.1, label:'baby-boom'}], lastB = b[b.length - 1];
  if (birthsMode === 'n') {
    $('births-title').textContent = 'Naissances par an';
    C.lines($('plot-births'), {xs:bx, series:[{label:'naissances', color:'var(--text)', values:b.map(r => r[1])}], fromZero:true, tickEvery:25, tickFrom:1900, bands:boomBand, yFmt:v => nf0.format(v / 1000) + ' k', tipFmt:v => nf0.format(v), aria:'Naissances par an'});
    html($('births-sub'), `Naissances vivantes en France métropolitaine (Insee). Le baby-boom compte environ <b>${nf0.format(avg(1946, 1964, 1) / 1000)} 000</b> naissances par an, contre ${nf0.format(avg(1930, 1939, 1) / 1000)} 000 dans les années 1930 et ${nf0.format(lastB[1] / 1000)} 000 en ${lastB[0]}. Les creux de 1915–1919 et de 1940–1945 sont ceux des deux guerres.`);
  } else {
    $('births-title').textContent = 'Enfants par femme, chaque année';
    let low = lastB[0]; for (let i = b.length - 2; i >= 0; i--) { if (b[i][2] <= lastB[2]) { low = b[i][0]; break; } }
    C.lines($('plot-births'), {xs:bx, series:[{label:'enfants par femme', color:'var(--text)', values:b.map(r => r[2])}], yMin:1, tickEvery:25, tickFrom:1900, bands:boomBand, refLines:[{y:2.05, label:'2,05 : de quoi remplacer les parents'}], yFmt:v => nf1.format(v), tipFmt:v => nf2.format(v), aria:'Enfants par femme'});
    html($('births-sub'), `Nombre moyen d'enfants par femme si la fécondité de l'année restait la même toute la vie (indicateur conjoncturel, Insee) : ${nf2.format(bAt(1950)[2])} en 1950, ${nf2.format(bAt(1975)[2])} en 1975, <b>${nf2.format(lastB[2])}</b> en ${lastB[0]}, ${low < lastB[0] ? 'le plus bas depuis ' + low : 'le plus bas jamais mesuré'}.`);
  }

  const cf = D.COHORT_FERTILITY, cx = cf.map(r => r[0]), cAt = g => (cf.find(r => r[0] === g) || [0, 0])[1];
  const boomAvg = cf.filter(r => r[0] >= 1946 && r[0] <= 1964).reduce((a, r, i, arr) => a + r[1] / arr.length, 0);
  const lastObs = cf.filter(r => r[2] === 'officiel').slice(-1)[0][0];
  C.lines($('plot-cohort'), {xs:cx, xDomain:[1900, cx[cx.length - 1]], series:[{label:'enfants par femme', color:'var(--text)', values:cf.map(r => r[0] >= 1900 ? r[1] : null), projFrom:lastObs}], yMin:1.5, yMax:3, tickEvery:20, tickFrom:1900,
    bands:[{x0:1920, x1:1935, color:'var(--text-3)', opacity:0.1, label:'leurs mères'}, {x0:1946, x1:1964, color:'var(--teal)', opacity:0.12, label:'boomers'}],
    refLines:[{y:2.05, label:'2,05 : remplacement'}], yFmt:v => nf1.format(v), tipFmt:v => nf2.format(v), tipHead:i => `femmes nées en ${cx[i]}${cf[i][2] === 'estimé' ? ' (estimation)' : ''}`, aria:'Enfants par femme selon la génération'});
  html($('cohort-sub'), `Nombre moyen d'enfants qu'ont eus les femmes, selon leur année de naissance (Insee). Les femmes nées en 1930, mères des boomers, en ont eu <b>${nf2.format(cAt(1930))}</b> ; les femmes du baby-boom, nées de 1946 à 1964, <b>${nf2.format(boomAvg)}</b> en moyenne ; celles nées en 1975, environ ${nf2.format(cAt(1975))} (estimation de l'Insee pour les générations nées après 1969).`);

  const le = Object.fromEntries(D.LIFE_EXP_60_HF.map(r => [r[0], (r[1] + r[2]) / 2])), leLast = D.LIFE_EXP_60_HF[D.LIFE_EXP_60_HF.length - 1][0];
  html($('boom-text'), `<h3>Le baby-boom et le déséquilibre des retraites</h3>
    <p>Les boomers sont nombreux parce que leurs parents ont eu beaucoup d'enfants : <b>${nf2.format(cAt(1930))}</b> par femme pour les femmes nées vers 1930. Eux en ont eu <b>${nf2.format(boomAvg)}</b>, à peine le nombre qui permet à une génération d'en remplacer une autre (2,05).</p>
    <p>Pendant leur vie active, ils étaient nombreux à financer peu de retraités : <b>${nf1.format(rAt(1975))}</b> adultes de 20 à 59 ans pour une personne de 60 ans ou plus en 1975. Aujourd'hui, ils sont nombreux à la retraite et financés par des générations à peine plus nombreuses qu'eux : <b>${nf1.format(rAt(lastG))}</b> en ${lastG}.</p>
    <p>Ils vivent aussi plus longtemps : à 60 ans, il restait en moyenne ${nf1.format(le[1950])} ans à vivre en 1950, et ${nf1.format(le[leLast])} ans en ${leLast}.</p>
    <p>En ayant moins d'enfants que leurs parents tout en profitant de retraites plus longues, les boomers expliquent une partie du déséquilibre actuel. L'autre partie vient de l'allongement de la vie, qui concerne toutes les générations, et de la baisse de la fécondité depuis 2010 (${nf2.format(lastB[2])} enfant par femme en ${lastB[0]}), qui pèsera sur les retraites des générations suivantes.</p>`);
}
function viewDemo() {
  viewPyramid(); viewDemoCharts();
  const r = state.demoRatio, t = state.demoRate, tg = state.demoTarget, pen = r * t;
  $('out-demo-ratio').textContent = nf2.format(r); $('out-demo-rate').textContent = pct(t); $('out-demo-target').textContent = pct(tg, 0);
  ['in-demo-ratio', 'in-demo-rate', 'in-demo-target'].forEach(id => paint($(id)));
  html($('demo-sub'), `Avec <b>${nf2.format(r)}</b> cotisant${r >= 2 ? 's' : ''} par retraité et un taux de <b>${pct(t)}</b>, la répartition peut verser une pension moyenne de <b>${pct(pen, 0)}</b> du salaire brut moyen.`);
  const yrs = $('demo-years');
  if (!yrs.childElementCount) [[1960, 4.0], [1980, 2.5], [2000, 2.0], [2026, 1.7], [2070, 1.2]].forEach(([y, v]) => {
    const b = el('button', {class:'chip', type:'button', text:`${y} · ${nf1.format(v)}`, 'data-v':v}, yrs);
    b.addEventListener('click', () => { state.demoRatio = v; $('in-demo-ratio').value = v; viewDemo(); });
  });
  [...yrs.children].forEach(b => b.setAttribute('aria-pressed', String(Math.abs(+b.dataset.v - r) < 0.001)));
  const f = $('demo-facts'); f.replaceChildren();
  const fact = (v, l) => { const d = el('div', {class:'fact'}, f); el('span', {class:'fv', text:v}, d); el('span', {class:'fl', text:l}, d); };
  fact(pct(tg / r, 1), `Taux de cotisation nécessaire pour verser ${pct(tg, 0)} du salaire avec ${nf2.format(r)} cotisant par retraité.`);
  fact(pct(t * 1.2, 0), `Pension finançable en 2070 (1,2 cotisant) au même taux de ${pct(t)}.`);
  // visuel : actifs, retraité, barres
  const host = $('demo-viz'); host.replaceChildren();
  const W = Math.max(280, host.clientWidth || 380), H = 240, NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', '100%'); svg.setAttribute('height', H); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${nf2.format(r)} cotisants financent une pension de ${pct(pen, 0)} du salaire`); host.appendChild(svg);
  const add = (tag, a, txt) => { const e = document.createElementNS(NS, tag); for (const k in a) { if (k === 'fill') e.style.fill = a[k]; else e.setAttribute(k, a[k]); } if (txt != null) e.textContent = txt; svg.appendChild(e); return e; };
  const person = (cx, color, op) => { add('circle', {cx, cy:52, r:9, fill:color, opacity:op}); add('rect', {x:cx - 11, y:65, width:22, height:30, rx:8, fill:color, opacity:op}); };
  const n = Math.ceil(r), cw = Math.min(44, (W - 120) / Math.max(n, 1));
  add('text', {x:16, y:22, class:'note-t strong'}, `${nf2.format(r)} actifs cotisent`);
  for (let i = 0; i < n; i++) { const frac = Math.min(1, r - i), cx = 28 + i * cw; person(cx, 'var(--text)', frac < 1 ? 0.25 + 0.75 * frac : 1); }
  add('text', {x:W - 50, y:22, 'text-anchor':'middle', class:'note-t strong'}, '1 retraité');
  person(W - 50, 'var(--rep)', 1);
  const bx = 16, bw = W - 32;
  add('text', {x:bx, y:134, class:'note-t'}, 'Salaire brut moyen d’un actif = 100');
  add('rect', {x:bx, y:142, width:bw, height:16, rx:5, fill:'var(--surface-3)'}); add('rect', {x:bx, y:142, width:bw * t / 100, height:16, rx:5, fill:'var(--rep-2)'});
  add('text', {x:bx + bw * t / 100 + 8, y:154, class:'note-t'}, `cotisation ${pct(t, 0)}`);
  add('text', {x:bx, y:190, class:'note-t'}, 'Pension moyenne finançable');
  add('rect', {x:bx, y:198, width:bw, height:16, rx:5, fill:'var(--surface-3)'}); add('rect', {x:bx, y:198, width:Math.min(1, pen / 100) * bw, height:16, rx:5, fill:'var(--rep)'});
  const lab = add('text', {x:bx + Math.min(1, pen / 100) * bw + 8, y:210, class:'note-t strong'}, pct(pen, 0)); if (pen > 88) { lab.setAttribute('x', bx + 8); lab.style.fill = '#fff'; }
}

// 7. Système mixte : une part des cotisations placée, par générations, en tranches glissantes
const MIX_MAX_BANDS = 7;
const MIX_PRESETS = [
  {id:'p7', name:'La proposition', note:'7 tranches de 6 ans, en courbe : 66, 46, 29, 17, 7, 2 et 0 % placés ; l’âge légal ramené de 64 à 62 ans, six mois de moins tous les deux ans.', bands:[66, 46, 29, 17, 7, 2, 0], age62:true},
  {id:'p64', name:'La proposition à 64 ans', note:'Les mêmes tranches, sans le retour à 62 ans : 64 ans et 172 trimestres, comme aujourd’hui.', bands:[66, 46, 29, 17, 7, 2, 0], age62:false},
  {id:'lin', name:'En ligne droite', note:'7 tranches de 6 ans : 66, 55, 44, 33, 22, 11 et 0 % placés. Plus rapide, plus coûteux au début.', bands:[66, 55, 44, 33, 22, 11, 0], age62:true},
  {id:'p3', name:'En 3 tranches', note:'3 tranches de 14 ans : 66, 33 et 0 % placés. Même but, par paliers plus gros.', bands:[66, 33, 0], age62:true},
  {id:'prudent', name:'Plus prudent', note:'7 tranches de 6 ans, de 33 à 0 % placés. À terme, 33 % pour tous.', bands:[33, 28, 22, 17, 11, 6, 0], age62:true},
  {id:'sqf', name:'Statu quo financé', note:'Rien n’est placé ; le déficit est payé chaque année par les entreprises et le fonds des héritages, sans dette. Les règles ne changent pas.', bands:[0], fund:true},
  {id:'sq', name:'Statu quo', note:'Rien n’est placé. Les nouveaux retraités ne retrouveront jamais le capital de leurs cotisations, dont leurs aînés ont bénéficié.', bands:[0]},
];
const presetOn = p => JSON.stringify(p.bands) === JSON.stringify(mixState.bands.slice(0, mixState.nBands)) && !!p.fund === !!mixState.fundSq && !!p.age62 === !!mixState.age62;
// l'effort partagé de la proposition : gel des pensions (mois) des retraités qui ont au moins gelAge ans au début de la
// transition, petites pensions épargnées (% de la masse), perte maximale du gel (%) ; aucune cotisation de transition :
// les actifs paient leur part par les intérêts de la dette, payés chaque année
// guar : garantie de l'État sur l'épargne qui lui est prêtée, en points au-dessus des prix (prêt indexé, comme les OATi) ;
// levyWage : part des intérêts payée par les salaires (15 % par défaut depuis le 6 décembre 2026, 33 % au plus), seulement
// sur la tranche des salaires au-dessus de levyThresh SMIC brut : à 33 %, le taux sur cette tranche culminait à 28 % (2079),
// qui, ajouté aux cotisations, à la CSG et à l'impôt (42 à 54 % de taux marginal), dépassait les deux tiers que le Conseil
// constitutionnel tient pour confiscatoires ; levyHerit : part demandée au plafonnement des grands héritages (25 % au plus),
// payée par les revenus du fonds public qui garde le surplus (heritCap, Md€ par an de 2026) ; les bénéfices des entreprises
// paient le reste
const MIX_PROP = {gel:24, gelAge:70, gelExempt:20, gelCap:4, guar:1.5, levyWage:15, levyThresh:3.3, levyHerit:25, heritCap:D.P.HERITAGE_PLAFOND_PRODUIT};
const mixState = {start:2027, nBands:7, bands:[66, 46, 29, 17, 7, 2, 0], gel:MIX_PROP.gel, gelAge:MIX_PROP.gelAge, gelExempt:MIX_PROP.gelExempt, gelCap:MIX_PROP.gelCap, cut:0,
  levyWage:MIX_PROP.levyWage, levyThresh:MIX_PROP.levyThresh, levyHerit:MIX_PROP.levyHerit, heritCap:MIX_PROP.heritCap, service:'preleve', golden:true, amort:0, amortSrc:'fonds', age62:true, age62Lag:2, invest:'etat', guar:MIX_PROP.guar, r:null, debtNom:null, fundSq:false};
const MIX_DEFAULTS = JSON.parse(JSON.stringify(mixState));
// tranche i de la carrière (22 à 63 ans) : âges [début, fin]
const bandAges = (i, n) => [22 + Math.round(i * X.MIX_CAREER / n), 22 + Math.round((i + 1) * X.MIX_CAREER / n) - 1];
// valeurs proposées quand on change le nombre de tranches : de 66 % pour les plus jeunes à 0 % en fin de carrière, selon une
// courbe au carré (x²) qui ménage les plus proches de la retraite ; 7 tranches : 66, 46, 29, 17, 7, 2, 0
const defaultBands = n => Array.from({length:n}, (_, i) => n === 1 ? 33 : Math.round(66 * Math.pow((n - 1 - i) / (n - 1), 2)));
const mixRef = () => mixState.start + 25;                       // année de comparaison des indicateurs
// taux réel : un taux nominal moins l'inflation du scénario
const realRate = (nom, pi) => ((1 + nom / 100) / (1 + pi / 100) - 1) * 100;
// taux réel de la dette de transition : la garantie de l'État quand l'épargne lui est prêtée, sinon l'OAT moins l'inflation
const debtReal = () => mixState.invest === 'etat' ? mixState.guar : realRate(mixState.debtNom, state.pi);
const fundReturn = ms => (ms || mixState).invest === 'etat' ? debtReal() : (ms || mixState).r;
// génération des parents : ceux des actifs au début de la transition. L'actif moyen a 42,5 ans (carrière de 22 à 63 ans) :
// né en 1984-1985 pour un début en 2027, ses parents 30 ans plus tôt, en 1955. Leur rendement réel est calculé par le
// simulateur pour le profil choisi né cette année-là (le profil choisi ne fixe plus la génération : la compensation vaut
// pour tous les départs à partir du début de la transition)
const ACTIF_MOYEN = (X.MIX_AGE - X.MIX_CAREER + X.MIX_AGE - 1) / 2;
const parentsGen = () => Math.min(1990, Math.max(1930, Math.round(mixState.start - ACTIF_MOYEN - 30)));
let mixParents = {key:'', r:2.5};
function parentsReturn() {
  const key = JSON.stringify([params(), parentsGen()]);
  if (mixParents.key !== key) { const s = X.forBirth(params(), parentsGen(), X.econ({pi:state.pi, g:state.g, defl:'ipc'})); mixParents = {key, r:isFinite(s.irrRep) ? s.irrRep * 100 : 2.5}; }
  return mixParents.r;
}
const G_TR = 'Les tranches', G_PAY = 'Qui paie la transition', G_DEBT = 'La dette et l’épargne';
const MIX_FIELDS = [
  {grp:G_TR, key:'start', label:'Début de la transition', min:2027, max:2040, step:1, fmt:v => String(v)},
  {grp:G_TR, key:'age62', type:'seg', label:'Âge légal', opts:[[false, '64 ans'], [true, 'Retour à 62 ans']], hint:'mix-age62-hint'},
  {grp:G_TR, key:'age62Lag', label:'Premier pas vers 62 ans (63,5 ans)', min:0, max:30, step:1, fmt:v => `${mixState.start + v} (T0 + ${v})`, when:() => mixState.age62},
  {grp:G_TR, key:'nBands', label:'Nombre de tranches de la carrière', min:1, max:MIX_MAX_BANDS, step:1, fmt:v => v + ' tranche' + (v > 1 ? 's' : '') + ' de ' + nf1.format(X.MIX_CAREER / v).replace(',0', '') + ' ans'},
  ...Array.from({length:MIX_MAX_BANDS}, (_, i) => ({grp:G_TR, key:'band' + i, band:i, label:'', min:0, max:100, step:1, fmt:v => pct(v, 0)})),
  {grp:G_PAY, key:'gel', label:'Pensions en cours gelées pendant', min:0, max:60, step:1, fmt:v => v ? v + ' mois' : 'pas de gel'},
  {grp:G_PAY, key:'gelAge', label:'Gel seulement pour les retraités âgés d’au moins', min:60, max:85, step:1, fmt:v => v + ' ans'},
  {grp:G_PAY, key:'gelExempt', label:'Petites pensions épargnées par le gel', min:0, max:50, step:5, fmt:v => v ? pct(v, 0) + ' des pensions' : 'aucune'},
  {grp:G_PAY, key:'gelCap', label:'Perte maximale due au gel', min:0.5, max:10, step:0.5, fmt:v => pct(v)},
  {grp:G_PAY, key:'cut', label:'Baisse immédiate des pensions en cours', min:0, max:15, step:0.5, fmt:v => v ? '−' + pct(v) : 'aucune'},
  {grp:G_PAY, key:'levyWage', label:'Intérêts payés par les gros salaires (33 % au plus)', min:0, max:33, step:1, fmt:v => `${v} %`},
  {grp:G_PAY, key:'levyThresh', label:'Gros salaires : la part au-dessus de', min:1, max:6, step:0.1, fmt:v => numFr(v) + ' SMIC brut', hint:'mix-thresh-hint'},
  {grp:G_PAY, key:'levyHerit', label:'Intérêts demandés au plafonnement des héritages (25 % au plus)', min:0, max:25, step:1, fmt:v => `${v} %`},
  {grp:G_PAY, key:'heritCap', label:'Surplus des héritages reçu chaque année par le fonds public', min:0, max:40, step:1, fmt:v => `${v} Md€/an`, hint:'mix-levy-hint'},
  {grp:G_DEBT, key:'service', type:'seg', label:'Les intérêts de la dette de transition', opts:[['preleve', 'Payés chaque année'], ['emprunt', 'Empruntés aussi']]},
  {grp:G_DEBT, key:'golden', type:'check', label:'Règle d’or : la dette de transition ne dépasse jamais l’épargne'},
  {grp:G_DEBT, key:'amort', type:'seg', label:'Le capital de la dette de transition : refinancé, ou remboursé en', opts:[[0, 'Refinancé'], [60, '60 ans'], [40, '40 ans'], [25, '25 ans']], hint:'mix-amort-hint', when:() => mixState.service === 'preleve'},
  {grp:G_DEBT, key:'amortSrc', type:'seg', label:'Remboursé d’abord par', opts:[['fonds', 'Fonds des héritages'], ['preleve', 'Prélèvement']], when:() => mixState.service === 'preleve' && mixState.amort > 0},
  {grp:G_DEBT, key:'invest', type:'seg', label:'Où va l’épargne placée', opts:[['etat', 'Prêtée à l’État'], ['marche', 'Marchés financiers']]},
  {grp:G_DEBT, key:'guar', label:'Garantie de l’État, au-dessus des prix', min:0, max:3, step:0.1, fmt:v => 'prix + ' + pct(v) + '/an', hint:'mix-guar-hint', when:() => mixState.invest === 'etat'},
  {grp:G_DEBT, key:'debtNom', label:'Taux de la dette de l’État (OAT à 10 ans)', min:1, max:7, step:0.1, fmt:v => pct(v), hint:'mix-debt-hint', when:() => mixState.invest === 'marche'},
  {grp:G_DEBT, key:'r', label:'Rendement des marchés, au-dessus des prix', min:-1, max:6, step:0.1, fmt:v => sgnPct(v) + '/an', when:() => mixState.invest === 'marche'},
];
// le scénario dans l'adresse de la page : #mix?s=2027&b=66,46,…  (lien partageable)
const MIX_Q = {start:'s', gel:'gel', gelAge:'ga', gelExempt:'ex', gelCap:'cap', cut:'cut', levyWage:'lw', levyThresh:'lt', levyHerit:'lh', heritCap:'hc', fundSq:'fsq', service:'svc', golden:'or', amort:'am', amortSrc:'ams', age62:'a62', age62Lag:'a62l', invest:'inv', guar:'g', debtNom:'oat', r:'r'};
function mixQuery() {
  const q = new URLSearchParams(); q.set('b', mixState.bands.slice(0, mixState.nBands).join(','));
  for (const [k, n] of Object.entries(MIX_Q)) q.set(n, typeof mixState[k] === 'boolean' ? (mixState[k] ? 1 : 0) : mixState[k]);
  q.set('scen', state.scen); return q.toString();
}
function mixApplyQuery(str) {
  const q = new URLSearchParams(str); if (!q.has('b')) return;
  const b = q.get('b').split(',').map(Number).filter(v => isFinite(v)).slice(0, MIX_MAX_BANDS); if (b.length) { mixState.bands = b.map(v => Math.min(100, Math.max(0, v))); mixState.nBands = b.length; }
  for (const [k, n] of Object.entries(MIX_Q)) {
    if (!q.has(n)) continue; const v = q.get(n);
    const opts = (MIX_FIELDS.find(f => f.key === k) || {}).opts, o = opts && opts.find(x => String(x[0]) === v);
    if (typeof MIX_DEFAULTS[k] === 'boolean') mixState[k] = v === '1'; else if (opts) { if (o) mixState[k] = o[0]; } else if (isFinite(+v)) mixState[k] = +v;
  }
  if (q.has('scen') && SC[q.get('scen')]) applyScenario(q.get('scen'));
}
function buildMixControls() {
  const host = $('mix-controls'); if (host.childElementCount) return;
  const pre = $('mix-presets');
  for (const p of MIX_PRESETS) {
    const b = el('button', {type:'button', class:'scen-b', 'data-p':p.id}, pre);
    el('span', {class:'scen-n', text:p.name}, b); el('span', {class:'scen-d', text:p.note}, b);
    b.addEventListener('click', () => { mixState.nBands = p.bands.length; mixState.bands = p.bands.slice(); mixState.fundSq = !!p.fund; mixState.age62 = !!p.age62; syncMix(); renderView(); });
  }
  const groups = {};
  for (const f of MIX_FIELDS) {
    const g = groups[f.grp] ||= (() => { const fs = el('fieldset', {class:'mix-col'}, host); el('legend', {text:f.grp}, fs); return fs; })();
    const w = el('div', {class:'field', id:'mix-fld-' + f.key}, g);
    if (f.type === 'seg') {
      el('span', {class:'lbl', text:f.label}, el('div', {class:'frow'}, w));
      const box = el('div', {class:'seg', role:'group', 'aria-label':f.label}, w);
      for (const [v, t] of f.opts) { const b = el('button', {type:'button', id:`mix-${f.key}-${v}`, text:t, 'aria-pressed':String(mixState[f.key] === v)}, box); b.addEventListener('click', () => { mixState[f.key] = v; syncMix(); renderView(); }); }
      if (f.hint) el('p', {class:'hint', id:f.hint}, w);
      continue;
    }
    if (f.type === 'check') {
      const l = el('label', {class:'check'}, w), c = el('input', {type:'checkbox', id:'mix-' + f.key}, l); el('span', {text:f.label}, l);
      c.addEventListener('change', () => { mixState[f.key] = c.checked; syncMix(); renderView(); });
      continue;
    }
    const row = el('div', {class:'frow'}, w);
    el('label', {for:'mix-' + f.key, text:f.label}, row); el('span', {class:'val', id:'mix-out-' + f.key}, row);
    const r = el('input', {type:'range', id:'mix-' + f.key, min:f.min, max:f.max, step:f.step}, w);
    if (f.hint) el('p', {class:'hint', id:f.hint}, w);
    r.addEventListener('input', () => {
      if (f.band != null) mixState.bands[f.band] = +r.value;
      else if (f.key === 'nBands') { mixState.nBands = +r.value; mixState.bands = defaultBands(mixState.nBands); }
      else mixState[f.key] = +r.value;
      if (f.key === 'levyWage' && mixState.levyWage + mixState.levyHerit > 100) mixState.levyHerit = 100 - mixState.levyWage;   // les trois parts font 100 %
      if (f.key === 'levyHerit' && mixState.levyWage + mixState.levyHerit > 100) mixState.levyWage = 100 - mixState.levyHerit;
      syncMix(); scheduleMix();
    });
  }
  el('p', {class:'hint', id:'mix-hyp-hint'}, groups[G_DEBT]);
  // rétablir la proposition, partager le scénario
  const act = el('div', {class:'mix-actions'}, host);
  const reset = el('button', {type:'button', class:'btn-ghost', text:'Rétablir la proposition'}, act);
  reset.addEventListener('click', () => { Object.assign(mixState, JSON.parse(JSON.stringify(MIX_DEFAULTS))); syncMix(); renderView(); });
  const share = el('button', {type:'button', class:'btn-ghost', text:'Copier le lien de ce scénario'}, act), status = el('span', {class:'hint', role:'status'}, act);
  share.addEventListener('click', async () => {
    const url = location.href.split('#')[0] + '#mix?' + mixQuery();
    try { await navigator.clipboard.writeText(url); status.textContent = 'Lien copié.'; }
    catch (e) { status.replaceChildren(); const i = el('input', {type:'text', readonly:'', value:url, class:'linkbox', 'aria-label':'Lien du scénario'}, status); i.select(); }
  });
}
let mixRaf = 0;
function scheduleMix() { if (mixRaf) return; mixRaf = requestAnimationFrame(() => { mixRaf = 0; renderView(); }); }
function syncMix() {
  if (mixState.r == null) mixState.r = +(((1 + state.r / 100) * (1 - state.fees / 100) - 1) * 100).toFixed(1);
  if (mixState.debtNom == null) mixState.debtNom = +D.P.OAT_10_ANS.toFixed(1);
  for (const f of MIX_FIELDS) {
    const wrap = $('mix-fld-' + f.key); if (!wrap) continue;
    wrap.hidden = (f.band != null && f.band >= mixState.nBands) || (f.when ? !f.when() : false);
    if (f.type === 'seg') { f.opts.forEach(([v]) => $(`mix-${f.key}-${v}`).setAttribute('aria-pressed', String(mixState[f.key] === v))); continue; }
    if (f.type === 'check') { $('mix-' + f.key).checked = !!mixState[f.key]; continue; }
    const r = $('mix-' + f.key);
    if (f.band != null && f.band < mixState.nBands) { const [a, b] = bandAges(f.band, mixState.nBands); wrap.querySelector('label').textContent = `${a} à ${b} ans en ${mixState.start}${f.band === 0 ? ', puis nouveaux entrants' : ''}`; }
    const v = f.band != null ? mixState.bands[f.band] : mixState[f.key]; if (v == null) continue;
    r.value = v; paint(r); $('mix-out-' + f.key).textContent = f.fmt(v);
  }
  $('mix-hyp-hint').textContent = (mixState.invest === 'etat' ? 'Prêtée à l’État, l’épargne est convertie en rente au taux de la dette. ' : '') + 'Démographie, salaires, inflation' + (mixState.invest === 'etat' ? '' : ', taux de la rente') + ' : hypothèses de la colonne de gauche.';
  $('mix-debt-hint').textContent = `Soit ${sgnPct(realRate(mixState.debtNom, state.pi))} par an au-dessus des prix, avec l'inflation du scénario (${pct(state.pi)}). OAT à 10 ans : ${pct(D.P.OAT_10_ANS, 2)} en moyenne en 2025, ${pct(D.P.OAT_10_ANS_RECENT, 2)} en novembre 2026.`;
  { const f = mixState.start + mixState.age62Lag;
    $('mix-age62-hint').textContent = mixState.age62 ? `Âge légal de 64 ans au plus, puis six mois de moins tous les deux ans : 63,5 ans en ${f}, 63 en ${f + 2}, 62,5 en ${f + 4}, 62 ans à partir de ${f + 6}, base ultime ; la durée requise baisse au même rythme, de 172 à 164 trimestres. Le coût est calé sur la Cour des comptes : environ ${pct(D.P.RETOUR_62_PART * 100, 0)} des 62-63 ans avancent leur départ, les autres partent déjà avant l'âge légal ou continuent de travailler. Le statu quo garde 64 ans.` : `Comme aujourd'hui : 64 ans et 172 trimestres. « Retour à 62 ans » : la proposition de l'auteur, financée par le système mixte.`; }
  $('mix-amort-hint').textContent = mixState.amort ? `Chaque emprunt annuel de la transition est remboursé en ${mixState.amort} parts égales, payées comme les intérêts${mixState.amortSrc === 'fonds' ? ', par le capital du fonds des héritages tant qu’il en reste, puis par le prélèvement' : ''}. Rembourser, c’est faire payer deux fois les générations de la transition : le simulateur en montre le prix.` : `Comme toute dette de l’État, le capital est refinancé : l’épargne des générations suivantes rembourse les rentes des premiers épargnants. Seuls les intérêts sont payés, chaque année.`;
  $('mix-guar-hint').textContent = `Prêt indexé sur les prix (comme les OATi) : l'État garantit la valeur de l'épargne, plus cette marge, et emprunte le manque de la transition au même taux. Repère : l'OAT à 10 ans valait ${pct(D.P.OAT_10_ANS, 2)} en 2025, soit ${sgnPct(realRate(D.P.OAT_10_ANS, state.pi))} au-dessus des prix du scénario.`;
  $('mix-levy-hint').textContent = `Le surplus des héritages au-delà du plafond (${mixState.heritCap} Md€ par an en 2026, estimation d'après le CAE, croissant avec l'économie) est gardé par un fonds public, sans vente forcée ; ses revenus (bénéfices des entreprises, dividendes, loyers : ${pct(D.P.FONDS_HERITAGES_RENDEMENT, 0)} de sa valeur par an, hypothèse) paient sa part. Les bénéfices des entreprises paient le reste, ${100 - mixState.levyWage - mixState.levyHerit} % au moins (${nf0.format(D.P.EBE_SNF)} Md€ d'excédent brut d'exploitation en 2025).`;
  { const w = X.wageExcess(mixState.levyThresh);
    $('mix-thresh-hint').textContent = `${pct(w.pop * 100, 0)} des salariés gagnent plus de ${numFr(mixState.levyThresh)} SMIC brut (${eur(mixState.levyThresh * ECON.smicM(Y0))} par mois en ${Y0}) ; la part de leurs salaires au-dessus de ce seuil fait ${pct(w.share * 100, 1)} de la masse salariale. Seule cette part paie, à un même taux pour tous ; en dessous, rien. Distribution des salaires du privé en 2023 (Insee).`; }
  [...$('mix-presets').children].forEach(b => b.setAttribute('aria-pressed', String(presetOn(MIX_PRESETS.find(q => q.id === b.dataset.p)))));
  if (state.tab === 'mix') history.replaceState(null, '', '#mix?' + mixQuery());
}
// sans part placée, pas de transition : pas d'effort demandé. Gel saisi en mois, compté en années par le moteur ;
// prêtée à l'État, l'épargne rapporte le taux de la dette, rente comprise. `over.scen` : un autre scénario (robustesse).
function mixRun(over = {}) {
  const ms = Object.assign({}, mixState, over), sc = SC[ms.scen || state.scen], pi = ms.scen ? sc.pi : state.pi, g = ms.scen ? sc.g : state.g;
  const none = ms.bands.slice(0, ms.nBands).every(v => !v), etat = ms.invest === 'etat', rD = etat ? ms.guar : realRate(ms.debtNom, pi), rF = etat ? ms.guar : ms.r;
  // public ou privé : les gains par génération affichés sont ceux du secteur du profil choisi (les deux restent
  // disponibles : lifeNetPriv, lifeNetPub) ; les grandeurs d'ensemble ne placent que les vraies cotisations (contribShare)
  const pub = mixPublic(), md = X.mixTransition({g:g / 100, pi:pi / 100, demo2070:sc.demo2070, start:ms.start, target:ms.start + 25, split:'cohort',
    bands:ms.bands.slice(0, ms.nBands).map(v => v / 100), rd:(etat ? rD : state.rd) / 100, r:rF / 100, rDebt:rD / 100,
    rParents:parentsReturn() / 100, gel:none ? 0 : ms.gel / 12, gelExempt:none ? 0 : ms.gelExempt / 100, gelCap:none ? 1 : ms.gelCap / 100,
    cut:none ? 0 : ms.cut / 100, gelAge:ms.gelAge, surcot:0, levyWage:ms.levyWage / 100, levyHerit:ms.levyHerit / 100, heritCap:ms.heritCap,
    heritYield:D.P.FONDS_HERITAGES_RENDEMENT / 100, richShare:X.wageExcess(ms.levyThresh).share, fundSq:none && !!ms.fundSq, mode:ms.mode || 'dette', service:ms.service, golden:!!ms.golden,
    amortYears:ms.amort || 0, amortSrc:ms.amortSrc, age62From:ms.age62 ? ms.start + ms.age62Lag : 0, levyOnAssets:!!ms.levyOnAssets,
    contribShare:MIX_K, kappaPub:D.P.PART_COTISATIONS_PUBLIC});
  md.cohorts = md.cohorts.map(c => Object.assign({}, c, {lifePriv:c.life, lifeNetPriv:c.lifeNet, paygNewPriv:c.paygNew, fundNewPriv:c.fundNew},
    pub ? {life:c.lifePub, lifeNet:c.lifeNetPub, paygNew:c.paygNewPub, fundNew:c.fundNewPub} : {}));
  return md;
}
// part des ressources du système de retraite qui sont de vraies cotisations (COR) ; agent public : profil d'un régime public
const MIX_K = D.P.RESSOURCES_RETRAITE_2025[0] / D.P.RESSOURCES_RETRAITE_2025[1];
const mixPublic = () => { const r = D.REGIMES[X.profileById(state.profile).regime]; return !!r && r.kind === 'fp'; };
// Résumé d'une option (les options fixes sont gardées en cache)
const mixCache = {key:'', rows:{}};
function mixSummary(over, run) {
  const md = run || mixRun(over), yd = t => md.years.find(r => r.t === t), cd = R => md.cohorts.find(c => c.R === R), ref = mixRef(), start = (over && over.start) || mixState.start;
  let need = 0, n = 0; for (let t = start; t <= ref; t++) { const y = yd(t); need += y.gapMix - y.gapSq; n++; }
  const first = md.cohorts.find(c => c.R > start && c.lifeNet > 0.005), after = md.years.filter(r => r.t >= start);
  const lev = after.reduce((a, r) => r.levyWagePt > a.levyWagePt ? r : a), golden = after.filter(r => r.golden).length;
  const ys = after, G = ys.reduce((a, r) => a + r.gdp, 0) / 100, avg = f => ys.reduce((a, r) => a + f(r), 0) / G;
  return {cap:md.years[md.years.length - 1].x, need:need / Math.max(1, n), debt:yd(ref).trans, assets:yd(ref).assets, gain45:cd(2045).lifeNet, gain70:cd(2070).lifeNet, gain70gross:cd(2070).life, first,
    levyMax:lev.levyWagePt, levyMaxYear:lev.t, richMax:lev.levyRichRate || 0, levyOtherMax:lev.levyOther, levyRef:yd(ref).levyWagePt, levyOtherRef:yd(ref).levyOther, golden, costSq:avg(r => r.gapSq), costMix:avg(r => r.gapMix), costEq:avg(r => r.eq)};
}
function viewMixCompare(run) {
  const hyp = JSON.stringify([mixState.start, mixState.r, mixState.debtNom, mixState.guar, mixState.levyWage, mixState.levyThresh, mixState.levyHerit, mixState.heritCap, mixState.gel, mixState.gelAge, mixState.gelExempt, mixState.gelCap, mixState.cut, mixState.invest, mixState.service, mixState.golden, mixState.amort, mixState.amortSrc, mixState.age62, mixState.age62Lag, state.scen, state.g, state.pi, state.rd, parentsReturn(), mixPublic()]);
  if (mixCache.key !== hyp) mixCache.key = hyp, mixCache.rows = {};
  const cur = JSON.stringify(mixState.bands.slice(0, mixState.nBands));
  const rows = MIX_PRESETS.map(p => ({id:p.id, name:`<b>${p.name}</b><br><span class="muted">${p.bands.length > 1 ? p.bands.join(', ') + ' %' + (p.age62 ? ', retour à 62 ans' : '') : p.fund ? 'rien de placé, déficit payé chaque année' : 'rien de placé'}</span>`, s:mixCache.rows[p.id] ||= mixSummary({nBands:p.bands.length, bands:p.bands, fundSq:!!p.fund, age62:!!p.age62}), cur:presetOn(p)}));
  if (!rows.some(r => r.cur)) rows.push({id:'cur', name:`<b>Votre réglage</b><br><span class="muted">${mixState.bands.slice(0, mixState.nBands).join(', ')} %</span>`, s:mixSummary(null, run), cur:true});
  const rk = id => id === 'sq' ? 2 : id === 'sqf' ? 1 : 0;
  rows.sort((a, b) => rk(a.id) - rk(b.id));
  mixCache.last = rows;
  const ref = mixRef(), tbl = $('mix-cmp'); tbl.replaceChildren();
  const h1 = el('tr', {}, el('thead', {}, tbl));
  el('th', {text:'Option', rowspan:'2'}, h1); el('th', {text:'Capitalisation à terme', rowspan:'2'}, h1); el('th', {text:`Besoin de financement en plus, ${mixState.start}–${ref}`, rowspan:'2'}, h1);
  el('th', {text:`En ${ref}`, colspan:'2', class:'grp'}, h1); el('th', {text:'Intérêts à payer par les gros salaires', colspan:'1', class:'grp'}, h1); el('th', {text:'Pensions nettes, par rapport au statu quo', colspan:'2', class:'grp'}, h1);
  const h2 = el('tr', {}, tbl.tHead); ['Dette de transition', 'Épargne des Français', `Au plus, en % de la part au-dessus de ${numFr(mixState.levyThresh)} SMIC (et quand)`, 'Départ en 2070', 'Gagnants à partir de'].forEach(t => el('th', {text:t}, h2));
  const tb = el('tbody', {}, tbl);
  for (const r of rows) {
    const tr = el('tr', {class:r.cur ? 'sel' : ''}, tb), s2 = r.s, sq = r.id === 'sq' || r.id === 'sqf', fsq = r.id === 'sqf';
    html(el('td', {style:'white-space:normal;min-width:180px;text-align:left'}, tr), r.name);
    [pct(s2.cap * 100, 0), sq ? '—' : nf0.format(s2.need) + ' Md€/an', sq ? '—' : pct(s2.debt, 0) + ' du PIB', sq ? '—' : pct(s2.assets, 0) + ' du PIB',
      fsq ? 'aucun' : `${pct(s2.richMax, 0)} en ${s2.levyMaxYear}`, sq && !fsq ? '—' : sgnPct(s2.gain70 * 100, fsq ? 1 : 0), sq || !s2.first ? '—' : 'départ ' + s2.first.R].forEach(v => el('td', {text:v}, tr));
  }
}
// robustesse : la proposition sous d'autres hypothèses (scénario, taux de la dette)
function viewMixRobust(isSq) {
  const tbl = $('mix-robust'); tbl.replaceChildren(); if (isSq) { $('mix-robust-sub').textContent = 'Sans part placée, rien à éprouver.'; return; }
  const nomEq = ((1 + state.g / 100) * (1 + state.pi / 100) - 1) * 100, etat = mixState.invest === 'etat', scn = SC[state.scen].name.toLowerCase();
  const cases = etat ? [
    {l:`Scénario ${scn}, garantie prix + ${pct(mixState.guar)} (réglage affiché)`, o:{}},
    {l:`Même scénario, garantie prix + 0,5 %`, o:{guar:0.5}},
    {l:`Même scénario, garantie égale à la croissance (prix + ${pct(state.g)})`, o:{guar:state.g}},
    {l:`Même scénario, garantie prix + 2,5 %`, o:{guar:2.5}},
    ...['pess', 'real', 'opt'].filter(k => k !== state.scen).map(k => ({l:`Scénario ${SC[k].name.toLowerCase()}, même garantie`, o:{scen:k}})),
    {l:`Même scénario, tout reprêté à l'État : le fonds ne place rien, le prélèvement paie les intérêts de toute l'épargne`, o:{levyOnAssets:true}},
  ] : [
    {l:`Scénario ${scn}, OAT à ${pct(mixState.debtNom)} (réglage affiché)`, o:{}},
    {l:`Même scénario, OAT à ${pct(D.P.OAT_10_ANS_RECENT)} (taux de novembre 2026)`, o:{debtNom:D.P.OAT_10_ANS_RECENT}},
    {l:`Même scénario, taux de la dette égal à la croissance (${pct(nomEq)})`, o:{debtNom:nomEq}},
    ...['pess', 'real', 'opt'].filter(k => k !== state.scen).map(k => ({l:`Scénario ${SC[k].name.toLowerCase()}, OAT à ${pct(mixState.debtNom)}`, o:{scen:k}})),
  ];
  const ref = mixRef(), hr = el('tr', {}, el('thead', {}, tbl));
  ['Hypothèses', `Dette de transition et épargne en ${ref}`, `Intérêts à payer par les gros salaires, au plus (% de la part au-dessus de ${numFr(mixState.levyThresh)} SMIC)`, 'Gain net, départ 2070', 'Règle d’or'].forEach(t => el('th', {text:t}, hr));
  const tb = el('tbody', {}, tbl); let worst = null;
  for (const c of cases) {
    const s = mixSummary(c.o), tr = el('tr', {class:Object.keys(c.o).length ? '' : 'sel'}, tb);
    el('td', {text:c.l, style:'white-space:normal;text-align:left;min-width:220px'}, tr);
    [c.o.levyOnAssets ? `${pct(s.assets, 0)} = ${pct(s.assets, 0)}` : `${pct(s.debt, 0)} ${s.debt < s.assets ? '<' : '>'} ${pct(s.assets, 0)}`, `${pct(s.richMax, 0)} en ${s.levyMaxYear}`, sgnPct(s.gain70 * 100, 0), s.golden ? `${s.golden} année${s.golden > 1 ? 's' : ''}` : 'jamais déclenchée'].forEach(v => el('td', {text:v}, tr));
    if (!worst || s.gain70 < worst.gain70) worst = s;
  }
  $('mix-robust-sub').textContent = `La proposition sous d'autres hypothèses. Le gain net d'un départ en 2070 reste positif dans tous les cas (au pire ${sgnPct(worst.gain70 * 100, 0)}) ; quand la garantie monte, le gain monte, mais les intérêts à payer aussi : les deux vont ensemble. Dernière ligne : si le fonds reprêtait à l'État les intérêts qu'il reçoit au lieu de les placer, la dette serait égale à l'épargne et le prélèvement devrait en payer tous les intérêts. Le gain se mesure par rapport au statu quo du même scénario : dans un scénario optimiste, la répartition se porte mieux (croissance, cotisants par retraité), donc l'avantage relatif du système mixte est plus petit, alors que les pensions sont plus hautes dans les deux cas.`;
}
function viewMix() {
  buildMixControls(); syncMix();
  // la transition est financée par l'emprunt ; le calcul « sans emprunt » mesure seulement la baisse qu'il faudrait imposer à tous
  const m = mixRun(), ms = mixState, mD = m, mE = mixRun({mode:'equilibre'});
  const yr = t => m.years.find(r => r.t === t), co = R => m.cohorts.find(c => c.R === R), ref = mixRef();
  const eurM = (u, R) => u * ECON.brutMoyM(R) * ECON.k(R);   // unités de salaire moyen → € bruts par mois, euros constants choisis
  const bands = ms.bands.slice(0, ms.nBands), isSq = bands.every(v => v === 0), finalCap = m.years[m.years.length - 1].x;
  const allAt0 = ms.start + Math.round(X.MIX_CAREER * (ms.nBands - 1) / ms.nBands);
  const gelLoss = Math.min(ms.gelCap / 100, 1 - (1 - ms.cut / 100) * Math.pow(1 + state.pi / 100, -ms.gel / 12));
  const effort = isSq ? 0 : gelLoss, effortAvg = effort * (1 - ms.gelExempt / 100), rF = fundReturn(), rD = debtReal(), rP = parentsReturn();
  viewMixCompare(mD);
  // un profil dans une autre génération : ses règles, et l'âge au décès décalé de l'espérance de vie de son époque par
  // rapport à votre génération (comme l'onglet Générations)
  // (même ancrage que l'onglet Générations : âge au décès et début de carrière de votre génération)
  const ppFor = (id, sit) => { const own = id === state.profile, pr = X.profileById(id);
    return Object.assign({}, X.profileParams(pr, Object.assign({}, params(), {situation:sit})), {birth:SIM.b, death:own ? state.death : X.deathDefault(pr, SIM.b), start:own ? state.start : pr.start}); };
  const simFor = (id, sit) => { const pp = ppFor(id, sit); return X.forBirth(pp, X.birthForSituation(sit, {start:pp.start, regime:X.profileById(id).regime}, state.customBirth), ECON); };
  const lev = m.years.filter(r => r.t >= ms.start).reduce((a, r) => r.levyWagePt > a.levyWagePt ? r : a), yRef = yr(ref), wShare = ms.levyWage / 100, hShare = ms.levyHerit / 100;
  const wex = X.wageExcess(ms.levyThresh), kS = numFr(ms.levyThresh) + ' SMIC brut', gelWho = `les retraités de ${ms.gelAge} ans et plus`;
  const whoPays = `${pct(ms.levyWage, 0)} par les gros salaires (la part de chaque salaire au-dessus de ${kS}), ${pct(ms.levyHerit, 0)} par les revenus du fonds public qui garde le surplus des grands héritages, dans la limite de ces revenus, et le reste, ${pct(100 - ms.levyWage - ms.levyHerit, 0)} au moins, par les bénéfices des entreprises`;
  const gc = m.cohorts.filter(c => c.R >= 2005 && c.R <= 2085 && c.lifeNet != null);
  const losers = gc.filter(c => c.lifeNet < -0.005), winners = gc.filter(c => c.R > ms.start && c.lifeNet > 0.005), worst = gc.reduce((a, c) => c.lifeNet < a.lifeNet ? c : a), best = gc.reduce((a, c) => c.lifeNet > a.lifeNet ? c : a);
  const c70 = co(2070);
  // le capital de la dette de transition : refinancé (par défaut) ou remboursé en ms.amort ans
  const amOn = !isSq && ms.service === 'preleve' && ms.amort > 0, ysA = m.years.filter(r => r.t >= ms.start);
  const amPk = ysA.reduce((a, r) => r.amort > a.amort ? r : a, ysA[0]), amEnd = amOn ? ysA.find(r => r.t > ms.start + 10 && r.trans <= 0.5) : null;
  const selfNeg = ysA.find(r => r.t > ms.start + 5 && r.gapMix - r.gapSq < 0);
  // le retour à 62 ans : ce qu'il coûte, ici et dans le statu quo
  let a62Txt = '';
  if (ms.age62 && !isSq) {
    const f6 = ms.start + ms.age62Lag + 6, sq62 = mixRun({nBands:1, bands:[0], fundSq:false, age62:true}), e = (mm, t) => mm.years.find(r => r.t === t);
    const c1 = e(m, f6), c2 = e(m, 2070), s2 = e(sq62, 2070);
    a62Txt = ` Retour à 62 ans en ${f6} : ${nf0.format(c1.early62)} Md€ cette année-là (${pct(c1.early62 / c1.gdp * 100, 1)} du PIB), ${pct(c2.early62 / c2.gdp * 100, 1)} en 2070, contre ${pct(s2.early62 / s2.gdp * 100, 1)} dans le statu quo : chacun finance de plus en plus ses années en plus avec sa propre épargne.`;
  }
  const amTxt = amOn ? ` Le capital de la dette de transition est remboursé en ${ms.amort} ans : jusqu'à ${nf0.format(amPk.amort)} Md€ par an (${amPk.t}), ${amEnd ? `dette éteinte en ${amEnd.t}` : 'dette encore due en 2100'}. C'est faire payer deux fois les générations de la transition.` : '';

  // statu quo financé : le déficit payé chaque année par le fonds des héritages et les bénéfices, sans dette
  const fsq = isSq && !!ms.fundSq, y70f = yr(2070), ebeAt = t => D.P.EBE_SNF * Math.pow(1 + state.g / 100, t - Y0);
  const fundTxt = t => `${nf0.format(yr(t).levyHerit)} Md€ par le fonds des héritages et ${nf0.format(yr(t).levyProfit)} Md€ par les bénéfices des entreprises (${pct(yr(t).levyProfit / ebeAt(t) * 100, 1)} de leur excédent brut d'exploitation)`;
  // en bref
  html($('mix-brief'), fsq ? `<b>En bref.</b> Statu quo financé : rien n'est placé ; le déficit projeté par le COR est payé chaque année, sans dette : ${fundTxt(ref)} en ${ref}, ${fundTxt(2070)} en 2070. Les salaires ne paient rien. Mais les règles ne changent pas : le rendement des jeunes reste celui de la répartition, bien en dessous de celui de leurs aînés. L'injustice demeure ; elle ne grossit plus par la dette.` :
    isSq ? `<b>En bref.</b> Rien ne change : le déficit du statu quo s'emprunte, ses intérêts sont payés par les actifs, et l'écart entre générations demeure.` :
    `<b>En bref.</b> ${effort ? `${gelWho[0].toUpperCase() + gelWho.slice(1)} perdent ${pct(effort * 100, 1)} de pouvoir d'achat${ms.gelExempt ? ` (les ${pct(ms.gelExempt, 0)} de pensions les plus petites sont épargnées)` : ''} ; les retraités plus jeunes, moins bien servis par le système, ne sont pas touchés. ` : ''}Aucune cotisation en plus : la part des actifs dans les intérêts de la dette est payée par les gros salaires, sur la part au-dessus de ${kS} (${pct(wex.pop * 100, 0)} des salariés) : ${pct(yRef.levyRichRate || 0, 0)} de cette part en ${ref}, ${pct(lev.levyRichRate || 0, 0)} au plus en ${lev.t}. Les bénéfices des entreprises (${nf0.format(yRef.levyProfit)} Md€ en ${ref}) et le fonds des héritages (${nf0.format(yRef.levyHerit)} Md€) paient le reste. En échange, les départs à partir de <b>${winners.length ? winners[0].R : '—'}</b> gagnent, net de ce qu'ils ont payé : <b>${sgnPct(c70.lifeNetPriv * 100, 0)}</b> de pensions pour un départ en 2070 pour un salarié du privé, <b>${sgnPct(c70.lifeNetPub * 100, 0)}</b> pour un agent public, dont les cotisations au taux commun ne financent qu'une part de la pension${mixPublic() ? ' (votre profil : les graphiques montrent le public)' : ''}.${a62Txt}${amTxt}`);

  // description du scénario, en liste ; exemple : départ 18 ans après le début de la transition
  const exR = ms.start + 18, exBand = Math.min(ms.nBands - 1, Math.floor((X.MIX_AGE - 18 - 22) * ms.nBands / X.MIX_CAREER));
  const bandList = bands.map((v, i) => { const [a, b] = bandAges(i, ms.nBands); return `${pct(v, 0)} pour les ${a}-${b} ans`; }).join(', ');
  const desc = [
    `<b>Le principe : la cigale et la fourmi.</b> La fourmi met de côté : une part des cotisations retraite est placée sur un compte de retraite au nom de chaque salarié (la capitalisation, un auto-héritage : de soi aujourd'hui à soi demain). La cigale paie au jour le jour : le reste paie les pensions comme aujourd'hui (la répartition, un héritage intergénérationnel à l'envers : des actifs vers leurs aînés). Les deux ensemble : c'est la seule voie pour retrouver, à terme, une retraite rentable pour tous, car la répartition seule ne peut rendre que ce que permettent la croissance des salaires et le nombre de cotisants.`,
    `<b>Des tranches glissantes.</b> Chaque génération garde toute sa carrière la part de la tranche d'âge où elle se trouvait en ${ms.start} : ${bandList}. Les nouveaux entrants prennent la part des plus jeunes${ms.nBands > 1 ? `, si bien qu'à partir de ${allAt0} tous les actifs placent ${pct(bands[0], 0)}` : ''}.`,
    `<b>Le rythme.</b> La part placée de l'ensemble des cotisations passe de ${pct(m.x(ms.start) * 100, 0)} en ${ms.start} à ${pct(m.x(ref) * 100, 0)} en ${ref}, puis ${pct(finalCap * 100, 0)}. Les jeunes pèsent moins : ils sont moins nombreux et moins payés.`,
    `<b>Qui paie la transition.</b> ${effort ? `Les retraités qui ont au moins ${ms.gelAge} ans en ${ms.start} : pensions gelées ${ms.gel} mois${ms.cut ? ` et baissées de ${pct(ms.cut)}` : ''}, soit ${pct(effort * 100, 1)} de pouvoir d'achat en moins, perte plafonnée à ${pct(ms.gelCap)}${ms.gelExempt ? ` ; les ${pct(ms.gelExempt, 0)} de pensions les plus petites ne sont pas touchées` : ''}. Les retraités plus jeunes, moins bien servis par le système, ne sont pas gelés.` : 'Aucun effort des retraités actuels.'} Aucune cotisation en plus pour les actifs. Le manque restant est emprunté par l'État${ms.invest === 'etat' ? ', auprès des épargnants eux-mêmes' : ''}${ms.service === 'preleve' ? ` ; les intérêts de cet emprunt sont payés chaque année, jamais empruntés à leur tour : ${whoPays}` : ' ; ses intérêts s’ajoutent à la dette'}.`,
    `<b>Des droits respectés.</b> La pension par répartition de chacun suit la part de sa carrière restée en répartition. Départ en ${ms.start} : rien n'a été placé, la pension par répartition reste entière. Départ en ${exR} : ${pct(bands[exBand], 0)} placés pendant ${exR - ms.start} ans, donc ${pct(m.fP(exR) * 100, 0)} de la pension par répartition, plus la rente de l'épargne. Le manque de cotisations pendant la transition est emprunté, jamais retiré de ces droits.`,
    ms.invest === 'etat'
      ? `<b>Où va l'épargne.</b> Elle est prêtée à l'État, qui en garantit la valeur : prix + ${pct(ms.guar)} par an, par un prêt indexé sur l'inflation (comme les OATi). Ni risque de marché, ni risque d'inflation pour l'épargnant : l'État est le garant du mécanisme. Les intérêts que le fonds reçoit chaque année sont crédités sur les comptes et placés par le fonds : en ${ref}, il détient, en plus de sa créance sur l'État (${pct(yRef.trans, 0)} du PIB), un portefeuille de ${nf0.format(yRef.fundOther)} Md€ (${pct(yRef.fundOther / yRef.gdp * 100, 0)} du PIB ; ${pct(y70f.fundOther / y70f.gdp * 100, 0)} en 2070), géré publiquement, supposé rapporter au moins la garantie : un fonds souverain, et la part de l'épargne qui devient du capital réel. À la retraite, chacun se verse son épargne chaque mois jusqu'à l'âge prévu ; au décès, le capital restant revient à la famille ; si la vie dure plus longtemps, l'État propose des plans de lissage des mensualités.${ms.golden ? ' Règle d’or : le fonds ne peut jamais être en déficit, sa créance sur l’État et son portefeuille couvrent toujours les comptes ; sinon, le prélèvement comble l’écart.' : ''}`
      : `<b>Où va l'épargne.</b> Elle est placée sur les marchés, à ${sgnPct(rF)} par an au-dessus des prix en moyenne, avec leurs hauts et leurs bas.${ms.golden ? ' Règle d’or : la dette de transition ne dépasse jamais l’épargne.' : ''}`,
    `<b>La référence.</b> Le statu quo : la répartition actuelle, telle que la projette le Conseil d'orientation des retraites (déficit de 2,4 % du PIB en 2070), avec la même règle : son déficit s'emprunte et ses intérêts sont payés par les actifs.`,
  ];
  if (isSq) {
    // le statu quo : un profil qui commence sa carrière, comparé à ses parents et à la génération née en 1950
    const yg = simFor(state.profile, 'career10'), pp = ppFor(state.profile, 'career10');
    const par = X.forBirth(pp, yg.b - 30, ECON), b50 = X.forBirth(pp, 1950, ECON), K = yg.K * kL(yg), name = X.profileById(state.profile).name.toLowerCase();
    desc.length = 0;
    desc.push(`<b>Le statu quo : la répartition seule.</b> Toutes les cotisations paient les pensions en cours ; rien n'est placé. C'est la répartition actuelle, telle que la projette le Conseil d'orientation des retraites (déficit de 2,4 % du PIB en 2070).`,
      `<b>Un système injuste pour les nouveaux retraités.</b> Profil ${name}, né·e en ${yg.b}, qui commence sa carrière : ses cotisations lui rapporteront ${irrTxt(yg.irrRep)} par an au-dessus des prix, contre ${irrTxt(yg.irrCap)} si elles étaient placées. Cette personne recevra ${eurK(yg.recv)} de pensions en tout ; placées, les mêmes cotisations auraient formé un capital de <b>${eurK(K)}</b> à son départ. ${yg.recv < K ? 'La répartition ne lui rendra jamais ce capital,' : 'La répartition ne lui laisse aucun capital,'} et rien n'en reviendra à ses héritiers.`,
      `<b>Leurs aînés ont été mieux servis.</b> Avec le même profil, une personne née en ${par.b} a obtenu ${irrTxt(par.irrRep)} par an, une personne née en 1950 ${irrTxt(b50.irrRep)}${b50.irrRep > yg.irrCap ? ', plus qu’un placement' : ''}. Ces rendements ont été payés par les cotisations des générations suivantes : c'est le hold-up social des boomers, nés avant 1960. Pour toutes les générations nées après, la répartition seule rapporte moins qu'un placement.`,
      fsq ? `<b>Le déficit payé au jour le jour.</b> Pas de dette : chaque année, le fonds des héritages paie ce que ses revenus permettent, les bénéfices des entreprises le reste (${nf0.format(y70f.levyProfit)} Md€ en 2070, ${pct(y70f.levyProfit / ebeAt(2070) * 100, 1)} de leur excédent brut). Mais les règles restent : les jeunes gardent leur rendement, et la répartition reste suspendue au nombre de cotisants par retraité.`
        : `<b>Rien ne change.</b> Ni épargne ni dette de transition : l'écart entre générations demeure, et le déficit reste à financer.`);
  }
  const ul = $('mix-desc'); ul.replaceChildren(); desc.forEach(t => html(el('li', {}, ul), t));

  // indicateurs
  const k = $('mix-kpis'); k.replaceChildren();
  const card = (c, label, value, unit, sub) => { const e = el('div', {class:'kpi'}, k), l = el('div', {class:'kpi-l'}, e); el('i', {class:'dot', style:`--c:${c}`}, l); l.append(label); const v = el('div', {class:'kpi-v', text:value}, e); if (unit) el('span', {class:'u', text:unit}, v); html(el('div', {class:'kpi-s'}, e), sub); };
  // vous : déjà retraité, la génération de votre naissance (le gel dépend de l'âge) ; sinon celle de votre départ. Sous le
  // seuil des gros salaires toute la carrière, vous ne payez rien : le gain net est le gain brut
  const retired = SIM.L <= ms.start, ageStart = ms.start - SIM.b, you = co(retired ? Math.max(1990, Math.min(SIM.b + X.MIX_AGE, ms.start - 1)) : Math.min(SIM.L, 2090));
  const multMax = SIM.work.reduce((a, w) => Math.max(a, w.B / (12 * ECON.smicM(w.y))), 0), below = multMax <= ms.levyThresh;
  const youNet = you ? (below ? you.life : you.lifeNet) : null;
  card('var(--cap)', `Pour vous (départ en ${SIM.L})`, youNet == null ? '—' : sgnPct(youNet * 100, 0), 'de pensions', retired
    ? `Pensions restant à recevoir, par rapport au système actuel : vous avez ${ageStart} ans en ${ms.start}, ${ageStart >= ms.gelAge ? `vos pensions sont gelées ${ms.gel} mois` : `moins de ${ms.gelAge} ans : vos pensions ne sont pas gelées`}.`
    : below ? `Sur toute votre retraite, par rapport au système actuel. Votre salaire reste sous ${kS} : vous ne payez rien pour les intérêts.`
    : `Sur toute votre retraite, par rapport au système actuel, net de la part des intérêts payée par les gros salaires de votre génération${you && you.life != null ? ` ; ${sgnPct(you.life * 100, 0)} avant ces paiements` : ''}.`);
  const c60 = co(2060), p60 = eurM(c60.paygNew + c60.fundNew, 2060), s60 = eurM(c60.newSq, 2060);
  card('var(--cap)', 'Nouveau retraité en 2060', eur(p60), '/mois', `Première pension brute, salaire moyen, ${mixPublic() ? 'agent public' : 'salarié du privé'}, contre ${eur(s60)} dans le statu quo : <b>${sgnPct((p60 / s60 - 1) * 100, 0)}</b>${mixPublic() ? '' : ` ; agent public : ${sgnPct(((c60.paygNewPub + c60.fundNewPub) / c60.newSq - 1) * 100, 0)}`}.`);
  card('var(--rep)', `Effort des retraités de ${ms.gelAge} ans et plus`, effort ? '−' + pct(effort * 100, 1) : '0 %', '', effort ? `De pouvoir d’achat, à vie${ms.gelExempt ? ` ; les ${pct(ms.gelExempt, 0)} de pensions les plus petites sont épargnées, soit −${pct(effortAvg * 100, 1)} en moyenne` : ''}.` : 'Aucun gel dans ce scénario.');
  { const d = Math.round(yRef.trans), a = Math.round(yRef.assets), sg = d < a ? '<' : d > a ? '>' : '=';
    card('var(--c4)', `Dette de transition et épargne en ${ref}`, fsq ? '0 %' : isSq ? '—' : `${pct(d, 0)} ${sg} ${pct(a, 0)}`, isSq ? (fsq ? 'du PIB' : '') : 'du PIB',
      fsq ? `Ni dette ni épargne : le déficit est payé chaque année. Emprunté, il ferait ${pct(y70f.debtSq, 0)} du PIB de dette en 2070.` : isSq ? 'Pas de transition, donc ni dette de transition ni épargne.' : `L'épargne des Français (${pct(a, 0)} du PIB) ${d < a ? 'dépasse' : 'ne couvre pas'} la créance sur l'État (${pct(d, 0)}) : l'écart, ${nf0.format(yRef.fundOther)} Md€, ce sont les intérêts reçus par le fonds, qu'il place${ms.golden ? ' ; règle d’or : le fonds ne peut pas être en déficit' : ''}.`); }

  // l'épargne retraite prêtée à l'État : la France finance sa propre transition
  const mS = ms.invest === 'etat' ? mD : mixRun({invest:'etat'}), mM = ms.invest === 'marche' ? mD : mixRun({invest:'marche'});
  const yS = mS.years.find(r => r.t === ref), cov = yS.trans > 0 ? Math.min(1, yS.assets / yS.trans) : 1;
  const gS = mS.cohorts.find(c => c.R === 2070).lifeNet, gM = mM.cohorts.find(c => c.R === 2070).lifeNet, interest = Math.min(yS.assets, yS.trans) / 100 * yS.gdp * rD / 100;
  const nomEq = ((1 + state.g / 100) * (1 + state.pi / 100) - 1) * 100, gDemo = isSq ? 0 : mixRun(ms.invest === 'etat' ? {guar:state.g} : {debtNom:nomEq}).cohorts.find(c => c.R === 2070).lifeNet;
  const sf = $('mix-state-facts'); sf.replaceChildren();
  const sfact = (v, l) => { const d = el('div', {class:'fact'}, sf); el('span', {class:'fv', text:v}, d); el('span', {class:'fl', text:l}, d); };
  sfact(pct(cov * 100, 0), `de la dette de transition détenue par les épargnants français en ${ref}.`);
  sfact(ms.invest === 'etat' ? 'prix + ' + pct(ms.guar) : pct(ms.debtNom) + '/an', ms.invest === 'etat' ? `garantis par l'État sur les comptes de retraite, par un prêt indexé sur les prix : la valeur de l'épargne est conservée, plus une marge.` : `versés aux comptes de retraite, soit ${sgnPct(rD)} au-dessus des prix.`);
  // décomposition du gain 2070 : la capitalisation seule (garantie égale à la croissance, intérêts payés par tous les
  // salaires au prorata), puis la marge garantie, puis qui paie les intérêts (bénéfices, gros salaires, héritages)
  const allW = {levyWage:100, levyHerit:0, levyThresh:0}, gCap = isSq ? 0 : mixRun(Object.assign({}, allW, ms.invest === 'etat' ? {guar:state.g} : {debtNom:nomEq})).cohorts.find(c => c.R === 2070).lifeNet, gMarge = isSq ? 0 : mixRun(allW).cohorts.find(c => c.R === 2070).lifeNet;
  sfact(sgnPct(gS * 100, 0), `de pensions nettes pour un départ en 2070 : ${sgnPct(gCap * 100, 0)} viennent de la capitalisation elle-même (garantie égale à la croissance, intérêts payés par tous les salaires), ${sgnPct((gMarge - gCap) * 100, 0)} de la marge garantie au-dessus de la croissance, ${sgnPct((gS - gMarge) * 100, 0)} de qui paie les intérêts : les bénéfices, les gros salaires et les grands héritages plutôt que tous les salariés. ${sgnPct(gM * 100, 0)} si l'épargne allait aux marchés, avec leur risque.`);
  sfact(nf0.format(Math.max(0, interest)) + ' Md€', `d'intérêts versés aux épargnants français en ${ref}, au lieu de prêteurs étrangers, payés ${whoPays}.`);
  sfact(nf0.format(yS.fundOther) + ' Md€', `placés par le fonds en ${ref} (${pct(yS.fundOther / yS.gdp * 100, 0)} du PIB) : les intérêts reçus, en plus de sa créance sur l'État ; ${pct(mS.years.find(r => r.t === 2070).fundOther / mS.years.find(r => r.t === 2070).gdp * 100, 0)} du PIB en 2070. Un fonds souverain, géré publiquement, qui doit rapporter au moins la garantie.`);
  const sl = $('mix-state-list'); sl.replaceChildren();
  [`La part placée des cotisations est prêtée à l'État, qui s'en sert pour payer les pensions en cours pendant la transition.`,
   `La dette de transition est détenue par ceux qui la financent : les futurs retraités. Les intérêts restent dans l'économie du pays, et ils sont payés chaque année, pas empruntés.`,
   `C'est un pari de confiance des Français dans leur propre économie, comme le Livret A finance déjà le logement social par la Caisse des dépôts.`,
   `Les intérêts que le fonds reçoit sont placés, dans une gestion publique, indicielle, à bas coût : c'est la part de l'épargne qui devient du capital réel, et le fonds devient un fonds souverain. L'épargnant n'en porte pas le risque : l'État garantit prix + ${pct(ms.guar)} sur tout le compte.`,
   `Ce que la dette rapporte aux épargnants, les actifs le paient : à terme, le gain vient de la capitalisation elle-même, pas du taux. ${ms.invest === 'etat' ? '<b>C’est le choix retenu dans ce scénario.</b>' : 'Choisissez « Prêtée à l’État » dans les réglages pour l’appliquer à toute la page.'}`].forEach(t => html(el('li', {}, sl), t));

  // première pension d'un nouveau retraité
  const rowsN = m.cohorts.filter(c => c.R >= 2026 && c.R <= 2090).map(c => ({x:c.R, y:c.R, payg:eurM(c.paygNew, c.R), fund:eurM(c.fundNew, c.R), sq:eurM(c.newSq, c.R)}));
  C.columns($('plot-mix-new'), {rows:rowsN, stacks:[{key:'payg', color:'var(--rep)'}, {key:'fund', color:'var(--cap)'}], value:(r, key) => r[key],
    lines:[{color:'var(--text)', value:r => r.sq}], yFmt:axisEur, yUnit:'€/mois', xTick:r => [String(r.x), 'né ' + (r.x - X.MIX_AGE)], xLabels:['départ', 'naissance'],
    markers:[{x:ms.start, label:'début'}, {x:ms.start + X.MIX_CAREER, label:'1re carrière complète'}], aria:'Première pension selon l’année de départ',
    tip:r => ({head:`Départ en ${r.x} · né·e en ${r.x - X.MIX_AGE} · brut par mois`, rows:[{color:'var(--rep)', box:true, value:eur(r.payg), label:'part répartition'}, {color:'var(--cap)', box:true, value:eur(r.fund), label:'rente de l’épargne'}, {sep:true}, {color:'var(--text)', value:eur(r.payg + r.fund), label:'total, système mixte'}, {value:eur(r.sq), label:'statu quo'}]})});
  legend($('mix-new-legend'), [{c:'var(--rep)', t:'Part répartition'}, {c:'var(--cap)', t:'Rente de l’épargne (capitalisation)'}, {c:'var(--text)', t:'Statu quo', line:true}]);
  const cross = rowsN.find(r => r.x > ms.start && r.payg + r.fund >= r.sq * 1.01);
  html($('mix-new-sub'), `Pension brute de la première année, pour un salaire moyen, en euros constants 2026 (${deflName()}). ${isSq ? '' : cross ? `Le système mixte verse plus que le statu quo pour les départs à partir de <b>${cross.x}</b> ; avant, l'écart est faible, car ces salariés n'ont placé qu'une petite part, tard dans leur carrière.` : 'Le système mixte ne dépasse pas le statu quo avec ces hypothèses.'}`);

  // qui gagne, qui perd : net de ce que chaque génération paie pendant sa carrière
  C.divBars($('plot-mix-gen'), {xs:gc.map(c => c.R), values:gc.map(c => c.lifeNet * 100), pos:'var(--c1)', neg:'var(--c4)', yFmt:v => sgnPct(v, 0), tickEvery:10,
    xTick:v => [String(v), 'né ' + (v - X.MIX_AGE)], xLabels:['départ', 'naissance'], markers:[{x:ms.start, label:'début'}],
    tip:i => ({head:`Départ en ${gc[i].R} · né·e en ${gc[i].birth}`, rows:[{color:gc[i].lifeNet >= 0 ? 'var(--c1)' : 'var(--c4)', box:true, value:sgnPct(gc[i].lifeNet * 100, 1), label:'pensions nettes de ce qui est payé pendant la carrière, par rapport au statu quo'}, {value:sgnPct(gc[i].life * 100, 1), label:'pensions seules, avant ces paiements'}]}), aria:'Gains et pertes nets selon la génération'});
  legend($('mix-gen-legend'), [{c:'var(--c1)', t:'Gagne'}, {c:'var(--c4)', t:'Perd'}]);
  html($('mix-gen-sub'), `Pensions reçues de ${ms.start} jusqu'au décès, moins ce que la génération paie pendant sa carrière (sa part des intérêts de la dette, payée par ses gros salaires), par rapport au statu quo traité de la même façon, pour ${mixPublic() ? 'un agent public' : 'un salarié du privé'}. ${isSq ? '' : `${losers.length ? `Perdent : les départs de ${losers[0].R} à ${losers[losers.length - 1].R} (jusqu'à ${sgnPct(worst.lifeNet * 100, 0)}) : ${losers.some(c => c.R > ms.start) ? `${gelWho} par le gel, les départs de la transition parce qu’ils paient sans beaucoup placer` : `${gelWho}, par le gel`}. ` : ''}${winners.length ? `Gagnent : les départs à partir de ${winners[0].R} (jusqu'à <b>${sgnPct(best.lifeNet * 100, 0)}</b>).` : ''}`}`);

  // part placée et financement
  const yrsS = m.years.filter(r => r.t <= Math.max(allAt0 + 4, 2060));
  C.columns($('plot-mix-share'), {rows:yrsS.map(r => ({x:r.t, cap:r.x * 100, rep:(1 - r.x) * 100})), stacks:[{key:'cap', color:'var(--cap)'}, {key:'rep', color:'var(--rep)'}],
    value:(r, key) => r[key], yFmt:v => nf0.format(v) + ' %', xTick:r => [String(r.x)], xLabels:['année', ''], aria:'Part des cotisations placée',
    tip:r => ({head:String(r.x), rows:[{color:'var(--cap)', box:true, value:pct(r.cap, 0), label:'placée (capitalisation)'}, {color:'var(--rep)', box:true, value:pct(r.rep, 0), label:'répartition'}]})});
  $('mix-share-sub').textContent = `Sur une cotisation retraite de ${pct(m.tau * 100, 0)} du salaire brut (salarié et employeur), chaque âge pesant selon son effectif, son emploi et son salaire.`;
  const yrsF = m.years.filter(r => r.t >= 2026 && r.t <= 2100), fx = yrsF.map(r => r.t);
  const after = yrsF.filter(r => r.t >= ms.start + 3), over = after.find(r => r.trans > r.assets + 0.5);
  C.lines($('plot-mix-fin'), {xs:fx, series:[{label:'épargne retraite des Français', color:'var(--cap)', values:yrsF.map(r => r.assets)}, {label:'dette de transition', color:'var(--c4)', values:yrsF.map(r => r.trans)}, {label:'dette du statu quo', color:'var(--text-3)', values:yrsF.map(r => r.debtSq)}],
    fromZero:true, tickEvery:20, tickFrom:2030, yFmt:v => nf0.format(v) + ' %', tipFmt:v => pct(v, 0) + ' du PIB', yUnit:'% du PIB', markers:[{x:ref, label:String(ref)}], aria:'Épargne retraite et dette de transition'});
  legend($('mix-fin-legend'), [{c:'var(--cap)', t:'Épargne retraite des Français', line:true}, {c:'var(--c4)', t:'Dette de transition', line:true}, {c:'var(--text-3)', t:'Dette du statu quo, avec ou sans réforme', line:true}]);
  html($('mix-fin-sub'), fsq ? `Sans part placée, ni épargne ni dette de transition ; payé chaque année, le déficit projeté par le COR ne crée pas non plus de dette. Le trait gris montre celle qu'il aurait créée s'il était emprunté : ${pct(y70f.debtSq, 0)} du PIB en 2070, ${pct(yr(2100).debtSq, 0)} en 2100.` : isSq ? `Sans part placée, il n'y a ni épargne ni dette de transition. Reste la dette due au déficit projeté par le COR.` : `En % du PIB. En ${ref} : <b>${pct(yRef.assets, 0)}</b> d'épargne, <b>${pct(yRef.trans, 0)}</b> de dette de transition. ${over ? `L'épargne couvre la dette de transition jusqu'en <b>${over.t - 1}</b> seulement.` : `L'épargne dépasse la dette de transition jusqu'en 2100 : l'écart, ce sont les intérêts reçus par le fonds, qu'il place.`}${ms.service !== 'preleve' ? ' Ses intérêts étant empruntés, elle grossit d’elle-même.' : amOn ? ` Les intérêts sont payés chaque année, et chaque emprunt annuel est remboursé en ${ms.amort} ans${amEnd ? ` : la dette de transition s’éteint en <b>${amEnd.t}</b>` : ''}.` : ` Les intérêts étant payés chaque année, cette dette ne grossit que de l’emprunt de l’année. Son capital n’est pas remboursé : il est refinancé par l’épargne des générations suivantes, comme toute dette de l’État${selfNeg ? ` ; il commence à baisser de lui-même en ${selfNeg.t}, quand la répartition ne porte plus que sa part du déficit démographique` : ''}.`} La dette du statu quo vient du déficit projeté par le COR : elle existe avec ou sans réforme.`);

  // qui paie les intérêts : le prélèvement sur les salaires, dans le système mixte et dans le statu quo
  const rowsL = yrsF.filter(r => r.t >= ms.start).map(r => ({x:r.t, y:r.t, wage:r.levyWage, profit:r.levyProfit, herit:r.levyHerit, cap:r.heritCap, sq:r.levySq}));
  C.columns($('plot-mix-levy'), {rows:rowsL, stacks:[{key:'wage', color:'var(--rep)'}, {key:'profit', color:'var(--c1)'}, {key:'herit', color:'var(--c3)'}], value:(r, key) => r[key],
    lines:[{color:'var(--text)', value:r => r.cap}, {color:'var(--text-3)', value:r => r.sq}], yFmt:v => nf0.format(v), yUnit:'Md€', xTick:r => [String(r.x)], xLabels:['année', ''],
    markers:[{x:ref, label:String(ref)}], aria:'Qui paie les intérêts, en milliards d’euros par an',
    tip:r => ({head:`${r.x} · Md€ de 2026`, rows:[{color:'var(--rep)', box:true, value:nf0.format(r.wage), label:'gros salaires'}, {color:'var(--c1)', box:true, value:nf0.format(r.profit), label:'bénéfices des entreprises'}, {color:'var(--c3)', box:true, value:nf0.format(r.herit), label:'fonds des héritages'}, {sep:true}, {color:'var(--text)', value:nf0.format(r.cap), label:'revenus du fonds des héritages'}, {color:'var(--text-3)', value:nf0.format(r.sq), label:'statu quo : intérêts de son propre déficit'}]})});
  legend($('mix-levy-legend'), [{c:'var(--rep)', t:`Gros salaires (au-dessus de ${kS})`}, {c:'var(--c1)', t:'Bénéfices des entreprises'}, {c:'var(--c3)', t:'Fonds des héritages plafonnés'}, {c:'var(--text)', t:'Revenus du fonds des héritages', line:true}, {c:'var(--text-3)', t:'Statu quo : intérêts de son déficit', line:true}]);
  $('mix-levy-h').textContent = amOn ? 'Qui paie les intérêts et le remboursement : gros salaires, bénéfices, héritages' : 'Qui paie les intérêts : gros salaires, bénéfices, héritages';
  const ebeRef = D.P.EBE_SNF * Math.pow(1 + state.g / 100, ref - Y0), lf = $('mix-levy-facts'); lf.replaceChildren();
  const lfact = (v, l) => { const d = el('div', {class:'fact'}, lf); el('span', {class:'fv', text:v}, d); el('span', {class:'fl', text:l}, d); };
  if (fsq) {
    for (const t of [ref, 2070]) { lfact(`${nf0.format(yr(t).levyProfit)} Md€`, `par les bénéfices des entreprises en ${t} : ${pct(yr(t).levyProfit / ebeAt(t) * 100, 1)} d'un excédent brut d'exploitation de ${nf0.format(ebeAt(t))} Md€.`); }
    lfact(`${nf0.format(y70f.levyHerit)} Md€`, `par le fonds des héritages en 2070, ses revenus : ${pct(y70f.levyHerit / Math.max(1e-9, y70f.levy) * 100, 0)} du déficit de l'année.`);
  }
  if (!isSq) {
    lfact(`${nf0.format(yRef.levyWage)} Md€`, `par les gros salaires en ${ref} : ${pct(yRef.levyRichRate || 0, 1)} de la part des salaires au-dessus de ${kS} (${pct(wex.pop * 100, 0)} des salariés), ${pct(lev.levyRichRate || 0, 1)} au plus en ${lev.t} ; en dessous, rien. Soit ${pts(yRef.levyWagePt)} de la masse salariale.`);
    lfact(`${nf0.format(yRef.levyProfit)} Md€`, `par les bénéfices des entreprises en ${ref} : ${pct(yRef.levyProfit / ebeRef * 100, 1)} d'un excédent brut d'exploitation qui atteindrait ${nf0.format(ebeRef)} Md€ au rythme de la croissance (${nf0.format(D.P.EBE_SNF)} en 2025).`);
    if (amOn) lfact(`${nf0.format(amPk.amort)} Md€`, `de capital remboursé au plus, en ${amPk.t} (${pct(amPk.amort / amPk.gdp * 100, 1)} du PIB)${ms.amortSrc === 'fonds' ? `, dont ${nf0.format(amPk.amortFund)} par le capital du fonds des héritages` : ''} ; ${amEnd ? `la dette de transition s'éteint en ${amEnd.t}` : 'la dette de transition est encore due en 2100'}.`);
    lfact(`${nf0.format(yRef.levyHerit)} Md€`, `par le fonds public des héritages plafonnés en ${ref} : ${pct(yRef.levyHerit / Math.max(1e-9, yRef.levy) * 100, 0)} des intérêts, payés par ses revenus (bénéfices des entreprises, dividendes, loyers : ${nf0.format(yRef.heritCap)} Md€, ${pct(D.P.FONDS_HERITAGES_RENDEMENT, 0)} d'un fonds qui vaudrait ${nf0.format(yRef.heritFund)} Md€, reçus depuis ${ms.start})${yRef.levyHerit < hShare * yRef.levy - 0.5 ? ` ; sa part demandée est de ${pct(hShare * 100, 0)}, le manque va aux bénéfices` : ''}.`);
  }
  html($('mix-levy-sub'), fsq ? `Le déficit projeté par le COR, payé chaque année, en milliards d'euros de 2026 : par le fonds des héritages dans la limite de ses revenus, et par les bénéfices des entreprises pour le reste ; les salaires ne paient rien. <b>${nf0.format(yRef.levy)} Md€ en ${ref}</b>, ${nf0.format(y70f.levy)} Md€ en 2070. Le trait gris : les seuls intérêts qu'il faudrait payer chaque année si ce déficit était emprunté, comme dans le statu quo.` : isSq ? `Dans le statu quo, le déficit projeté par le COR s'emprunte ; ses intérêts coûtent ${nf0.format(yRef.levySq)} Md€ en ${ref} et ${nf0.format(yr(2100).levySq)} Md€ en 2100, répartis de la même façon.` :
    `${amOn ? `Intérêts de la dette (transition et déficit) et remboursement de la dette de transition en ${ms.amort} ans` : `Intérêts de la dette (transition et déficit)`}, en milliards d'euros de 2026 par an, et qui les paie : ${whoPays}. <b>${nf0.format(yRef.levy)} Md€ en ${ref}</b>, dont ${nf0.format(yRef.levySq)} que le statu quo exige de toute façon pour son propre déficit (trait gris). Le trait noir est ce que rapporte le fonds des héritages, ses revenus, qui grandissent à mesure qu'il reçoit : au-delà, sa part va aux bénéfices, jamais aux salaires. C'est le vrai prix de la transition : affiché, payé chaque année${amOn ? `, jusqu'à ce que la dette de transition soit éteinte` : ''}.`);

  // ce que coûterait la justice : la compensation d'équité, jamais versée, comparée aux autres solutions
  const rowsC = mixCache.last, sqRow = rowsC.find(r => r.id === 'sq').s, propRow = rowsC.find(r => r.id === 'p7').s;
  const costJ = sqRow.costSq + sqRow.costEq, bars = [
    {l:'Statu quo', sub:'combler le déficit projeté par le COR', v:sqRow.costSq, c:'var(--text-3)', cur:isSq},
    ...rowsC.filter(r => r.id !== 'sq' && r.id !== 'sqf').map(r => ({l:r.id === 'cur' ? 'Votre réglage' : MIX_PRESETS.find(q => q.id === r.id).name, sub:'déficit du statu quo et coût de la transition, effort compris', v:r.s.costMix, c:'var(--c4)', cur:r.cur})),
    {sep:'Rendre justice aux jeunes : personne ne propose de le verser'},
    {l:'Compensation d’équité', sub:`déficit du statu quo, plus le rendement de leurs parents, nés en ${parentsGen()} (${sgnPct(rP)} par an), pour tous les départs à partir de ${ms.start}`, v:costJ, c:'var(--c3)', hyp:true},
  ];
  const hiC = Math.max(...bars.filter(b => !b.sep).map(b => b.v)), host = $('mix-eq-bars'); host.replaceChildren();
  for (const b of bars) {
    if (b.sep) { el('div', {class:'sep', text:b.sep}, host); continue; }
    const l = el('div', {class:'bl' + (b.cur ? ' cur' : '')}, host); l.append(b.l); el('small', {text:b.sub}, l);
    const t = el('div', {class:'bt'}, host); el('i', {class:'z', style:'left:0'}, t);
    el('i', {class:'b' + (b.hyp ? ' hyp' : ''), style:`--c:${b.c};left:0;width:${Math.max(0, b.v) / hiC * 100}%;border-radius:0 4px 4px 0`}, t);
    el('div', {class:'bv', text:pct(b.v, 1)}, host);
  }
  html($('mix-eq-sub'), `<b>Ce chiffre mesure l'écart entre générations, pas une dépense : personne ne propose de le verser.</b> Donner aux générations qui partent à partir de ${ms.start} le rendement obtenu par leurs parents (${sgnPct(rP)} par an au-dessus des prix : la génération née en ${parentsGen()}, celle des parents des actifs de ${ms.start}, dont l'âge moyen est de ${numFr(ACTIF_MOYEN)} ans ; calculé par le simulateur pour le profil choisi) coûterait <b>${pct(costJ, 0)} du PIB chaque année</b>, ${nf0.format(costJ / Math.max(0.1, propRow.costMix))} fois la proposition (${pct(propRow.costMix, 1)}). Coûts en % du PIB, chaque année en moyenne de ${ms.start} à 2100.`);
  const young = simFor('median', 'career10'), old = simFor('cadresup', 'retired15'), le60 = y => D.LIFE_EXP_60_HF.find(r => r[0] === y) || [y, 0, 0];
  const jl = $('mix-eq-list'); jl.replaceChildren();
  [`Pour chaque euro cotisé, les générations nées avant 1960 ont reçu bien plus que les suivantes : un <b>hold-up social</b>, inscrit dans les règles, dont les boomers ont bénéficié.`,
   `<b>Entre générations</b>, les plus modestes des jeunes financent les pensions des plus aisés des anciens : un salaire médian né en ${young.b} obtiendra ${irrTxt(young.irrRep)} par an de ses cotisations ; un cadre dirigeant né en ${old.b}, parti en ${old.L}, en a obtenu ${irrTxt(old.irrRep)}.`,
   `<b>À l'intérieur d'une génération</b>, la répartition redistribue vers le bas (plafond, minimum contributif) : l'onglet Profils montre qu'à âge égal, le cadre dirigeant a le rendement le plus faible. L'injustice est entre générations, pas entre riches et pauvres du même âge.`,
   `<b>1983 : la retraite à 60 ans.</b> L'ordonnance du 26 mars 1982 abaisse l'âge de la retraite de 65 à 60 ans : cinq années de pension accordées d'un coup, sans épargne en face. Pendant les deux septennats de François Mitterrand (1981-1995), l'espérance de vie à 60 ans gagne encore ${nf1.format(le60(1995)[1] - le60(1981)[1])} ans pour les hommes et ${nf1.format(le60(1995)[2] - le60(1981)[2])} ans pour les femmes ; depuis 1983, ${nf1.format(le60(2025)[1] - le60(1983)[1])} et ${nf1.format(le60(2025)[2] - le60(1983)[2])} ans. Chaque année gagnée est une année de pension en plus, jamais financée.`,
   `<b>Les réformes</b>, progressives, ont surtout pesé sur les générations suivantes : départ à 60 ans pour les parents, jusqu'à 64 ans pour leurs enfants. Les boomers sont nombreux et votent plus que les jeunes : certains parlent de gérontocratie. C'est la lecture de l'auteur ; les chiffres ci-dessus sont les faits.`,
   `Le niveau de vie moyen des retraités est égal à celui de l'ensemble de la population (COR : 100,2 % en 2023).`,
   `<b>Le hold-up est derrière nous.</b> On ne le réparera pas en reprenant aux aînés leurs droits, qui restent respectés. Mais la répartition seule ne rendra plus un tel rendement aux générations suivantes : la cigale et la fourmi, c'est-à-dire le système mixte, est la seule alternative pour retrouver, à terme, une retraite rentable pour tous.`].forEach(t => html(el('li', {}, jl), t));

  // robustesse
  viewMixRobust(isSq);

  // lecture et conditions, en listes
  const y70 = yr(2070), noGel = mixRun({gel:0, cut:0});
  let savedR = 0, need15 = 0;
  for (let t = ms.start; t <= ms.start + 14; t++) { const a = yr(t), b = noGel.years.find(r => r.t === t); savedR += b.gapMix - a.gapMix; need15 += b.gapMix - b.gapSq; }
  const lamS = mE.years.find(r => r.t === ms.start).lamMix, lamW = mE.years.filter(r => r.t >= ms.start).reduce((a, r) => r.lamMix < a.lamMix ? r : a);
  const t1 = $('mix-text-list'); t1.replaceChildren();
  [fsq ? `<b>Le déficit à payer.</b> Il manque ${nf0.format(y70.gapSq)} Md€ en 2070 (${pct(y70.gapSq / y70.gdp * 100, 1)} du PIB, projection du COR) ; emprunté, ses intérêts coûteraient déjà ${nf0.format(y70.levySq)} Md€ cette année-là.` : `<b>Le statu quo n'est pas financé.</b> Il manque ${nf0.format(y70.gapSq)} Md€ en 2070 (${pct(y70.gapSq / y70.gdp * 100, 1)} du PIB, projection du COR), et ses intérêts coûtent déjà ${nf0.format(y70.levySq)} Md€ cette année-là.`,
   isSq ? (fsq ? `<b>Payé au jour le jour.</b> ${nf0.format(yRef.levy)} Md€ en ${ref}, ${nf0.format(y70f.levy)} Md€ en 2070, sans emprunt : la dette du statu quo, ${pct(y70f.debtSq, 0)} du PIB en 2070, n'apparaît jamais.` : `<b>Le déficit s'emprunte.</b> Il s'accumule en dette : ${pct(y70f.debtSq, 0)} du PIB en 2070, ${pct(yr(2100).debtSq, 0)} en 2100.`) : `<b>La transition coûte d'abord, mais ce coût existe déjà.</b> ${nf0.format(yr(ms.start + 3).gapMix - yr(ms.start + 3).gapSq)} Md€ de plus que le statu quo en ${ms.start + 3}, ${nf0.format(yRef.gapMix - yRef.gapSq)} Md€ en ${ref}. Ce n'est pas une dépense nouvelle : ce sont les pensions promises par les choix passés, sans épargne en face. Le statu quo ne les paie pas, il les cache : il manque déjà de l'argent, et les jeunes le paient par un rendement plus faible que leurs aînés. Cette dette des choix passés, retraités comme actifs, nous devons l'absorber tous ensemble.`,
   isSq ? '' : `<b>Puis elle rapporte.</b> À terme, la répartition ne paie plus que ${pct((1 - finalCap) * 100, 0)} des pensions ; les rentes de l'épargne prennent le relais${winners.length ? `, et les départs à partir de ${winners[0].R} gagnent, net de ce qu'ils ont payé` : ''}.`,
   fsq ? `<b>Un effort ciblé.</b> Les entreprises et le fonds des héritages paient le déficit ; ni les retraités ni les actifs ne paient.` : isSq ? `<b>Aucun effort partagé.</b> Sans transition, rien n'est demandé, et rien n'est réparé.` : `<b>Un effort partagé.</b> ${gelWho[0].toUpperCase() + gelWho.slice(1)} : ${savedR > 0.5 ? `${nf0.format(savedR)} Md€ sur quinze ans par le gel des pensions` : 'aucun effort'} ; les retraités plus jeunes ne sont pas touchés. Actifs : aucune cotisation en plus ; seuls les gros salaires, sur leur part au-dessus de ${kS}, paient la part des actifs dans les intérêts de la dette (${pct(ms.levyWage, 0)} au plus), ${pct(lev.levyRichRate || 0, 0)} de cette part au plus en ${lev.t}. Les intérêts sont payés ${whoPays}. Le gel couvre ${pct(savedR / Math.max(1, need15) * 100, 0)} du besoin de financement des quinze premières années ; l'emprunt fait le reste.`,
   fsq ? `<b>Mais rien n'est réparé.</b> Les règles restent : le rendement des jeunes reste celui de la répartition, et elle reste suspendue au nombre de cotisants par retraité (1,2 en 2070). Payer le déficit évite la dette ; cela ne rend pas la retraite plus rentable. Seules la cigale et la fourmi ensemble, le système mixte, le peuvent, à terme, pour tous.` : isSq ? `<b>Sans placement, rien ne change.</b> La répartition reste seule, avec le déficit projeté par le COR.` : `<b>Pourquoi l'État doit emprunter.</b> Sans emprunt, le régime devrait baisser toutes les pensions par répartition de ${pct((1 - lamS) * 100, 0)} dès ${ms.start}, et jusqu'à ${pct((1 - lamW.lamMix) * 100, 0)} en ${lamW.t}, y compris celles des retraités qui n'ont rien placé. Ce serait leur faire payer deux fois. L'emprunt${ms.invest === 'etat' ? ' auprès des épargnants' : ''} respecte les droits de chacun, et ses intérêts sont payés au grand jour.`].filter(Boolean).forEach(t => html(el('li', {}, t1), t));
  const t2 = $('mix-risks-list'); t2.replaceChildren();
  [ms.invest === 'etat' ? `<b>La garantie de l'État.</b> Prix + ${pct(ms.guar)} par an sur l'épargne prêtée, par un prêt indexé : sans cette garantie de la valeur de l'argent placé, aucun mécanisme de retraite par capitalisation ne tient face à une inflation comme celle de 1974-1984. Plus la marge dépasse la croissance (${sgnPct(state.g)}), plus les intérêts coûtent, et plus ils rapportent aux épargnants : le tableau de robustesse le montre.` : `<b>Le taux de la dette.</b> ${pct(ms.debtNom)} par an, soit ${sgnPct(rD)} au-dessus des prix avec l'inflation du scénario. Plus il dépasse la croissance (${sgnPct(state.g)}), plus la transition coûte : le tableau de robustesse le montre.`,
   ms.invest === 'etat' ? `<b>Prêtée à l'État, l'épargne de chacun ne craint pas les marchés.</b> Son rendement est garanti. Le portefeuille que le fonds constitue avec les intérêts reçus (${nf0.format(y70.fundOther)} Md€ en 2070) les subit, lui : s'il rapportait moins que la garantie, l'État compléterait ; si le fonds reprêtait tout à l'État, le prélèvement devrait payer les intérêts de toute l'épargne (ligne « tout reprêté à l'État » du tableau de robustesse : ${nf0.format(y70.levy)} Md€ en 2070 aujourd'hui, ${nf0.format(mixRun({levyOnAssets:true}).years.find(r => r.t === 2070).levy)} Md€ alors). Le gain durable des générations futures vient de ce que la capitalisation ne dépend pas du nombre de cotisants par retraité (${sgnPct(gDemo * 100, 0)} pour un départ en 2070 quand le taux égale la croissance).` : `<b>Le risque de marché.</b> Les marchés peuvent baisser plusieurs années de suite ; une baisse juste avant le départ réduit la rente pour toujours. Une gestion publique, indicielle, qui réduit le risque dans les dix dernières années, limite ce danger.`,
   `<b>Ce qui existe déjà en France.</b> La fonction publique a un régime obligatoire par capitalisation depuis 2005 (le RAFP, sur les primes) ; l'Agirc-Arrco détient des réserves ; le Fonds de réserve pour les retraites, créé en 1999, a été mis au service de la dette sociale dès 2011 (20,4 Md€ restent fin 2024) : d'où la règle d'or et un compte au nom de chacun, hors de portée du budget.`,
   `<b>Les exemples étrangers.</b> En Suisse, la retraite repose depuis 1985 sur l'AVS (répartition) et la prévoyance professionnelle obligatoire (capitalisation) ; ses difficultés viennent d'un taux de conversion garanti trop haut, défaut évitable. En Suède, depuis 1999, 2,5 points des 18,5 % de cotisation sont placés sur des comptes individuels ; le libre choix parmi des centaines de fonds a produit des fraudes (Falcon Funds, Allra), corrigées en 2018 par une sélection publique des fonds. Au Chili, des gestionnaires privés, des frais élevés et pas de pilier de solidarité, jusqu'à la réforme de 2025 : l'inverse de cette proposition. En Pologne (2014) et en Hongrie (2010), l'État a repris l'épargne des fonds obligatoires pour réduire sa dette : d'où la règle d'or et le compte hors de portée du budget.`,
   `<b>Un modèle d'ensemble.</b> Carrière de 42 ans, départ à 64 ans (puis 62 ans avec la proposition), décès à l'espérance de vie à 60 ans de l'Insee (hypothèse basse après 2025) ; Des ordres de grandeur, pas une prévision : le code et les données sont ouverts, le COR peut refaire le calcul.`,
   `<b>Public et privé.</b> Seules les vraies cotisations sont placées : elles font ${pct(MIX_K * 100, 0)} des ressources du système (${D.P.RESSOURCES_RETRAITE_2025[0]} Md€ sur ${D.P.RESSOURCES_RETRAITE_2025[1]} en 2025, COR), le reste venant d'impôts affectés, de l'État employeur et de subventions. Les montants pour la France (épargne, dette de transition, intérêts) en tiennent compte. Pour un salarié du privé, les cotisations financent la pension : le gain est entier. Pour un agent public, les cotisations au taux commun de 28 % ne financent qu'environ ${pct(D.P.PART_COTISATIONS_PUBLIC * 100, 0)} de la pension (l'État employeur verse ${pct(D.P.FPE_CONTRIBUTION_EMPLOYEUR[1], 2)} du traitement des civils, ${nf1.format(D.P.FPE_CONTRIBUTION_EMPLOYEUR[0])} Md€ par an, Cour des comptes) : seule cette part est placée, le reste de la pension reste payé comme aujourd'hui, et le gain est plus faible. L'État verse les cotisations placées de ses agents sur leurs comptes et les réemprunte aussitôt : aucun décaissement net. Part de ${pct(D.P.PART_COTISATIONS_PUBLIC * 100, 0)} : estimation, à affiner régime par régime.`].forEach(t => html(el('li', {}, t2), t));
}

// 8. Propositions : les règles qu'il faudrait changer pour l'équité sociale et humaine
const PROP_SOURCES = ['drees-age-depart-2025', 'cor-fiche-sncf', 'an-etude-impact-2023', 'insee-ip1584', 'insee-ip1687', 'insee-esperance-vie', 'drees-niveau-pensions-2025', 'carsat-c2p', 'service-public-inaptitude', 'code-travail-handicap', 'cae-heritage-2021', 'insee-ip2105', 'drees-reversion-2025', 'cour-comptes-retraites-2026', 'plfss-2027-revalorisation', 'cades-2024', 'csg-retraites-2026', 'csg-crds-lois'];
function viewRegles() {
  const P = D.P, list = (id, items) => { const ul = $(id); ul.replaceChildren(); items.forEach(t => html(el('li', {}, ul), t)); };
  const yrs = v => nf1.format(v) + NB + 'ans', qRef = D.Q_REQUIRED[D.Q_REQUIRED.length - 1][1];
  const csp = D.LIFE_EXP_CSP.filter(r => r[0] !== 'Ensemble'), by = name => csp.find(r => r[0] === name), cad = by('Cadres'), ouv = by('Ouvriers');

  // comment raisonner : la grille des quatre attentes et des quatre épreuves, pour le système actuel et pour la proposition
  { const g = genSweep(), per = b => { const v = g.per[g.xs.indexOf(b)]; return v == null ? '—' : nf2.format(v) + NB + '€'; }, yb = Math.min(2006, Math.max(1930, SIM.b));
    const mr = mixRun({bands:MIX_PRESETS[0].bands, nBands:MIX_PRESETS[0].bands.length, age62:true, fundSq:false}), c70 = mr.cohorts.find(c => c.R === 2070), y70 = mr.years.find(r => r.t === 2070);
    const ebe70 = D.P.EBE_SNF * Math.pow(1 + state.g / 100, 2070 - Y0), sc = SC[state.scen];
    const rows = [
      ['Une vie de travail', `Des droits acquis par les cotisations ; mais des régimes nombreux, et des calculs différents : les 25 meilleures années au privé, les six derniers mois dans la fonction publique.`, `Chaque année compte : la pension calculée sur toute la carrière, dans un seul régime.`],
      ['Un repos mérité', `64 ans, et la même durée de cotisation pour tous : à 35 ans, un ouvrier peut espérer vivre ${nf1.format(cad[1] - ouv[1])} ans de moins qu'un cadre.`, `62 ans, puis un âge selon l'espérance de vie du métier et la santé.`],
      ['Un montant à la hauteur du mérite', `Pour ce profil, ${per(yb)} reçu pour 1 € cotisé pour une personne née en ${yb}, contre ${per(1930)} pour la génération de 1930 ; au décès, rien n'est transmis.`, `${sgnPct(c70.lifeNetPriv * 100, 0)} de pensions pour un départ en 2070 pour un salarié du privé, ${sgnPct(c70.lifeNetPub * 100, 0)} pour un agent public ; un compte à son nom, transmissible.`],
      ['L’égalité, en droits et en devoirs', `Des départs entre ${nf1.format(P.AGE_DEPART_SPECIAUX_MIN)} et ${yrs(P.AGE_DEPART_SPECIAUX_MAX)} en moyenne dans les régimes spéciaux, ${ageTxt(P.AGE_DEPART_REGIME_GENERAL)} au régime général.`, `Les mêmes règles pour tous, ajustées seulement à ce que personne ne choisit : l'année de naissance, l'espérance de vie du métier, la santé.`],
      ['Résister au temps', `Cinq réformes depuis 1993 : les règles changent en cours de carrière.`, `Une part gardée toute la carrière, un compte à son nom, une règle d'or inscrite dans une loi organique.`],
      ['Résister à la démographie', `${nf1.format(X.interp(D.RATIO_DEMO, Y0))} cotisant par retraité aujourd'hui, ${nf1.format(sc.demo2070)} en 2070 dans ce scénario ; ${pct(P.COR_DEFICIT_2070, 1)} du PIB de déficit en 2070 (COR).`, `À terme, ${pct(MIX_PRESETS[0].bands[0], 0)} des cotisations ne dépendent plus du nombre de cotisants.`],
      ['Résister à l’économie', `Les pensions suivent l'emploi et les salaires ; la réserve prévue a été consommée.`, `Une garantie prix + ${pct(MIX_PROP.guar)} ; un gain qui reste positif sous toutes les hypothèses du tableau de robustesse. En face : ${nf0.format(y70.levy)} Md€ d'intérêts à payer en 2070, ${pct(y70.levy / y70.gdp * 100, 1)} du PIB.`],
      ['Résister aux crises sociales', `Chaque réforme est un conflit, et l'effort va aux générations suivantes.`, `Les droits acquis sont respectés et l'effort est partagé. En face : des lois à changer, et ${pct(y70.levyProfit / ebe70 * 100, 0)} de l'excédent brut des entreprises en 2070.`]];
    const tb = $('raison-table'); tb.replaceChildren(); const hr = el('tr', {}, el('thead', {}, tb)); ['', 'Le système actuel', 'La proposition, et son prix'].forEach(t => el('th', {text:t}, hr));
    const body = el('tbody', {}, tb); rows.forEach(r => { const tr = el('tr', {}, body); r.forEach(t => el('td', {text:t}, tr)); }); }

  // 1. un seul régime
  list('prop1-facts', [
    `<b>On part plus tôt dans les régimes spéciaux.</b> Fin 2023, l'âge moyen de départ va de ${yrs(P.AGE_DEPART_SPECIAUX_MIN)} à ${yrs(P.AGE_DEPART_SPECIAUX_MAX)} dans les régimes de la RATP, de la SNCF et des industries électriques et gazières, contre ${ageTxt(P.AGE_DEPART_REGIME_GENERAL)} au régime général (Drees).`,
    `<b>L'impôt de tous comble l'écart.</b> Le régime de la SNCF reçoit chaque année 3,2 Md€ de subvention d'équilibre de l'État pour 2,0 Md€ de cotisations (COR) : il compte peu de cotisants pour beaucoup de retraités, et ses règles sont plus favorables.`,
    `<b>Fermés, mais pas éteints.</b> La loi de ${P.FERMETURE_REGIMES_SPECIAUX} a fermé aux nouveaux embauchés les régimes de la RATP, des industries électriques et gazières, de la Banque de France, des clercs et employés de notaires et du CESE, après celui de la SNCF en 2020. Les agents déjà en poste y restent : ces régimes verseront des pensions pendant des décennies.`,
    `<b>Des règles différentes selon le statut.</b> La pension d'un fonctionnaire est calculée sur ses six derniers mois de traitement, hors primes ; celle d'un salarié du privé, sur ses 25 meilleures années. D'autres régimes restent à part : Opéra de Paris, Comédie-Française, marins, professions libérales, avocats.`,
  ]);
  list('prop1-rule', [
    `<b>Les régimes spéciaux ont des règles plus favorables.</b> Ils doivent disparaître progressivement, pour que toutes les retraites fonctionnent ensemble, comme un seul organisme.`,
    `<b>Une caisse unique.</b> Les mêmes cotisations et le même calcul pour tous : salariés du privé, fonctionnaires, indépendants, professions libérales, anciens régimes spéciaux.`,
    `<b>Les différences de métier ne passent plus par le statut</b>, mais par l'espérance de vie mesurée de chaque métier (proposition 2) et par la santé de chacun (proposition 3).`,
  ]);
  list('prop1-how', [
    `<b>Les droits acquis sont gardés</b>, au trimestre près, dans chaque régime.`,
    `<b>Des tranches d'âge glissantes</b>, comme pour le système mixte : les plus proches de la retraite gardent leurs règles ; les plus jeunes passent aux règles communes pour le reste de leur carrière.`,
    `<b>Un seul financement.</b> Les régimes qui s'éteignent sont rattachés à la caisse commune : les pensions en cours restent versées, et chaque nouveau droit s'acquiert aux règles communes.`,
    `<b>À droits constants le jour de la bascule.</b> Pour la fonction publique, le passage aux 25 meilleures années, primes comprises, se fait par un coefficient de conversion qui laisse la pension inchangée ce jour-là : personne ne perd au changement de règle, les écarts se résorbent ensuite.`,
  ]);

  // 2. l'espérance de vie du métier
  list('prop2-facts', [
    `<b>Les cadres vivent plus longtemps que les ouvriers.</b> À 35 ans, un homme cadre peut espérer vivre encore ${yrs(cad[1])}, un homme ouvrier ${yrs(ouv[1])} : ${yrs(cad[1] - ouv[1])} d'écart. Chez les femmes, ${yrs(cad[2])} contre ${yrs(ouv[2])} : ${yrs(cad[2] - ouv[2])} (Insee, mortalité de 2009 à 2013).`,
    `<b>L'écart suit aussi le niveau de vie.</b> ${yrs(P.ECART_ESPERANCE_VIE_NIVEAU_VIE_H)} d'espérance de vie à la naissance séparent les 5 % d'hommes les plus aisés des 5 % les plus modestes, ${yrs(P.ECART_ESPERANCE_VIE_NIVEAU_VIE_F)} chez les femmes (Insee, 2012-2016).`,
    `<b>La loi demande pourtant la même durée à tous.</b> ${qRef} trimestres de cotisation pour le taux plein, quel que soit le métier. Le compte de pénibilité ne retient que six risques depuis 2017 et fait gagner ${P.C2P_TRIMESTRES_MAX} trimestres au plus.`,
    `<b>Résultat : les ouvriers financent en partie la retraite des cadres.</b> À durée de cotisation égale, l'ouvrier touche sa retraite moins longtemps que le cadre.`,
  ]);
  list('prop2-rule', [
    `<b>Quatre trimestres par année d'espérance de vie, huit trimestres au plus.</b> Dans un métier où l'on vit un an de moins que la moyenne, on cotise quatre trimestres de moins pour le taux plein ; un an de plus, quatre trimestres de plus ; jamais plus de deux ans d'écart dans un sens ou dans l'autre.`,
    `<b>Le sens favorable d'abord.</b> La première loi ouvre le départ anticipé des métiers à vie courte, financé par la caisse commune ; l'allongement pour les métiers à vie longue vient dans un second temps, après évaluation.`,
    `<b>Mesuré par l'Insee, métier par métier</b>, à partir de la mortalité observée, et révisé régulièrement. La même règle pour les femmes et les hommes d'un même métier.`,
    `<b>Au prorata de la carrière.</b> Chaque année passée dans un métier compte avec la règle de ce métier : changer de métier ne fait perdre aucun droit.`,
    `<b>Le but : la même durée de retraite espérée pour tous</b>, au lieu de la même durée de cotisation.`,
    `<b>Et les femmes.</b> À 60 ans, elles vivent ${nf1.format(D.LIFE_EXP_60_HF[D.LIFE_EXP_60_HF.length - 1][2] - D.LIFE_EXP_60_HF[D.LIFE_EXP_60_HF.length - 1][1])} ans de plus que les hommes : à durée de retraite égale, la même règle leur demanderait jusqu'à huit trimestres de plus. La proposition l'assume, à deux conditions : passer l'examen du droit européen de l'égalité (la règle corrige une durée de retraite, pas un sexe), et la mettre en place avec le partage des droits dans le couple, car leur pension de droit direct est aujourd'hui inférieure de ${pct(P.ECART_PENSION_FH)} à celle des hommes (${eur(1306)} contre ${eur(2089)} par mois).`,
  ]);
  const mixLE = r => (r[1] + r[2]) / 2, ref = csp.reduce((a, r) => a + mixLE(r), 0) / csp.length, q = r => Math.max(qRef - 8, Math.min(qRef + 8, Math.round(qRef + 4 * (mixLE(r) - ref))));   // un an de vie en plus : quatre trimestres de plus, huit au plus
  $('prop2-hint').textContent = `Ordre de grandeur, par grande catégorie sociale : espérance de vie à 35 ans (Insee), moyenne des femmes et des hommes, comparée à la moyenne des six catégories (${yrs(ref)}), qui garde ${qRef} trimestres ; écart plafonné à huit trimestres. La loi la mesurerait métier par métier, au prorata des années déclarées dans chaque métier.`;
  const tbl = $('prop2-table'); tbl.replaceChildren();
  const hr = el('tr', {}, el('thead', {}, tbl)); ['Catégorie sociale', 'Espérance de vie à 35 ans, hommes', 'Femmes', 'Écart avec la moyenne', 'Trimestres pour le taux plein', 'Départ'].forEach(t => el('th', {text:t}, hr));
  const tb = el('tbody', {}, tbl);
  for (const r of csp) {
    const tr = el('tr', {}, tb), d = q(r) - qRef, y = Math.abs(d) / 4, e = mixLE(r) - ref;
    const dur = Math.floor(y) ? ageTxt(y) : Math.round(y * 12) + ' mois', gap = (Math.abs(e) < 0.05 ? '' : e > 0 ? '+' : '−') + nf1.format(Math.abs(e)) + NB + (Math.abs(e) >= 2 ? 'ans' : 'an');
    el('td', {text:r[0], style:'text-align:left;white-space:normal;min-width:160px'}, tr);
    [yrs(r[1]), yrs(r[2]), gap, String(q(r)), d ? `${dur} ${d < 0 ? 'plus tôt' : 'plus tard'}` : 'comme aujourd’hui'].forEach(v => el('td', {text:v}, tr));
  }

  // 3. la maladie grave
  list('prop3-facts', [
    `<b>Les dispositifs actuels sont étroits.</b> Inaptitude au travail : taux plein, mais pas avant ${P.AGE_RETRAITE_INAPTITUDE} ans. Handicap : départ dès ${P.AGE_RETRAITE_HANDICAP} ans, avec une incapacité permanente d'au moins 50 % et sous conditions de durée d'assurance. Incapacité permanente : seulement après un accident du travail ou une maladie professionnelle.`,
    `<b>Une double peine.</b> Une personne atteinte d'une maladie qui réduit fortement son espérance de vie cotise souvent toute sa carrière pour une retraite qu'elle touchera peu, ou pas du tout.`,
  ]);
  list('prop3-rule', [
    `<b>Un droit ouvert par la maladie, pas par son origine.</b> Une maladie grave reconnue, qui réduit l'espérance de vie, ouvre droit à un départ anticipé au taux plein, qu'elle soit liée au travail ou non.`,
    `<b>Le même calcul que pour les métiers.</b> Quatre trimestres de cotisation en moins par année d'espérance de vie perdue, estimée sur critères publics à partir des affections de longue durée déjà reconnues par l'Assurance maladie, par décision motivée, avec recours.`,
    `<b>Un droit acquis.</b> Il n'est pas repris si la santé s'améliore, et les périodes de maladie ou d'invalidité comptent comme cotisées.`,
    `<b>Une démarche simple.</b> Une seule demande, instruite par la caisse commune, sans attendre l'âge légal.`,
  ]);

  // 4. le système mixte : la proposition par défaut de l'onglet Système mixte
  const pr = MIX_PRESETS[0];
  list('prop4-rule', [
    `<b>La cigale et la fourmi.</b> La répartition garde la solidarité, l'épargne rend la retraite à nouveau rentable : ensemble, la seule alternative pour une retraite rentable à terme, pour tous.`,
    `<b>Une part des cotisations placée</b> sur un compte au nom de chacun, par tranches d'âge glissantes, en courbe : ${pr.bands.join(', ')} %, des plus jeunes aux plus proches de la retraite. À terme, ${pr.bands[0]} % pour tous.`,
    `<b>L'épargne prêtée à l'État</b>, à un taux garanti : les Français financent eux-mêmes la transition et touchent les intérêts ; le fonds public place ces intérêts, et devient un fonds souverain.`,
    `<b>Un effort partagé.</b> Pensions gelées ${MIX_PROP.gel} mois pour les retraités de ${MIX_PROP.gelAge} ans et plus (les plus petites épargnées, perte plafonnée à ${pct(MIX_PROP.gelCap, 0)}), aucune cotisation en plus pour les actifs ; le reste est emprunté auprès des épargnants, et les intérêts sont payés chaque année : ${pct(MIX_PROP.levyWage, 0)} au plus par les gros salaires (la part au-dessus de ${numFr(MIX_PROP.levyThresh)} SMIC brut), ${pct(MIX_PROP.levyHerit, 0)} au plus par les revenus du fonds public qui garde le surplus des grands héritages, le reste par les bénéfices des entreprises.`,
    `<b>L'État garant.</b> L'épargne prêtée à l'État est indexée sur les prix, plus ${pct(MIX_PROP.guar)} par an : la valeur de l'argent placé est garantie, sans quoi aucun mécanisme de retraite ne tient.`,
    `<b>Des droits respectés.</b> La pension par répartition de chacun suit la part de sa carrière restée en répartition.`,
    `<b>Épargner les petites pensions : l'idée est déjà sur la table.</b> Pour 2027, le gouvernement proposait de ne revaloriser pleinement (+${pct(P.REVALO_2027[0])}) que les pensions jusqu'à ${eur(P.REVALO_2027[1])} par mois, soit ${nf1.format(P.REVALO_2027[2])} Md€ d'économies ; le Sénat a rétabli la hausse pour toutes le 18 novembre, et la commission mixte paritaire a échoué le 26 novembre 2026. Le gel proposé ici ne touche que les retraités de ${MIX_PROP.gelAge} ans et plus, et épargne les ${pct(MIX_PROP.gelExempt, 0)} de pensions les plus petites.`,
  ]);

  // 5. revenir à 62 ans, grâce au système mixte
  { const T0 = mixState.start, f = T0 + mixState.age62Lag, tx = propTaux(), dep = P.DEPARTS_AVANT_AGE_LEGAL;
    const key = JSON.stringify([mixState.start, mixState.age62Lag, state.scen, state.g, state.pi, parentsReturn()]);
    if (prop62Cache.key !== key) {
      const p7 = MIX_PRESETS[0].bands, mx = mixRun({nBands:p7.length, bands:p7, fundSq:false, age62:true}), m0 = mixRun({nBands:p7.length, bands:p7, fundSq:false, age62:false}), sq = mixRun({nBands:1, bands:[0], fundSq:false, age62:true});
      const at = (mm, t) => mm.years.find(r => r.t === t), c70 = mm => mm.cohorts.find(c => c.R === 2070).lifeNet;
      prop62Cache = {key, f6:at(mx, f + 6), m70:at(mx, 2070), s6:at(sq, f + 6), s70:at(sq, 2070), g62:c70(mx), g0:c70(m0), golden:mx.years.filter(r => r.golden).length, d52:at(mx, 2052)};
    }
    const c = prop62Cache, pc = r => pct(r.early62 / r.gdp * 100, 1);
    list('prop62-facts', [
      `<b>L'âge légal ne dit pas l'âge réel.</b> En 2025, ${dep[0]} % des nouveaux retraités sont partis avant l'âge légal : carrières longues ${dep[1]} %, invalidité ou inaptitude ${dep[2]} %, retraite progressive ${dep[3]} %, catégories actives, militaires et pénibilité ${dep[4]} % ; âge moyen de départ, 63,1 ans (Cour des comptes, novembre 2026). Un âge légal à 64 ans, et un dispositif d'exception pour un assuré sur deux.`,
      `<b>Le calcul favorise les carrières qui montent.</b> Au privé, la pension de base retient les 25 meilleures années ; dans la fonction publique, les six derniers mois. Pour garder la même pension moyenne sur toute la carrière, le taux de base passerait de 50 à ${tx.prive} % au privé, et dans la fonction publique de 75 % du dernier traitement à environ ${tx.fp} % du traitement moyen de la carrière : c'est dire l'avantage des six derniers mois.`,
      `<b>Dans le statu quo, revenir à 62 ans coûterait ${pc(c.s70)} du PIB chaque année, pour toujours</b> (${pc(c.s6)} en ${f + 6}, ${nf0.format(c.s6.early62)} Md€) : des années de pension en plus, des années de cotisations en moins. Calé sur la Cour des comptes (février et mars 2025) : 10,4 Md€ en 2035 pour l'âge légal, 3,9 Md€ par année de durée requise en moins (7,7 Md€ en 2045) ; la moitié des départs ont déjà lieu avant l'âge légal.`,
    ]);
    list('prop62-rule', [
      `<b>64 ans au plus, puis six mois de moins tous les deux ans</b>, pour tous les départs : 63,5 ans en ${f}, 63 ans en ${f + 2}, 62,5 ans en ${f + 4}, <b>62 ans en ${f + 6}</b>, base ultime.`,
      `<b>La durée requise suit</b> : de 172 à 164 trimestres, deux de moins tous les deux ans. L'espérance de vie du métier (proposition 2) et la maladie grave (proposition 3) ajustent ensuite chaque cas, à la place des dispositifs d'exception.`,
      `<b>La pension calculée sur toute la carrière</b>, plus équitable que les meilleures années : au régime général, le taux de base passe de 50 à <b>${tx.prive} %</b>, pour que la pension moyenne ne baisse pas (le salaire médian garde sa pension ; les carrières plates gagnent un peu, les plus ascendantes perdent un peu). La fonction publique y vient par le régime unique (proposition 1).`,
      `<b>Financé par le système mixte.</b> Le coût du retour à 62 ans est de ${nf0.format(c.f6.early62)} Md€ en ${f + 6} (${pc(c.f6)} du PIB), puis il baisse à ${pc(c.m70)} en 2070, contre ${pc(c.s70)} dans le statu quo : chacun finance de plus en plus ses années de retraite en plus avec sa propre épargne. Gain net d'un départ en 2070 : ${sgnPct(c.g62 * 100, 0)}${Math.round(c.g62 * 100) === Math.round(c.g0 * 100) ? ', autant qu’à 64 ans' : `, contre ${sgnPct(c.g0 * 100, 0)} à 64 ans`} ; ${c.golden ? `la règle d'or rembourse l'excédent de dette pendant ${c.golden} ans` : 'la règle d’or ne se déclenche pas'}.`,
    ]);
    $('prop62-hint').textContent = `Âge légal et trimestres requis selon l'année de départ (T0 = ${T0}, première année après la loi) ; puis, pour quelques profils du régime général dans la situation choisie à gauche, le départ au taux plein et la première pension nette, en euros constants (${deflName()}). Le coût est calé sur la Cour des comptes (10,4 Md€ en 2035 pour l'âge légal, 3,9 Md€ par année de durée requise en moins) : environ ${pct(P.RETOUR_62_PART * 100, 0)} des 62-63 ans avancent réellement leur départ.`;
    const tb = $('prop62-table'); tb.replaceChildren();
    const h = el('tr', {}, el('thead', {}, tb)); ['Départs', 'Âge légal', 'Trimestres pour le taux plein'].forEach(t => el('th', {text:t}, h));
    const bd = el('tbody', {}, tb);
    [[`${T0} à ${f - 1}`, '64 ans au plus', '172'], [`${f} et ${f + 1}`, '63,5 ans', '170'], [`${f + 2} et ${f + 3}`, '63 ans', '168'], [`${f + 4} et ${f + 5}`, '62,5 ans', '166'], [`À partir de ${f + 6}`, '62 ans', '164']]
      .forEach(r => { const tr = el('tr', {}, bd); r.forEach(v => el('td', {text:v}, tr)); });
    const tp = $('prop62-prof'); tp.replaceChildren();
    const hp = el('tr', {}, el('thead', {}, tp)); ['Profil', 'Né·e en', 'Départ aujourd’hui', 'Départ proposé', 'Pension aujourd’hui', 'Pension proposée'].forEach(t => el('th', {text:t}, hp));
    const bp = el('tbody', {}, tp), base = Object.assign({}, params(), {propRules:false}); delete base.prop;
    for (const id of ['smic', 'median', 'inge', 'cadresup', 'hachee']) {
      const pr = X.profileById(id), run = pp => X.simulate(X.prepare(X.profileParams(pr, pp), ECON), ECON, {});
      const a = run(base), b = run(Object.assign({}, base, {prop:propCfg()})), tr = el('tr', {}, bp);
      [pr.name, String(a.b), `${a.aR} ans, ${a.L}`, `${b.aR} ans, ${b.L}`, eur(firstNet(a)), `${eur(firstNet(b))} (${sgnPct((firstNet(b) / firstNet(a) - 1) * 100, 0)})`].forEach(v => el('td', {text:v}, tr));
    }
    $('prop62-apply').textContent = state.propRules ? 'Revenir aux règles actuelles pour votre profil' : 'Appliquer ces règles à votre profil (colonne de gauche)';
  }

  // 5. les grands héritages
  const flux = P.FLUX_TRANSMISSIONS, cohortN = 750000;    // naissances par an, ordre de grandeur
  const capEst = (cap) => ((P.HERITAGE_TOP01 - cap) * cohortN * 0.001 + (((P.HERITAGE_TOP1 - 0.1 * P.HERITAGE_TOP01) / 0.9) - cap) * cohortN * 0.009) / 1000;   // Md€/an
  list('prop5-facts', [
    `<b>${nf0.format(flux)} Md€ transmis chaque année</b>, plus de 15 % du PIB ; les droits de succession n'en rapportent qu'environ 15 Md€ (CAE, 2021).`,
    `<b>Une concentration extrême.</b> La moitié des Français hériteront de moins de 70 000 € dans leur vie ; le top 1 % des héritiers d'une génération recevra ${nf1.format(P.HERITAGE_TOP1)} M€ en moyenne, net de droits, le top 0,1 % ${nf0.format(P.HERITAGE_TOP01)} M€.`,
    `<b>Ce capital a été accumulé par ceux qui ont eu les meilleurs rendements de retraite</b>, pendant les Trente Glorieuses et après : ce sont les gens qui capitalisent, pas leurs enfants, qui n'y sont pour rien.`,
  ]);
  list('prop5-rule', [
    `<b>Un plafond par enfant sur la vie.</b> Ce qu'une personne peut recevoir par donations et successions cumulées est plafonné entre 2 et 3 M€ ; au-delà, le surplus revient à la France.`,
    `<b>En nature, pas en liquidant.</b> Immeubles, titres et parts d'entreprise sont cédés à un fonds public (Bpifrance, Fonds des retraites), qui les garde en gestion patiente : aucune entreprise n'est démembrée, aucune vente forcée.`,
    `<b>Affecté aux retraites.</b> Le fonds reçoit de l'ordre de ${nf0.format(Math.round(capEst(3) / 5) * 5)} à ${nf0.format(Math.round(capEst(2) / 5) * 5)} Md€ par an avec un plafond de 3 à 2 M€ (estimation d'après les moyennes du CAE : la base reste à mesurer). Ses revenus, les bénéfices des entreprises qu'il détient, les dividendes et les loyers, paient jusqu'à ${pct(MIX_PROP.levyHerit, 0)} des intérêts des comptes de retraite ; ils grandissent à mesure que le fonds reçoit, et les bénéfices des autres entreprises paient le reste.`,
    `<b>Une loi, et sans doute une révision constitutionnelle</b> : la réserve héréditaire et le droit de propriété sont protégés ; le plafond s'applique aux transmissions futures, jamais au patrimoine déjà reçu.`,
  ]);
  // 6. la réversion
  list('prop6-facts', [
    `<b>Près de ${nf0.format(P.REVERSION_MD)} Md€ par an</b> de pensions de réversion, pour 4,4 millions de bénéficiaires fin 2023, dont 87 % de femmes ; pour 884 000 d'entre elles, c'est la seule pension.`,
    `<b>Des règles différentes selon les régimes</b> (conditions d'âge, de ressources, de remariage), un droit lié au mariage, pas à la vie commune, et un coût porté par tous les cotisants, mariés ou non.`,
  ]);
  list('prop6-rule', [
    `<b>Limiter la réversion aux droits acquis pendant la vie commune</b>, et la remplacer progressivement par un partage des droits entre conjoints (comme en Allemagne et en Suisse) : chacun part avec ses propres droits.`,
    `<b>La rente de l'épargne est réversible par choix</b>, sur deux têtes, payée par le couple lui-même, pas par les autres cotisants.`,
    `<b>Protéger celles qui n'ont que cela</b> : les 884 000 personnes sans droit direct gardent une pension minimale ; la réforme ne vaut que pour les nouveaux droits.`,
  ]);
  // 8. la CSG et la CRDS
  { const wage = D.SAL_RATES[Y0][1], g = 2000, wTax = g * wage / 100, rfr = g * 12 * 0.9, row = P.CSG_PENSION.find(t => t[0] == null || rfr <= t[0]), rTax = g * row[1];
    const exo = P.CSG_PENSION[0][0] / 0.9 / 12, cd = P.CADES_DETTE;
    list('propcsg-facts', [
      `<b>À revenu égal, pas le même prélèvement.</b> Sur un salaire, la CSG (9,2 %) et la CRDS (0,5 %) s'appliquent dès le premier euro, soit ${pct(wage, 2)} du brut. Sur une pension, le taux total va de 0 à ${pct(P.CSG_PENSION[3][1] * 100, 1)} selon le revenu fiscal du foyer (CSG de 0, 3,8, 6,6 ou 8,3 %, plus 0,5 % de CRDS et 0,3 % de Casa) : rien sous environ ${eur(exo)} de pension brute par mois pour une personne seule.`,
      `<b>Un exemple, à ${eur(g)} brut par mois :</b> ${eur(wTax)} de CSG et de CRDS pour un salarié, ${eur(rTax)} pour un retraité seul (${pct(row[1] * 100, 1)}). Les actifs, qui paient déjà les pensions, paient aussi le prélèvement le plus lourd.`,
      `<b>Une contribution « temporaire » depuis trente ans.</b> La CRDS a été créée en 1996 pour rembourser la dette sociale en treize ans ; elle a été prolongée à chaque nouvelle reprise de dette, aujourd'hui jusqu'en ${cd[2]}, soit ${cd[2] - 1996} ans. La CADES a repris ${nf1.format(cd[0])} Md€ de dette sociale depuis 1996 et en avait remboursé ${nf1.format(cd[1])} fin 2024 : les actifs d'aujourd'hui paient encore les déficits des années 1990 et 2000, retraites comprises.`,
      `<b>La CSG, elle, n'a cessé de monter</b> : 1,1 % à sa création en 1991, 9,2 % des salaires depuis 2018.`,
    ]);
    list('propcsg-rule', [
      `<b>À revenu égal, le même prélèvement</b>, que le revenu vienne du travail ou d'une pension : un barème unique, qui protège les petits revenus, actifs comme retraités, rejoint progressivement.`,
      `<b>La CRDS s'éteint en ${cd[2]}, comme prévu, sans nouvelle prolongation</b> : plus aucun déficit n'est renvoyé à la CADES, donc aux générations suivantes. Le système mixte paie ses intérêts chaque année, et la règle d'or encadre sa dette.`,
    ]);
  }
  const src = $('prop-sources'); src.replaceChildren();
  for (const id of PROP_SOURCES) {
    const s = D.SOURCES[id], li = el('li', {}, src); li.append(s.organisme + ' : ');
    if (s.url) el('a', {href:s.url, target:'_blank', rel:'noopener', text:s.titre}, li); else li.append(s.titre);
  }
}

// 7. Profils
let profCache = {key:'', rows:null}, prop62Cache = {key:''};
function viewProf() {
  const key = JSON.stringify(params());
  if (profCache.key !== key) { profCache = {key, rows:D.PROFILES.map(p => ({p, s:X.simulate(X.prepare(X.profileParams(p, params()), ECON), ECON, {})}))}; }
  const rows = profCache.rows, tbl = $('prof-table'); tbl.replaceChildren();
  const trh = el('tr', {}, el('thead', {}, tbl));
  ['Profil', 'Caisses', 'Revenu net', 'Né·e', 'Départ', 'Pension nette', 'Remplacement', 'Si capitalisé', 'Rendement réel', 'Pour 1 € cotisé', 'Mise récupérée'].forEach(h => el('th', {text:h}, trh));
  const tb = el('tbody', {}, tbl), mx = Math.max(0.03, ...rows.map(r => r.s.irrRep).filter(isFinite).map(Math.abs));
  for (const {p, s} of rows) {
    const tr = el('tr', {class:'clickable' + (p.id === state.profile ? ' sel' : ''), tabindex:'0'}, tb);
    const r0 = s.ret[0] || {gross:0, compl:0, capG:0};
    [p.name, D.REGIMES[p.regime].caisses, p.smic ? 'SMIC' : eur(p.net), String(s.b), `${s.aR} ans`, eur(firstNet(s)), pct(s.tr * 100, 0), eur(X.netPension(r0.capG, 0, s.S).net / 12 * kL(s))].forEach(v => el('td', {text:v}, tr));
    const ti = el('td', {}, tr); el('i', {class:'minibar', style:`--c:${s.irrRep >= 0 ? 'var(--rep)' : 'var(--bad)'};width:${isFinite(s.irrRep) ? Math.abs(s.irrRep) / mx * 48 : 48}px`}, ti); ti.append(irrTxt(s.irrRep));
    el('td', {text:nf2.format(s.paid ? s.recv / s.paid : 0) + ' €'}, tr); el('td', {text:s.breakeven ? Math.floor(s.breakeven) + ' ans' : 'jamais'}, tr);
    const go = () => { applyProfile(p.id); refresh(); };
    tr.addEventListener('click', go); tr.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  }
  const best = rows.filter(r => isFinite(r.s.irrRep)).sort((a, b) => b.s.irrRep - a.s.irrRep);
  $('prof-title').textContent = `Tous les profils : ${D.SITUATIONS.find(x => x.id === state.situation).name.toLowerCase()}`;
  if (best.length) html($('prof-sub'), `Rendement le plus élevé : <b>${best[0].p.name.toLowerCase()}</b> (${irrTxt(best[0].s.irrRep)}) ; le plus faible : <b>${best[best.length - 1].p.name.toLowerCase()}</b> (${irrTxt(best[best.length - 1].s.irrRep)}). Minimums de pension, espérance de vie et mode de calcul creusent ces écarts.`);
}

// 8. Tableau
let DOWNLOADS = null;
if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(d => { DOWNLOADS = d; }).catch(() => {});
function tableRows() {
  const s = SIM, S = s.S, out = [];
  const k = ECON.k;
  s.work.forEach((w, j) => out.push({age:w.a, annee:w.y, phase:w.gap ? 'sans salaire' : w.y < Y0 ? 'activité' : 'activité (projetée)', brut:w.B * k(w.y), net:w.c.net * k(w.y), cot:w.C * k(w.y), pb:null, pn:null, rente:null, capital:s.Kw[j] * k(w.y), courant:w.B * ECON.P(w.y)}));
  s.ret.forEach(r => out.push({age:r.a, annee:r.y, phase:r.surv ? 'réversion' : 'retraite', brut:null, net:null, cot:null, pb:r.gross * k(r.y), pn:X.netPension(r.gross, r.compl, S).net * k(r.y), rente:r.capG * k(r.y), capital:r.K * k(r.y), courant:r.gross * ECON.P(r.y)}));
  return out;
}
async function exportCsv() {
  const st = $('export-status'), p = prof();
  const u = `€ constants 2026, indice ${deflName()}`, pa = `par an, ${u}`;
  const head = ['Âge', 'Année', 'Phase', `Salaire brut (${pa})`, `Salaire net avant impôt (${pa})`, `Cotisations retraite versées (${pa})`, `Pension brute (${pa})`, `Pension nette (${pa})`, `Rente si capitalisé (${pa})`, `Épargne placée, scénario central (${u})`, 'Salaire ou pension brut (€ courants par an)'];
  const n = v => v == null ? '' : String(Math.round(v));
  const lines = [head.join(';')].concat(tableRows().map(r => [r.age, r.annee, r.phase, n(r.brut), n(r.net), n(r.cot), n(r.pb), n(r.pn), n(r.rente), n(r.capital), n(r.courant)].join(';')));
  const csv = '﻿' + lines.join('\r\n') + '\r\n', name = `simulation-retraite-${p.id}-ne-en-${SIM.b}.csv`;
  if (DOWNLOADS) {
    try { await DOWNLOADS.save({filename:name, data:csv}); st.textContent = 'Fichier enregistré : ' + name; }
    catch (e) { st.textContent = e && e.code === 'declined' ? 'Téléchargement annulé.' : 'Le téléchargement n’est pas disponible ici.'; }
    return;
  }
  const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  const a = el('a', {href:url, download:name}, document.body); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  st.textContent = 'Fichier téléchargé : ' + name;
}
function viewTable() {
  const tbl = $('data-table'); tbl.replaceChildren();
  const trh = el('tr', {}, el('thead', {}, tbl));
  ['Âge', 'Année', 'Phase', 'Brut', 'Net avant impôt', 'Cotisations retraite', 'Pension brute', 'Pension nette', 'Rente capitalisée', 'Épargne placée', '€ courants (brut ou pension)'].forEach(h => el('th', {text:h}, trh));
  const tb = el('tbody', {}, tbl), f = v => v == null ? '—' : eur(v);
  for (const r of tableRows()) {
    const tr = el('tr', {}, tb); [String(r.age), String(r.annee)].forEach(v => el('td', {text:v}, tr)); el('td', {class:'phase', text:r.phase}, tr);
    [f(r.brut), f(r.net), f(r.cot), f(r.pb), f(r.pn), f(r.rente), r.capital == null ? '—' : eurK(r.capital), f(r.courant)].forEach(v => el('td', {text:v}, tr));
  }
  $('table-sub').textContent = `Montants annuels en euros constants 2026 (${deflName()}), et l'équivalent en euros courants pour le salaire ou la pension.`;
}

// 9. Méthode : texte fixe dans index.html, inventaire des données construit depuis data/
const STATUS_PILL = {'officiel':'good', 'estimé':'warn', 'hypothèse':'neutral'};
let methFilter = 'tous';
function sourceLinks(cell, ids) {
  String(ids || '').split(';').map(s => s.trim()).filter(Boolean).forEach((id, i) => {
    if (i) cell.append(' · ');
    const s = D.SOURCES[id]; if (!s) { cell.append(id); return; }
    if (s.url) el('a', {href:s.url, target:'_blank', rel:'noopener', text:s.organisme, title:s.titre}, cell); else el('span', {text:s.organisme, title:s.titre}, cell);
  });
}
const nfx = new Intl.NumberFormat('fr-FR', {maximumFractionDigits:4});
function paramValue(o) {
  const u = o.unite || '', one = v => v === null || v === Infinity ? 'sans plafond'
    : /^part/.test(u) ? nfx.format(+(v * 100).toFixed(4)) + NB + '%' : u === '%' || u.startsWith('% ') ? nfx.format(v) + NB + '%' : u.startsWith('€') ? (Number.isInteger(v) ? nf0.format(v) : nf2.format(v)) + NB + '€' : nfx.format(v);
  if (Array.isArray(o.valeur)) return o.valeur.map(v => Array.isArray(v) ? `${one(v[0])} → ${v.slice(1).map(z => pct(z * 100, 1)).join(' / ')}` : one(v)).join(' ; ');
  return one(o.valeur) + (u && !u.startsWith('€') && !u.startsWith('%') && !/^part/.test(u) ? ' ' + u : u.startsWith('€/') ? u.slice(1) : '');
}
function viewMeth() {
  const ds = D.META.datasets, n = {officiel:0, 'estimé':0, 'hypothèse':0};
  ds.forEach(d => { n[d.statut] = (n[d.statut] || 0) + 1; });
  html($('meth-count'), `${ds.length} jeux de données dans le dossier <code>data/</code> : <b>${n.officiel}</b> officiels, <b>${n['estimé']}</b> estimés, <b>${n['hypothèse']}</b> hypothèses du simulateur. Sources consultées le ${D.META.consulte.split('-').reverse().join('/')}.`);
  const fl = $('meth-filter');
  if (!fl.childElementCount) [['tous', 'Tous'], ['officiel', 'Officiels'], ['estimé', 'Estimés'], ['hypothèse', 'Hypothèses']].forEach(([v, t]) => {
    const b = el('button', {type:'button', class:'chip', text:t, 'data-v':v}, fl); b.addEventListener('click', () => { methFilter = v; viewMeth(); });
  });
  [...fl.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === methFilter)));
  const keep = d => methFilter === 'tous' || d.statut === methFilter;
  const tbl = $('meth-data'); tbl.replaceChildren();
  const trh = el('tr', {}, el('thead', {}, tbl)); ['Donnée', 'Période', 'Statut', 'Sources'].forEach(h => el('th', {text:h}, trh));
  const tb = el('tbody', {}, tbl);
  for (const d of ds.filter(keep)) {
    const tr = el('tr', {}, tb), c0 = el('td', {style:'white-space:normal;min-width:240px'}, tr);
    el('div', {text:d.titre}, c0); el('small', {class:'hint', text:(d.note ? d.note + ' · ' : '') + d.fichier}, c0);
    el('td', {text:d.periode ? `${d.periode[0]}–${d.periode[1]}` : '—'}, tr);
    el('span', {class:'pill ' + STATUS_PILL[d.statut], text:d.statut}, el('td', {}, tr));
    sourceLinks(el('td', {style:'white-space:normal'}, tr), d.source);
  }
  const pt = $('meth-params'); pt.replaceChildren();
  const ph = el('tr', {}, el('thead', {}, pt)); ['Paramètre', 'Valeur', 'Statut', 'Source'].forEach(h => el('th', {text:h}, ph));
  const pb = el('tbody', {}, pt);
  for (const o of Object.values(D.META.parametres).filter(keep)) {
    const tr = el('tr', {}, pb); el('td', {text:o.titre, style:'white-space:normal;min-width:220px'}, tr);
    el('td', {text:paramValue(o), style:'white-space:normal'}, tr);
    el('span', {class:'pill ' + STATUS_PILL[o.statut], text:o.statut}, el('td', {}, tr));
    sourceLinks(el('td', {style:'white-space:normal'}, tr), o.source);
  }
}

/* ---------- démarrage ---------- */
function setDefl(id) {
  state.defl = id;
  document.querySelectorAll('#seg-defl button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.d === id)));
  syncDeflNote(); schedule();
}
function syncDeflNote() {
  const E = ECON.defl === state.defl ? ECON : X.econ({pi:state.pi, g:state.g, defl:state.defl});
  const t = {ipc:'hausse moyenne des prix à la consommation (Insee)', logement:'prix à la consommation, achat du logement compris (18 %)', salaire:'montants rapportés au salaire moyen de chaque année'}[state.defl];
  $('defl-note').textContent = `${t[0].toUpperCase() + t.slice(1)} : ${sgnPct(avgRise(E.DPI, 1950, Y0) * 100)} par an depuis 1950.`;
}
function bindStatic() {
  document.querySelectorAll('#seg-defl button').forEach(b => b.addEventListener('click', () => setDefl(b.dataset.d)));
  syncDeflNote();
  $('btn-reset').addEventListener('click', () => { applyProfile(state.profile); refresh(); });
  const setUnit = u => { state.unit = u; $('unit-real').setAttribute('aria-pressed', String(u === 'real')); $('unit-nom').setAttribute('aria-pressed', String(u === 'nom')); renderView(); };
  $('unit-real').addEventListener('click', () => setUnit('real'));
  $('unit-nom').addEventListener('click', () => setUnit('nom'));
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  // deux espaces : « le constat » (les faits) et « la solution » (système mixte, propositions) ; chaque onglet appartient
  // à un espace (data-space, « constat » par défaut), et seuls ceux de l'espace ouvert sont montrés
  const spaceOf = t => t.dataset.space || 'constat', lastTab = {constat:'cycle', solution:'mix'};
  const grps = [...document.querySelectorAll('.tabs .grp')], lastSub = {ctx:'ctx', data:'table'};
  const select = t => { state.tab = t.id.slice(4); const sp = spaceOf(t); lastTab[sp] = state.tab;
    // onglets regroupés (data-group) : montrés dans la seconde rangée quand leur groupe est ouvert
    const g = t.dataset.group || ''; if (g) lastSub[g] = state.tab;
    tabs.forEach(o => { o.setAttribute('aria-selected', String(o === t)); o.tabIndex = o === t ? 0 : -1; o.hidden = spaceOf(o) !== sp || (!!o.dataset.group && o.dataset.group !== g); });
    grps.forEach(b => { b.hidden = sp !== 'constat'; b.setAttribute('aria-pressed', String(b.dataset.group === g)); });
    $('subtabs').hidden = !g;
    ['constat', 'solution'].forEach(k => $('space-' + k).setAttribute('aria-pressed', String(k === sp)));
    document.querySelectorAll('.view').forEach(v => { v.hidden = v.id !== 'view-' + state.tab; }); renderView(); };
  ['constat', 'solution'].forEach(k => $('space-' + k).addEventListener('click', () => select($('tab-' + lastTab[k]))));
  grps.forEach(b => b.addEventListener('click', () => select($('tab-' + lastSub[b.dataset.group]))));
  document.querySelectorAll('#mix-toc a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.dataset.go).scrollIntoView({behavior:'smooth', block:'start'}); }));
  tabs.forEach(t => t.addEventListener('click', () => select(t)));
  // liens vers un autre onglet
  $('prof-to-regles').addEventListener('click', e => { e.preventDefault(); select($('tab-regles')); });
  $('prop4-go').addEventListener('click', () => select($('tab-mix')));
  $('prop62-go').addEventListener('click', () => { mixState.age62 = true; syncMix(); select($('tab-mix')); });
  $('prop62-apply').addEventListener('click', () => { state.propRules = !state.propRules; changed('propRules', true); });
  document.querySelectorAll('.tabs').forEach(nv => nv.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const vis = tabs.filter(t => !t.hidden), i = vis.findIndex(t => t.getAttribute('aria-selected') === 'true'), nx = vis[(i + (e.key === 'ArrowRight' ? 1 : vis.length - 1)) % vis.length]; nx.focus(); select(nx);
  }));
  const setOwner = o => { state.owner = o; $('own-yes').setAttribute('aria-pressed', String(o)); $('own-no').setAttribute('aria-pressed', String(!o)); renderView(); };
  $('own-yes').addEventListener('click', () => setOwner(true));
  $('own-no').addEventListener('click', () => setOwner(false));
  const rent = $('in-rent'); paint(rent);
  rent.addEventListener('input', () => { state.rent = +rent.value; $('out-rent').textContent = eur(state.rent); paint(rent); if (!state.owner) renderView(); });
  [['in-demo-ratio', 'demoRatio'], ['in-demo-rate', 'demoRate'], ['in-demo-target', 'demoTarget']].forEach(([id, k]) => { const r = $(id); r.addEventListener('input', () => { state[k] = +r.value; viewDemo(); }); });
  document.querySelectorAll('#seg-prices button').forEach(b => b.addEventListener('click', () => { priceStart = +b.dataset.y; viewCost(); }));
  $('births-n').addEventListener('click', () => { birthsMode = 'n'; viewDemoCharts(); });
  $('births-icf').addEventListener('click', () => { birthsMode = 'icf'; viewDemoCharts(); });
  const py = $('in-pyr-year'); py.min = PYR_YEARS[0]; py.max = PYR_YEARS[PYR_YEARS.length - 1];
  py.addEventListener('input', () => { stopPyr(); pyrYear = +py.value; viewPyramid(); });
  $('pyr-play').addEventListener('click', togglePyr);
  $('btn-export').addEventListener('click', exportCsv);
  let t = 0; const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(renderView, 80); });
  ['plot-flows', 'plot-stock', 'view-gen', 'view-ctx', 'view-cost', 'view-demo', 'view-mix', 'demo-viz'].forEach(id => ro.observe($(id)));
  const [h, q] = location.hash.slice(1).split('?'), tab = h && $('tab-' + h);
  if (h === 'mix' && q) mixApplyQuery(q);
  if (tab) select(tab);
}
buildInputs();
applyScenario('real');
applyProfile('median');
syncInputs();
update();
bindStatic();
})();

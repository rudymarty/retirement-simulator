/* Lit le dossier data/ (CSV et JSON) et reconstruit l'objet de données du simulateur. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
   Utilisé par le moteur sous Node (tests) et par tools/build.mjs, qui l'écrit dans build/donnees.js
   pour le navigateur (un navigateur ne peut pas lire de fichiers locaux depuis une page ouverte sur le disque). */
'use strict';
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'data');
const STATUTS = ['officiel', 'estimé', 'hypothèse'];

const readJson = rel => JSON.parse(fs.readFileSync(path.join(DIR, rel), 'utf8'));

// « 1970-08-01 » → 1970,583 ; « 2000-12-31 » → 2000,99 (fin d'année) ; « 1974 » → 1974
function decimalDate(s) {
  const m = /^(\d{4})(?:-(\d{2})-(\d{2}))?$/.exec(String(s));
  if (!m) return null;
  if (!m[2]) return +m[1];
  if (m[2] === '12' && m[3] === '31') return +m[1] + 0.99;
  return +m[1] + (+m[2] - 1) / 12;
}
// « 60 ans 4 mois » → 60,333
function ageYears(s) {
  if (typeof s === 'number') return s;
  const m = /^(\d+) ans?(?: (\d+) mois)?$/.exec(s);
  if (!m) throw new Error(`Âge illisible : ${s}`);
  return +m[1] + (m[2] ? +m[2] / 12 : 0);
}

// CSV : lignes « # clé: valeur » (métadonnées), une ligne d'en-tête, puis les valeurs
function readCsv(rel) {
  const meta = {}, rows = []; let cols = null;
  for (const raw of fs.readFileSync(path.join(DIR, rel), 'utf8').split(/\r?\n/)) {
    const line = raw.trim(); if (!line) continue;
    if (line.startsWith('#')) { const m = /^#\s*([^:]+):\s*(.*)$/.exec(line); if (m) meta[m[1].trim()] = m[2].trim(); continue; }
    const cells = line.split(',').map(c => c.trim());
    if (!cols) { cols = cells; continue; }
    rows.push(cells.map((c, i) => i === 0 ? (decimalDate(c) ?? c) : c === '' ? null : Number.isNaN(+c) ? c : +c));
  }
  return {file:rel, meta, cols, rows};
}

function load() {
  const datasets = [];
  const csv = rel => {
    const t = readCsv(rel), xs = t.rows.map(r => r[0]);
    datasets.push({fichier:'data/' + rel, titre:t.meta.titre, unite:t.meta.unite, statut:t.meta.statut, source:t.meta.source,
      consulte:t.meta.consulte, note:t.meta.note || null, periode:xs.every(x => typeof x === 'number') ? [Math.floor(Math.min(...xs)), Math.floor(Math.max(...xs))] : null});
    return t;
  };
  const byYear = t => Object.fromEntries(t.rows.map(r => [r[0], r[1]]));
  const pairs = t => t.rows.map(r => [r[0], r[1]]);
  const numeric = (t, n) => t.rows.map(r => r.slice(0, n));

  const params = readJson('parametres-2026.json');
  const P = {};
  for (const [k, o] of Object.entries(params.parametres)) {
    // dans un barème, un plafond vide (null) signifie « sans limite »
    P[k] = Array.isArray(o.valeur) ? JSON.parse(JSON.stringify(o.valeur), (key, v) => v === null ? Infinity : v) : o.valeur;
  }
  const profils = readJson('hypotheses/profils.json'), scen = readJson('hypotheses/scenarios.json'), budget = readJson('hypotheses/budget.json');
  const regles = readJson('officiel/regles-generations.json');
  const rule = (name, isAge) => { const t = regles.tables[name]; return t.valeurs.map(([x, v]) => [x, isAge ? ageYears(v) : v]); };
  for (const [name, t] of Object.entries(regles.tables)) {
    const xs = t.valeurs.map(v => v[0]);
    datasets.push({fichier:'data/officiel/regles-generations.json#' + name, titre:t.titre, unite:t.unite, statut:t.statut, source:t.source,
      consulte:regles.consulte, note:t.note || null, periode:[Math.max(1930, Math.min(...xs)), Math.max(...xs)]});
  }
  for (const h of [profils, scen, budget]) datasets.push({fichier:'data/hypotheses/', titre:h.titre, unite:h.unite || null, statut:h.statut, source:h.source, consulte:null, note:h.note || null, periode:null});

  const rowsOf = (t, names) => t.rows.map(r => Object.fromEntries(names.map((n, i) => [n, r[i]])));
  const pyr = csv('officiel/pyramide-des-ages.csv'), PYRAMID = {};
  for (const r of pyr.rows) { const y = r[0]; (PYRAMID[y] ||= {champ:r[2]})[r[1]] = r.slice(3); }
  const le = csv('officiel/esperance-vie-60-ans.csv');
  const cot = csv('officiel/cotisations-salariales.csv');

  return {
    Y0:params.annee_reference, YMIN:params.annee_min, YMAX:params.annee_max,
    P,
    INFL:byYear(csv('officiel/inflation.csv')),
    SMIC_H:byYear(csv('officiel/smic-horaire.csv')),
    SMIC_HOURS:pairs(csv('officiel/smic-duree-mensuelle.csv')),
    CNAV:numeric(csv('officiel/cotisations-vieillesse-cnav.csv'), 5),
    SAL_RATES:Object.fromEntries(cot.rows.map(r => [r[0], [r[1], r[2]]])),
    LIVRET_A:byYear(csv('officiel/livret-a.csv')),
    FP_EMPLOYEE:pairs(csv('officiel/retenue-pension-civile.csv')),
    FPE_EMPLOYER:pairs(csv('officiel/contribution-employeur-etat.csv')),
    CNRACL_EMPLOYER:pairs(csv('officiel/contribution-employeur-cnracl.csv')),
    PRICES:rowsOf(csv('officiel/prix-par-poste.csv'), ['annee', 'ensemble', 'alimentation', 'energie', 'loyers', 'services', 'sante', 'carburants', 'logements', 'statut']),
    PREENGAGED:pairs(csv('officiel/depenses-pre-engagees.csv')),
    BIRTHS:numeric(csv('officiel/naissances-fecondite.csv'), 3),
    COHORT_FERTILITY:csv('officiel/descendance-finale.csv').rows,
    POP_GROUPS:numeric(csv('officiel/population-grands-groupes.csv'), 5),
    PYRAMID,
    EMP_AGE:csv('officiel/emploi-par-age.csv').rows.map(r => [r[0], r[1]]),
    WAGE_AGE:csv('officiel/salaires-par-age.csv').rows.map(r => [r[0], r[1]]),
    LIFE_EXP_60_HF:numeric(le, 3),
    LIFE_EXP_CSP:numeric(csv('officiel/esperance-vie-categorie.csv'), 3),
    WAGE_DIST:pairs(csv('officiel/salaires-distribution.csv')),
    CAREER_START:pairs(csv('officiel/age-debut-carriere.csv')),
    WEALTH_AGE:numeric(csv('officiel/patrimoine-par-age.csv'), 4),
    WEALTH_BANDS:numeric(csv('officiel/patrimoine-tranches-age.csv'), 4),
    WEALTH_ADULT:pairs(csv('estimations/patrimoine-moyen-adulte.csv')),
    LIFE_EXP_60:le.rows.map(r => [r[0], (r[1] + r[2]) / 2]).concat([[2070, scen.esperance_vie_60_2070.valeur]]),
    NET_GROWTH:pairs(csv('estimations/croissance-salaire-net.csv')),
    BRUT_EXTRA_GROWTH:pairs(csv('estimations/croissance-brut-supplementaire.csv')),
    COMPL_T1:numeric(csv('estimations/complementaire-sous-plafond.csv'), 3),
    COMPL_T2:numeric(csv('estimations/complementaire-au-dessus-plafond.csv'), 3),
    APPEL:pairs(csv('estimations/taux-appel-complementaire.csv')),
    AA_REND:pairs(csv('estimations/rendement-point-complementaire.csv')),
    SNCF_EMPLOYEE:pairs(csv('estimations/retenue-sncf.csv')),
    MORTGAGE:byYear(csv('estimations/credit-immobilier.csv')),
    FRIGGIT:pairs(csv('estimations/prix-logement-revenu.csv')),
    RATIO_DEMO:pairs(csv('estimations/cotisants-par-retraite.csv')),
    RETIREE_LIVING_STD:pairs(csv('estimations/niveau-vie-retraites.csv')),
    COMPL_EMPLOYEE_SHARE_T1:P.COMPL_EMPLOYEE_SHARE_T1,
    COMPL_EMPLOYEE_SHARE_T2:P.COMPL_EMPLOYEE_SHARE_T2,
    YEARS_OF_INCOME_AT_1:P.YEARS_OF_INCOME_AT_1,
    LEGAL_AGE:rule('age_legal', true),
    Q_REQUIRED:rule('trimestres_requis'),
    BEST_YEARS:rule('meilleures_annees'),
    ANNUL_AGE:rule('age_annulation_decote', true),
    DECOTE:rule('decote_par_trimestre'),
    FP_Q_BEFORE_1949:rule('fp_trimestres_avant_1949'),
    FP_DECOTE_BY_YEAR:rule('fp_decote_par_annee'),
    SNCF_LEGAL_AGE:rule('sncf_age_legal', true),
    SNCF_DECOTE_BY_YEAR:rule('sncf_decote_par_annee'),
    SCENARIOS:scen.scenarios,
    PLACEMENTS:scen.placements,
    REGIMES:profils.regimes,
    PROFILES:profils.profils,
    SITUATIONS:profils.situations,
    BUDGET:budget.postes,
    META:{datasets, parametres:params.parametres, consulte:params.consulte},
    SOURCES:readJson('sources.json'),
  };
}

module.exports = load;
module.exports.STATUTS = STATUTS;
module.exports.readCsv = readCsv;
module.exports.DIR = DIR;

// Tests de cohérence du dossier data/ : npm test. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const load = require('../tools/load-data.cjs');
const {STATUTS, readCsv, DIR} = load;
const D = load();
const SOURCES = D.SOURCES;
const csvFiles = ['officiel', 'estimations'].flatMap(dir => readdirSync(join(DIR, dir)).filter(f => f.endsWith('.csv')).map(f => `${dir}/${f}`));
const sourceIds = s => String(s || '').split(';').map(x => x.trim()).filter(Boolean);

test('chaque CSV décrit son contenu : titre, unité, statut, source connue, date de consultation', () => {
  assert.ok(csvFiles.length >= 20);
  for (const f of csvFiles) {
    const {meta} = readCsv(f);
    for (const k of ['titre', 'unite', 'statut', 'source', 'consulte']) assert.ok(meta[k], `${f} : « ${k} » manquant`);
    assert.ok(STATUTS.includes(meta.statut), `${f} : statut « ${meta.statut} »`);
    for (const id of sourceIds(meta.source)) assert.ok(SOURCES[id], `${f} : source inconnue « ${id} »`);
    assert.match(meta.consulte, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test('le dossier officiel ne contient que des données officielles, sauf lignes marquées « estimé »', () => {
  for (const f of csvFiles.filter(f => f.startsWith('officiel/'))) assert.equal(readCsv(f).meta.statut, 'officiel', f);
  for (const f of csvFiles.filter(f => f.startsWith('estimations/'))) assert.equal(readCsv(f).meta.statut, 'estimé', f);
});

test('les séries annuelles n’ont pas d’année manquante', () => {
  const full = (obj, a, b, name) => { for (let y = a; y <= b; y++) assert.ok(obj[y] != null, `${name} : ${y} manquant`); };
  full(D.INFL, 1950, D.Y0, 'inflation');
  full(D.SMIC_H, 1950, D.Y0, 'SMIC');
  full(D.LIVRET_A, 1950, D.Y0, 'Livret A');
  full(D.MORTGAGE, 1965, D.Y0, 'crédit immobilier');
});

test('les tables par date ou par génération sont triées', () => {
  const tables = ['SMIC_HOURS', 'CNAV', 'FP_EMPLOYEE', 'FPE_EMPLOYER', 'CNRACL_EMPLOYER', 'NET_GROWTH', 'BRUT_EXTRA_GROWTH', 'COMPL_T1', 'COMPL_T2', 'APPEL', 'AA_REND',
    'SNCF_EMPLOYEE', 'FRIGGIT', 'RATIO_DEMO', 'LIFE_EXP_60', 'RETIREE_LIVING_STD', 'LEGAL_AGE', 'Q_REQUIRED', 'BEST_YEARS', 'ANNUL_AGE', 'DECOTE',
    'FP_Q_BEFORE_1949', 'FP_DECOTE_BY_YEAR', 'SNCF_LEGAL_AGE', 'SNCF_DECOTE_BY_YEAR'];
  for (const t of tables) D[t].forEach((r, i) => { if (i) assert.ok(r[0] > D[t][i - 1][0], `${t} : ligne ${i} non triée`); });
});

test('paramètres 2026 : statut et source renseignés, valeurs publiées', () => {
  for (const [k, o] of Object.entries(D.META.parametres)) {
    assert.ok(STATUTS.includes(o.statut), k);
    for (const id of sourceIds(o.source)) assert.ok(SOURCES[id], `${k} : source inconnue « ${id} »`);
  }
  assert.equal(D.P.PASS, 48060);
  assert.equal(D.P.SMIC_BRUT_M, 1897.35);                       // 1er décembre 2026, 12,51 € × 151,67 h
  assert.ok(Math.abs(D.P.SMIC_BRUT_M - 12.51 * 151.67) < 0.1);   // taux horaire arrondi au centime
  assert.ok(Math.abs(D.P.AA_REND - 1.4587 / 20.1877 * 100) < 0.001);  // point Agirc-Arrco au 1er novembre 2026
  assert.ok(Math.abs(D.P.CNBF_REND - 1.0262 / 12.5229 * 100) < 0.01);
  assert.equal(D.P.IR_BRACKETS.at(-1)[0], Infinity);
});

test('toutes les sources sont citées, et chaque lien est une adresse https', () => {
  const used = new Set();
  for (const d of D.META.datasets) sourceIds(d.source).forEach(id => used.add(id));
  for (const o of Object.values(D.META.parametres)) sourceIds(o.source).forEach(id => used.add(id));
  for (const [id, s] of Object.entries(SOURCES)) {
    assert.ok(used.has(id), `source jamais citée : ${id}`);
    if (s.url) assert.match(s.url, /^https:\/\//, id);
  }
});

test('les profils pointent vers des régimes existants', () => {
  for (const p of D.PROFILES) assert.ok(D.REGIMES[p.regime], p.id);
  assert.equal(JSON.parse(readFileSync(join(DIR, 'hypotheses/profils.json'), 'utf8')).statut, 'hypothèse');
});

test('pyramide des âges : chaque année de 1960 à 2025, 101 âges par sexe, totaux cohérents avec l’Insee', () => {
  const years = Object.keys(D.PYRAMID).map(Number).sort((a, b) => a - b);
  assert.equal(years[0], 1960);
  for (let y = 1960; y <= years.at(-1); y++) {
    const p = D.PYRAMID[y]; assert.ok(p && p.H.length === 101 && p.F.length === 101, String(y));
    if (y > 1990) continue; // avant 1991, même champ que les grands groupes Insee (France métropolitaine)
    const tot = [...p.H, ...p.F].reduce((a, b) => a + b, 0), g = D.POP_GROUPS.find(r => r[0] === y);
    const ins = g[1] + g[2] + g[3] + g[4];
    assert.ok(Math.abs(tot / ins - 1) < 0.01, `${y} : ${tot} contre ${ins}`);
  }
});

test('démographie : naissances et fécondité de 1946 à 2025, descendance des générations 1900 à 1985', () => {
  const b = Object.fromEntries(D.BIRTHS.map(r => [r[0], r]));
  for (let y = 1946; y <= 2025; y++) assert.ok(b[y] && b[y][1] > 400000 && b[y][2] > 1 && b[y][2] < 3.5, String(y));
  const c = Object.fromEntries(D.COHORT_FERTILITY.map(r => [r[0], r[1]]));
  for (let g = 1900; g <= 1985; g++) assert.ok(c[g] > 1.5 && c[g] < 3, String(g));
  assert.ok(c[1930] > 2.6 && c[1950] < 2.2);                    // les mères des boomers, puis les boomers
});

test('prix par poste : indices depuis 1950 (loyers 1957, logements 1970), base 100 en 2025, cohérents avec l’inflation', () => {
  const r25 = D.PRICES.find(r => r.annee === 2025);
  for (const k of ['ensemble', 'alimentation', 'energie', 'loyers', 'services', 'sante', 'carburants', 'logements']) assert.equal(r25[k], 100, k);
  assert.equal(D.PRICES[0].annee, 1950);
  assert.ok(D.PRICES.every(r => r.ensemble > 0 && r.alimentation > 0 && r.energie > 0 && r.services > 0));
  assert.ok(D.PRICES.filter(r => r.annee >= 1957).every(r => r.loyers > 0) && D.PRICES.filter(r => r.annee >= 1970).every(r => r.logements > 0));
  for (const r of D.PRICES.filter(r => r.annee > 1950 && r.statut === 'officiel')) {
    const prev = D.PRICES.find(q => q.annee === r.annee - 1);
    assert.ok(Math.abs((r.ensemble / prev.ensemble - 1) * 100 - D.INFL[r.annee]) < 0.05, String(r.annee));
  }
});

test('prélèvements salariaux : CSG-CRDS 9,53 % du brut depuis 2018, cotisations salariales 11,31 % en 2026', () => {
  assert.ok(Math.abs(D.SAL_RATES[2026][0] - 11.31) < 0.001 && Math.abs(D.SAL_RATES[2026][1] - 9.53) < 0.01);
  assert.equal(D.SAL_RATES[1990][1], 0);
});

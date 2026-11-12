// Tests de cohérence du dossier data/ : npm test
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
  assert.equal(D.P.SMIC_BRUT_M, 1867.02);
  assert.ok(Math.abs(D.P.AA_REND - 1.4386 / 20.1877 * 100) < 0.001);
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

// Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
// Télécharge les séries officielles (Insee, Eurostat) et régénère les CSV de data/officiel/.
//   npm run fetch-data
// Demande une connexion internet. Les valeurs annoncées mais pas encore publiées viennent de
// data/annonces.json ; elles sont marquées « estimé » dans les CSV. Relire le « git diff » avant de committer.
import {readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(root, 'data');
const today = new Date().toISOString().slice(0, 10);
const annonces = JSON.parse(readFileSync(join(DATA, 'annonces.json'), 'utf8'));
const Y0 = JSON.parse(readFileSync(join(DATA, 'parametres-2026.json'), 'utf8')).annee_reference;

/* ---------- accès aux API ---------- */
async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, {headers:{'User-Agent':'simulateur-retraite (script de mise à jour)'}});
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.text();
    } catch (e) {
      if (i >= tries) throw new Error(`${url} : ${e.message}`);
      await new Promise(res => setTimeout(res, 1500 * i));
    }
  }
}
// Banque de données macroéconomiques de l'Insee : plusieurs séries en un appel
async function insee(ids) {
  const xml = await get(`https://api.insee.fr/series/BDM/V1/data/SERIES_BDM/${ids.join('+')}`);
  const out = {};
  for (const m of xml.matchAll(/<Series ([^>]*)>(.*?)<\/Series>/gs)) {
    const id = /IDBANK="([^"]+)"/.exec(m[1])[1];
    const obs = [...m[2].matchAll(/TIME_PERIOD="([^"]+)" OBS_VALUE="([^"]*)"/g)]
      .map(o => [o[1], +o[2]]).filter(o => Number.isFinite(o[1])).sort((a, b) => a[0] < b[0] ? -1 : 1);
    out[id] = obs;
  }
  for (const id of ids) if (!out[id]?.length) throw new Error(`Série Insee ${id} vide ou absente`);
  return out;
}
// Eurostat, format JSON-stat 2.0 : valeur d'une case par coordonnées
async function eurostat(dataset, query) {
  const d = JSON.parse(await get(`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${dataset}?${query}`));
  const idx = Object.fromEntries(d.id.map(k => [k, d.dimension[k].category.index]));
  return {
    times: Object.keys(idx.time).sort(),
    value(coords) {
      let i = 0;
      d.id.forEach((k, n) => { i = i * d.size[n] + (coords[k] !== undefined ? idx[k][coords[k]] : 0); });
      return d.value[String(i)];
    },
  };
}

/* ---------- outils ---------- */
const byPeriod = obs => Object.fromEntries(obs);
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const round = (v, d) => +(+v).toFixed(d);
// moyenne annuelle d'une série mensuelle ou trimestrielle : {année: [moyenne, nombre de périodes]}
function annualMean(obs) {
  const acc = {};
  for (const [p, v] of obs) { const y = p.slice(0, 4); (acc[y] ||= []).push(v); }
  return Object.fromEntries(Object.entries(acc).map(([y, a]) => [y, [a.reduce((s, x) => s + x, 0) / a.length, a.length]]));
}
function csv(rel, meta, cols, rows) {
  const head = Object.entries({...meta, consulte:today}).filter(([, v]) => v != null && v !== '').map(([k, v]) => `# ${k}: ${v}`).join('\n');
  writeFileSync(join(DATA, rel), head + '\n' + cols.join(',') + '\n' + rows.map(r => r.join(',')).join('\n') + '\n');
  console.log(`${rel} : ${rows.length} lignes`);
}

/* ---------- 1. prix à la consommation ---------- */
async function prix() {
  const s = await insee(['000008965', '000441692', '011814639', '011814632',
    '011814669', '011814260', '011815635', '011814288', '011816283', '011816630',
    '011814630', '011814667', '011813864', '011815633', '011813906', '011816281', '011816628']);
  const b80 = byPeriod(s['000008965']), b90 = byPeriod(s['000441692']), b25 = byPeriod(s['011814639']);
  const rows = [];
  const last25 = Math.max(...Object.keys(b25).map(Number));
  for (let y = 1950; y <= last25; y++) {
    const v = y <= 1992 ? b80[y] / b80[y - 1] : y <= 1996 ? b90[y] / b90[y - 1] : b25[y] / b25[y - 1];
    rows.push([y, round((v - 1) * 100, 2), 'officiel']);
  }
  // année en cours : moyenne des glissements annuels publiés, le dernier prolongé jusqu'en décembre
  const yoy = s['011814632'].filter(([p]) => p.startsWith(String(last25 + 1)));
  let partial = '';
  if (yoy.length) {
    const vals = yoy.map(o => o[1]); while (vals.length < 12) vals.push(vals[vals.length - 1]);
    rows.push([last25 + 1, round(vals.reduce((a, b) => a + b, 0) / 12, 2), 'estimé']);
    partial = `${last25 + 1} : moyenne des glissements annuels de janvier à ${MOIS[+yoy.at(-1)[0].slice(5) - 1]}, le dernier prolongé jusqu’en décembre`;
  }
  csv('officiel/inflation.csv', {titre:'Inflation annuelle moyenne (indice des prix à la consommation)', unite:'% par an', statut:'officiel',
    source:'insee-ipc', note:`Indices annuels de l’Insee chaînés : base 1980 jusqu’en 1992, base 1990 de 1993 à 1996, base 2025 ensuite. ${partial}`},
    ['annee', 'inflation', 'statut'], rows);

  // prix par poste depuis 1950, base 100 en 2025 : bases Insee 1980 (1949-1992), 1990 (1990-1998) et 2025 (depuis 1996) chaînées
  const POSTES = {
    ensemble:     {b80:'000008965', b90:'000441692', b25:'011814639', m:'011814630'},
    alimentation: {b80:'000008967', b90:'000441694', b25:'011814669', m:'011814667'},
    energie:      {b80:'000009509', b90:'000450422', b25:'011814260', m:'011813864'},
    loyers:       {b80:'000009545', b90:'000441845', b25:'011815635', m:'011815633'},
    services:     {b80:'000009541', b90:'000450425', b25:'011814288', m:'011813906'},
    sante:        {b25:'011816283', m:'011816281'},
    carburants:   {b25:'011816630', m:'011816628'},
  };
  const old = await insee([...new Set(Object.values(POSTES).flatMap(p => [p.b80, p.b90]).filter(Boolean))]);
  const all = {...s, ...old};
  const chain = {};
  for (const [k, p] of Object.entries(POSTES)) {
    const b80p = p.b80 ? byPeriod(all[p.b80]) : {}, b90p = p.b90 ? byPeriod(all[p.b90]) : {}, b25p = byPeriod(all[p.b25]);
    const mon = annualMean(all[p.m]);
    // indice annuel publié, sinon moyenne des 12 mois (certains postes n'ont pas d'indice annuel avant 1998)
    const a25 = y => b25p[y] ?? (mon[y]?.[1] === 12 ? mon[y][0] : undefined);
    const I = {[last25]:a25(last25)};
    for (let y = last25; y > 1950; y--) {
      const src = y >= 1997 ? [a25(y - 1), a25(y)] : y >= 1993 ? [b90p[y - 1], b90p[y]] : [b80p[y - 1], b80p[y]];
      if (I[y] == null || src[0] == null || src[1] == null) break;
      I[y - 1] = I[y] * src[0] / src[1];
    }
    if (mon[last25 + 1]) I[last25 + 1] = mon[last25 + 1][0];
    chain[k] = I;
  }
  // prix d'achat des logements : Banque des règlements internationaux (d'après l'Insee et les notaires depuis 1996), depuis 1970
  const bis = (await get('https://stats.bis.org/api/v1/data/WS_SPP/Q.FR.N.628?format=csv&detail=dataonly')).trim().split('\n').slice(1)
    .map(l => l.split(',')).map(c => [c[4], +c[5]]).filter(o => Number.isFinite(o[1]));
  const logt = annualMean(bis), l25 = logt[last25][0];
  const nm = annualMean(all[POSTES.ensemble.m])[last25 + 1]?.[1] || 0, nq = logt[last25 + 1]?.[1] || 0;
  const prow = [];
  for (let y = 1950; y <= last25 + (nm ? 1 : 0); y++) {
    const r = [y];
    for (const k of Object.keys(POSTES)) r.push(chain[k][y] == null ? '' : round(chain[k][y], 3));
    const lg = logt[y]; r.push(lg ? round(lg[0] / l25 * 100, 3) : '');
    r.push(y <= last25 ? 'officiel' : 'estimé');
    prow.push(r);
  }
  csv('officiel/prix-par-poste.csv', {titre:'Prix à la consommation par poste, et prix d’achat des logements', unite:'indice, base 100 en 2025', statut:'officiel',
    source:'insee-ipc; bis-prix-logements',
    note:`Moyennes annuelles. Indices Insee chaînés : base 1980 jusqu’en 1992, base 1990 de 1993 à 1996, base 2025 ensuite ; loyers depuis 1957 ; santé et carburants depuis 1996. Logements : prix des logements résidentiels de la BRI (Insee et notaires depuis 1996), depuis 1970 ; le prix d’achat d’un logement ne fait pas partie de l’indice des prix à la consommation. ${nm ? `${last25 + 1} : moyenne des mois publiés (janvier à ${MOIS[nm - 1]} ; logements : ${nq} premiers trimestres), provisoire.` : ''}`},
    ['annee', ...Object.keys(POSTES), 'logements', 'statut'], prow);
}

/* ---------- 2. SMIC et cotisations salariales ---------- */
// CSG et CRDS à la charge du salarié, en % du salaire brut, d'après les lois successives :
// CSG 1,1 % en février 1991, 2,4 % en juillet 1993, 3,4 % en 1997, 7,5 % en 1998, 9,2 % en 2018 ;
// CRDS 0,5 % depuis février 1996 ; assiette 95 % du brut, 97 % en 2005, 98,25 % en 2012.
function csgCrds(y, m) {
  const t = y + (m - 1) / 12;
  const csg = t < 1991 + 1 / 12 ? 0 : t < 1993.5 ? 1.1 : t < 1997 ? 2.4 : t < 1998 ? 3.4 : t < 2018 ? 7.5 : 9.2;
  const crds = t < 1996 + 1 / 12 ? 0 : 0.5;
  const base = y < 2005 ? 0.95 : y < 2012 ? 0.97 : 0.9825;
  return (csg + crds) * base;
}
async function smicEtCotisations() {
  const s = await insee(['000822484', '000077576']);
  // SMIC horaire : moyenne des 12 mois ; mois manquants de l'année en cours : annonces, sinon dernière valeur
  const months = byPeriod(s['000822484']);
  for (const [p, a] of Object.entries(annonces.smic_horaire_mois || {})) if (months[p] == null) months[p] = a.valeur;
  const rows = [];
  for (const [y, a] of Object.entries(annonces.smic_horaire_annee || {})) rows.push([+y, a.valeur, 'estimé']);
  for (let y = 1951; y <= Y0; y++) {
    let last = null, sum = 0, est = false;
    for (let m = 1; m <= 12; m++) {
      const p = `${y}-${String(m).padStart(2, '0')}`;
      const v = months[p];
      if (v != null) last = v; else est = true;
      if (annonces.smic_horaire_mois?.[p]) est = true;
      sum += last ?? 0;
    }
    rows.push([y, round(sum / 12, 3), est ? 'estimé' : 'officiel']);
  }
  rows.sort((a, b) => a[0] - b[0]);
  const ann = Object.entries(annonces.smic_horaire_mois || {}).map(([p, a]) => `${p} : ${a.valeur} € (${a.note})`).join(' ; ');
  csv('officiel/smic-horaire.csv', {titre:'SMIG (1950-1969) puis SMIC : taux horaire brut, moyenne de l’année', unite:'€ courants par heure', statut:'officiel',
    source:'insee-smic; smic-historique; smic-2026-12', note:`Moyenne des 12 mois de la série mensuelle Insee (francs convertis en euros par l’Insee). ${ann}`},
    ['annee', 'smic_horaire', 'statut'], rows);

  // cotisations salariales d'un non-cadre sous le plafond (hors CSG-CRDS) et CSG-CRDS, moyennes de l'année
  const cot = s['000077576'], crow = [];
  const byY = annualMean(cot);
  for (let y = 1950; y <= Y0; y++) {
    let c = 0; for (let m = 1; m <= 12; m++) c += csgCrds(y, m);
    crow.push([y, round(byY[y][0], 3), round(c / 12, 3)]);
  }
  csv('officiel/cotisations-salariales.csv', {titre:'Prélèvements sur le salaire brut d’un salarié non cadre, sous le plafond', unite:'% du salaire brut, moyenne de l’année', statut:'officiel',
    source:'insee-cotisations; csg-crds-lois', note:'Cotisations sociales salariales (maladie, vieillesse, chômage, retraite complémentaire…) hors CSG et CRDS : série Insee. CSG et CRDS : taux et assiettes fixés par la loi depuis 1991.'},
    ['annee', 'cotisations_hors_csg', 'csg_crds'], crow);
}

/* ---------- 3. démographie ---------- */
async function demographie() {
  const s = await insee(['000067677', '001686825', '001686950', '001686955', '001686809', '001686810', '001686811', '001686812']);
  const nais = byPeriod(s['000067677']), icf = byPeriod(s['001686825']);
  const rows = Object.keys(nais).filter(y => +y >= 1901).map(y => [y, nais[y], icf[y] != null ? round(icf[y] / 100, 2) : '']);
  csv('officiel/naissances-fecondite.csv', {titre:'Naissances vivantes et nombre moyen d’enfants par femme (indicateur conjoncturel de fécondité)', unite:'naissances par an ; enfants par femme', statut:'officiel',
    source:'insee-naissances; insee-fecondite', note:'France métropolitaine. L’indicateur conjoncturel donne le nombre d’enfants qu’aurait une femme qui connaîtrait toute sa vie la fécondité de l’année.'},
    ['annee', 'naissances', 'enfants_par_femme'], rows);

  const h = byPeriod(s['001686950']), f = byPeriod(s['001686955']);
  csv('officiel/esperance-vie-60-ans.csv', {titre:'Espérance de vie à 60 ans', unite:'années', statut:'officiel', source:'insee-esperance-vie', note:'France métropolitaine'},
    ['annee', 'hommes', 'femmes'], Object.keys(h).map(y => [y, h[y], f[y]]));

  const m20 = byPeriod(s['001686809']), a20 = byPeriod(s['001686810']), p60 = byPeriod(s['001686811']), p75 = byPeriod(s['001686812']);
  csv('officiel/population-grands-groupes.csv', {titre:'Population au 1er janvier par grand groupe d’âges', unite:'personnes', statut:'officiel', source:'insee-population', note:'France métropolitaine'},
    ['annee', 'moins_de_20_ans', 'de_20_a_59_ans', 'de_60_a_74_ans', 'de_75_ans_et_plus'],
    Object.keys(a20).map(y => [y, m20[y], a20[y], p60[y] - p75[y], p75[y]]));

  // pyramide : France métropolitaine jusqu'en 1990, France entière ensuite (Eurostat, d'après l'Insee)
  const ages = ['Y_LT1', ...Array.from({length:99}, (_, i) => 'Y' + (i + 1)), 'Y_OPEN'];
  const fx = await eurostat('demo_pjan', 'geo=FX&sex=M&sex=F&unit=NR'), fr = await eurostat('demo_pjan', 'geo=FR&sex=M&sex=F&unit=NR');
  const prow = [];
  for (const t of fr.times) {
    const src = +t <= 1990 ? fx : fr, champ = +t <= 1990 ? 'metropole' : 'france';
    for (const sex of ['M', 'F']) {
      const vals = ages.map(a => src.value({age:a, sex, time:t}));
      if (vals.slice(0, 90).some(v => v == null)) continue;
      prow.push([t, sex === 'M' ? 'H' : 'F', champ, ...vals.map(v => v ?? 0)]);
    }
  }
  csv('officiel/pyramide-des-ages.csv', {titre:'Population au 1er janvier par sexe et âge', unite:'personnes', statut:'officiel', source:'eurostat-demo-pjan',
    note:'Âge révolu au 1er janvier, de 0 à 99 ans, puis 100 ans ou plus (colonne a100). Champ : France métropolitaine jusqu’en 1990, France entière ensuite. Pas de série par âge détaillé avant 1960.'},
    ['annee', 'sexe', 'champ', ...Array.from({length:101}, (_, i) => 'a' + i)], prow);
}

/* ---------- 4. activité et salaires selon l'âge (Eurostat) ---------- */
async function ages() {
  // taux d'emploi par tranche de 5 ans, dernière année publiée (enquête Emploi)
  const e = await eurostat('lfsa_ergan', 'geo=FR&sex=T&citizen=TOTAL&unit=PC');
  const last = [...e.times].reverse().find(t => e.value({age:'Y25-29', sex:'T', citizen:'TOTAL', unit:'PC', time:t}) != null);
  const groups = ['Y20-24', 'Y25-29', 'Y30-34', 'Y35-39', 'Y40-44', 'Y45-49', 'Y50-54', 'Y55-59', 'Y60-64'];
  csv('officiel/emploi-par-age.csv', {titre:'Taux d’emploi selon l’âge', unite:'% de la population de chaque âge', statut:'officiel', source:'eurostat-emploi', note:`France, ${last}, enquête Emploi (Eurostat lfsa_ergan)`},
    ['tranche', 'taux_emploi'], groups.map(g => [g.slice(1), e.value({age:g, sex:'T', citizen:'TOTAL', unit:'PC', time:last})]));
  // salaire brut annuel moyen par tranche d'âge, enquête européenne sur la structure des salaires (entreprises de 10 salariés et plus)
  const w = await eurostat('earn_ses22_28', 'geo=FR&sex=T&indic_se=ERN&isco08=TOTAL&sizeclas=GE10&unit=EUR');
  const t = w.times[w.times.length - 1], g2 = [['Y_LT30', 'moins de 30'], ['Y30-49', '30-49'], ['Y_GE50', '50 et plus'], ['TOTAL', 'ensemble']];
  csv('officiel/salaires-par-age.csv', {titre:'Salaire brut annuel moyen selon l’âge', unite:'€ par an', statut:'officiel', source:'eurostat-salaires-age', note:`France, ${t}, enquête sur la structure des salaires (entreprises de 10 salariés et plus)`},
    ['tranche', 'salaire_brut'], g2.map(([k, l]) => [l, w.value({age:k, sex:'T', indic_se:'ERN', isco08:'TOTAL', sizeclas:'GE10', unit:'EUR', time:t})]));
}

await prix();
await smicEtCotisations();
await demographie();
await ages();
console.log('Terminé. Lancez « npm test » puis relisez « git diff data/ ».');

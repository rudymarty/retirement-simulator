// Tests du moteur de calcul : npm test. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const X = require('../src/engine.js');
const D = X.DATA;
const E = X.econ(D.SCENARIOS.real);
const base = {situation:'pre15', customBirth:1985, indexW:false, under:0, primesInBase:false, realEmployer:false, couple:true, survive:6,
  pi:1.8, g:0.7, r:3, fees:0.6, vol:9, rd:1, mix:0, incEmp:true, taxMode:'bareme', parts:1, taxA:5, taxR:4, csgMode:'auto'};
const run = (id, over = {}) => X.simulate(X.prepare(X.profileParams(X.profileById(id), Object.assign({}, base, over)), E), E, {mc:true});

test('taux de cotisation 2026 du privé sous le plafond : 11,31 % salarié, 16,67 % employeur', () => {
  assert.ok(Math.abs(X.employeeT1(2026) - 11.31) < 0.01);
  assert.ok(Math.abs(X.employerT1(2026) - 16.67) < 0.01);
});

test('indice des prix : 1 € de 1950 vaut environ 21 € de 2026 (convertisseur Insee)', () => {
  const v = 1 / E.P(1950);
  assert.ok(v > 19 && v < 23, String(v));
});

test('SMIC net 2026 retrouvé à partir du brut', () => {
  const S = X.prepare(X.profileParams(X.profileById('median'), base), E);
  const c = X.yearCalc(S, D.P.SMIC_BRUT_M * 12, 2026, E, 6);
  assert.ok(Math.abs(c.net / 12 - D.P.SMIC_NET_M) < 5, String(c.net / 12));
});

test('règles par génération', () => {
  assert.deepEqual([X.rulesFor(1950, 'prive').legal, X.rulesFor(1950, 'prive').q, X.rulesFor(1950, 'prive').best], [60, 162, 25]);
  assert.equal(X.rulesFor(1964, 'prive').q, 170); // suspension de la réforme (LFSS 2026)
  assert.equal(X.rulesFor(1980, 'prive').legal, 64);
  assert.equal(X.rulesFor(1980, 'fpe').best, 0);   // fonction publique : dernier traitement
});

test('le rendement de la répartition baisse entre les retraités de 2011 et ceux de 2041', () => {
  const old = run('median', {situation:'retired15'}), now = run('median');
  assert.ok(old.irrRep > now.irrRep);
  assert.ok(now.irrRep > 0 && now.irrRep < 0.03);
});

test('compter le taux employeur réel de l’État fait chuter le rendement d’un professeur', () => {
  assert.ok(run('prof', {realEmployer:true}).irrRep < run('prof').irrRep - 0.02);
});

test('minimum agricole appliqué au profil agriculteur', () => {
  const s = run('agri');
  assert.ok(s.floorOn);
});

test('le capital médian du Monte-Carlo reste proche du calcul déterministe', () => {
  const s = run('inge');
  assert.ok(s.KL[0] < s.K && s.K < s.KL[2]);
  assert.ok(Math.abs(s.KL[1] / s.K - 1) < 0.1);
});

test('les colonnes mensuelles recomposent le salaire super-brut', () => {
  const s = run('median'), rows = X.monthlyRows(s), w = s.work[10], r = rows[10];
  const total = r.seg.net + r.seg.tax + r.seg.cs + r.seg.cp + r.seg.cc;
  assert.ok(Math.abs(total - (w.B + w.c.retPat + w.c.othPat) / 12) < 0.01);
});

test('indice des euros constants : « prix + logement » et « salaire » corrigent plus que l’IPC', () => {
  const Ei = X.econ(Object.assign({}, D.SCENARIOS.real, {defl:'ipc'})), El = X.econ(Object.assign({}, D.SCENARIOS.real, {defl:'logement'})), Es = X.econ(Object.assign({}, D.SCENARIOS.real, {defl:'salaire'}));
  assert.equal(Ei.k(1975), 1);
  assert.ok(El.k(1975) > 1.05 && Es.k(1975) > El.k(1975));      // un euro de 1975 vaut plus en euros 2026
  assert.ok(Math.abs(El.k(2026) - 1) < 1e-9 && Math.abs(Es.k(2026) - 1) < 1e-9);
  const sim = E2 => X.simulate(X.prepare(X.profileParams(X.profileById('median'), Object.assign({}, base, {situation:'retired15'})), E2), E2, {});
  const a = sim(Ei), b = sim(El), c = sim(Es);
  assert.ok(b.irrRep < a.irrRep && c.irrRep < b.irrRep);        // le rendement réel baisse quand l'indice monte plus vite
  assert.ok(Math.abs(a.irrNom - b.irrNom) < 1e-9);               // le rendement en euros courants ne dépend pas de l'indice
});

test('retour à 62 ans : âge légal et trimestres par pas de deux ans, toute la carrière au régime général, coût dans le modèle', () => {
  const prop = {from:2029, tauxPrive:56};
  const r = b => X.rulesFor(b, 'prive', prop), now = b => X.rulesFor(b, 'prive');
  assert.deepEqual([r(1965).legal, r(1965).q], [now(1965).legal, now(1965).q]);         // déjà parti ou presque : rien ne change
  assert.deepEqual([r(1968).legal, r(1968).q], [63, 168]);                              // départ en 2031 : 63 ans, 168 trimestres
  assert.deepEqual([r(1977).legal, r(1977).q, r(1977).best, r(1977).taux], [62, 164, 43, 56]);
  assert.equal(X.rulesFor(1977, 'fpe', prop).best, 0);                                  // la fonction publique garde son calcul
  assert.ok(r(1977).legal <= now(1977).legal && r(1990).q <= now(1990).q);
  const o = {g:0.007, pi:0.018, demo2070:1.2, start:2027, target:2052, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0], r:0.015, rd:0.015,
    rDebt:0.015, gel:2, gelAge:70, gelExempt:0.2, gelCap:0.04, cut:0, surcot:0, mode:'dette', service:'preleve', golden:true, levyWage:0.33, levyHerit:0.25,
    heritCap:12, heritYield:0.03, rParents:0.023};
  const y = (m, t) => m.years.find(q => q.t === t), c = (m, R) => m.cohorts.find(q => q.R === R);
  const ref = X.mixTransition(o), a = X.mixTransition({...o, age62From:2029}), sq = X.mixTransition({...o, bands:[0], age62From:2029});
  assert.ok(ref.years.every(q => q.early62 === 0) && y(a, 2028).early62 === 0 && y(a, 2035).ageLegal === 62);
  // le coût baisse à mesure que la part placée grandit ; dans le statu quo, il reste
  assert.ok(y(a, 2035).early62 > 0 && y(a, 2070).early62 / y(a, 2070).gdp < 0.5 * y(a, 2035).early62 / y(a, 2035).gdp);
  assert.ok(y(sq, 2070).early62 / y(sq, 2070).gdp > 2 * y(a, 2070).early62 / y(a, 2070).gdp);
  assert.ok(c(a, 2045).life > c(ref, 2045).life && y(a, 2052).trans > y(ref, 2052).trans);   // deux ans de pension en plus, plus de dette
  // calé sur la Cour des comptes : dans le statu quo, l'âge légal à 62 ans et huit trimestres de moins coûtent environ
  // 18 Md€ en 2035 (10,4 + 2 × 3,9, euros 2024), soit 0,4 à 0,8 % du PIB, et non 2 % (tout le monde parti plus tôt)
  const sh = y(sq, 2035).early62 / y(sq, 2035).gdp * 100, all = X.mixTransition({...o, bands:[0], age62From:2029, age62Share:1});
  assert.ok(D.P.RETOUR_62_PART > 0.2 && D.P.RETOUR_62_PART < 0.4 && sh > 0.4 && sh < 0.8, String(sh));
  assert.ok(Math.abs(y(all, 2035).early62 / y(sq, 2035).early62 - 1 / D.P.RETOUR_62_PART) < 0.05);
});

test('système mixte : le capital de la dette de transition, refinancé ou remboursé', () => {
  const o = {g:0.007, pi:0.018, demo2070:1.2, start:2027, target:2052, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0], r:0.015, rd:0.015,
    rDebt:0.015, gel:2, gelAge:70, gelExempt:0.2, gelCap:0.04, cut:0, surcot:0, mode:'dette', service:'preleve', golden:true, levyWage:0.33, levyHerit:0.25,
    heritCap:12, heritYield:0.03, rParents:0.023};
  const y = (m, t) => m.years.find(r => r.t === t), c = (m, R) => m.cohorts.find(q => q.R === R);
  const ref = X.mixTransition(o), am = X.mixTransition({...o, amortYears:40, amortSrc:'preleve'}), fd = X.mixTransition({...o, amortYears:40, amortSrc:'fonds'});
  // refinancé : rien n'est remboursé, le capital grandit tant que la transition emprunte
  assert.ok(ref.years.every(r => r.amort === 0) && y(ref, 2052).trans > y(ref, 2040).trans);
  // remboursé en 40 ans : l'emprunt de 2027 est remboursé en 2028–2067 ; la dette baisse, le prélèvement monte, le gain baisse
  const first = y(ref, 2027).gapMix - y(ref, 2027).gapSq;
  assert.ok(Math.abs(y(am, 2028).amort - first / 40) < 1e-6);
  assert.ok(y(am, 2052).trans < y(ref, 2052).trans && y(am, 2100).trans < 1 && y(am, 2052).levy > y(ref, 2052).levy);
  assert.ok(c(am, 2070).lifeNet < c(ref, 2070).lifeNet && c(am, 2070).lifeNet > 0);
  // par le fonds des héritages d'abord : son capital paie, puis le prélèvement ; la dette suit le même calendrier
  assert.ok(y(fd, 2028).amortFund > 0 && Math.abs(y(fd, 2052).trans - y(am, 2052).trans) < 1e-6);
});

test('système mixte : statu quo calé sur le COR, double paiement, tranches glissantes et compensation d’équité', () => {
  const o = {g:0.007, pi:0.018, demo2070:1.2, start:2027, target:2052, x0:0.25, x1:0.67, rd:0.01, r:0.024, rDebt:0.012, gel:5, cut:0, surcot:0, mode:'dette', rParents:0.028};
  const y = (m, t) => m.years.find(r => r.t === t), c = (m, R) => m.cohorts.find(q => q.R === R);
  const sq = X.mixTransition({...o, x0:0, x1:0, gel:0});
  assert.ok(Math.abs(y(sq, 2070).gapSq / y(sq, 2070).gdp - 0.024) < 0.002);           // déficit 2070 du COR
  assert.ok(Math.abs(y(sq, 2026).gapSq) < 1);                                          // équilibre en 2026
  const year = X.mixTransition(o), coh = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.33, 0]});
  assert.ok(y(year, 2030).gapMix > y(year, 2030).gapSq + 50);                          // les cotisations placées manquent aux pensions
  assert.ok(y(coh, 2027).x < 0.33 && y(coh, 2027).x > 0.2);                            // jeunes moins nombreux et moins payés : moins d'un tiers
  assert.ok(Math.abs(y(coh, 2056).x - 0.66) < 0.005);                                   // tranches glissantes : tout le monde à 66 %
  assert.ok(c(coh, 2070).life > c(year, 2070).life && c(year, 2070).life > 0.2);       // générations futures gagnantes
  assert.ok(y(coh, 2052).eq > y(coh, 2052).gapMix - y(coh, 2052).gapSq);               // la compensation d'équité dépasse le coût de la transition
  // épargne prêtée à l'État (même taux pour l'épargne, la rente et la dette), sans effort : la dette de transition suit l'épargne
  const st = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.55, 0.44, 0.33, 0.22, 0.11, 0], r:0.015, rd:0.015, rDebt:0.015, gel:0});
  for (const t of [2027, 2030]) assert.ok(Math.abs(y(st, t).debtMix - y(st, t).debtSq - y(st, t).assets) < 0.05 * y(st, t).assets);
  assert.ok(y(st, 2052).assets > y(st, 2052).debtMix - y(st, 2052).debtSq);
  // gel compté à partir du début de la transition : sans effet sur les pensions liquidées après
  const late = X.mixTransition({...o, start:2035, target:2060}), late0 = X.mixTransition({...o, start:2035, target:2060, gel:0});
  assert.ok(Math.abs(y(late, 2030).gapMix - y(late0, 2030).gapMix) < 1e-6 && y(late, 2036).gapMix < y(late0, 2036).gapMix);
  // intérêts payés chaque année : le prélèvement existe, la dette de transition ne porte pas d'intérêts composés, le gain net
  // est inférieur au gain brut ; règle d'or : la dette de transition ne dépasse jamais l'épargne ; gel protégé : effort réduit
  const pr = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0], r:0.015, rd:0.015, rDebt:0.015, gel:2, surcot:0.015, service:'preleve', golden:true});
  assert.ok(y(pr, 2052).levy > 50 && y(pr, 2052).levyPt > 1 && y(pr, 2052).levySqPt > 0);
  assert.ok(pr.years.filter(r => r.t > 2027).every(r => r.trans <= r.assets + 1e-6));
  assert.ok(c(pr, 2070).lifeNet < c(pr, 2070).life && c(pr, 2070).lifeNet > 0.1 && c(pr, 2070).paid > 0);
  // qui paie : moitié salaires, moitié bénéfices ; puis 25 / 25 / 50 avec un plafonnement des héritages qui rapporte 12 Md€ :
  // la part des héritages est bornée par ce produit et le manque retombe sur les salaires et les bénéfices
  const half = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0], r:0.015, rd:0.015, rDebt:0.015, gel:2, surcot:0.015, service:'preleve', golden:true, levyWage:0.5});
  assert.ok(Math.abs(y(half, 2052).levyWagePt - y(pr, 2052).levyPt / 2) < 1e-9 && c(half, 2070).lifeNet > c(pr, 2070).lifeNet);
  const trio = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0], r:0.015, rd:0.015, rDebt:0.015, gel:2, surcot:0.015, service:'preleve', golden:true, levyWage:0.33, levyHerit:0.5, heritCap:12});
  const t52 = y(trio, 2052);   // salaires : exactement 33 % ; héritages : au plus leur produit ; bénéfices : le reste
  assert.ok(Math.abs(t52.levyWage - 0.33 * t52.levy) < 1e-9 && t52.levyHerit <= t52.heritCap + 1e-9 && t52.levyHerit < 0.5 * t52.levy && Math.abs(t52.levyWage + t52.levyProfit + t52.levyHerit - t52.levy) < 1e-6);
  const soft = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.33, 0], gelExempt:0.2, gelCap:0.04}), hard = X.mixTransition({...o, split:'cohort', bands:[0.66, 0.33, 0]});
  assert.ok(y(soft, 2029).gapMix > y(hard, 2029).gapMix);                                  // moins d'effort des retraités : plus à financer
  const eq = X.mixTransition({...o, mode:'equilibre'});
  assert.ok(Math.min(...eq.years.map(r => r.lamMix)) < 0.6 && Math.abs(y(eq, 2040).debtMix) < 1e-6);
});

test('générations : âge au décès (Insee) et début de carrière (Drees) de chaque génération', () => {
  const pp = X.profileParams(X.profileById('median'), base);
  // âge au décès par défaut : l'espérance de vie de l'Insee, 86 ans pour la génération qui a 60 ans en 2026, plus les
  // gains de l'hypothèse basse de l'Insee ; la réversion par défaut : la moitié du taux du régime
  assert.equal(X.deathDefault(X.profileById('median'), 1966), 86);
  assert.ok(pp.death >= 86 && pp.death <= 87, String(pp.death));
  assert.equal(pp.rev, Math.round(D.REGIMES.prive.rev / 2));
  const same = X.forBirth(pp, pp.birth, E), old = X.forBirth(pp, 1950, E), young = X.forBirth(pp, 2000, E);
  assert.equal(same.aD, pp.death); assert.equal(same.a0, pp.start);
  assert.ok(old.death < pp.death - 1.5 && old.death > pp.death - 5, String(old.death));
  assert.ok(young.death > pp.death + 0.3 && young.death < pp.death + 3, String(young.death));
  // les aînés commençaient plus tôt : environ trois ans et demi de moins pour la génération 1950 que pour 1976
  assert.ok(Math.abs(X.careerStart(1950) - 19.05) < 1e-9 && Math.abs(X.careerStart(1990) - 22.65) < 1e-9);
  assert.ok(old.startAge < pp.start - 2.5, String(old.startAge));
  // la répartition rapporte plus à la génération 1950 qu'à la génération 1980
  assert.ok(old.irrRep > X.forBirth(pp, 1980, E).irrRep);
});

test('qui paie : gel à partir de 70 ans, gros salaires au-dessus d’un seuil, fonds des héritages', () => {
  // 3,3 SMIC brut : environ un salarié sur dix, et un peu plus de 10 % de la masse salariale au-dessus du seuil
  const w = X.wageExcess(3.3);
  assert.ok(w.pop > 0.08 && w.pop < 0.12 && w.share > 0.08 && w.share < 0.13, JSON.stringify(w));
  assert.ok(X.wageExcess(2).share > w.share && X.wageExcess(5).share < w.share);
  const sc = D.SCENARIOS.real;
  const o = {g:sc.g / 100, pi:sc.pi / 100, demo2070:sc.demo2070, start:2027, target:2052, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0],
    rd:0.015, r:0.015, rDebt:0.015, gel:2, gelExempt:0.2, gelCap:0.04, cut:0, surcot:0, levyWage:0.33, levyHerit:0.25, heritCap:12, heritYield:0.03,
    richShare:w.share, mode:'dette', service:'preleve', golden:true};
  const all = X.mixTransition({...o, gelAge:0}), from70 = X.mixTransition({...o, gelAge:70}), co = (m, R) => m.cohorts.find(c => c.R === R);
  assert.ok(co(all, 2024).lifeNet < -0.01);                       // 67 ans en 2027 : gelé sans seuil d'âge
  assert.ok(Math.abs(co(from70, 2024).lifeNet) < 0.002);          // épargné à partir de 70 ans
  assert.ok(co(from70, 2015).lifeNet < -0.01);                    // 76 ans : gelé
  const y = t => from70.years.find(r => r.t === t), y52 = y(2052);
  assert.ok(Math.abs(y52.levyRichRate - y52.levyWage / (w.share * y52.levyWage / (y52.levyWagePt / 100)) * 100) < 1e-6);
  // le fonds des héritages part de zéro et grandit ; sa part reste sous 25 % ; les bénéfices paient le reste
  assert.ok(y(2030).heritCap < y(2052).heritCap && y(2052).heritCap < y(2090).heritCap);
  for (const r of from70.years.filter(r => r.t > 2027)) assert.ok(r.levyHerit <= 0.25 * r.levy + 1e-9 && r.levyProfit >= 0.42 * r.levy - 1e-9);
});

test('statu quo financé : le déficit payé chaque année par les héritages et les entreprises, sans dette', () => {
  const sc = D.SCENARIOS.real;
  const o = {g:sc.g / 100, pi:sc.pi / 100, demo2070:sc.demo2070, start:2027, target:2052, split:'cohort', bands:[0], rd:0.015, r:0.015, rDebt:0.015,
    gel:0, cut:0, surcot:0, levyWage:0.33, levyHerit:0.25, heritCap:12, heritYield:0.03, richShare:X.wageExcess(3.3).share, mode:'dette', service:'preleve', golden:true};
  const borrowed = X.mixTransition(o), funded = X.mixTransition({...o, fundSq:true});
  for (const r of funded.years.filter(r => r.t > 2027)) {
    assert.equal(r.debtMix, 0); assert.equal(r.levyWage, 0);
    assert.ok(Math.abs(r.levyHerit + r.levyProfit - Math.max(0, r.gapMix)) < 1e-6 && r.levyHerit <= r.heritCap + 1e-9);
  }
  assert.ok(borrowed.years.find(r => r.t === 2070).debtSq > 30);
  // les pensions ne changent pas : le petit gain vient des intérêts que les actifs ne paient plus
  const c = funded.cohorts.find(k => k.R === 2070);
  assert.ok(Math.abs(c.life) < 1e-9 && c.lifeNet > 0 && c.lifeNet < 0.03, String(c.lifeNet));
});

test('le fonds place les intérêts reçus ; tout reprêté à l’État, le prélèvement paie les intérêts de toute l’épargne', () => {
  const sc = D.SCENARIOS.real;
  const o = {g:sc.g / 100, pi:sc.pi / 100, demo2070:sc.demo2070, start:2027, target:2052, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0],
    rd:0.015, r:0.015, rDebt:0.015, gel:2, gelAge:70, gelExempt:0.2, gelCap:0.04, cut:0, surcot:0, mode:'dette', service:'preleve', golden:true,
    levyWage:0.15, levyHerit:0.25, heritCap:12, heritYield:0.03, richShare:X.wageExcess(3.3).share, age62From:2029};
  const m = X.mixTransition(o), all = X.mixTransition({...o, levyOnAssets:true}), y = (r, t) => r.years.find(v => v.t === t);
  // le portefeuille du fonds est l'écart entre l'épargne et la créance sur l'État : environ un quart du PIB en 2052
  const y52 = y(m, 2052), k = y52.fundOther / y52.gdp * 100;
  assert.ok(Math.abs(k - (y52.assets - y52.trans)) < 1e-6 && k > 20 && k < 35, String(k));
  // tout reprêté à l'État : le prélèvement monte, surtout après 2060 ; le gain du salaire médian change peu
  assert.ok(y(all, 2052).levy > y52.levy && y(all, 2070).levy > 1.25 * y(m, 2070).levy);
  const g = r => r.cohorts.find(c => c.R === 2070).lifeNet;
  assert.ok(Math.abs(g(all) - g(m)) < 0.02 && g(m) > 0.4 && g(m) < 0.55, String(g(m)));
  // à 15 % des intérêts, le taux sur la part des salaires au-dessus du seuil reste sous 15 %
  assert.ok(Math.max(...m.years.map(v => v.levyRichRate || 0)) < 15);
});

test('public et privé : seules les vraies cotisations sont placées, le gain d’un agent public est plus faible', () => {
  const sc = D.SCENARIOS.real, K = D.P.RESSOURCES_RETRAITE_2025[0] / D.P.RESSOURCES_RETRAITE_2025[1];
  const o = {g:sc.g / 100, pi:sc.pi / 100, demo2070:sc.demo2070, start:2027, target:2052, split:'cohort', bands:[0.66, 0.46, 0.29, 0.17, 0.07, 0.02, 0],
    rd:0.015, r:0.015, rDebt:0.015, gel:2, gelAge:70, gelExempt:0.2, gelCap:0.04, cut:0, surcot:0, mode:'dette', service:'preleve', golden:true,
    levyWage:0.15, levyHerit:0.25, heritCap:12, heritYield:0.03, richShare:X.wageExcess(3.3).share};
  o.gel = 0;   // sans gel ni retour à 62 ans, tout ce qui vient de la part placée est proportionnel
  const all = X.mixTransition(o), m = X.mixTransition({...o, contribShare:K, kappaPub:D.P.PART_COTISATIONS_PUBLIC}), y = (r, t) => r.years.find(v => v.t === t), c = r => r.cohorts.find(v => v.R === 2070);
  assert.ok(K > 0.6 && K < 0.72, String(K));
  // sans retour à 62 ans, l'épargne et la dette de transition sont exactement proportionnelles à la part placée
  assert.ok(Math.abs(y(m, 2052).assets / y(all, 2052).assets - K) < 1e-9 && Math.abs(y(m, 2052).trans / y(all, 2052).trans - K) < 1e-6);
  // le salarié du privé garde son gain brut ; l'agent public gagne moins, mais gagne ; la moyenne est entre les deux
  assert.ok(Math.abs(c(m).life - c(all).life) < 1e-9 && c(m).lifePub > 0.1 && c(m).lifePub < 0.6 * c(m).life && c(m).lifeAll > c(m).lifePub && c(m).lifeAll < c(m).life);
  assert.ok(Math.abs((c(m).paygNewPub + c(m).fundNewPub) / c(m).newSq - 1 - D.P.PART_COTISATIONS_PUBLIC * ((c(m).paygNew + c(m).fundNew) / c(m).newSq - 1)) < 1e-9);
});

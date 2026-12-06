/* Moteur de calcul du simulateur de retraite. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
   Fonctions pures : indices économiques, règles par génération, cotisations et droits année par année,
   impôts, simulation d'une vie (répartition, capitalisation, Monte-Carlo, rendement interne).
   Lit les données du dossier data/ : sous Node via tools/load-data.cjs, dans le navigateur via
   dist/donnees.js (généré par npm run build). Ne touche jamais au DOM. */
(function (root) {
'use strict';
const NODE = typeof module !== 'undefined' && module.exports;
const D = NODE ? require('../tools/load-data.cjs')() : root.RETRAITE_DATA;
if (!D) { root.RETRAITE_ENGINE = null; return; } // données non assemblées : l'interface affiche un message
const {Y0, YMIN, YMAX, P} = D;

/* ---------- outils ---------- */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function interp(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
  return pts[pts.length - 1][1];
}
function stepRow(rows, x) { let r = rows[0]; for (const s of rows) { if (s[0] <= x + 1e-9) r = s; else break; } return r; }
const stepVal = (rows, x) => stepRow(rows, x)[1];

/* ---------- économie : prix et salaires, passé réel puis scénario ---------- */
const DEFLATORS = {
  ipc:      {name:'Prix (Insee)', long:'Indice des prix à la consommation de l’Insee'},
  logement: {name:'Prix + logement', long:'Prix à la consommation, achat du logement compris'},
  salaire:  {name:'Salaire moyen', long:'Salaire net moyen : montants rapportés au niveau de vie des actifs'},
};
function econ(sc) {
  const n = YMAX - YMIN + 1, idx = y => clamp(Math.round(y), YMIN, YMAX) - YMIN;
  const G = new Float64Array(n), GN = new Float64Array(n), PI = new Float64Array(n);
  const W = new Float64Array(n), WN = new Float64Array(n), PX = new Float64Array(n);
  for (let y = YMIN; y <= YMAX; y++) {
    const i = y - YMIN, net = stepVal(D.NET_GROWTH, y);
    GN[i] = (y <= Y0 ? net : sc.g) / 100;
    G[i] = (y <= Y0 ? net + stepVal(D.BRUT_EXTRA_GROWTH, y) : sc.g) / 100;
    PI[i] = (y <= Y0 ? D.INFL[y] : sc.pi) / 100;
  }
  const i0 = Y0 - YMIN; W[i0] = WN[i0] = PX[i0] = 1;
  for (let i = i0 + 1; i < n; i++) { W[i] = W[i - 1] * (1 + G[i]); WN[i] = WN[i - 1] * (1 + GN[i]); PX[i] = PX[i - 1] * (1 + PI[i]); }
  for (let i = i0 - 1; i >= 0; i--) { W[i] = W[i + 1] / (1 + G[i + 1]); WN[i] = WN[i + 1] / (1 + GN[i + 1]); PX[i] = PX[i + 1] / (1 + PI[i + 1]); }
  // Indice qui sert à calculer les euros constants (« déflateur »), 2026 = 1 :
  //   ipc       prix à la consommation (Insee)
  //   logement  prix à la consommation, avec l'achat du logement pesant P.POIDS_LOGEMENT_ACHAT (prix BRI depuis 1970 ;
  //             avant 1970 et après la dernière donnée, les logements suivent les revenus, comme de 1965 à 2000)
  //   salaire   salaire net moyen en euros courants : montants rapportés au niveau de vie des actifs de chaque année
  const mode = DEFLATORS[sc.defl] ? sc.defl : 'ipc', DF = new Float64Array(n), DPI = new Float64Array(n);
  const house = {}; for (const r of D.PRICES) if (r.logements) house[r.annee] = r.logements;
  const wHouse = P.POIDS_LOGEMENT_ACHAT;
  for (let i = 1; i < n; i++) {
    const y = YMIN + i, nomWage = (1 + GN[i]) * (1 + PI[i]) - 1;
    const h = house[y] && house[y - 1] ? house[y] / house[y - 1] - 1 : nomWage;
    DPI[i] = mode === 'salaire' ? nomWage : mode === 'logement' ? (1 - wHouse) * PI[i] + wHouse * h : PI[i];
  }
  DPI[0] = PI[0]; DF[i0] = 1;
  for (let i = i0 + 1; i < n; i++) DF[i] = DF[i - 1] * (1 + DPI[i]);
  for (let i = i0 - 1; i >= 0; i--) DF[i] = DF[i + 1] / (1 + DPI[i + 1]);
  const E = {
    sc, defl:mode,
    D: y => DF[idx(y)],     // indice choisi pour les euros constants, 2026 = 1
    DPI: y => DPI[idx(y)],  // sa hausse annuelle
    k: y => PX[idx(y)] / DF[idx(y)], // € constants au sens de l'IPC → € constants au sens de l'indice choisi
    W: y => W[idx(y)],      // salaire brut moyen réel, 2026 = 1
    WN: y => WN[idx(y)],    // salaire net moyen réel, 2026 = 1
    P: y => PX[idx(y)],     // prix, 2026 = 1
    G: y => G[idx(y)],
    PI: y => PI[idx(y)],
  };
  // SMIC mensuel brut en euros constants 2026 ; après 2026, il suit les salaires
  E.smicM = y => {
    const yy = Math.round(y);
    if (yy <= Y0) { const k = clamp(yy, YMIN, Y0); return D.SMIC_H[k] * stepVal(D.SMIC_HOURS, k) / E.P(k); }
    return D.SMIC_H[Y0] * stepVal(D.SMIC_HOURS, Y0) * E.W(yy);
  };
  // SMIC mensuel net de l'année : brut moins les cotisations salariales et la CSG-CRDS de l'époque
  E.smicNetM = y => { const [tot, csg] = salRates(y); return E.smicM(y) * (1 - (tot + csg) / 100); };
  // Salaire brut moyen mensuel, € constants 2026 : salaire net moyen remonté au brut avec les taux de l'époque
  E.brutMoyM = y => { const [tot, csg] = salRates(y); return P.NETMOY_M * E.WN(y) / (1 - (tot + csg) / 100); };
  return E;
}

/* ---------- règles par génération ---------- */
// Proposition de l'auteur (décembre 2026) : retour progressif à 62 ans. L'âge légal est de 64 ans au plus, puis baisse d'un
// semestre tous les deux ans à partir de l'année `from` (63,5 ; 63 ; 62,5 ; 62 ans, base ultime), pour tous les départs ;
// la durée requise suit, de 172 à 164 trimestres (deux de moins tous les deux ans). La pension est calculée sur toute la
// carrière au régime général, avec un taux relevé pour que la moyenne ne baisse pas (prop.tauxPrive : voir neutralTaux) ;
// la fonction publique y vient par le régime unique (proposition 1).
const PROP_STEPS = [[1, 63.5], [2, 63], [3, 62.5], [4, 62]];
function propAge(b, from) { let A = 64; for (const [k, a] of PROP_STEPS) if (b + a >= from + 2 * (k - 1)) A = a; return A; }
const propQ = (y, from) => y < from ? 172 : 172 - 2 * Math.min(4, Math.floor((y - from) / 2) + 1);
// âge légal proposé l'année y (pour les départs de cette année)
const propAgeYear = (y, from) => y < from ? 64 : Math.max(62, 63.5 - 0.5 * Math.floor((y - from) / 2));
function rulesFor(b, regime, prop) {
  const r = rulesNow(b, regime);
  if (!prop) return r;
  const kind = D.REGIMES[regime].kind;
  r.legal = Math.min(r.legal, propAge(b, prop.from));
  r.q = Math.min(r.q, propQ(Math.floor(b + r.legal), prop.from));
  if (kind === 'prive') { r.best = 43; r.taux = prop.tauxPrive; }
  return r;
}
function rulesNow(b, regime) {
  const reg = D.REGIMES[regime], kind = reg.kind, qPriv = stepVal(D.Q_REQUIRED, b);
  const r = {legal:stepVal(D.LEGAL_AGE, b), q:qPriv, best:stepVal(D.BEST_YEARS, b), annul:stepVal(D.ANNUL_AGE, b), dec:stepVal(D.DECOTE, b), taux:reg.taux};
  if (kind === 'fp') {
    r.best = 0;
    if (b <= 1948) r.q = stepVal(D.FP_Q_BEFORE_1949, b);
    const L = b + r.legal;
    r.dec = L < 2006 ? 0 : interp(D.FP_DECOTE_BY_YEAR, L);
    if (regime === 'sncf') {
      r.legal = Math.round(interp(D.SNCF_LEGAL_AGE, b) * 4) / 4;
      r.q = b < 1953 ? 150 : b < 1960 ? Math.round(150 + (b - 1953) * 17 / 7) : qPriv;
      r.annul = r.legal + 5;
      r.dec = interp(D.SNCF_DECOTE_BY_YEAR, b + r.legal);
    }
  }
  return r;
}
// Âge de départ par défaut : le premier âge du taux plein, entre l'âge légal et l'âge d'annulation de la décote
function defaultRetire(start, r) {
  return Math.min(72, Math.ceil(Math.max(r.legal, Math.min(r.annul, start + r.q / 4)) - 1e-9));
}
// Année de naissance correspondant à une situation : départ il y a 15 ans, départ dans 15 ans, 10 ans de cotisation
function birthForSituation(sit, prof, custom) {
  if (sit === 'career10') return clamp(Y0 - 10 - prof.start, 1930, 2006);
  if (sit === 'custom') return custom;
  const L = sit === 'retired15' ? Y0 - 15 : Y0 + 15;
  let b = L - 62;
  for (let k = 0; k < 6; k++) b = L - defaultRetire(prof.start, rulesFor(b, prof.regime));
  return clamp(b, 1930, 2006);
}

/* ---------- cotisations et droits d'une année ---------- */
function privRates(y) {
  const c = stepRow(D.CNAV, y + 0.5);
  return {sp:c[1], sd:c[2], pp:c[3], pd:c[4],
    c1:interp(D.COMPL_T1, y + 0.5), c1n:stepRow(D.COMPL_T1, y + 0.5)[2],
    c2:interp(D.COMPL_T2, y + 0.5), c2n:stepRow(D.COMPL_T2, y + 0.5)[2],
    appel:interp(D.APPEL, y)};
}
function totalT1(y) { const r = privRates(y); return r.sp + r.sd + r.pp + r.pd + r.c1 + r.c1n; }
function employeeT1(y) { const r = privRates(y); return r.sp + r.sd + D.COMPL_EMPLOYEE_SHARE_T1 * (r.c1 + r.c1n); }
function employerT1(y) { const r = privRates(y); return r.pp + r.pd + (1 - D.COMPL_EMPLOYEE_SHARE_T1) * (r.c1 + r.c1n); }
// Prélèvements salariaux de l'année (non-cadre sous le plafond), en % du brut : [cotisations hors CSG, CSG + CRDS]
function salRates(y) { const k = clamp(Math.round(y), YMIN, Y0); return D.SAL_RATES[k] || D.SAL_RATES[Y0]; }
// Autres prélèvements salariaux que la retraite (maladie, chômage… puis CSG et CRDS), en % du brut
function otherEmployeeRate(y) { const [tot, csg] = salRates(y); return Math.max(0, tot - employeeT1(Math.min(y, Y0))) + csg; }
const T1_2026 = totalT1(Y0);

const ZERO = Object.freeze({B:0, net:0, retSal:0, retPat:0, othSal:0, othPat:0, base:0, tib:0, uAA:0, uCN:0, uRCO:0, rafp:0});
function yearCalc(S, B, y, E, k) {
  if (B <= 0) return ZERO;
  const kind = D.REGIMES[S.regime].kind, W = E.W(y), pass = P.PASS * W;
  const o = {B, net:0, retSal:0, retPat:0, othSal:0, othPat:0, base:0, tib:0, uAA:0, uCN:0, uRCO:0, rafp:0};
  if (kind === 'prive') {
    const r = privRates(y), t1 = Math.min(B, pass), t2 = clamp(B - pass, 0, 7 * pass);
    const c1 = r.c1 + r.c1n, c2 = r.c2 + r.c2n, s1 = D.COMPL_EMPLOYEE_SHARE_T1, s2 = D.COMPL_EMPLOYEE_SHARE_T2;
    o.retSal = (t1 * (r.sp + s1 * c1) + B * r.sd + t2 * s2 * c2) / 100;
    // allègements généraux de cotisations patronales sur les bas salaires (S.allege) : dégressifs jusqu'à 1,6 SMIC
    // (1,33 SMIC de 1996 à 2002, part vieillesse estimée à 60 %), nuls au-delà ; la complémentaire depuis 2019.
    // L'État compense les caisses par l'impôt : la cotisation n'est pas payée par l'employeur du salarié.
    const lim = y >= 2003 ? 1.6 : y >= 1996 ? 1.33 : 0, kAl = S.allege && lim ? clamp((lim * E.smicM(y) * 12 / B - 1) / (lim - 1), 0, 1) : 0;
    const fBase = 1 - kAl * (y >= 2003 ? 1 : 0.6), fCompl = y >= 2019 ? 1 - kAl : 1;
    o.retPat = (t1 * (r.pp * fBase + (1 - s1) * c1 * fCompl) + B * r.pd * fBase + t2 * (1 - s2) * c2 * fCompl) / 100;
    o.othSal = otherEmployeeRate(y) / 100 * B;
    o.othPat = (B / 12 <= 2.25 * E.smicM(y) ? P.OTHER_EMPLOYER_LOW : P.OTHER_EMPLOYER_HIGH) * B;
    o.base = t1;
    o.uAA = ((t1 * r.c1 + t2 * r.c2) / 100 / r.appel) / W; // cotisation ouvrant des points, ramenée au salaire moyen
  } else if (kind === 'fp') {
    const p = S.primesInBase ? 0 : S.primes / 100, tib = B * (1 - p), pr = B * p;
    const emp = interp(S.regime === 'sncf' ? D.SNCF_EMPLOYEE : D.FP_EMPLOYEE, y) / 100;
    const er = (S.realEmployer
      ? (S.regime === 'fpe' ? interp(D.FPE_EMPLOYER, y) : S.regime === 'cnracl' ? interp(D.CNRACL_EMPLOYER, y) : P.SNCF_EMPLOYER)
      : employerT1(y)) / 100;
    const rafp = (S.regime !== 'sncf' && y >= 2005) ? 0.05 * Math.min(pr, 0.2 * tib) : 0;
    o.retSal = emp * tib + rafp; o.retPat = er * tib + rafp;
    o.othSal = salRates(y)[1] / 100 * B; o.othPat = P.OTHER_EMPLOYER_FP * B;
    o.tib = tib; o.rafp = 2 * rafp;
  } else if (kind === 'cnbf') {
    const f = totalT1(y) / T1_2026;
    const forf = (P.CNBF_FORFAIT[Math.min(k, 5)]) * W;
    const prop = P.CNBF_PROP * Math.min(B, P.CNBF_PROP_CAP * W);
    const tr = P.CNBF_TRANCHE * W;
    let comp = 0; P.CNBF_RATES.forEach((rt, i) => { comp += rt * clamp(B - i * tr, 0, tr); });
    o.retSal = f * (forf + prop + comp);
    o.othSal = P.OTHER_CNBF * B;
    o.uCN = f * comp / W;
  } else { // msa
    const f = totalT1(y) / T1_2026, t1 = Math.min(B, pass);
    const ava = (P.MSA_AVI + P.MSA_AVA_PLAF) * t1 + P.MSA_AVA_DEPLAF * B, rco = P.MSA_RCO * Math.max(B, P.MSA_RCO_MIN * W);
    o.retSal = f * (ava + rco); o.othSal = P.OTHER_MSA * B;
    o.base = t1; o.uRCO = f * rco / W;
  }
  o.net = B - o.retSal - o.othSal;
  return o;
}
// Salaire brut (ou revenu) annuel 2026 qui donne le net mensuel demandé
function brutFromNet(S, netMonthly, E) {
  const target = netMonthly * 12; let lo = target, hi = target * 2.2;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (yearCalc(S, m, Y0, E, 6).net < target) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

/* ---------- impôts et prélèvements (barème 2026, en euros constants) ---------- */
function irBareme(rev, parts) {
  const q = rev / parts; let tax = 0, prev = 0;
  for (const [lim, r] of P.IR_BRACKETS) { if (q > prev) tax += (Math.min(q, lim) - prev) * r; prev = lim; }
  tax *= parts;
  const dc = parts >= 2 ? P.IR_DECOTE_COUPLE : P.IR_DECOTE_SINGLE;
  if (tax < dc / 0.4525) tax = Math.max(0, tax - (dc - 0.4525 * tax));
  return tax;
}
function irSalary(net, B, S, indep) {
  if (S.taxMode === 'fixe') return S.taxA / 100 * net;
  const imp = net + 0.0285 * B, ab = indep ? 0 : clamp(imp * 0.1, 504, 14555);
  return irBareme(Math.max(0, imp - ab), S.parts);
}
function netPension(gross, compl, S) {
  if (gross <= 0) return {net:0, soc:0, ir:0};
  let rate, ded;
  if (S.csgMode === 'plein') { rate = 0.091; ded = 0.059; }
  else { const rfr = gross * 0.9 / S.parts; const row = P.CSG_PENSION.find(t => rfr <= t[0]); rate = row[1]; ded = row[2]; }
  const soc = gross * rate + (rate > 0 ? 0.01 * compl : 0);
  let ir;
  if (S.taxMode === 'fixe') ir = S.taxR / 100 * (gross - soc);
  else { const imp = gross * (1 - ded), ab = clamp(imp * 0.1, 450, 4439); ir = irBareme(Math.max(0, imp - ab), S.parts); }
  return {net:gross - soc - ir, soc, ir};
}
// Pension d'une année de retraite dans un système mixte (part « mix » capitalisée)
function mixNet(r, S) {
  const x = S.mix / 100, gross = r.gross * (1 - x) + r.capG * x, compl = r.compl * (1 - x);
  const n = netPension(gross, compl, S);
  return {gross, net:n.net, tax:n.soc + n.ir,
    repNet:gross ? n.net * r.gross * (1 - x) / gross : 0, capNet:gross ? n.net * r.capG * x / gross : 0};
}

/* ---------- simulation d'une vie ---------- */
const MC_N = 400, MC_Y = 64;
const ZM = (() => { // tirages normaux, graine fixe : les résultats restent stables quand on bouge un curseur
  let s = 0x2545F491;
  const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const z = new Float64Array(MC_N * MC_Y);
  for (let i = 0; i < z.length; i += 2) { const u1 = Math.max(1e-12, rnd()), u2 = rnd(), R = Math.sqrt(-2 * Math.log(u1)); z[i] = R * Math.cos(2 * Math.PI * u2); if (i + 1 < z.length) z[i + 1] = R * Math.sin(2 * Math.PI * u2); }
  return z;
})();
// Taux de rendement interne ; ±Infinity hors de [−20 %, 30 %]
function irr(flows) {
  const npv = r => { let s = 0; for (const f of flows) s += f.v / Math.pow(1 + r, f.t); return s; };
  let lo = -0.2, hi = 0.3; const flo = npv(lo), fhi = npv(hi);
  if (!(flo > 0 && fhi < 0)) return flo <= 0 ? -Infinity : Infinity;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (npv(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
const rendAA = (y, E, S) => y <= Y0 ? interp(D.AA_REND, y) : P.AA_REND * (S.indexW ? 1 : E.W(Y0) / E.W(y)) * Math.pow(1 - S.under / 100, y - Y0);
const rendPts = (r0, y, E, S) => y <= Y0 ? r0 : r0 * (S.indexW ? 1 : E.W(Y0) / E.W(y)) * Math.pow(1 - S.under / 100, y - Y0);
// Revalorisation annuelle réelle des pensions de base : salaires avant 1987, prix ensuite
const idxBase = (y, E, S) => y < 1987 ? E.G(y) : y <= Y0 ? -0.001 : (S.indexW ? E.G(y) : 0) - S.under / 100;
function revalF(y, L, E, S) { let f = 1; for (let k = y + 1; k <= L; k++) f *= 1 + (k < 1987 ? E.G(k) : k <= Y0 ? 0 : (S.indexW ? E.G(k) : 0)); return f; }
const agriShare = y => y < 2014 ? 0.65 : y < 2017 ? 0.70 : y < 2022 ? 0.75 : 0.85;
const agriChg = y => y < 2014 ? 0 : y < 2017 ? 2014 : y < 2022 ? 2017 : 2022;

function simulate(S, E, opt = {}) {
  const kind = D.REGIMES[S.regime].kind;
  const b = S.birth, a0 = S.start, aR = Math.max(S.retire, a0 + 1), aD = Math.max(S.death, aR + 1);
  const N = aR - a0, L = b + aR, yS = b + a0, N2 = S.couple ? S.survive : 0, rev = S.rev / 100;
  const gapStart = a0 + Math.min(8, Math.max(0, N - S.gaps - 1));
  const work = [];
  let uAA = 0, uCN = 0, uRCO = 0, rafp = 0, lastNet = 0, lastBase = 0, lastTib = 0, lastB = 0;
  const baseVals = [], tibVals = [];
  for (let a = a0; a < aR; a++) {
    const y = b + a, i = a - a0, x = (i + 0.5) / N;
    const gap = S.gaps > 0 && a >= gapStart && a < gapStart + S.gaps;
    const shape = S.smic ? 1 : 1 + S.slope * 3 * ((1 - (1 - x) ** 2) - 2 / 3);
    const B = gap ? 0 : (S.smic ? E.smicM(y) * 12 : S.brutRef * E.W(y) * shape);
    const c = yearCalc(S, B, y, E, i);
    const ir = c.net > 0 ? irSalary(c.net, B, S, kind === 'cnbf' || kind === 'msa') : 0;
    uAA += c.uAA; uCN += c.uCN; uRCO += c.uRCO; rafp += c.rafp;
    if (B > 0) { const rv = revalF(y, L, E, S); baseVals.push(c.base * rv); tibVals.push(c.tib * rv); lastNet = c.net; lastBase = c.base; lastTib = c.tib; lastB = B; }
    work.push({a, y, gap, B, c, ir, C:c.retSal + (S.incEmp ? c.retPat : 0)});
  }
  // liquidation
  const Q = N * 4, missing = Math.max(0, S.q - Q);
  const decQ = aR >= S.annul ? 0 : Math.min(missing, Math.max(0, Math.ceil((S.annul - aR) * 4 - 1e-9)), 20);
  const surQ = (L >= 2004 && aR >= S.legal) ? Math.max(0, Math.min(Q - S.q, Math.floor((aR - S.legal) * 4 + 1e-9))) : 0;
  const surRate = L >= 2009 ? 0.0125 : L >= 2004 ? 0.0075 : 0;
  const prorata = Math.min(1, Q / S.q), decF = Math.max(0, 1 - S.dec / 100 * decQ), surF = 1 + surRate * surQ;
  const pickRef = (vals, last) => { if (S.best <= 0) return last; const v = [...vals].sort((p, q) => q - p), n = Math.min(S.best, v.length); return n ? v.slice(0, n).reduce((t, z) => t + z, 0) / n : 0; };
  let base0 = 0, compl0 = 0, rafp0 = 0, mico0 = 0, complKind = null;
  if (kind === 'prive' || kind === 'msa') {
    base0 = pickRef(baseVals, lastBase) * S.taux / 100 * prorata * decF * surF;
    if (kind === 'msa' && L < 2026) base0 *= 0.6; // ancien calcul forfaitaire, moins favorable (approximation)
    if (kind === 'prive') { compl0 = uAA * E.W(L) * rendAA(L, E, S) / 100 * decF; complKind = 'aa'; }
    else { compl0 = uRCO * E.W(L) * rendPts(P.RCO_REND, L, E, S) / 100 * decF; complKind = 'rco'; }
    if (kind === 'prive' && L >= 1983 && decQ === 0) {
      const mico = P.MICO_M * 12 * prorata, cap = P.MICO_CAP_M * 12;
      if (base0 < mico && base0 + compl0 < cap) mico0 = Math.max(0, Math.min(mico - base0, cap - base0 - compl0));
    }
  } else if (kind === 'fp') {
    base0 = pickRef(tibVals, lastTib) * S.taux / 100 * prorata * decF * surF;
    rafp0 = rafp * P.RAFP_REND / 100;
  } else {
    base0 = P.CNBF_BASE * S.taux / 100 * prorata * decF * surF;
    compl0 = uCN * E.W(L) * rendPts(P.CNBF_REND, L, E, S) / 100 * decF; complKind = 'cn';
  }
  const complVS = y => complKind === 'aa' ? rendAA(y, E, S) * E.W(y) : complKind === 'cn' ? rendPts(P.CNBF_REND, y, E, S) * E.W(y) : complKind === 'rco' ? rendPts(P.RCO_REND, y, E, S) * E.W(y) : 1;
  const vsL = complVS(L);
  // capitalisation : mêmes cotisations placées, puis rente viagère réversible
  const rn = (1 + S.r / 100) * (1 - S.fees / 100) - 1, rd = S.rd / 100, N1 = aD - aR;
  let K = 0; const Kw = [];
  for (const w of work) { K = (K + w.C) * (1 + rn); Kw.push(K); }
  const v = 1 / (1 + rd); let fac = 0;
  for (let k = 0; k < N1; k++) fac += Math.pow(v, k);
  for (let k = N1; k < N1 + N2; k++) fac += rev * Math.pow(v, k);
  const rente = K / fac;
  // années de retraite, puis de réversion
  const ret = []; let fB = 1, fBfl = 1, Kd = K;
  for (let a = aR; a < aD + N2; a++) {
    const y = b + a;
    if (a > aR) fB *= 1 + idxBase(y, E, S);
    let compl = compl0 * (complKind ? complVS(y) / vsL : 1);
    let gross = (base0 + mico0) * fB + compl + rafp0 * (y > Y0 ? Math.pow(1 - S.under / 100, y - Math.max(L, Y0)) : 1);
    let floor = 0;
    if (kind === 'msa') {
      if (y <= Y0) floor = agriShare(y) / 0.85 * P.MSA_MIN_M * 12 * E.W(Math.min(Math.max(L, agriChg(y)), Y0));
      else { if (a > aR && y > Math.max(L, Y0)) fBfl *= 1 + idxBase(y, E, S); floor = P.MSA_MIN_M * 12 * E.W(Math.max(L, Y0)) * fBfl; }
      floor *= prorata;
      if (gross < floor) gross = floor;
    }
    const surv = a >= aD, capG = surv ? rente * rev : rente;
    if (surv) { gross *= rev; compl *= rev; }
    ret.push({a, y, gross, compl, surv, capG, floorOn:kind === 'msa' && gross <= floor * (surv ? rev : 1) + 1, K:Kd});
    Kd = Math.max(0, (Kd - capG) * (1 + rd));
  }
  // indicateurs
  const flowsRep = [], flowsCap = [], flowsNom = [];
  let paid = 0, recv = 0, paidN = 0, recvN = 0;
  const kf = E.k; // les montants du calcul sont en euros constants IPC ; kf les convertit avec l'indice choisi
  for (const w of work) { const t = w.y - yS, c = w.C * kf(w.y); flowsRep.push({t, v:-c}); flowsCap.push({t, v:-c}); flowsNom.push({t, v:-w.C * E.P(w.y)}); paid += c; paidN += w.C * E.P(w.y); }
  let cum = 0, breakeven = null;
  for (const r of ret) {
    const t = r.y - yS;
    const g = r.gross * kf(r.y);
    flowsRep.push({t, v:g}); flowsCap.push({t, v:r.capG * kf(r.y)}); flowsNom.push({t, v:r.gross * E.P(r.y)});
    recv += g; recvN += r.gross * E.P(r.y);
    if (breakeven === null && cum + g >= paid) breakeven = r.a + (paid - cum) / g;
    cum += g;
  }
  const first = ret[0] || {gross:0, compl:0, capG:0};
  const np1 = netPension(first.gross, first.compl, S);
  const out = {S, E, kind, b, a0, aR, aD, N2, L, yS, work, ret, Q, decQ, surQ, prorata, decF, surF, base0, compl0, rafp0, mico0,
    K, Kw, rente, rn, irrRep:irr(flowsRep), irrCap:irr(flowsCap), irrNom:irr(flowsNom), paid, recv, paidN, recvN, breakeven,
    lastNet, lastB, tr:lastNet > 0 ? (first.gross - np1.soc) / lastNet : 0, floorOn:ret.length > 0 && ret[0].floorOn, aToday:Y0 - b};
  // Monte-Carlo : dispersion du capital selon les rendements annuels
  if (opt.mc && work.length) {
    const mu = Math.log(1 + rn), sig = S.vol / 100, nW = work.length;
    const cols = Array.from({length:nW}, () => new Float64Array(MC_N)), KL = new Float64Array(MC_N);
    for (let p = 0; p < MC_N; p++) { let k = 0; for (let j = 0; j < nW; j++) { k = (k + work[j].C) * Math.exp(mu + sig * ZM[p * MC_Y + Math.min(j, MC_Y - 1)]); cols[j][p] = k; } KL[p] = k; }
    const pc = (arr, q) => { const s = Float64Array.from(arr).sort(); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
    out.band = cols.map(c => [pc(c, 0.1), pc(c, 0.5), pc(c, 0.9)]);
    out.KL = [pc(KL, 0.1), pc(KL, 0.5), pc(KL, 0.9)];
    out.rentePct = out.KL.map(k => k / fac);
  }
  return out;
}

/* ---------- passage à un système mixte (modèle d'ensemble, par génération) ----------
   Carrière de 42 ans (22 à 63 ans), départ à 64 ans ; la retraite dure l'espérance de vie à 60 ans moins 4 ans.
   Les cotisations de chaque âge pèsent selon l'effectif de la génération (pyramide 2025), son taux d'emploi et son salaire
   relatif (Eurostat) : les jeunes, moins nombreux et moins payés, cotisent moins. Montants en « unités de salaire moyen ».
   Statu quo : régime par répartition équilibré en 2026 et calé sur la projection du COR (déficit de 2,4 % du PIB en 2070).
   Système mixte, à partir de o.start, une part des cotisations est placée sur des comptes individuels :
     o.split 'year'   part identique pour tous, qui passe de o.x0 à o.x1 en o.target ;
     o.split 'cohort' tranches glissantes : chaque génération garde la part de la tranche d'âge où elle était au départ
                      (o.bands, de la plus jeune à la plus âgée) ; les nouveaux entrants prennent la part de la plus jeune.
   Droits par répartition proportionnels aux cotisations restées en répartition ; épargne convertie en rente indexée sur les prix.
   Financement (o.mode) : « dette » (l'État emprunte) ou « equilibre » (les pensions par répartition sont ajustées chaque
   année). o.service 'preleve' : les intérêts de la dette de transition sont payés chaque année par un prélèvement sur les
   salaires (sinon ils s'ajoutent à la dette) ; o.golden : la dette de transition ne dépasse jamais l'épargne.
   o.levyWage, o.levyHerit : parts du prélèvement payées par les salaires et par le plafonnement des héritages (celle-ci dans
   la limite de son produit o.heritCap, Md€ de 2026) ; les bénéfices des entreprises paient le reste. Durée de retraite : décès à
   P.AGE_DECES_HYPOTHESE en 2026, plus les gains d'espérance de vie.
   Leviers : effort des retraités actuels (o.gel en années, o.gelExempt, o.gelCap, o.cut, seulement à partir de l'âge
   o.gelAge au début de la transition), cotisation de transition (o.surcot, 0 sur la page).
   o.richShare : part de la masse salariale au-dessus du seuil des « gros salaires » (wageExcess) ; la part des salaires
   n'est payée que sur cette tranche, d'où son taux levyRichRate. o.heritYield : le surplus des héritages plafonnés
   (o.heritCap par an) est gardé par un fonds public, dont les revenus (taux o.heritYield) paient la part des héritages.
   o.fundSq (« statu quo financé », sans part placée) : le déficit du monde comparé n'est pas emprunté mais payé chaque
   année par le fonds des héritages, dans la limite de ses revenus, et par les bénéfices des entreprises pour le reste ;
   les salaires ne paient rien. La référence reste le statu quo emprunté.
   Par génération : life (pensions reçues, brut) et lifeNet (moins la cotisation de transition et le prélèvement payés). */
const MIX_CAREER = 42, MIX_AGE = 64, MIX_AGE0 = MIX_AGE - MIX_CAREER;
let MIX_PROFILE = null;
// profils par âge (22 à 63 ans) : taux d'emploi, salaire relatif, effectifs des générations
function mixProfile() {
  if (MIX_PROFILE) return MIX_PROFILE;
  const emp = {}, rel = {}, pop = D.PYRAMID[Math.max(...Object.keys(D.PYRAMID).map(Number))], popY = Math.max(...Object.keys(D.PYRAMID).map(Number));
  for (const [g, v] of D.EMP_AGE) { const [a0, a1] = g.split('-').map(Number); for (let a = a0; a <= a1; a++) emp[a] = v / 100; }
  // salaire relatif : moyennes Eurostat des moins de 30 ans, des 30-49 ans et des 50 ans et plus, placées au milieu de chaque tranche
  const W = Object.fromEntries(D.WAGE_AGE), tot = W['ensemble'];
  const pts = [[25, W['moins de 30'] / tot], [39.5, W['30-49'] / tot], [57, W['50 et plus'] / tot]];
  for (let a = MIX_AGE0; a < MIX_AGE; a++) rel[a] = a <= pts[0][0] ? pts[0][1] + (a - pts[0][0]) * (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]) : a >= pts[2][0] ? pts[2][1] : interp(pts, a);
  const births = (pop.H.slice(0, 5).reduce((x, v) => x + v, 0) + pop.F.slice(0, 5).reduce((x, v) => x + v, 0)) / 5;
  const N = b => { const a = popY - b; return a < 0 ? births : a > 100 ? pop.H[100] + pop.F[100] : pop.H[a] + pop.F[a]; };
  // normalisation : salaire moyen des actifs de 2026 = 1
  let sw = 0, sn = 0; for (let a = MIX_AGE0; a < MIX_AGE; a++) { const n = N(Y0 - a) * emp[a]; sw += n * rel[a]; sn += n; }
  for (let a = MIX_AGE0; a < MIX_AGE; a++) rel[a] /= sw / sn;
  return (MIX_PROFILE = {emp, rel, N});
}
function mixCore(o) {
  const tau = totalT1(Y0) / 100, g = o.g, pi = o.pi, Lc = MIX_CAREER, A0 = MIX_AGE0, {emp, rel, N} = mixProfile();
  const ratio = t => t <= Y0 ? X_RATIO0() : t >= 2070 ? o.demo2070 : X_RATIO0() + (o.demo2070 - X_RATIO0()) * (t - Y0) / (2070 - Y0);
  // durée de la retraite : décès à P.AGE_DECES_HYPOTHESE en 2026, puis les gains d'espérance de vie à 60 ans s'ajoutent
  const le0 = interp(D.LIFE_EXP_60, Y0), Lr = t => Math.round(interp(D.LIFE_EXP_60, t) - le0 + (P.AGE_DECES_HYPOTHESE - MIX_AGE));
  const byYear = t => t < o.start ? 0 : t >= o.target ? o.x1 : o.x0 + (o.x1 - o.x0) * (t - o.start) / Math.max(1, o.target - o.start);
  const bands = o.bands || [0], nb = bands.length;
  const share = o.split === 'cohort'
    ? (t, age) => { if (t < o.start) return 0; const a0 = age - (t - o.start); return a0 < A0 ? bands[0] : bands[Math.min(nb - 1, Math.floor((a0 - A0) * nb / Lc))]; }
    : (t) => byYear(t);
  const ageAt = (R, y) => MIX_AGE - (R - y);
  // part placée de l'ensemble des cotisations de l'année (pondérée par effectifs, emploi et salaires)
  const x = t => { let s = 0, w = 0; for (let a = A0; a < MIX_AGE; a++) { const k = N(t - a) * emp[a] * rel[a]; s += k * share(t, a); w += k; } return s / w; };
  // revalorisation sur les prix : en unités de salaire, une pension liquidée il y a k ans vaut (1+g)^-k ; moyenne pondérée
  // par la taille des générations de retraités, pour que le statu quo soit équilibré en 2026
  const mf = t => { const L = Lr(t); let s = 0, w = 0; for (let R = t - L + 1; R <= t; R++) { const n = N(R - MIX_AGE); s += n * Math.pow(1 + g, -(t - R)); w += n; } return s / w; };
  const rho0 = tau * ratio(Y0) / mf(Y0);
  const relF = t => t <= Y0 ? 1 : t >= 2070 ? o.f2070 : 1 + (o.f2070 - 1) * (t - Y0) / (2070 - Y0);
  const memo = f => { const c = new Map(); return R => { let v = c.get(R); if (v === undefined) { v = f(R); c.set(R, v); } return v; }; };
  const rhoSq = memo(R => rho0 * relF(R));
  let relSum = 0; for (let a = A0; a < MIX_AGE; a++) relSum += rel[a];
  const fP = memo(R => { let s = 0; for (let y = R - Lc; y < R; y++) s += share(y, ageAt(R, y)) * rel[ageAt(R, y)]; return 1 - s / relSum; });
  const K = o.contribShare == null ? 1 : o.contribShare, kPub = o.kappaPub == null ? 1 : o.kappaPub;
  const fPk = (R, k) => 1 - k * (1 - fP(R));          // part de la pension par répartition gardée, quand les cotisations en financent k
  const annuity = (R, rate) => { let s = 0; for (let k = 0; k < Lr(R); k++) s += Math.pow(1 + rate, -k); return s; };
  const grow = []; for (let k = 0; k <= Lc + 60; k++) grow.push(Math.pow((1 + o.r) / (1 + g), k));
  const decay = []; for (let k = 0; k <= 60; k++) decay.push(Math.pow(1 + g, -k));
  // capital d'un salarié au salaire moyen de sa génération partant en R (unités de salaire de l'année R), puis rente
  const capital = (R, r, all) => { let k = 0; for (let y = R - Lc; y < R; y++) { const a = ageAt(R, y); k += (all ? 1 : share(y, a)) * tau * rel[a] * Math.pow((1 + r) / (1 + g), R - y); } return k; };
  const fundM = memo(R => capital(R, o.r) / annuity(R, o.rd));
  const fund = (R, r = o.r) => r === o.r ? fundM(R) : capital(R, r) / annuity(R, o.rd);
  // effort des retraités déjà partis au début de la transition : baisse o.cut, puis pensions gelées o.gel années (fraction possible)
  // o.gelExempt : part de la masse des pensions épargnée par le gel (les plus petites) ; o.gelCap : perte maximale du gel
  const gelEx = o.gelExempt || 0, gelCap = o.gelCap == null ? 1 : o.gelCap;
  // o.gelAge : seuls les retraités qui ont au moins cet âge au début de la transition sont gelés (départ à MIX_AGE en R)
  const gelOn = R => !o.gelAge || MIX_AGE + (o.start - R) >= o.gelAge;
  const eff = (R, t) => R >= o.start || t < o.start || !gelOn(R) ? 1 : gelEx + (1 - gelEx) * (1 - o.cut) * Math.max(1 - gelCap, Math.pow(1 + pi, -Math.min(t - o.start + 1, o.gel)));
  const surcEnd = o.split === 'cohort' ? o.start + 25 : o.target;
  const surc = t => t >= o.start && t < surcEnd ? o.surcot : 0;
  const WB0 = P.DEPENSES_RETRAITE / tau, GDP0 = P.DEPENSES_RETRAITE / (P.DEPENSES_RETRAITE_PIB / 100);
  // équité : pension qui donnerait aux générations futures le rendement de leurs parents (o.rParents), sur toutes leurs cotisations
  const eqPension = memo(R => o.rParents == null ? 0 : capital(R, o.rParents, true) / annuity(R, o.rParents));
  const shareM = new Map(), shareC = (t, a) => { const k = t * 128 + a; let v = shareM.get(k); if (v === undefined) { v = share(t, a); shareM.set(k, v); } return v; };
  // épargne détenue au début de l'année T, par actif, en unités de salaire de T : capital des actifs (cotisations jusqu'à T-1)
  // et valeur des rentes restant à verser aux retraités (à partir de T)
  const assetsAt = T => {
    const L = Lr(T), q = 1 / (1 + o.rd); let ret = 0, nRet = 0;
    for (let R = T - L + 1; R <= T; R++) {
      const n = N(R - MIX_AGE), left = Lr(R) - (T - R); nRet += n;
      ret += n * fund(R) * (o.rd ? (1 - Math.pow(q, left)) / (1 - q) : left) * decay[T - R];
    }
    let act = 0, nAct = 0;
    for (let a = A0; a < MIX_AGE; a++) {
      const n = N(T - a) * emp[a]; let k = 0;
      for (let y = T - (a - A0); y < T; y++) { const ay = a - (T - y); k += shareC(y, ay) * tau * rel[ay] * grow[T - y]; }
      act += n * k; nAct += n;
    }
    return act / nAct + ret / (nRet * ratio(T));
  };
  // o.service 'preleve' : les intérêts de la dette de transition sont payés chaque année par un prélèvement sur les
  // salaires (levy, Md€ ; levyPt en points de salaire) ; le principal (trans) ne porte pas d'intérêts composés.
  // Les intérêts versés au fonds sont crédités sur les comptes et placés par le fonds : l'épargne (assets) dépasse la
  // créance sur l'État (trans) de ces intérêts accumulés, fundOther (Md€), le portefeuille du fonds hors État, supposé
  // rapporter le taux garanti (le fonds devient un fonds souverain). o.levyOnAssets : variante où le fonds reprête tout
  // à l'État, qui paie alors les intérêts sur toute l'épargne (Aprev, l'épargne au début de l'année).
  // o.golden : règle d'or, le principal ne dépasse jamais l'épargne retraite (l'excédent est remboursé par le prélèvement) :
  // le fonds ne peut pas être en déficit.
  // o.contribShare (K) : part des ressources du système qui sont de vraies cotisations au taux commun (le reste : impôts
  // affectés, État employeur au-delà du taux commun, subventions) ; seules ces cotisations sont placées, et seule la part
  // de pension qu'elles financent suit la part restée en répartition. Les grandeurs d'ensemble (cotisations placées,
  // épargne, pensions par répartition en moins) sont donc multipliées par K. Par génération : les champs sans suffixe
  // sont ceux d'un salarié du privé, dont les cotisations financent la pension (K = 1) ; les champs « Pub » ceux d'un
  // agent public, dont les cotisations au taux commun ne financent que la part o.kappaPub de la pension.
  // o.amortYears : chaque emprunt annuel de la transition est remboursé en o.amortYears parts égales, les années suivantes
  // (0 : jamais, le principal est refinancé par l'épargne des suivants, comme toute dette de l'État) ; o.amortSrc 'fonds' :
  // le capital du fonds des héritages paie d'abord, le prélèvement le reste ; sinon tout passe par le prélèvement.
  // qui paie les intérêts : les salaires paient exactement leur part (o.levyWage), le plafonnement des héritages la
  // sienne (o.levyHerit) dans la limite de ce qu'il rapporte, et les bénéfices des entreprises tout le reste. Ce que
  // rapporte le plafonnement : sans o.heritYield, le surplus de l'année (o.heritCap, Md€ de 2026, croissant avec
  // l'économie) ; avec o.heritYield, les revenus du fonds public qui garde ce surplus depuis o.start (heritFund, Md€)
  // o.age62From : retour progressif à 62 ans dans le système mixte (le statu quo garde 64 ans). La part des 62 et 63 ans
  // déjà partis l'année t touche sa pension par répartition (rho de l'année, droits fP de sa génération) et ne cotise plus ;
  // leur épargne leur est versée plus tôt, sur plus d'années (même capital, non compté ici). Seule une part des 62-63 ans
  // avance son départ (o.age62Share, P.RETOUR_62_PART : les autres partent déjà avant l'âge légal ou continuent de
  // travailler), calée sur les chiffrages de la Cour des comptes ; les allocations que touchaient les 62-63 ans sans emploi
  // ne sont pas déduites.
  const wAll = t => { let w = 0; for (let a = A0; a < MIX_AGE; a++) w += N(t - a) * emp[a] * rel[a]; return w; };
  const s62 = o.age62Share ?? (P.RETOUR_62_PART ?? 1);
  const earlyAt = (t, a) => o.age62From ? s62 * clamp(a + 1 - propAgeYear(t, o.age62From), 0, 1) : 0;
  const service = o.service === 'preleve', levyRate = {}, levyRateSq = {};
  const shW = o.levyWage == null ? 1 : o.levyWage, shH = o.levyHerit || 0, fundMode = o.heritYield != null;
  const split = (L, cap) => { const wage = shW * L, herit = Math.min(shH * L, cap); return {wage, profit:Math.max(0, L - wage - herit), herit, cap}; };
  let heritFund = 0;
  const amN = service && o.amortYears > 0 ? Math.round(o.amortYears) : 0, loans = [];
  const years = [], lamSq = {}, lamMix = {};
  let dSq = 0, dMix = 0, dEq = 0, trans = 0, Aprev = 0;
  for (let t = Y0; t <= o.end; t++) {
    const L = Lr(t); let sSq = 0, sMix = 0, sEq = 0, nRet = 0;
    for (let R = t - L + 1; R <= t; R++) {
      const n = N(R - MIX_AGE), dec = decay[t - R];
      nRet += n; sSq += n * rhoSq(R) * dec; sMix += n * rhoSq(R) * fPk(R, K) * dec * eff(R, t);
      if (R >= o.start) sEq += n * Math.max(0, eqPension(R) - rhoSq(R) * (lamSq[R] ?? 1)) * dec;
    }
    const perW = 1 / (nRet * ratio(t));
    sSq *= perW; sMix *= perW; sEq *= perW;
    let early = 0, lostW = 0;
    if (o.age62From && t >= o.start) {
      for (const a of [62, 63]) { const f = earlyAt(t, a); if (!f) continue; const n = N(t - a);
        early += n * f * rhoSq(t) * fPk(t - a + MIX_AGE, K); lostW += n * emp[a] * rel[a] * f; }
      early *= perW; lostW /= wAll(t);
    }
    const wb = WB0 * Math.pow(1 + g, t - Y0), gdp = GDP0 * Math.pow(1 + g, t - Y0), resSq = tau, resMix0 = (1 - K * x(t)) * tau + surc(t);
    const earlyCost = (early + resMix0 * lostW) * wb;          // pensions avancées et cotisations perdues, Md€
    sMix += early; const resMix = resMix0 * (1 - lostW);
    lamSq[t] = o.mode === 'equilibre' ? Math.min(1, resSq / sSq) : 1;
    lamMix[t] = o.mode === 'equilibre' ? Math.min(1, resMix / sMix) : 1;
    const gapSq = (sSq * lamSq[t] - resSq) * wb, gapMix = (sMix * lamMix[t] - resMix) * wb, eq = sEq * wb;
    // fin d'année t : le manque de l'année est emprunté comme les cotisations sont placées, avec un an d'intérêts ;
    // l'épargne de fin d'année est celle du début de t+1
    const A = K * assetsAt(t + 1) * wb * (1 + g);                   // épargne retraite en fin d'année, Md€
    let levy = 0, levySq = 0, repay = 0, amort = 0, amortFund = 0;
    if (t > Y0) {
      dEq = (dEq + eq) * (1 + o.rDebt);
      if (service) {
        // même règle dans les deux mondes : le déficit s'emprunte, ses intérêts sont payés chaque année par les actifs
        dSq += gapSq; trans += gapMix - gapSq;
        levySq = Math.max(0, dSq) * o.rDebt;
        const intTr = Math.max(0, o.levyOnAssets ? Math.max(trans, Aprev) : trans) * o.rDebt;
        if (o.golden && trans > A) { repay = trans - A; trans = A; }
        if (amN && !o.fundSq) {
          // échéances des emprunts des amN années précédentes, puis l'emprunt de l'année
          let due = 0; for (const l of loans) if (t > l.t && t <= l.t + amN) due += l.v / amN;
          loans.push({t, v:Math.max(0, gapMix - gapSq)});
          amort = Math.min(due, Math.max(0, trans)); trans -= amort;
          if (o.amortSrc === 'fonds') { amortFund = Math.min(amort, heritFund); heritFund -= amortFund; }
        }
        levy = levySq + intTr + repay + amort - amortFund; dMix = dSq + trans;
        if (o.fundSq) { levy = Math.max(0, gapMix); trans = 0; dMix = 0; repay = 0; }   // déficit payé dans l'année
      } else { dSq = (dSq + gapSq) * (1 + o.rDebt); dMix = (dMix + gapMix) * (1 + o.rDebt); trans = dMix - dSq; }
    }
    const surplus = (o.heritCap || 0) * Math.pow(1 + g, t - Y0), capH = fundMode ? heritFund * o.heritYield : surplus;
    const sp = o.fundSq ? (h => ({wage:0, herit:h, profit:levy - h, cap:capH}))(Math.min(levy, capH)) : split(levy, capH), spSq = split(levySq, capH);
    levyRate[t] = sp.wage / wb; levyRateSq[t] = spSq.wage / wb;
    const fundNow = heritFund;
    if (fundMode) heritFund = heritFund * (1 + g) + (t >= o.start ? surplus : 0);
    const fundOther = Math.max(0, A - Math.max(0, trans)); Aprev = A;
    years.push({t, x:x(t), gapSq, gapMix, eq, gdp, debtSq:dSq / gdp * 100, debtMix:dMix / gdp * 100, debtEq:dEq / gdp * 100,
      trans:trans / gdp * 100, assets:A / gdp * 100, fundOther, levy:levy + amortFund, levyPt:levy / wb * 100, levyWagePt:sp.wage / wb * 100, levyWage:sp.wage, levyProfit:sp.profit, levyHerit:sp.herit + amortFund, heritCap:sp.cap,
      heritFund:fundNow, levyRichRate:o.richShare ? sp.wage / (o.richShare * wb) * 100 : null,
      levyOther:sp.profit + sp.herit + amortFund, levySq, levySqPt:levySq / wb * 100, levySqWagePt:spSq.wage / wb * 100, levySqWage:spSq.wage, levySqProfit:spSq.profit, levySqHerit:spSq.herit,
      surcotMd:surc(t) * wb, golden:repay > 0, amort, amortFund, early62:earlyCost, ageLegal:o.age62From ? propAgeYear(t, o.age62From) : MIX_AGE, lamSq:lamSq[t], lamMix:lamMix[t]});
  }
  // générations : première pension (unités de salaire) et pensions reçues pendant toute la retraite, à partir de o.start
  const cohorts = [];
  for (let R = 1990; R <= o.end - 10; R++) {
    const newSq = rhoSq(R) * (lamSq[R] ?? 1), fundNew = fund(R);
    let paid = 0, paidSq = 0, lifeSq = 0;
    for (let t = Math.max(R, o.start); t < R + Lr(R); t++) lifeSq += rhoSq(R) * Math.pow(1 + g, -(t - R)) * (lamSq[t] ?? 1) * Math.pow(1 + g, t - Y0);   // jusqu'au décès, même au-delà de o.end
    // pensions reçues dans le système mixte par une personne dont les cotisations financent la part k de la pension
    const lifeOf = k => { let v = 0;
      // retour à 62 ans : les années passées à la retraite avant 64 ans, à la pension par répartition de la génération
      for (const a of [62, 63]) { const t = R - MIX_AGE + a, f = earlyAt(t, a);
        if (f && t >= o.start) v += f * rhoSq(t) * fPk(R, k) * Math.pow(1 + g, t - Y0); }
      for (let t = Math.max(R, o.start); t < R + Lr(R); t++) {
        const dec = Math.pow(1 + g, -(t - R)), wg = Math.pow(1 + g, t - Y0);
        v += (rhoSq(R) * fPk(R, k) * dec * eff(R, t) * (lamMix[t] ?? 1) + k * fundNew * dec) * wg;
      }
      return v; };
    // ce que la génération paie pendant sa carrière : cotisation de transition et prélèvement (système mixte), prélèvement
    // du statu quo (intérêts de son propre déficit) ; le gain net compare les deux mondes nets de ces paiements
    for (let y = Math.max(Y0 + 1, R - Lc); y < R && y <= o.end; y++) {
      const w = rel[ageAt(R, y)] * Math.pow(1 + g, y - Y0);
      paid += (surc(y) + (levyRate[y] || 0)) * w; paidSq += (levyRateSq[y] || 0) * w;
    }
    const netSq = lifeSq - paidSq, lifeMix = lifeOf(1), lifePubV = lifeOf(kPub), lifeAllV = lifeOf(K), rel0 = (v, net) => !lifeSq ? null : net ? (netSq > 0 ? (v - paid) / netSq - 1 : null) : v / lifeSq - 1;
    cohorts.push({R, birth:R - MIX_AGE, newSq, paygNew:rhoSq(R) * fP(R) * (lamMix[R] ?? 1), fundNew, eqNew:eqPension(R),
      paygNewPub:rhoSq(R) * fPk(R, kPub) * (lamMix[R] ?? 1), fundNewPub:kPub * fundNew, paygNewAll:rhoSq(R) * fPk(R, K) * (lamMix[R] ?? 1), fundNewAll:K * fundNew,
      life:rel0(lifeMix), paid, paidSq, lifeNet:rel0(lifeMix, true), lifePub:rel0(lifePubV), lifeNetPub:rel0(lifePubV, true), lifeAll:rel0(lifeAllV), lifeNetAll:rel0(lifeAllV, true)});
  }
  return {years, cohorts, rho0, tau, fund, rhoSq, fP, lamSq, lamMix, Lr, x};
}
const X_RATIO0 = () => interp(D.RATIO_DEMO, Y0);
let MIX_F2070 = null;
// Facteur de calage du statu quo : la pension moyenne rapportée au salaire baisse jusqu'en 2070 de façon à retrouver
// le déficit projeté par le COR dans son scénario de référence (2,4 % du PIB en 2070), avec les hypothèses « réalistes ».
function mixCalibration() {
  if (MIX_F2070 != null) return MIX_F2070;
  const sc = D.SCENARIOS.real, base = {g:sc.g / 100, pi:sc.pi / 100, demo2070:sc.demo2070, start:2027, target:2052, x0:0, x1:0, rd:0.01, r:0.02, rDebt:0.01, gel:0, cut:0, surcot:0, mode:'dette', end:2070};
  let lo = 0.4, hi = 1.2;
  for (let i = 0; i < 40; i++) {
    const f = (lo + hi) / 2, y = mixCore(Object.assign({}, base, {f2070:f})).years.find(r => r.t === 2070);
    if (y.gapSq / y.gdp > P.COR_DEFICIT_2070 / 100) hi = f; else lo = f;
  }
  return (MIX_F2070 = (lo + hi) / 2);
}
function mixTransition(o) {
  return mixCore(Object.assign({end:2100}, o, {f2070:mixCalibration()}));
}

// Ventilation mensuelle de chaque année de vie, en euros constants : la matière des graphiques
function monthlyRows(sim) {
  const S = sim.S, x = S.mix / 100, rows = [];
  for (const w of sim.work) {
    const c = w.c, repSal = c.retSal * (1 - x), repPat = c.retPat - (S.incEmp ? x * c.retPat : 0);
    rows.push({a:w.a, y:w.y, phase:'work', gap:w.gap, B:w.B / 12, net:c.net / 12,
      seg:{net:(c.net - w.ir) / 12, tax:(w.ir + c.othSal + c.othPat) / 12, cs:repSal / 12, cp:repPat / 12, cc:w.C * x / 12, pr:0, pc:0}});
  }
  for (const r of sim.ret) {
    const m = mixNet(r, S);
    rows.push({a:r.a, y:r.y, phase:r.surv ? 'surv' : 'ret', gross:m.gross / 12,
      cap100:netPension(r.capG, 0, S).net / 12, rep100:netPension(r.gross, r.compl, S).net / 12,
      seg:{net:0, tax:m.tax / 12, cs:0, cp:0, cc:0, pr:m.repNet / 12, pc:m.capNet / 12}});
  }
  return rows;
}

/* ---------- les gros salaires : part de la masse salariale au-dessus d'un seuil ---------- */
// Distribution du salaire net en EQTP (Insee, privé, 2023), passée en brut avec le rapport des moyennes brute et nette,
// en multiples du SMIC brut de 2023 ; linéaire entre les quantiles publiés, loi de Pareto au-delà du 99e centile.
// wageExcess(k) : part des salariés au-dessus de k SMIC brut (pop), et part de la masse salariale située au-dessus de
// ce seuil (share : la tranche de chaque salaire qui dépasse k SMIC). Distribution supposée stable dans le temps.
let WAGE_Q = null;
function wageQuantiles() {
  if (WAGE_Q) return WAGE_Q;
  const smic = D.SMIC_H[2023] * stepVal(D.SMIC_HOURS, 2023), nb = P.SALAIRE_MOYEN_PRIVE_2023_BRUT / P.SALAIRE_MOYEN_PRIVE_2023_NET;
  const pts = [[0, D.WAGE_DIST[0][1] * 0.85]].concat(D.WAGE_DIST).map(([p, q]) => [p, q * nb / smic]);
  const [p95, q95] = pts[pts.length - 2], [p99, q99] = pts[pts.length - 1], alpha = Math.log((1 - p95) / (1 - p99)) / Math.log(q99 / q95);
  return (WAGE_Q = {pts, alpha});
}
function wageExcess(k) {
  const {pts, alpha} = wageQuantiles(), last = pts[pts.length - 1], tail = 1 - last[0], qT = last[1];
  let mean = tail * qT * alpha / (alpha - 1), ex = 0, pop = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [pa, qa] = pts[i], [pb, qb] = pts[i + 1], dp = pb - pa;
    mean += dp * (qa + qb) / 2;
    if (qa >= k) { ex += dp * ((qa + qb) / 2 - k); pop += dp; }
    else if (qb > k) { const f = (qb - k) / (qb - qa); ex += dp * f * (qb - k) / 2; pop += dp * f; }
  }
  if (k <= qT) { ex += tail * (qT * alpha / (alpha - 1) - k); pop += tail; }
  else { const s = Math.pow(qT / k, alpha); ex += tail * s * k / (alpha - 1); pop += tail * s; }
  return {share:ex / mean, pop, mean, alpha};
}

/* ---------- préparation des paramètres ---------- */
const profileById = id => D.PROFILES.find(p => p.id === id);
// Complète les paramètres de l'interface : régime du profil et salaire brut de référence
function prepare(params, E) {
  const S = Object.assign({}, params);
  S.regime = (profileById(S.profile) || D.PROFILES[1]).regime;
  S.brutRef = S.smic ? 0 : brutFromNet(S, S.net, E);
  return S;
}
// Même personne, autre génération : règles, âge de départ, espérance de vie et âge de début de carrière de cette
// génération. L'âge au décès et l'âge de début choisis valent pour l'année de naissance des paramètres ; les autres
// générations les décalent de l'écart d'espérance de vie à 60 ans (Insee jusqu'en 2025, puis l'hypothèse de 2070),
// mesurée l'année de leurs 60 ans, et de l'écart d'âge moyen de première année cotisée (Drees). Des âges non entiers
// mêlent les âges entiers qui les encadrent.
const LE60 = y => interp(D.LIFE_EXP_60, y);
const deathFor = (params, b) => params.death + LE60(b + 60) - LE60((params.birth || b) + 60);
const careerStart = b => interp(D.CAREER_START, b);
const startFor = (params, b) => params.start + careerStart(b) - careerStart(params.birth || b);
// Âge au décès par défaut d'un profil né en b : celui du profil pour la génération qui a 60 ans en Y0, décalé de
// l'écart d'espérance de vie à 60 ans ; âge de début par défaut : celui du profil pour une personne née en 1977,
// décalé de même
const deathDefault = (p, b) => Math.round(p.death + LE60(b + 60) - LE60(Y0));
function forBirth(params, b, E) {
  const regime = profileById(params.profile).regime, r = rulesFor(b, regime, params.prop);
  const run = (death, start) => simulate(prepare(Object.assign({}, params, {birth:b, death, start, legal:r.legal, q:r.q, best:r.best, taux:r.taux, dec:r.dec, annul:r.annul, retire:defaultRetire(start, r)}), E), E, {});
  const d = deathFor(params, b), st = startFor(params, b), dl = Math.floor(d + 1e-9), sl = Math.floor(st + 1e-9), fd = d - dl, fs = st - sl;
  const sims = [[dl, sl, (1 - fd) * (1 - fs)], [dl + 1, sl, fd * (1 - fs)], [dl, sl + 1, (1 - fd) * fs], [dl + 1, sl + 1, fd * fs]]
    .filter(q => q[2] > 1e-6).map(([dd, ss, w]) => ({s:run(dd, ss), w}));
  const s0 = sims.reduce((a, x) => x.w > a.w ? x : a).s;
  if (sims.length === 1) return Object.assign(s0, {death:d, startAge:st});
  const mix = k => sims.reduce((a, x) => a + x.w * x.s[k], 0);
  return Object.assign({}, s0, {death:d, startAge:st, irrRep:mix('irrRep'), irrCap:mix('irrCap'), irrNom:mix('irrNom'), paid:mix('paid'), paidN:mix('paidN'),
    recv:mix('recv'), recvN:mix('recvN'), tr:mix('tr')});
}
// Taux qui laisse la pension de base inchangée quand elle est calculée sur toute la carrière (43 ans et plus) au lieu des
// règles actuelles (25 meilleures années au privé, dernier traitement dans la fonction publique), pour un profil donné
function neutralTaux(params, E) {
  const base = over => simulate(prepare(Object.assign({}, params, over), E), E, {}).base0;
  const now = base({}), all = base({best:43});
  return all > 0 ? params.taux * now / all : params.taux;
}
// Paramètres d'un profil type, dans la situation et avec les hypothèses générales données
function profileParams(p, params) {
  const b = birthForSituation(params.situation, {start:p.start, regime:p.regime}, params.customBirth), r = rulesFor(b, p.regime, params.prop);
  return Object.assign({}, params, {profile:p.id, net:p.net, smic:!!p.smic, primes:p.primes || 0, slope:p.slope, start:p.start, gaps:p.gaps || 0,
    death:deathDefault(p, b), rev:Math.round(D.REGIMES[p.regime].rev * (P.REVERSION_PART ?? 1)), birth:b, legal:r.legal, q:r.q, best:r.best, taux:r.taux, dec:r.dec, annul:r.annul, retire:defaultRetire(p.start, r)});
}

const ENGINE = {DATA:D, DEFLATORS, MIX_AGE, MIX_CAREER, mixTransition, clamp, interp, econ, rulesFor, propAge, propQ, propAgeYear, neutralTaux, defaultRetire, birthForSituation, privRates, totalT1, employeeT1, employerT1, salRates, otherEmployeeRate,
  yearCalc, brutFromNet, irBareme, netPension, mixNet, simulate, monthlyRows, prepare, forBirth, profileParams, profileById, wageExcess, deathDefault, careerStart};
if (typeof module !== 'undefined' && module.exports) module.exports = ENGINE;
else root.RETRAITE_ENGINE = ENGINE;
})(typeof self !== 'undefined' ? self : this);

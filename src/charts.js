/* Graphiques SVG du simulateur : colonnes empilées et courbes, avec survol et infobulle. Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
   Aucune donnée ni aucun calcul métier : chaque graphique reçoit ses séries prêtes à dessiner.
   Les couleurs viennent des variables CSS du thème. */
(function (root) {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const STYLE_PROPS = new Set(['fill', 'stroke', 'opacity']);

function sv(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) { if (STYLE_PROPS.has(k)) e.style[k] = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (parent) parent.appendChild(e);
  return e;
}
function text(parent, x, y, str, cls, anchor) { const t = sv('text', {x, y, class:cls || 'ax-t', 'text-anchor':anchor || 'start'}, parent); t.textContent = str; return t; }
const lin = (d0, d1, r0, r1) => { const f = v => r0 + (v - d0) / ((d1 - d0) || 1) * (r1 - r0); f.inv = p => d0 + (p - r0) / ((r1 - r0) || 1) * (d1 - d0); return f; };
function niceStep(range, n) { const raw = Math.max(range, 1e-9) / Math.max(1, n); const p = Math.pow(10, Math.floor(Math.log10(raw))); const m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
function niceScale(min, max, n) {
  if (max - min < 1e-9) max = min + 1;
  const st = niceStep(max - min, n), lo = Math.floor(min / st + 1e-9) * st, hi = Math.ceil(max / st - 1e-9) * st, t = [];
  for (let v = lo; v <= hi + st * 1e-6; v += st) t.push(+v.toFixed(10));
  return {lo, hi, t, st};
}
function reset(host) { host.querySelectorAll('svg').forEach(n => n.remove()); return {W:host.clientWidth, H:host.clientHeight}; }

/* ---------- infobulle ---------- */
function tooltip(host) {
  let t = host.querySelector(':scope > .tip');
  if (!t) { t = document.createElement('div'); t.className = 'tip'; t.hidden = true; t.setAttribute('role', 'status'); host.appendChild(t); }
  return {
    show(px, py, head, rows) {
      t.replaceChildren();
      const h = document.createElement('div'); h.className = 'tip-h'; h.textContent = head; t.appendChild(h);
      for (const r of rows) {
        if (r.sep) { const s = document.createElement('div'); s.className = 'tip-sep'; t.appendChild(s); continue; }
        const d = document.createElement('div'); d.className = 'tip-r';
        const k = document.createElement('i'); k.className = 'k' + (r.box ? ' box' : ''); k.style.setProperty('--c', r.color || 'var(--text-3)'); if (r.faded) k.style.opacity = 0.55;
        const v = document.createElement('span'); v.className = 'v'; v.textContent = r.value;
        const n = document.createElement('span'); n.className = 'n'; n.textContent = r.label;
        d.append(k, v, n); t.appendChild(d);
      }
      t.hidden = false;
      const W = host.clientWidth, tw = t.offsetWidth, th = t.offsetHeight;
      let x = px + 16; if (x + tw > W) x = px - tw - 16; if (x < 0) x = 4;
      t.style.left = x + 'px'; t.style.top = Math.max(0, Math.min(py - th / 2, host.clientHeight - th)) + 'px';
    },
    hide() { t.hidden = true; },
  };
}

function yAxis(svg, y, sc, m, W, fmt, unit) {
  const g = sv('g', {class:'ax'}, svg);
  for (const v of sc.t) {
    const py = y(v);
    sv('line', {x1:m.l, x2:W - m.r, y1:py, y2:py, stroke:v === 0 ? 'var(--axis)' : 'var(--grid)'}, g);
    text(g, m.l - 8, py + 4, fmt(v), 'ax-t', 'end');
  }
  if (unit) text(g, m.l - 8, m.t - 12, unit, 'ax-u', 'end');
}
function markerLines(svg, xpos, markers, m, H, W) {
  const g = sv('g', {class:'markers'}, svg), placed = [];
  for (const mk of (markers || []).slice().sort((a, b) => a.x - b.x)) {
    const px = xpos(mk.x); if (px < m.l - 1 || px > W - m.r + 1) continue;
    sv('line', {x1:px, x2:px, y1:m.t - 6, y2:H - m.b, stroke:mk.strong ? 'var(--text)' : 'var(--text-3)', 'stroke-width':mk.strong ? 1.5 : 1}, g);
    // étiquette à droite du trait (à gauche pour « aujourd'hui » et en bout de graphique), sur une 2e ligne si elle touche la précédente
    const left = mk.strong || px > W - 100, w = mk.label.length * 5.8 + 8;
    const x0 = left ? px - 6 - w : px + 6, x1 = x0 + w;
    let row = 0; while (placed.some(p => p.row === row && x0 < p.x1 && x1 > p.x0) && row < 1) row++;
    placed.push({x0, x1, row});
    text(g, left ? px - 6 : px + 6, m.t - 10 - row * 12, mk.label, mk.strong ? 'mk-t strong' : 'mk-t', left ? 'end' : 'start');
  }
}
function projectionBand(svg, xpos, from, m, H, W, label) {
  if (from == null) return;
  const xs = Math.max(m.l, xpos(from)); if (xs >= W - m.r) return;
  sv('rect', {x:xs, y:m.t, width:W - m.r - xs, height:H - m.t - m.b, fill:'var(--proj)'}, svg);
  if (label && W - m.r - xs > 150) text(svg, xs + 8, m.t + 14, label, 'proj-t');
}
function keyboard(host, n, get, show, hide) {
  host.onkeydown = e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); const cur = get();
    show(Math.max(0, Math.min(n - 1, (cur == null ? 0 : cur) + (e.key === 'ArrowRight' ? 1 : -1))));
  };
  host.onblur = () => hide();
}

/* ---------- colonnes empilées ----------
   cfg.rows : catégories consécutives, chacune avec .x (entier)
   cfg.stacks : [{key, color}] du bas vers le haut ; cfg.value(row, key) ; cfg.faded(row, key) → opacité réduite
   cfg.lines : [{color, value(row) → nombre ou null}] ; cfg.markers, cfg.projFrom, cfg.xTick(row) → [ligne1, ligne2]
   cfg.tip(row) → {head, rows} ; cfg.onHover(index | null) */
function columns(host, cfg) {
  const {W, H} = reset(host); if (W < 80 || H < 80) return null;
  const rows = cfg.rows, n = rows.length; if (!n) return null;
  const m = {l:56, r:14, t:30, b:40};
  const band = (W - m.l - m.r) / n, cw = Math.max(2, Math.min(22, band * 0.7)), gap = cw >= 6 ? 2 : 1;
  const x0 = rows[0].x, xpos = v => m.l + (v - x0) * band, cx = i => m.l + band * (i + 0.5);
  let ymax = 0;
  rows.forEach(r => { let t = 0; for (const s of cfg.stacks) t += Math.max(0, cfg.value(r, s.key)); ymax = Math.max(ymax, t); for (const l of cfg.lines || []) { const v = l.value(r); if (v != null) ymax = Math.max(ymax, v); } });
  const sc = niceScale(0, ymax, Math.max(3, Math.floor((H - m.t - m.b) / 48)));
  const y = lin(0, sc.hi, H - m.b, m.t);
  const svg = sv('svg', {width:W, height:H, viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':cfg.aria || 'Graphique en colonnes'}, host);
  projectionBand(svg, xpos, cfg.projFrom, m, H, W, cfg.projLabel);
  yAxis(svg, y, sc, m, W, cfg.yFmt, cfg.yUnit);
  const cols = sv('g', {class:'cols'}, svg), groups = [];
  rows.forEach((r, i) => {
    const g = sv('g', {}, cols); groups.push(g);
    const segs = cfg.stacks.map(s => ({s, v:cfg.value(r, s.key)})).filter(o => o.v > 0.005);
    let base = 0; const left = cx(i) - cw / 2;
    segs.forEach((o, j) => {
      const top = j === segs.length - 1, yb = y(base), yt = y(base + o.v);
      let h = yb - yt - (top ? 0 : gap); base += o.v;
      if (h <= 0.3) return;
      const yy = top ? yt : yt + gap, op = cfg.faded && cfg.faded(r, o.s.key) ? 0.55 : 1;
      if (top) {
        const rad = Math.min(3, cw / 2, h);
        sv('path', {d:`M${left},${yb}V${yy + rad}Q${left},${yy} ${left + rad},${yy}H${left + cw - rad}Q${left + cw},${yy} ${left + cw},${yy + rad}V${yb}Z`, fill:o.s.color, opacity:op}, g);
      } else sv('rect', {x:left, y:yy, width:cw, height:h, fill:o.s.color, opacity:op}, g);
    });
  });
  for (const l of cfg.lines || []) {
    let d = '', on = false;
    rows.forEach((r, i) => { const v = l.value(r); if (v == null) { on = false; return; } d += (on ? 'L' : 'M') + cx(i) + ',' + y(v); on = true; });
    if (d) sv('path', {d, fill:'none', stroke:l.color, 'stroke-width':2.25, 'stroke-linejoin':'round', 'stroke-linecap':'round'}, svg);
  }
  for (const a of cfg.annotations || []) { const xa = xpos(a.x0), xb = xpos(a.x1); if (xb - xa > 56) text(svg, (xa + xb) / 2, Math.max(m.t + 10, y(a.y) - 10), a.text, 'note-t', 'middle'); }
  markerLines(svg, xpos, cfg.markers, m, H, W);
  // axe horizontal : âge et année sous les colonnes
  const ax = sv('g', {class:'ax'}, svg), every = band * 5 >= 40 ? 5 : 10;
  rows.forEach((r, i) => {
    if (r.x % every) return; const t = cfg.xTick(r);
    text(ax, cx(i), H - m.b + 16, t[0], 'ax-t', 'middle'); if (t[1]) text(ax, cx(i), H - m.b + 30, t[1], 'ax-s', 'middle');
  });
  if (cfg.xLabels) { text(ax, m.l - 8, H - m.b + 16, cfg.xLabels[0], 'ax-u', 'end'); text(ax, m.l - 8, H - m.b + 30, cfg.xLabels[1], 'ax-u', 'end'); }
  // survol
  const tip = tooltip(host), dots = (cfg.lines || []).map(l => { const c = sv('circle', {r:4, fill:l.color, stroke:'var(--surface)', 'stroke-width':2}, svg); c.style.display = 'none'; return c; });
  let cur = null;
  const show = i => {
    cur = i; groups.forEach((g, j) => { g.style.opacity = j === i ? 1 : 0.38; });
    (cfg.lines || []).forEach((l, j) => { const v = l.value(rows[i]); if (v == null) { dots[j].style.display = 'none'; return; } dots[j].setAttribute('cx', cx(i)); dots[j].setAttribute('cy', y(v)); dots[j].style.display = ''; });
    const t = cfg.tip(rows[i]); tip.show(cx(i), (m.t + H - m.b) / 2, t.head, t.rows);
  };
  const hide = () => { cur = null; groups.forEach(g => { g.style.opacity = 1; }); dots.forEach(d => { d.style.display = 'none'; }); tip.hide(); };
  const ov = sv('rect', {x:m.l, y:m.t, width:W - m.l - m.r, height:H - m.t - m.b, fill:'transparent'}, svg);
  ov.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); const i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left - m.l) / band))); show(i); if (cfg.onHover) cfg.onHover(i); });
  ov.addEventListener('pointerleave', () => { hide(); if (cfg.onHover) cfg.onHover(null); });
  keyboard(host, n, () => cur, i => { show(i); if (cfg.onHover) cfg.onHover(i); }, () => { hide(); if (cfg.onHover) cfg.onHover(null); });
  return {show, hide, margins:m};
}

/* ---------- courbes ----------
   cfg.xs : abscisses ; cfg.series : [{label, color, values, area, faded, projFrom}] ; cfg.band : {lo, hi, color}
   cfg.yFmt, cfg.tipFmt, cfg.tipHead(i) ; cfg.xTick(v) → [ligne1, ligne2] ; cfg.tickEvery ; cfg.xDomain
   cfg.markers, cfg.projFrom, cfg.bands : [{x0, x1, color, opacity, label}] ; cfg.dots : [{x, y, label, color}] */
function lines(host, cfg) {
  const {W, H} = reset(host); if (W < 80 || H < 60) return null;
  const xs = cfg.xs, n = xs.length;
  const m = Object.assign({l:52, r:16, t:24, b:cfg.xTick2 ? 40 : 28}, cfg.margins || {});
  const dom = cfg.xDomain || [xs[0], xs[n - 1]], x = lin(dom[0], dom[1], m.l, W - m.r);
  const vals = cfg.series.flatMap(s => s.values.filter(v => v != null && isFinite(v)));
  if (cfg.band) cfg.band.hi.forEach(v => { if (v != null && cfg.bandInScale) vals.push(v); });
  let lo = cfg.yMin != null ? cfg.yMin : Math.min(...vals), hi = cfg.yMax != null ? cfg.yMax : Math.max(...vals);
  if (cfg.zero || cfg.fromZero) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
  // échelle logarithmique : une même pente = une même hausse en pourcentage (cfg.logTicks : graduations proposées)
  let sc;
  if (cfg.logY) {
    const l0 = Math.log(lo) - 0.04, h0 = Math.log(hi) + 0.06, px = (H - m.t - m.b) / (h0 - l0), t = [];
    for (const v of cfg.logTicks || []) { const lv = Math.log(v); if (lv < l0 || lv > h0) continue; if (t.length && (lv - t[t.length - 1]) * px < 24) continue; t.push(lv); }
    sc = {lo:l0, hi:h0, t};
  } else sc = niceScale(lo, hi, Math.max(2, Math.floor((H - m.t - m.b) / 42)));
  const y = lin(sc.lo, sc.hi, H - m.b, m.t);
  const Y = cfg.logY ? v => y(Math.log(v)) : y;
  const svg = sv('svg', {width:W, height:H, viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':cfg.aria || 'Graphique'}, host);
  const cid = 'c' + Math.random().toString(36).slice(2, 8);
  const defs = sv('defs', {}, svg), cp = sv('clipPath', {id:cid}, defs); sv('rect', {x:m.l, y:m.t, width:W - m.l - m.r, height:H - m.t - m.b}, cp);
  for (const b of cfg.bands || []) {
    const x0 = Math.max(m.l, x(b.x0)), x1 = Math.min(W - m.r, x(b.x1));
    if (x1 > x0) { sv('rect', {x:x0, y:m.t, width:x1 - x0, height:H - m.t - m.b, fill:b.color, opacity:b.opacity || 1}, svg); if (b.label && x1 - x0 > 56) text(svg, x0 + 6, m.t + 12, b.label, 'proj-t'); }
  }
  projectionBand(svg, x, cfg.projFrom, m, H, W, cfg.projLabel);
  yAxis(svg, y, sc, m, W, cfg.logY ? t => cfg.yFmt(Math.exp(t)) : cfg.yFmt, cfg.yUnit);
  for (const rl of cfg.refLines || []) {
    const rv = cfg.logY ? Math.log(rl.y) : rl.y; if (rv < sc.lo || rv > sc.hi) continue;
    sv('line', {x1:m.l, x2:W - m.r, y1:Y(rl.y), y2:Y(rl.y), stroke:'var(--text-2)', 'stroke-width':1}, svg);
    if (rl.label) text(svg, m.l + 6, Y(rl.y) - 5, rl.label, 'note-t');
  }
  if (cfg.band) {
    const pts = xs.map((v, i) => [v, cfg.band.lo[i], cfg.band.hi[i]]).filter(p => p[1] != null);
    if (pts.length) sv('path', {d:'M' + pts.map(p => x(p[0]) + ',' + Y(p[2])).join('L') + 'L' + pts.slice().reverse().map(p => x(p[0]) + ',' + Y(p[1])).join('L') + 'Z', fill:cfg.band.color, opacity:0.18, 'clip-path':`url(#${cid})`}, svg);
  }
  for (const s of cfg.series) {
    const pf = s.projFrom != null ? s.projFrom : null;
    let d = '', d2 = '', on = false, on2 = false, areaPts = [];
    s.values.forEach((v, i) => {
      if (v == null || !isFinite(v)) { on = on2 = false; return; }
      const px = x(xs[i]), py = Y(v); areaPts.push([px, py]);
      if (pf != null && xs[i] > pf) {
        if (!on2) { const j = i - 1; d2 += 'M' + (j >= 0 && s.values[j] != null ? x(xs[j]) + ',' + Y(s.values[j]) : px + ',' + py); }
        d2 += 'L' + px + ',' + py; on2 = true;
      } else { d += (on ? 'L' : 'M') + px + ',' + py; on = true; }
    });
    if (s.area && areaPts.length) sv('path', {d:'M' + areaPts.map(p => p.join(',')).join('L') + `L${areaPts[areaPts.length - 1][0]},${y(cfg.logY ? sc.lo : Math.max(sc.lo, 0))}L${areaPts[0][0]},${y(cfg.logY ? sc.lo : Math.max(sc.lo, 0))}Z`, fill:s.color, opacity:0.12, 'clip-path':`url(#${cid})`}, svg);
    const dash = s.dash ? {'stroke-dasharray':s.dash} : {};   // s.dash : courbe de référence en pointillés
    if (d) sv('path', Object.assign({d, fill:'none', stroke:s.color, 'stroke-width':s.width || 2, 'stroke-linejoin':'round', 'stroke-linecap':'round', 'clip-path':`url(#${cid})`}, dash), svg);
    if (d2) sv('path', Object.assign({d:d2, fill:'none', stroke:s.color, 'stroke-width':s.width || 2, opacity:0.5, 'stroke-linejoin':'round', 'stroke-linecap':'round', 'clip-path':`url(#${cid})`}, dash), svg);
  }
  if (cfg.endLabels) {
    // étiquette au bout de chaque courbe, écartée de ses voisines de 13 px au plus
    const ends = cfg.series.map(s => { let i = s.values.length - 1; while (i > 0 && (s.values[i] == null || !isFinite(s.values[i]))) i--; return {s, px:x(xs[i]), py:Y(s.values[i])}; }).sort((a, b) => a.py - b.py);
    for (let k = 1; k < ends.length; k++) if (ends[k].py - ends[k - 1].py < 13) ends[k].py = ends[k - 1].py + 13;
    for (const e of ends) text(svg, e.px + 6, e.py + 4, e.s.short || e.s.label, 'note-t');
  }
  markerLines(svg, x, cfg.markers, m, H, W);
  for (const dt of cfg.dots || []) {
    const px = x(dt.x), py = Y(dt.y);
    sv('circle', {cx:px, cy:py, r:dt.r || 5, fill:dt.color, stroke:'var(--surface)', 'stroke-width':2}, svg);
    if (dt.label) { const right = px + 170 < W; text(svg, right ? px + 10 : px - 10, py - 10, dt.label, 'note-t strong', right ? 'start' : 'end'); }
  }
  // axe horizontal
  const ax = sv('g', {class:'ax'}, svg), span = dom[1] - dom[0];
  let step = cfg.tickEvery || niceStep(span, Math.max(2, Math.floor((W - m.l - m.r) / 60)));
  while ((W - m.l - m.r) / (span / step) < 38) step *= 2;               // pas de chiffres qui se touchent
  const t0 = cfg.tickFrom != null ? cfg.tickFrom : Math.ceil(dom[0] / step) * step;
  for (let v = t0; v <= dom[1] + 1e-9; v += step) {
    const t = cfg.xTick ? cfg.xTick(v) : [String(v)];
    text(ax, x(v), H - m.b + 16, t[0], 'ax-t', 'middle'); if (t[1]) text(ax, x(v), H - m.b + 30, t[1], 'ax-s', 'middle');
  }
  if (cfg.xLabels) { text(ax, m.l - 8, H - m.b + 16, cfg.xLabels[0], 'ax-u', 'end'); if (cfg.xLabels[1]) text(ax, m.l - 8, H - m.b + 30, cfg.xLabels[1], 'ax-u', 'end'); }
  // survol
  const tip = tooltip(host), cross = sv('line', {x1:0, x2:0, y1:m.t, y2:H - m.b, stroke:'var(--text-3)'}, svg); cross.style.display = 'none';
  const dots = cfg.series.map(s => { const c = sv('circle', {r:4, fill:s.color, stroke:'var(--surface)', 'stroke-width':2}, svg); c.style.display = 'none'; return c; });
  let cur = null;
  const show = i => {
    if (i == null || i < 0 || i >= n) return; cur = i; const px = x(xs[i]);
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.style.display = '';
    cfg.series.forEach((s, j) => { const v = s.values[i]; if (v == null || !isFinite(v)) { dots[j].style.display = 'none'; return; } dots[j].setAttribute('cx', px); dots[j].setAttribute('cy', Y(v)); dots[j].style.display = ''; });
    const extra = cfg.tipExtra ? cfg.tipExtra(i) : [];
    tip.show(px, (m.t + H - m.b) / 2, cfg.tipHead ? cfg.tipHead(i) : String(xs[i]),
      cfg.series.map(s => ({color:s.color, value:s.values[i] == null || !isFinite(s.values[i]) ? '—' : (cfg.tipFmt || cfg.yFmt)(s.values[i]), label:s.label})).concat(extra));
  };
  const hide = () => { cur = null; cross.style.display = 'none'; dots.forEach(d => { d.style.display = 'none'; }); tip.hide(); };
  const near = px => { const v = x.inv(px); let bi = 0; xs.forEach((q, i) => { if (Math.abs(q - v) < Math.abs(xs[bi] - v)) bi = i; }); return bi; };
  const ov = sv('rect', {x:m.l, y:m.t, width:W - m.l - m.r, height:H - m.t - m.b, fill:'transparent'}, svg);
  ov.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); const i = near(e.clientX - r.left); show(i); if (cfg.onHover) cfg.onHover(i); });
  ov.addEventListener('pointerleave', () => { hide(); if (cfg.onHover) cfg.onHover(null); });
  keyboard(host, n, () => cur, i => { show(i); if (cfg.onHover) cfg.onHover(i); }, () => { hide(); if (cfg.onHover) cfg.onHover(null); });
  return {show, hide};
}


/* ---------- pyramide des âges ----------
   cfg.men, cfg.women : effectifs par âge (0 à 100) ; cfg.max : échelle fixe (pour comparer les années)
   cfg.colorOf(age) ; cfg.bracket : {from, to, label} (âges) ; cfg.tip(age) → {head, rows} ; cfg.fmt */
function pyramid(host, cfg) {
  const {W, H} = reset(host); if (W < 120 || H < 120) return null;
  const n = cfg.men.length, m = {t:26, b:30, l:12, r:12}, gap = 34;
  const cx = W / 2, half = (W - m.l - m.r - gap) / 2;
  const rowH = (H - m.t - m.b) / n, barH = Math.max(1, rowH - (rowH > 3 ? 0.8 : 0.3));
  const xs = v => v / cfg.max * half, yAge = a => H - m.b - (a + 1) * rowH;
  const svg = sv('svg', {width:W, height:H, viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':cfg.aria || 'Pyramide des âges'}, host);
  // graduations horizontales
  const ax = sv('g', {class:'ax'}, svg), st = niceStep(cfg.max, Math.max(1, Math.floor(half / 70)));
  for (let v = 0; v <= cfg.max + 1e-9; v += st) for (const sgn of [-1, 1]) {
    const px = cx + sgn * (gap / 2 + xs(v));
    sv('line', {x1:px, x2:px, y1:m.t, y2:H - m.b, stroke:v === 0 ? 'var(--axis)' : 'var(--grid)'}, ax);
    if (v > 0 || sgn > 0) text(ax, px, H - m.b + 16, cfg.fmt(v), 'ax-t', 'middle');
  }
  text(svg, cx - gap / 2 - 4, m.t - 10, 'Hommes', 'note-t strong', 'end');
  text(svg, cx + gap / 2 + 4, m.t - 10, 'Femmes', 'note-t strong', 'start');
  const bars = sv('g', {}, svg), rows = [];
  for (let a = 0; a < n; a++) {
    const yy = yAge(a), c = cfg.colorOf(a), g = sv('g', {}, bars);
    sv('rect', {x:cx - gap / 2 - xs(cfg.men[a]), y:yy, width:xs(cfg.men[a]), height:barH, fill:c}, g);
    sv('rect', {x:cx + gap / 2, y:yy, width:xs(cfg.women[a]), height:barH, fill:c}, g);
    rows.push(g);
  }
  for (let a = 0; a < n; a += 10) text(svg, cx, yAge(a) + rowH / 2 + 4, String(a), 'ax-t', 'middle');
  text(svg, cx, m.t - 10, 'âge', 'ax-u', 'middle');
  if (cfg.bracket && cfg.bracket.to >= 0 && cfg.bracket.from <= n - 1) {
    const a0 = Math.max(0, cfg.bracket.from), a1 = Math.min(n - 1, cfg.bracket.to);
    const bx = W - m.r - 4, y0 = yAge(a1), y1 = yAge(a0) + rowH;
    sv('path', {d:`M${bx - 6},${y0}H${bx}V${y1}H${bx - 6}`, fill:'none', stroke:cfg.bracket.color, 'stroke-width':2}, svg);
    text(svg, bx - 10, (y0 + y1) / 2 + 4, cfg.bracket.label, 'note-t strong', 'end');
  }
  const tip = tooltip(host); let cur = null;
  const show = a => { cur = a; rows.forEach((g, k) => { g.style.opacity = k === a ? 1 : 0.55; }); const t = cfg.tip(a); tip.show(cx + gap / 2 + xs(cfg.women[a]), yAge(a), t.head, t.rows); };
  const hide = () => { cur = null; rows.forEach(g => { g.style.opacity = 1; }); tip.hide(); };
  const ov = sv('rect', {x:m.l, y:m.t, width:W - m.l - m.r, height:H - m.t - m.b, fill:'transparent'}, svg);
  ov.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); const a = Math.floor((H - m.b - (e.clientY - r.top)) / rowH); if (a >= 0 && a < n) show(a); });
  ov.addEventListener('pointerleave', hide);
  host.onkeydown = e => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); show(Math.max(0, Math.min(n - 1, (cur == null ? 40 : cur) + (e.key === 'ArrowUp' ? 1 : -1)))); };
  host.onblur = hide;
  return {show, hide};
}


/* ---------- barres de part et d'autre de zéro (gains et pertes) ----------
   cfg.xs, cfg.values ; cfg.pos / cfg.neg : couleurs ; cfg.xTick(x) → [ligne1, ligne2] ; cfg.tickEvery ; cfg.tip(i) → {head, rows} */
function divBars(host, cfg) {
  const {W, H} = reset(host); if (W < 80 || H < 80) return null;
  const xs = cfg.xs, n = xs.length, m = {l:52, r:14, t:22, b:40};
  const band = (W - m.l - m.r) / n, bw = Math.max(2, Math.min(18, band * 0.72)), cx = i => m.l + band * (i + 0.5);
  const vals = cfg.values.filter(v => v != null && isFinite(v));
  const sc = niceScale(Math.min(0, ...vals), Math.max(0, ...vals), Math.max(3, Math.floor((H - m.t - m.b) / 40)));
  const y = lin(sc.lo, sc.hi, H - m.b, m.t);
  const svg = sv('svg', {width:W, height:H, viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':cfg.aria || 'Gains et pertes'}, host);
  yAxis(svg, y, sc, m, W, cfg.yFmt, cfg.yUnit);
  const g = sv('g', {}, svg), bars = [];
  cfg.values.forEach((v, i) => {
    if (v == null || !isFinite(v)) { bars.push(null); return; }
    const y0 = y(0), y1 = y(v), h = Math.abs(y1 - y0), top = Math.min(y0, y1), r = Math.min(3, h, bw / 2), x0 = cx(i) - bw / 2;
    // bout arrondi côté valeur, carré côté zéro
    const d = v >= 0
      ? `M${x0},${y0}V${top + r}Q${x0},${top} ${x0 + r},${top}H${x0 + bw - r}Q${x0 + bw},${top} ${x0 + bw},${top + r}V${y0}Z`
      : `M${x0},${y0}V${top + h - r}Q${x0},${top + h} ${x0 + r},${top + h}H${x0 + bw - r}Q${x0 + bw},${top + h} ${x0 + bw},${top + h - r}V${y0}Z`;
    bars.push(h > 0.3 ? sv('path', {d, fill:v >= 0 ? cfg.pos : cfg.neg}, g) : null);
  });
  markerLines(svg, v => m.l + (v - xs[0]) * band, cfg.markers, m, H, W);
  const ax = sv('g', {class:'ax'}, svg), every = cfg.tickEvery || 10;
  xs.forEach((v, i) => { if (v % every) return; const t = cfg.xTick ? cfg.xTick(v) : [String(v)]; text(ax, cx(i), H - m.b + 16, t[0], 'ax-t', 'middle'); if (t[1]) text(ax, cx(i), H - m.b + 30, t[1], 'ax-s', 'middle'); });
  if (cfg.xLabels) { text(ax, m.l - 8, H - m.b + 16, cfg.xLabels[0], 'ax-u', 'end'); if (cfg.xLabels[1]) text(ax, m.l - 8, H - m.b + 30, cfg.xLabels[1], 'ax-u', 'end'); }
  const tip = tooltip(host); let cur = null;
  const show = i => { cur = i; bars.forEach((b, k) => { if (b) b.style.opacity = k === i ? 1 : 0.4; }); const t = cfg.tip(i); tip.show(cx(i), (m.t + H - m.b) / 2, t.head, t.rows); };
  const hide = () => { cur = null; bars.forEach(b => { if (b) b.style.opacity = 1; }); tip.hide(); };
  const ov = sv('rect', {x:m.l, y:m.t, width:W - m.l - m.r, height:H - m.t - m.b, fill:'transparent'}, svg);
  ov.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); const i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left - m.l) / band))); if (cfg.values[i] != null) show(i); });
  ov.addEventListener('pointerleave', hide);
  keyboard(host, n, () => cur, show, hide);
  return {show, hide};
}

const CHARTS = {columns, lines, pyramid, divBars, tooltip, niceScale, niceStep};
root.RETRAITE_CHARTS = CHARTS;
})(typeof self !== 'undefined' ? self : this);

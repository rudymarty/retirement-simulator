#!/usr/bin/env node
// Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
// Vérifie que chaque graphique reste dans sa carte, onglet par onglet, aux tailles d'écran courantes :
//  - la zone du graphique (.plot) ne dépasse ni le bas ni les côtés de sa carte ;
//  - le dessin (svg) a la taille de sa zone (sinon il a été dessiné avant un changement de mise en page et n'a pas été
//    redessiné : bande vide sous le graphique, ou dessin qui déborde).
// Chrome sans interface est piloté en temps réel par son protocole de débogage (WebSocket et fetch de Node, aucune
// dépendance) : avec --virtual-time-budget, les ResizeObserver ne se déclenchent pas comme dans un navigateur.
// Usage : node tools/verifier-graphiques.mjs [1280x800 ...]      (défaut : neuf tailles, de 1920×1080 à 1000×900)
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const page = pathToFileURL(join(root, 'dist', 'simulateur-retraite.html')).href;
const chrome = process.env.CHROME || execFileSync('bash', ['-c', 'source tools/chrome.sh && printf %s "$CHROME"'], {cwd: root}).toString();
const sizes = process.argv.slice(2).length ? process.argv.slice(2)
  : ['1920x1080', '1680x1050', '1536x864', '1440x900', '1366x768', '1280x800', '1280x1400', '1100x800', '1000x900'];

// Code exécuté dans la page : ouvre chaque onglet, attend en temps réel, mesure.
const probe = `new Promise(done => {
  const tabs = ['cycle', 'rend', 'gen', 'ctx', 'cost', 'demo', 'mix', 'regles', 'prof', 'table', 'meth'], out = [];
  const check = t => {
    for (const p of document.querySelectorAll('.view:not([hidden]) .plot')) {
      if (!p.offsetParent) continue;
      const c = p.closest('.card') || p.parentElement, r = p.getBoundingClientRect(), k = c.getBoundingClientRect();
      const s = p.querySelector(':scope > svg'), id = p.id || (c.querySelector('h3') || {}).textContent || '?';
      if (r.bottom > k.bottom + 2) out.push(t + ' « ' + id + ' » dépasse en bas de ' + Math.round(r.bottom - k.bottom) + ' px');
      if (r.right > k.right + 2 || r.left < k.left - 2) out.push(t + ' « ' + id + ' » dépasse sur le côté');
      if (s) {
        const sw = +s.getAttribute('width'), sh = +s.getAttribute('height');
        if (sw && sh && (Math.abs(sw - p.clientWidth) > 2 || Math.abs(sh - p.clientHeight) > 2))
          out.push(t + ' « ' + id + ' » dessin ' + sw + '×' + sh + ' pour une zone ' + p.clientWidth + '×' + p.clientHeight);
      }
    }
  };
  let i = 0;
  const next = () => {
    if (i >= tabs.length) return done(innerWidth + '×' + innerHeight + ' : ' + (out.length ? out.join(' ; ') : 'aucun graphique hors de sa carte'));
    const t = tabs[i++], b = document.getElementById('tab-' + t);
    if (b) b.click();
    setTimeout(() => { check(t); next(); }, 700);
  };
  setTimeout(next, 1500);
})`;

async function run(size) {
  const [w, h] = size.split('x');
  const dir = mkdtempSync(join(tmpdir(), 'graphiques-'));
  const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0',
    '--user-data-dir=' + dir, '--window-size=' + w + ',' + h, page], {stdio: ['ignore', 'ignore', 'pipe']});
  try {
    const port = await new Promise((ok, ko) => {
      let buf = '';
      proc.stderr.on('data', d => { buf += d; const m = buf.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//); if (m) ok(m[1]); });
      proc.on('exit', () => ko(new Error('Chrome s\'est arrêté')));
      setTimeout(() => ko(new Error('Chrome ne répond pas')), 20000);
    });
    let target;
    for (let k = 0; k < 50 && !target; k++) {
      const list = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
      target = list.find(x => x.type === 'page' && x.url.startsWith('file:'));
      if (!target) await new Promise(r => setTimeout(r, 100));
    }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise(r => ws.addEventListener('open', r, {once: true}));
    let id = 0;
    const evaluate = expression => new Promise(r => {
      const me = ++id;
      const on = e => { const m = JSON.parse(e.data); if (m.id === me) { ws.removeEventListener('message', on); r(m); } };
      ws.addEventListener('message', on);
      ws.send(JSON.stringify({id: me, method: 'Runtime.evaluate', params: {expression, awaitPromise: true, returnByValue: true}}));
    });
    // attendre la fin du chargement : sinon la page peut finir de se charger pendant la mesure (« Execution context was
    // destroyed », vu avec le Chromium « headless shell »), et réessayer si cela arrive quand même
    let res;
    for (let k = 0; k < 3; k++) {
      for (let t = 0; t < 100; t++) {
        const st = await evaluate('document.readyState');
        if (st.result?.result?.value === 'complete') break;
        await new Promise(r => setTimeout(r, 100));
      }
      res = await evaluate(probe);
      if (!/context was destroyed/i.test(res.error?.message || '')) break;
    }
    ws.close();
    return res.result?.result?.value ?? JSON.stringify(res.error || res.result?.exceptionDetails || res);
  } finally {
    proc.kill();
    await new Promise(r => setTimeout(r, 200));
    rmSync(dir, {recursive: true, force: true});
  }
}

let bad = 0;
for (const s of sizes) {
  const line = await run(s);
  if (!line.includes('aucun graphique')) bad++;
  console.log(line);
}
process.exit(bad ? 1 : 0);

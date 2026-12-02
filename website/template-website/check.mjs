// Checks the site in Chromium (template-website): every page of website.json at every width and theme, reduced
// motion and no JavaScript, the theme button, the tabs, the page of a wrong address. Writes full-page pictures to
// look at, and fails on a console error, a failed request, a broken picture, a dead anchor or link of the site, a
// horizontal scroll, an element never revealed or a wrong theme.
//
//   node template-website/check.mjs [output folder]      # default: build/check, in the repository
//
// website.json, at the root of the repository (every key is optional):
//   "pages":    [{ "path": "", "name": "en" }, { "path": "fr/", "name": "fr" }]   the pages (default: the home page)
//   "settle":   1600          milliseconds to wait once scrolled through (counters, animations that play once)
//   "revealed": ".reveal"     what must be visible without JavaScript
//   "optional": ["docs/"]     folders of built files kept out of git: their links are checked only when present
//   "extra":    "tools/check-more.mjs"   a module whose default export runs more checks:
//               async ({ browser, open, base, out, problems, views, config }) => {}
//   "site":     "site"        the folder of the site
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CONFIG, ROOT, SITE, serve } from './serve.mjs';

const OUT = resolve(process.argv[2] || join(ROOT, 'build', 'check'));
mkdirSync(OUT, { recursive: true });
const PAGES = CONFIG.pages || [{ path: '', name: 'en' }];
const SETTLE = CONFIG.settle ?? 1600;
const REVEALED = CONFIG.revealed || '.reveal';
const OPTIONAL = (CONFIG.optional || []).filter((folder) => {
  const there = existsSync(join(SITE, folder));
  if (!there) console.log(`no ${folder} in the site: its links are not checked (a built folder, copied by a sync script)`);
  return !there;
});

const server = await serve();
const BASE = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch();
const problems = [];

const VIEWS = [
  { name: 'desktop-light', width: 1440, height: 900, scheme: 'light' },
  { name: 'desktop-dark', width: 1440, height: 900, scheme: 'dark' },
  { name: 'tablet-light', width: 820, height: 1180, scheme: 'light' },
  { name: 'phone-light', width: 390, height: 844, scheme: 'light' },
  { name: 'phone-dark', width: 390, height: 844, scheme: 'dark' },
];

async function open(view, options = {}, path = '') {
  const context = await browser.newContext({ viewport: { width: view.width, height: view.height }, colorScheme: view.scheme, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`page error: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  return { context, page, errors };
}

async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(SETTLE);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

for (const { path, name: lang } of PAGES) for (const base of VIEWS) {
  const view = { ...base, name: `${lang}-${base.name}` };
  const { context, page, errors } = await open(view, {}, path);
  await scrollThrough(page);
  const report = await page.evaluate(() => {
    const ids = new Set([...document.querySelectorAll('[id]')].map((e) => e.id));
    return {
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).map((i) => i.src),
      anchors: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((id) => id && !ids.has(id)),
      links: [...document.querySelectorAll('a[href]')].map((a) => a.href).filter((h) => h.startsWith(location.origin) && !h.includes('#')),
      hidden: [...document.querySelectorAll('.reveal:not(.in)')].filter((e) => e.offsetParent !== null).length,
      theme: document.documentElement.dataset.theme,
    };
  });
  if (report.overflow > 0) problems.push(`${view.name}: horizontal scroll of ${report.overflow} px`);
  if (report.broken.length) problems.push(`${view.name}: broken pictures ${report.broken.join(', ')}`);
  if (report.anchors.length) problems.push(`${view.name}: dead anchors ${report.anchors.join(', ')}`);
  if (report.hidden) problems.push(`${view.name}: ${report.hidden} elements never revealed`);
  if (report.theme !== view.scheme) problems.push(`${view.name}: theme ${report.theme}, expected ${view.scheme}`);
  if (base.name === 'desktop-light') {
    for (const link of new Set(report.links)) {
      if (OPTIONAL.some((folder) => new URL(link).pathname.startsWith(`/${folder}`))) continue;
      const response = await context.request.get(link);
      if (!response.ok()) problems.push(`${view.name}: dead link ${link} (HTTP ${response.status()})`);
    }
  }
  problems.push(...errors.map((e) => `${view.name}: ${e}`));
  // A full-page capture replays the CSS animations: 'disabled' shows each one in its final state, as on the screen
  await page.screenshot({ path: join(OUT, `${view.name}.png`), fullPage: true, animations: 'disabled' });
  await page.screenshot({ path: join(OUT, `${view.name}-top.png`) });
  console.log(`${view.name}: done`);
  await context.close();
}

// The theme button: automatic -> light -> dark, kept after a reload
{
  const { context, page, errors } = await open(VIEWS[0], {}, PAGES[0].path);
  if (await page.locator('#theme').count()) {
    await page.click('#theme');
    await page.click('#theme');
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.reload();
    const kept = await page.evaluate(() => document.documentElement.dataset.theme);
    if (theme !== 'dark' || kept !== 'dark') problems.push(`theme button: ${theme}, after a reload ${kept}`);
  }
  problems.push(...errors.map((e) => `theme button: ${e}`));
  await context.close();
}

// The tabs of every page: a click on the last tab of each list shows its panel and hides the others
for (const { path, name: lang } of PAGES) {
  const { context, page } = await open(VIEWS[0], {}, path);
  const lists = await page.locator('[role="tablist"]').count();
  for (let l = 0; l < lists; l++) {
    const tabs = page.locator('[role="tablist"]').nth(l).locator('[role="tab"]');
    const ids = await tabs.evaluateAll((all) => all.map((t) => t.getAttribute('aria-controls') || t.dataset.tab));
    await tabs.last().click();
    const shown = await page.evaluate((ids) => ids.map((id) => !document.getElementById(id)?.hidden), ids);
    if (shown.some((s, i) => s !== (i === ids.length - 1))) problems.push(`${lang} tabs ${l + 1}: shown ${shown.join(', ')} after a click on the last tab`);
  }
  await context.close();
}

// Reduced motion: everything readable at once; no JavaScript: everything shown
for (const [name, options] of [['reduced-motion', { reducedMotion: 'reduce' }], ['no-javascript', { javaScriptEnabled: false }]]) {
  const { context, page } = await open(VIEWS[0], options, PAGES[0].path);
  await page.waitForTimeout(800);
  const invisible = await page.evaluate((selector) => [...document.querySelectorAll(selector)]
    .filter((e) => e.getClientRects().length && Number(getComputedStyle(e).opacity) < 0.99).length, REVEALED);
  if (name === 'no-javascript' && invisible) problems.push(`${name}: ${invisible} elements invisible`);
  await page.screenshot({ path: join(OUT, `${name}.png`) });
  await context.close();
}

// A wrong address: the 404 page
{
  const { context, page } = await open(VIEWS[0], {}, 'no-such-page');
  if (!(await page.locator('h1').count())) problems.push('404: no page');
  await context.close();
}

// The checks of the site itself
if (CONFIG.extra) {
  const extra = await import(pathToFileURL(join(ROOT, CONFIG.extra)).href);
  await extra.default({ browser, open, base: BASE, out: OUT, problems, views: VIEWS, config: CONFIG });
}

await browser.close();
server.close();
console.log(problems.length ? `\n${problems.length} problems:\n- ${problems.join('\n- ')}` : '\nno problem found');
console.log(`pictures: ${OUT}`);
process.exit(problems.length ? 1 : 0);

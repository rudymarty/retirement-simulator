// Assemble le simulateur à partir des sources :
//   dist/donnees.js            les données de data/ (CSV et JSON) en un script, chargé par index.html
//   dist/simulateur-retraite.html  la page complète en un seul fichier (styles, scripts et données intégrés)
// dist/ n'est pas versionné : relancer « npm run build » après chaque modification de data/.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
const loadData = createRequire(import.meta.url)('./load-data.cjs');
const outDir = join(root, 'dist');
mkdirSync(outDir, {recursive:true});

// 1. données : JavaScript plutôt que JSON, pour garder Infinity (tranches sans plafond)
const data = loadData();
const json = JSON.stringify(data, (k, v) => v === Infinity ? '__INFINITY__' : v).replace(/"__INFINITY__"/g, 'Infinity');
const dataJs = `/* Généré par tools/build.mjs à partir de data/ : ne pas modifier à la main. */\nself.RETRAITE_DATA = ${json};\n`;
writeFileSync(join(outDir, 'donnees.js'), dataJs);

// 2. page en un seul fichier (fonctions de remplacement : le code contient des « $ » à ne pas interpréter)
const safe = js => js.replace(/<\/script/gi, '<\\/script');
let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="(src\/[^"]+\.css)">/g, (_, p) => `<style>\n${read(p)}</style>`);
html = html.replace(/<script src="dist\/donnees\.js"><\/script>/, () => `<script>\n${safe(dataJs)}</script>`);
html = html.replace(/<script src="(src\/[^"]+\.js)"><\/script>/g, (_, p) => `<script>\n${safe(read(p))}</script>`);
// fragment : l'hébergeur fournit doctype, html, head, body et la balise viewport
html = html
  .replace(/<!doctype html>\s*/i, '')
  .replace(/<\/?(html|head|body)\b[^>]*>\s*/gi, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '');
const out = join(outDir, 'simulateur-retraite.html');
writeFileSync(out, html);

const n = data.META.datasets.length;
console.log(`dist/donnees.js : ${n} jeux de données, ${Object.keys(data.META.parametres).length} paramètres, ${Object.keys(data.SOURCES).length} sources`);
console.log(`dist/simulateur-retraite.html : ${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko`);

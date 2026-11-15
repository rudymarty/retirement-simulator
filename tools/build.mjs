// Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
// Assemble le simulateur à partir des sources :
//   dist/simulateur-retraite.html  LE fichier à partager : page complète en un seul fichier HTML
//                                  (styles, scripts et données intégrés), qui s'ouvre dans tout navigateur
//   build/donnees.js               les données de data/ (CSV et JSON) en un script, chargé par index.html
//   build/artefact.html            la même page sans doctype ni <html>, <head>, <body> : version publiée sur claude.ai,
//                                  dont l'hébergeur fournit lui-même l'enveloppe
// dist/ et build/ ne sont pas versionnés : relancer « npm run build » après chaque modification.
import {readFileSync, writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
const loadData = createRequire(import.meta.url)('./load-data.cjs');
const distDir = join(root, 'dist'), buildDir = join(root, 'build');
rmSync(distDir, {recursive:true, force:true});                 // dist/ ne contient que la page finale
mkdirSync(distDir, {recursive:true}); mkdirSync(buildDir, {recursive:true});
const SIGN = 'Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026)';

// 1. données : JavaScript plutôt que JSON, pour garder Infinity (tranches sans plafond)
const data = loadData();
const json = JSON.stringify(data, (k, v) => v === Infinity ? '__INFINITY__' : v).replace(/"__INFINITY__"/g, 'Infinity');
const dataJs = `/* Généré par tools/build.mjs à partir de data/ : ne pas modifier à la main. ${SIGN}. */\nself.RETRAITE_DATA = ${json};\n`;
writeFileSync(join(buildDir, 'donnees.js'), dataJs);

// 2. page en un seul fichier (fonctions de remplacement : le code contient des « $ » à ne pas interpréter)
const safe = js => js.replace(/<\/script/gi, '<\\/script');
let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="(src\/[^"]+\.css)">/g, (_, p) => `<style>\n${read(p)}</style>`);
html = html.replace(/<script src="build\/donnees\.js"><\/script>/, () => `<script>\n${safe(dataJs)}</script>`);
html = html.replace(/<script src="(src\/[^"]+\.js)"><\/script>/g, (_, p) => `<script>\n${safe(read(p))}</script>`);
const page = join(distDir, 'simulateur-retraite.html');
writeFileSync(page, html);

// 3. version publiée : l'hébergeur fournit doctype, html, head, body et la balise viewport
const fragment = html
  .replace(/<!doctype html>\s*/i, '')
  .replace(/<\/?(html|head|body)\b[^>]*>\s*/gi, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '');
writeFileSync(join(buildDir, 'artefact.html'), fragment);

const n = data.META.datasets.length;
console.log(`build/donnees.js : ${n} jeux de données, ${Object.keys(data.META.parametres).length} paramètres, ${Object.keys(data.SOURCES).length} sources`);
console.log(`build/artefact.html : version publiée sur claude.ai`);
console.log(`dist/simulateur-retraite.html : ${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko, fichier unique à partager`);

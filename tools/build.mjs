// Assemble la page en un seul fichier HTML autonome (styles et scripts intégrés) dans dist/.
// Sert au partage et à la publication ; la version de travail reste index.html + src/.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
let html = read('index.html');

// styles et scripts locaux : remplacés par leur contenu (fonction de remplacement, pour ne pas interpréter les « $ » du code)
html = html.replace(/<link rel="stylesheet" href="(src\/[^"]+\.css)">/g, (_, p) => `<style>\n${read(p)}</style>`);
html = html.replace(/<script src="(src\/[^"]+\.js)"><\/script>/g, (_, p) => `<script>\n${read(p).replace(/<\/script/gi, '<\\/script')}</script>`);

// fichier « fragment » : l'hébergeur fournit doctype, html, head, body et la balise viewport
html = html
  .replace(/<!doctype html>\s*/i, '')
  .replace(/<\/?(html|head|body)\b[^>]*>\s*/gi, '')
  .replace(/<meta name="viewport"[^>]*>\s*/i, '');

const out = join(root, 'dist', 'simulateur-retraite.html');
mkdirSync(dirname(out), {recursive:true});
writeFileSync(out, html);
console.log(`${out} (${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko)`);

// A small static server for the site, to look at it locally (template-website):
//   node template-website/serve.mjs [port]        then http://localhost:8000/
// It serves the folder of the site (website.json "site", default site/) as a static host does: a folder without
// its final slash is redirected to it, and a missing file gets 404.html with the status 404.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const CONFIG = existsSync(join(ROOT, 'website.json')) ? JSON.parse(readFileSync(join(ROOT, 'website.json'), 'utf8')) : {};
export const SITE = resolve(ROOT, CONFIG.site || 'site');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf', '.json': 'application/json',
  '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml',
};

export function serve(port = 0) {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = normalize(join(SITE, path));
    if (!file.startsWith(SITE)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) {
      // As GitHub Pages: a folder without its final slash is redirected to it.
      if (!path.endsWith('/')) {
        res.writeHead(301, { Location: `${path}/` }).end();
        return;
      }
      file = join(file, 'index.html');
    }
    const found = existsSync(file);
    res.writeHead(found ? 200 : 404, { 'Content-Type': TYPES[found ? extname(file).toLowerCase() : '.html'] || 'application/octet-stream' });
    createReadStream(found ? file : join(SITE, '404.html')).pipe(res);
  });
  return new Promise((ok) => server.listen(port, '127.0.0.1', () => ok(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = await serve(Number(process.argv[2] || 8000));
  console.log(`http://localhost:${server.address().port}/`);
}

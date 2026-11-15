// Standalone export of the deck: one HTML file that works when opened from the disk (file://), with no server and no
// network: animations, clicks, menu, overview, notes (template-presentation).
//   npm run export-html   (node template-presentation/tools/standalone.mjs, from the deck folder)
//   -> standalone/<exportFilename of the headmatter>.html
//
// Browsers do not load modules, code chunks or fonts from file:// URLs, so the deck is built as one script with its
// fonts inlined (DECK_STANDALONE=1, see vite.config.ts), then the script, the style sheet and the pictures of public/
// are put into the HTML page (pictures as data: URLs).
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, extname, join, posix, relative } from 'node:path'

// The deck is the current folder (npm runs its scripts there); its name is the exportFilename of the headmatter.
const deck = process.cwd()
const headmatter = readFileSync(join(deck, 'slides.md'), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] || ''
const name = headmatter.match(/^exportFilename:\s*['"]?([^'"\n]+?)['"]?\s*$/m)?.[1] || 'slides'
const output = join(deck, 'standalone', `${name}.html`)
const build = mkdtempSync(join(tmpdir(), 'deck-standalone-'))
const types = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' }

try {
  execFileSync(process.execPath, [join(deck, 'node_modules/@slidev/cli/bin/slidev.mjs'), 'build', '--base', './',
    '--out', build], { cwd: deck, stdio: 'inherit', env: { ...process.env, DECK_STANDALONE: '1' } })

  // The pictures copied from public/, by path relative to the page: screens/portal.png -> data:image/png;base64,...
  const pictures = new Map()
  const walk = dir => readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const file = join(dir, entry.name)
    if (entry.isDirectory())
      return walk(file)
    const type = types[extname(entry.name).toLowerCase()]
    if (type)
      pictures.set(relative(build, file), `data:${type};base64,${readFileSync(file).toString('base64')}`)
  })
  walk(build)

  const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // A picture named by its path in the code or the page: "/screens/x.png", `./logo.svg`... -> its data: URL
  const inlinePaths = (text) => {
    for (const [path, url] of pictures)
      text = text.replace(new RegExp(`(["'\`])\\.?/${escape(path)}\\1`, 'g'), (_, quote) => `${quote}${url}${quote}`)
    return text
  }

  let page = readFileSync(join(build, 'index.html'), 'utf8')
  const script = page.match(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/)
  const style = page.match(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/)
  if (!script || !style)
    throw new Error('unexpected build: the page should load one script and one style sheet (see vite.config.ts)')

  let code = readFileSync(join(build, script[1]), 'utf8')
  // pictures of the templates, relative to the script: new URL(`../screens/x.png`, import.meta.url)
  code = code.replace(/new URL\((["'`])([^"'`]+)\1,\s*import\.meta\.url\)/g, (match, _, path) => {
    const url = pictures.get(posix.join(posix.dirname(script[1]), path))
    return url ? `new URL(${JSON.stringify(url)})` : match
  })
  // "</script" or "<!--" in a string of the code would end or disturb the script element of the page
  code = inlinePaths(code).replaceAll('</script', '\\x3C/script').replaceAll('<!--', '\\x3C!--')

  let css = readFileSync(join(build, style[1]), 'utf8')
  css = css.replace(/url\((["']?)([^)"']+)\1\)/g, (match, _, path) => {
    const url = pictures.get(posix.join(posix.dirname(style[1]), path))
    return url ? `url(${url})` : match
  })

  page = page
    .replace(/^\s*<link rel="preload" as="image"[^>]*>\n/gm, '') // preloads of files that are not there any more
    .replace(script[0], () => `<script type="module">\n${code}\n</script>`)
    .replace(style[0], () => `<style>\n${css.replaceAll('</style', '\\3C/style')}\n</style>`)
  page = inlinePaths(page)

  // nothing may be left to load from the disk
  const left = [...pictures.keys(), 'assets/'].filter(path => ['"', '`', '\'', ''].some(end =>
    end ? page.includes(`/${path}${end}`) : page.includes(`./${path}`)))
  if (left.length)
    throw new Error(`still referenced by path: ${left.join(', ')}`)

  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, page)
  const size = (Buffer.byteLength(page) / 1024 / 1024).toFixed(1)
  console.log(`\n${relative(deck, output)}: ${size} MB, open it in a browser`)
}
finally {
  rmSync(build, { recursive: true, force: true })
}

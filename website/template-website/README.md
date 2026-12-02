# template-website

The shared part of this web site: its design, its scripts, its checks. This folder and
`site/assets/template-website/` are copies of the `kit/` of the **template-website** repository
(`~/Projects/tools/templates/template-website`); `VERSION` says which one. Do not change them here: change the
template, then update the copies:

```bash
node ~/Projects/tools/templates/template-website/sync.mjs <repository>            # update both copies
node ~/Projects/tools/templates/template-website/sync.mjs <repository> --check    # do they differ from the template?
```

What belongs to the site is everything else: the pages (`site/index.html`, `site/fr/index.html`, `site/404.html`),
its colours and own components (`site/assets/css/site.css`), its pictures, `website.json`, and `tools/` (its sync
script, its own checks).

## Look at it, check it

Needs Node.js 22.12 or later, and once: `cd template-website && npm ci && npx playwright install chromium`.

```bash
node template-website/serve.mjs              # http://localhost:8000/ (or: python3 -m http.server -d site 8000)
node template-website/check.mjs              # build/check/: full-page pictures, and the list of problems found
```

The check opens every page of `website.json` at 1440, 820 and 390 pixels wide, in light and dark, scrolls through it,
and fails on a console error, a failed request, a broken picture, an anchor without target, a dead link of the site, a
horizontal scroll, an element never revealed, a wrong theme. It also tries the theme button, the last tab of every tab
list, reduced motion, a browser without JavaScript and the page of a wrong address, then the site's own checks
(`extra`). Look at the pictures it writes after each change of the layout.

## website.json

Every key is optional.

| Key        | Meaning                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| `pages`    | the pages to check: `[{"path": "", "name": "en"}, {"path": "fr/", "name": "fr"}]` (default: the home page)    |
| `settle`   | milliseconds to wait once scrolled through: counters, animations that play once (default 1600)                |
| `revealed` | what must be visible without JavaScript (default `.reveal`)                                                   |
| `optional` | folders of built files kept out of git (`["docs/"]`): their links are checked only when they are there        |
| `extra`    | a module of more checks: `export default async ({ browser, open, base, out, problems, views, config }) => {}` |
| `site`     | the folder of the site (default `site`)                                                                       |

## In the pages

```html
<link rel="stylesheet" href="assets/template-website/base.css">      <!-- the design; leave it out to keep your own -->
<link rel="stylesheet" href="assets/css/site.css">                   <!-- your colours and own components -->
<script src="assets/template-website/theme.js" data-key="<product>-theme"></script>
<script src="assets/template-website/site.js" defer></script>
```

`theme.js` sets the theme before the page is drawn (`data-key`: where the visitor's choice is kept). `site.js`: the
theme button `#theme`, the menu `#menu` / `#nav-links`, `.reveal` (comes in), `.count[data-to]` (counts up;
`data-decimals`; thousands grouped, 3,301, or 3 301 in French), `[data-play]` (gets `.play` once in view), the tabs
(`[role=tablist]`, `aria-controls`), the copy buttons (`.copy[data-copy]`). The words of the buttons follow
`<html lang>` (English or French).

## The design

`base.css` holds the design: the bar, the hero and its glow, frames, cards, steps, tabs and panels, two columns, the
dark stage of numbers, tables and pills, callouts, code with a copy button, documentation links, repositories, the
FAQ, the closing, the footer, the reveals, light and dark, three widths. Its tokens are defaults: a site sets its own
in `site.css`, in the same three blocks (`:root` for light, then the two dark ones), as the example of the template
shows. `--warm`, `--warm-2`: the main pair of the brand (primary button, kicker, gradient, glow); `--cool`,
`--cool-2`: the second (links, focus, glow); `--primary-to`, `--primary-shadow`, `--primary-shadow-hover`,
`--card-shadow`, `--stage-bg`, `--stage-glow-a`, `--stage-glow-b`, `--repos` (columns of the repositories).

Pictures made for each theme: `class="for-light"` and `class="for-dark"`. The content security policy of the pages
allows nothing inline: no `style="..."`, no inline script.

## Files

| File                                                 | Content                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------- |
| `site/assets/template-website/base.css`              | the design and its default tokens                             |
| `site/assets/template-website/theme.js`              | the theme, before the page is drawn                           |
| `site/assets/template-website/site.js`               | the interactions                                              |
| `site/assets/template-website/fonts/`                | Inter and JetBrains Mono (SIL Open Font License)              |
| `template-website/check.mjs`                         | the check                                                     |
| `template-website/serve.mjs`                         | the local server (a folder redirected to its slash, 404 page) |
| `template-website/package*.json`, `.npmrc`, `.nvmrc` | Playwright, exact version; safer installs                     |
| `template-website/VERSION`                           | the template version of these copies (written by `sync.mjs`)  |

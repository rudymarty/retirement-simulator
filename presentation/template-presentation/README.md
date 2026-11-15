# template-presentation

The shared look and tools of the Slidev decks: a dark stage with a moving, blurred glow whose colour follows the parts
of the talk, blurred reveals and transitions, building blocks (`kicker`, `card`, `shot`, `footnote`, `flow`), three
components, the fonts and icons, and the export to one HTML file that opens from the disk.

This folder is a copy of the `addon/` folder of the **template-presentation** repository
(`~/Projects/templates/template-presentation`); `VERSION` says which one. Do not change it here: change the template, then
update the copy:

```bash
node ~/Projects/templates/template-presentation/sync.mjs <deck dir>            # update this copy
node ~/Projects/templates/template-presentation/sync.mjs <deck dir> --check    # does it differ from the template?
```

## In the deck

The deck loads it as a Slidev addon, and sets it in its headmatter (the frontmatter of the first slide):

```yaml
addons:
  - '@/template-presentation'
deck:
  seed: heat                     # the seed of the glow of the slides that set no glowSeed
  glow: ['#e8553f', '#f7a440']   # the two main gradients (default: blue #4f7cff to teal #14b8a6)
  glowAccent: ['#2f6fd6', '#38b6f0', 0.22]   # the third, fainter one (default: #4f7cff, #22d3ee, 0.2)
  parts:                         # the rotation of the hue of the glow, in degrees, per part of the talk
    house: 0
    data: 185
  browser:                       # what BrowserFrame shows when a slide gives no url or icon
    url: heat.local:8080
    icon: i-ph-lock-simple-fill text-emerald-300/80
  locale: fr-FR                  # the number format of CountUp (default: en-US, 1,234.5; fr-FR gives 1 234,5)
```

`package.json` of the deck: `"export-html": "node template-presentation/tools/standalone.mjs"`. The deck keeps its own
packages (`package.json`, `package-lock.json`), its slides, its own components and pictures, `setup/shiki.ts` (the
languages of its code), and a `style.css` for its own rules (loaded after this one).

## Frontmatter of a slide

| Key           | Meaning                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `part`        | the part of the talk that starts at this slide: the glow takes its hue (`deck.parts`) from here on   |
| `glow`        | where the glow goes: `full`, `top`, `bottom`, `left`, `right`, `center`, or two of them (`top-left`) |
| `glowSeed`    | the seed of its random shapes (a slide keeps the same shapes)                                        |
| `glowOpacity` | its opacity (0.4)                                                                                    |
| `glowHue`     | a hue for this slide only                                                                            |

## Components

| Component                                         | Use                                                                                             |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `<IconReel :reels="[[...], [...], [...]]" label>` | the cover: three slot-machine reels of four icons each, spun every few seconds                  |
| `<CountUp :value="64" />`                         | a number that counts up when its slide shows (`from`, `duration`, `decimals`, `delay`, `start`, `locale`) |
| `<BrowserFrame src="/screens/x.png" url icon>`    | a screenshot in a browser window; children are drawn over the picture (`v-mark` boxes)          |

Icons are UnoCSS classes (`i-ph-*` Phosphor, `i-logos-*`, `i-simple-icons-*`, `i-carbon-*`): write them in the
slides, where UnoCSS finds them. Fonts: Nunito (text), Comfortaa (`font-cover`), JetBrains Mono (code).

## Export

```bash
npm run export-html    # standalone/<exportFilename>.html: the whole deck in one file, no server, no network
```

The build makes the deck one script with its fonts inlined (`DECK_STANDALONE=1`, read by `vite.config.ts`), then
puts the script, the styles and the pictures (as `data:` URLs) into the page. The same sources and packages give the
same file.

## Files

| File                                     | Content                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `global-bottom.vue`                      | the glow behind the slides                                                            |
| `style.css`                              | the stage, the reveals and transitions, the building blocks; the fonts                |
| `components/`                            | `IconReel`, `CountUp`, `BrowserFrame`                                                 |
| `uno.config.ts`                          | fonts and icon sets (declared: the automatic icon loader is off in VS Code terminals) |
| `vite.config.ts`, `tools/standalone.mjs` | the one-file export                                                                   |
| `package.json`                           | the addon for Slidev (no dependency: the deck has the packages)                       |
| `VERSION`                                | the template version this copy comes from (written by `sync.mjs`)                     |

The motion design is adapted from [nekomeowww/talks](https://github.com/nekomeowww/talks), talk
"2026-07-18-vueconf-agent-vue-way" (ISC); its glow credits @pi0 and @Atinux.

# Le site : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

La page de présentation du projet, faite avec [template-website](template-website/README.md) : une page en français
([`site/index.html`](site/index.html)), claire et sombre, sans framework, sans construction et sans requête vers un
autre site. Elle résume les idées (le constat, la solution, les chiffres, les règles justes, les objections) et mène au
simulateur et à la présentation, deux fichiers HTML complets copiés dans `site/docs/`. Sans JavaScript, tout s'affiche.

## La regarder

```bash
npm run build                                   # à la racine du dépôt : dist/simulateur-retraite.html
(cd presentation && npm ci && npm run export-html)
bash website/tools/sync.sh                      # le simulateur et la présentation dans site/docs/ (hors de git)
node website/template-website/serve.mjs         # http://localhost:8000/ (depuis website/ : node template-website/serve.mjs)
```

## La vérifier

```bash
cd website/template-website && npm ci && cd ..   # Playwright ; le Chromium est celui de la présentation (export-browser)
node template-website/check.mjs                  # build/check/ : les images de la page, et la liste des problèmes
```

Regardez les images qu'il écrit après chaque changement de mise en page. Supprimez ensuite `build/` et
`template-website/node_modules/`.

## Mettre à jour

| Chemin                          | Contenu                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------- |
| `site/index.html`               | la page                                                                               |
| `site/404.html`                 | la page d'une adresse inconnue                                                        |
| `site/assets/css/site.css`      | les couleurs du site (le bleu de la répartition, l'ambre de la capitalisation)        |
| `site/assets/img/`              | les marques, les captures du simulateur en WebP                                       |
| `site/assets/template-website/` | le style, les scripts et les polices partagés : une copie, jamais modifiée ici        |
| `site/docs/`                    | le simulateur et la présentation, copiés par `tools/sync.sh` : construits, hors de git |
| `template-website/`             | la vérification et le serveur local : une copie, jamais modifiée ici                  |
| `website.json`                  | les réglages de la vérification                                                       |
| `tools/sync.sh`                 | copie le simulateur et la présentation ; `--images` refait aussi les captures WebP     |

Les chiffres de la page viennent du simulateur et de la présentation (voir la table des sources de
`../presentation/README.md`) : quand ils changent, la page change aussi. Les captures viennent de
`../presentation/public/screens/` (`bash presentation/tools/captures.sh`), converties par `tools/sync.sh --images`.

## La publier

`site/` est le site entier : tout hébergeur statique le sert tel quel. Sur GitHub, le workflow
[`../.github/workflows/pages.yml`](../.github/workflows/pages.yml) le publie à chaque envoi sur `main` : il fait les
tests, construit le simulateur et la présentation, les copie dans le site, et publie `website/site`. Une fois le dépôt
sur GitHub : Settings → Pages → Source : GitHub Actions.

Les liens de la page sont relatifs : le site marche aussi sous une adresse de projet (`<compte>.github.io/<dépôt>/`).
Seule la page `404.html` utilise des chemins absolus (elle est servie à toutes les profondeurs) : sous une adresse de
projet, elle s'affiche sans son style, à moins d'un nom de domaine propre.

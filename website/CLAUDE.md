# Le site : notes pour Claude Code

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

La page de présentation du projet : HTML, CSS et un petit script dans `site/`, sans framework ni construction. Voir
[`README.md`](README.md) ; la partie partagée est [template-website](template-website/README.md). Le projet est
décrit dans [`../CLAUDE.md`](../CLAUDE.md) (les choix de l'auteur valent ici aussi).

- Une seule page, en français, comme le simulateur et la présentation. Une espace fine insécable (U+202F) avant `?`,
  `:`, `;` et `!`, et à l'intérieur des guillemets « ».
- La politique de sécurité du contenu n'autorise rien en ligne : pas de `style="..."`, pas de script en ligne ; des
  classes dans `site.css`.
- Ne jamais modifier `template-website/` ni `site/assets/template-website/` : ce sont des copies de
  `~/Projects/tools/templates/template-website/kit`, mises à jour par son `sync.mjs` (`sync.mjs website` depuis la
  racine du dépôt).
- Seulement des chiffres que le simulateur ou la présentation montrent, avec leur source ; le ton est celui de
  l'auteur (« hold-up social », « la cigale et la fourmi » dans leurs sens précis, voir `../CLAUDE.md`), factuel et
  sans agressivité depuis le 2 décembre 2026. La signature
  « Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026) » est en commentaire, en `meta author` et en pied
  de page.
- `site/docs/` est construit (simulateur, présentation), hors de git ; sur GitHub, le workflow
  `../.github/workflows/pages.yml` le refait.
- Après un changement : `node template-website/check.mjs`, puis regarder les images de `build/check/`. Supprimer
  `build/` et `template-website/node_modules/` ensuite.

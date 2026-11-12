# Répartition ou capitalisation ?

Simulateur de retraite pour la France, de 1950 à 2100. Pour dix profils types (smicard·e, salaire médian, ingénieur·e, cadre dirigeant·e, carrière hachée, professeur·e, infirmier·e, cheminot·e, avocat·e, agriculteur·rice), il compare la pension par répartition à la rente qu'auraient données les mêmes cotisations placées.

## Ouvrir

Ouvrir `index.html` dans un navigateur : aucun serveur, aucune dépendance. Seule la police (Google Fonts) demande une connexion ; sans elle, la page prend la police du système.

Un onglet s'ouvre directement par l'adresse : `index.html#gen`, `#ctx`, `#prof`… (`cycle`, `rend`, `gen`, `ctx`, `cost`, `demo`, `prof`, `table`, `meth`).

## Organisation

| Fichier | Rôle |
|---|---|
| `src/data.js` | **Données** : séries historiques depuis 1950 (inflation, SMIG/SMIC en euros, salaires, taux de cotisation, Livret A, crédit, logement, démographie), paramètres 2026, règles par génération, profils, scénarios. Aucun calcul. |
| `src/engine.js` | **Calcul** : indices de prix et de salaires, règles par génération, cotisations et droits année par année, impôts, simulation d'une vie, Monte-Carlo, rendement interne. Fonctions pures, sans DOM, utilisables sous Node. |
| `index.html` | **Page** : structure des panneaux et des onglets, textes fixes (méthode, sources). |
| `src/style.css` | **Style** : thèmes clair et sombre, mise en page sur un écran. |
| `src/charts.js` | Graphiques SVG (colonnes empilées, courbes), survol et infobulles. |
| `src/app.js` | Interface : formulaire des hypothèses, indicateurs, vues. Relie les données et le moteur aux graphiques. |
| `tests/engine.test.mjs` | Tests du moteur. |
| `tools/build.mjs` | Assemble une version en un seul fichier dans `dist/` (non versionné), pour le partage. |

## Commandes

```sh
npm test         # tests du moteur (Node 18 ou plus, aucune dépendance)
npm run build    # dist/simulateur-retraite.html, fichier unique autonome
```

## Limites

Les sources sont listées dans l'onglet Méthode. Sont des approximations : la part vieillesse des cotisations avant 1967, les taux complémentaires d'avant 1993, les rendements des points d'avant 2019, les taux immobiliers d'avant 2000, les régimes SNCF, avocats et agricoles. Ne sont pas modélisés : majorations pour enfants, carrières longues, catégories actives, allègements de charges, conditions de ressources de la réversion ; le barème d'impôt 2026 s'applique à toutes les époques.

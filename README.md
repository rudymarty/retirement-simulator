# Répartition ou capitalisation ?

Simulateur de retraite pour la France, de 1950 à 2100. Pour dix profils types (smicard·e, salaire médian, ingénieur·e, cadre dirigeant·e, carrière hachée, professeur·e, infirmier·e, cheminot·e, avocat·e, agriculteur·rice), il compare la pension par répartition à la rente qu'auraient données les mêmes cotisations placées.

## Ouvrir

```sh
npm run build    # une fois, puis après chaque modification de data/
```

Puis ouvrir `index.html` (version de travail) ou `dist/simulateur-retraite.html` (fichier unique autonome, à partager) dans un navigateur. Aucun serveur, aucune dépendance. Seule la police (Google Fonts) demande une connexion ; sans elle, la page prend la police du système.

Un onglet s'ouvre directement par l'adresse : `index.html#gen`, `#ctx`, `#prof`… (`cycle`, `rend`, `gen`, `ctx`, `cost`, `demo`, `prof`, `table`, `meth`).

## Organisation

| Fichier | Rôle |
|---|---|
| `data/` | **Données**, en CSV et JSON lisibles dans un tableur ; voir ci-dessous. Aucun calcul. |
| `src/engine.js` | **Calcul** : indices de prix et de salaires, règles par génération, cotisations et droits année par année, impôts, simulation d'une vie, Monte-Carlo, rendement interne. Fonctions pures, sans DOM, utilisables sous Node. |
| `index.html` | **Page** : structure des panneaux et des onglets, textes fixes (méthode, sources). |
| `src/style.css` | **Style** : thèmes clair et sombre, mise en page sur un écran. |
| `src/charts.js` | Graphiques SVG (colonnes empilées, courbes), survol et infobulles. |
| `src/app.js` | Interface : formulaire des hypothèses, indicateurs, vues. Relie les données et le moteur aux graphiques. |
| `tests/` | Tests du moteur (`engine.test.mjs`) et de cohérence des données (`data.test.mjs`). |
| `tools/load-data.cjs` | Lit `data/` et reconstruit l'objet de données (pour Node et pour l'assemblage). |
| `tools/build.mjs` | Écrit `dist/donnees.js` (chargé par `index.html`) et `dist/simulateur-retraite.html` (fichier unique). `dist/` n'est pas versionné. |

## Les données

```
data/
  officiel/       séries et règles publiées : inflation Insee, SMIG/SMIC, barème CNAV, Livret A,
                  cotisations de la fonction publique, règles par génération (regles-generations.json)
  estimations/    séries reconstituées ou approchées : croissance des salaires, complémentaire avant 2019,
                  crédit immobilier, indice Friggit, démographie, espérance de vie…
  hypotheses/     choix du simulateur : profils types, scénarios, placements, budget de retraité
  parametres-2026.json   valeurs de l'année de référence, chacune avec son statut et sa source
  sources.json           organisme, titre et lien de chaque source citée
```

Chaque CSV commence par des lignes `# clé: valeur` : `titre`, `unite`, `statut` (`officiel`, `estimé` ou `hypothèse`), `source` (identifiants de `sources.json`, séparés par `;`), `consulte` (date), `note`. Les dates s'écrivent `AAAA` ou `AAAA-MM-JJ`. Une ligne estimée dans un fichier officiel porte `estimé` dans sa colonne `statut`. L'onglet Méthode de la page affiche cet inventaire.

**Mise à jour annuelle** (en janvier) : ajouter l'année dans `officiel/inflation.csv`, `officiel/smic-horaire.csv` et `officiel/livret-a.csv` ; mettre à jour `parametres-2026.json` (PASS, SMIC, point Agirc-Arrco, CNBF, RAFP…) et `consulte` ; puis `npm test` et `npm run build`. Changer d'année de référence (`annee_reference`) décale tous les euros constants.

## Commandes

```sh
npm test         # cohérence des données et tests du moteur (Node 18 ou plus, aucune dépendance)
npm run build    # dist/donnees.js et dist/simulateur-retraite.html
```

## Limites

Les sources sont listées dans l'onglet Méthode. Sont des approximations : la part vieillesse des cotisations avant 1967, les taux complémentaires d'avant 1993, les rendements des points d'avant 2019, les taux immobiliers d'avant 2000, les régimes SNCF, avocats et agricoles. Ne sont pas modélisés : majorations pour enfants, carrières longues, catégories actives, allègements de charges, conditions de ressources de la réversion ; le barème d'impôt 2026 s'applique à toutes les époques.

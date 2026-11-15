# Répartition ou capitalisation ?

Fait par Rudy MARTY (2026).

Simulateur de retraite pour la France, de 1950 à 2100. Pour dix profils types (smicard·e, salaire médian, ingénieur·e, cadre dirigeant·e, carrière hachée, professeur·e, infirmier·e, cheminot·e, avocat·e, agriculteur·rice), il compare la pension par répartition à la rente qu'auraient données les mêmes cotisations placées.

## Ouvrir

```sh
npm run build    # une fois, puis après chaque modification de data/
```

Puis ouvrir `index.html` (version de travail) ou `dist/simulateur-retraite.html` (fichier unique autonome, à partager) dans un navigateur. Aucun serveur, aucune dépendance. Seule la police (Google Fonts) demande une connexion ; sans elle, la page prend la police du système.

Un onglet s'ouvre directement par l'adresse : `index.html#gen`, `#ctx`, `#prof`… (`cycle`, `rend`, `gen`, `ctx`, `cost`, `demo`, `prof`, `table`, `meth`).

## Les euros constants

Un sélecteur en haut à droite choisit l'indice qui sert à calculer les euros constants, et tous les montants,
rendements et graphiques suivent :

- **Prix (Insee)** : indice des prix à la consommation, la référence officielle (+4,1 % par an depuis 1950) ;
- **Prix + logement** : indice proposé par le simulateur, où l'achat du logement pèse 18 % (convention de la
  Banque de France pour le logement des propriétaires ; prix BRI depuis 1970) (+4,6 % par an) ;
- **Salaire moyen** : montants rapportés au salaire net moyen de chaque année, c'est-à-dire au niveau de vie des
  actifs (+6,1 % par an).

## Le système mixte

L'onglet « Système mixte » simule le passage à une part de capitalisation, à partir d'un modèle d'ensemble par génération
(carrière de 42 ans, départ à 64 ans ; cotisations de chaque âge pondérées par l'effectif, le taux d'emploi et le salaire),
comparé au statu quo calé sur la projection du COR (déficit de 2,4 % du PIB en 2070). La part placée peut évoluer selon
l'année (par exemple 25 % en 2027, 67 % en 2052) ou par génération, en tranches glissantes (par exemple 66 % pour ceux
qui ont 22 à 35 ans en 2027 et pour tous les nouveaux entrants, 33 % pour les 36-49 ans, 0 % pour les 50-63 ans).
L'épargne peut aller aux marchés ou être prêtée à l'État ; une « compensation d'équité » chiffre ce qu'il faudrait verser
aux générations futures pour qu'elles aient le rendement de leurs parents. Le besoin de financement de la transition
(le « double paiement ») est couvert par l'effort des retraités actuels, une cotisation de transition, puis soit la dette
publique, soit une baisse automatique des pensions par répartition.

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
| `tools/` | Construction, mise à jour des données et vérifications : voir [tools/README.md](tools/README.md). |

## Les données

```
data/
  officiel/       séries et règles publiées : inflation et prix par poste, SMIG/SMIC, barème CNAV, cotisations
                  salariales, Livret A, fonction publique, naissances, fécondité, population par âge et sexe,
                  espérance de vie, dépenses contraintes, règles par génération (regles-generations.json)
  estimations/    séries reconstituées ou approchées : croissance des salaires, complémentaire avant 1993,
                  crédit immobilier, indice Friggit, cotisants par retraité, niveau de vie des retraités…
  hypotheses/     choix du simulateur : profils types, scénarios, placements, budget de retraité
  parametres-2026.json   valeurs de l'année de référence, chacune avec son statut et sa source
  sources.json           organisme, titre et lien de chaque source citée
  annonces.json          valeurs annoncées pas encore publiées, lues par tools/fetch-officiel.mjs
```

Chaque CSV commence par des lignes `# clé: valeur` : `titre`, `unite`, `statut` (`officiel`, `estimé` ou `hypothèse`), `source` (identifiants de `sources.json`, séparés par `;`), `consulte` (date), `note`. Les dates s'écrivent `AAAA` ou `AAAA-MM-JJ`. Une ligne estimée dans un fichier officiel porte `estimé` dans sa colonne `statut`. L'onglet Méthode de la page affiche cet inventaire.

**Mise à jour** : `npm run fetch-data` télécharge les séries officielles (prix à la consommation et par poste, prix des logements, SMIC, cotisations salariales, naissances, fécondité, espérance de vie, population par âge) et réécrit leurs CSV ; les valeurs annoncées mais pas encore publiées (SMIC de décembre 2026…) se déclarent dans `data/annonces.json`. Mettre ensuite à jour à la main `parametres-2026.json` (PASS, point Agirc-Arrco, CNBF, RAFP, seuils de CSG…) et les tables non couvertes par le script (barème CNAV, complémentaire, Livret A), puis `npm test`, relire `git diff data/` et `npm run build`. Changer d'année de référence (`annee_reference`) décale tous les euros constants.

## Commandes

```sh
npm run fetch-data   # met à jour les séries officielles (Insee, Eurostat, BRI ; connexion internet)
npm test             # cohérence des données et tests du moteur (Node 18 ou plus, aucune dépendance)
npm run build        # dist/simulateur-retraite.html (fichier unique) ; build/ pour index.html et la publication
npm run check        # chaque onglet, avec chaque indice, sans erreur JavaScript (Chromium)
npm run links        # les liens des sources répondent
```

## Limites

Les sources sont listées dans l'onglet Méthode. Sont des approximations : la part vieillesse des cotisations avant 1967, les taux complémentaires d'avant 1993, les rendements des points d'avant 2019, les taux immobiliers d'avant 2000, les régimes SNCF, avocats et agricoles. Ne sont pas modélisés : majorations pour enfants, carrières longues, catégories actives, allègements de charges, conditions de ressources de la réversion ; le barème d'impôt 2026 s'applique à toutes les époques.

# Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

Simulateur de retraite pour la France, de 1950 à 2100. Pour dix profils types (smicard·e, salaire médian, ingénieur·e, cadre dirigeant·e, carrière hachée, professeur·e, infirmier·e, cheminot·e, avocat·e, agriculteur·rice), il compare la pension par répartition à la rente qu'auraient données les mêmes cotisations placées.

## Ouvrir

```sh
npm run build    # une fois, puis après chaque modification de data/
```

Puis ouvrir `index.html` (version de travail) ou `dist/simulateur-retraite.html` (fichier unique autonome, à partager) dans un navigateur. Aucun serveur, aucune dépendance. Seule la police (Google Fonts) demande une connexion ; sans elle, la page prend la police du système.

Un onglet s'ouvre directement par l'adresse : `index.html#gen`, `#ctx`, `#prof`… (`cycle`, `rend`, `gen`, `ctx`, `cost`, `demo`, `mix`, `regles`, `prof`, `table`, `meth`).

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
comparé au statu quo calé sur la projection du COR (déficit de 2,4 % du PIB en 2070). La part placée est fixée par
génération, en tranches glissantes : chaque génération garde toute sa carrière la part de sa tranche d'âge au départ, et
les nouveaux entrants prennent celle des plus jeunes. La proposition par défaut compte 7 tranches de 6 ans en courbe au
carré (66, 46, 29, 17, 7, 2 et 0 %), avec l'épargne prêtée à l'État, qui en garantit la valeur (prix + 1,5 % par an), un gel des pensions de
24 mois pour les retraités de 70 ans et plus, et aucune cotisation en plus : le reste est emprunté, et les intérêts sont
payés chaque année, 33 % au plus par les gros salaires (la part au-dessus de 3,3 SMIC brut), 25 % au plus par les
revenus du fonds public des héritages plafonnés, le reste par les bénéfices des entreprises. La pension par répartition
de chacun suit la part de sa carrière restée en répartition. Une « compensation d'équité » chiffre ce qu'il faudrait
verser aux générations futures pour qu'elles aient le rendement de leurs parents : elle ne sera jamais versée, et
coûterait bien plus que toutes les autres solutions.

## Les analyses

[VERIFICATION.md](VERIFICATION.md) (la vérification complète du graphique par génération), [AMELIORATIONS.md](AMELIORATIONS.md) (ce qu'il faudrait améliorer, et l'état des suites) et [OPPOSANT.md](OPPOSANT.md)
(vingt-six attaques d'un opposant, chacune avec sa réponse). Le journal du travail est dans [HISTORY.md](HISTORY.md).

## La présentation

Le dossier [`presentation/`](presentation/README.md) contient l'exposé d'environ une heure et demie qui accompagne le
simulateur (Slidev, 87 diapositives, dont dix objections avec leur réponse, le retour à 62 ans et une diapositive par
candidat de 2027) : `npm ci && npm run export-html` y produit un fichier HTML unique à
partager.

## Le site

Le dossier [`website/`](website/README.md) contient la page de présentation du projet (template-website, en français) :
les idées en résumé, et les liens vers le simulateur et la présentation, copiés dans le site par
`bash website/tools/sync.sh`. Sur GitHub, le workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml)
construit le simulateur et la présentation, puis publie le site sur GitHub Pages à chaque envoi sur `main`.

## Les propositions

L'onglet « Propositions » rassemble les règles qu'il faudrait changer pour l'équité sociale et humaine : un seul régime
pour tous (fin progressive des régimes spéciaux), une durée de cotisation qui dépend de l'espérance de vie du métier,
un départ anticipé au taux plein en cas de maladie grave qui réduit l'espérance de vie, et le système mixte. Les faits
cités viennent de l'Insee, de la Drees, du COR et des textes officiels (voir l'onglet).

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

## Licence

Le code du simulateur, de la présentation et du site est sous licence MIT ([LICENSE](LICENSE)). Les séries de `data/officiel/`
sont des données publiques de leurs producteurs (Insee, Eurostat, Drees, COR…), réutilisables selon leurs propres
conditions, source citée.

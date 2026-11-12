# Répartition ou capitalisation ?

Simulateur de retraite pour la France, en une seule page HTML. Pour dix profils types (smicard·e, salaire médian, ingénieur·e, cadre dirigeant·e, carrière hachée, professeur·e, infirmier·e, cheminot·e, avocat·e, agriculteur·rice), il compare la pension par répartition à la rente qu'auraient données les mêmes cotisations placées.

## Ouvrir

Ouvrir `index.html` dans un navigateur. Aucun serveur ni aucune compilation. Seules les polices (Google Fonts) demandent une connexion ; sans elle, la page utilise les polices du système.

Un onglet peut s'ouvrir directement par l'adresse : `index.html#gen`, `#ctx`, `#prof`, etc. (`cycle`, `rend`, `gen`, `ctx`, `cost`, `demo`, `prof`, `table`, `meth`).

## Ce que fait la page

- **Entrées** (panneau de gauche, par catégorie) : profil et époque, carrière, règles de la répartition, durée de vie et conjoint, économie et projection, capitalisation, impôts.
- **Situation dans le temps** : retraité·e depuis 15 ans, à 15 ans de la retraite, 10 ans de cotisation, ou année de naissance libre (1930 à 2006).
- **Avant 2026** : inflation, SMIG puis SMIC (francs convertis en euros), salaires, taux de cotisation vieillesse et complémentaire réels, règles de chaque génération.
- **Après 2026** : trois scénarios (pessimiste, réaliste, optimiste) ajustables.
- **Résultats** : pension nette, rente capitalisée (P10–P90 par Monte-Carlo), rendement réel des cotisations (TRI), rapport reçu / versé en euros constants et courants, âge de récupération de la mise, capital, trimestres.
- **Vues** : cycle de vie mensuel, rendement comparé aux placements, générations (de 1930 à 2006, et comparaison avec les parents et grands-parents), contexte économique depuis 1950 (inflation, SMIC, cotisations, crédit immobilier, prix du logement, Livret A, démographie, espérance de vie, niveau de vie des retraités), coût de la vie, démographie, tous les profils, tableau annuel, méthode et sources.

## Organisation du code

Tout est dans `index.html` : les styles, puis un script en dix sections numérotées.

1. Données historiques et paramètres 2026
2. Outils (formatage, interpolation, échelles)
3. Indices de prix et de salaires, passé et projection
4. Règles par génération
5. Cotisations et droits, année par année, par régime
6. Impôt sur le revenu et prélèvements sur les pensions
7. Simulation d'une vie (répartition, capitalisation, Monte-Carlo, TRI)
8. État et formulaire
9. Rendu des résultats et des graphiques (SVG fait main)
10. Démarrage

Les sources sont listées dans l'onglet Méthode. Les séries d'avant 1993 pour la complémentaire, les rendements des points d'avant 2019, les taux immobiliers d'avant 2000 et les régimes spéciaux et agricoles sont des approximations.

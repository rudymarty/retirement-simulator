# Vérification du graphique « Rendement réel selon l'année de naissance »

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026). État au 6 décembre 2026. Le graphique par génération
d'abord ; puis, en fin de document, les contrôles du modèle du système mixte.

Ce graphique porte la thèse du « hold-up social » : il sera le plus regardé et le plus attaqué. Ce document dit ce qu'il
calcule, avec quelles données, ce qui a été contrôlé, ce qui a été corrigé, et ce qui reste discutable. Les chiffres
sont ceux du simulateur avec ses réglages par défaut : salaire médian (2 000 € net par mois en niveau 2026), salarié du
privé, scénario réaliste après 2026, euros constants de l'Insee, espérance de vie de l'Insee (son hypothèse basse après
2025), réversion de la moitié du taux du régime pendant cinq ans.

## Le résultat

| Né·e en | 1930 | 1950 | 1960 | 1970 | 1977 | 1980 | 2000 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Rendement réel de la répartition, par an | +5,2 % | +2,8 % | +1,9 % | +1,3 % | +1,3 % | +1,3 % | +1,2 % |
| Euros reçus pour 1 € cotisé | 3,72 € | 2,25 € | 1,76 € | 1,52 € | 1,50 € | 1,49 € | 1,48 € |
| Premier emploi (Drees, décalé pour le profil) | 17,5 ans | 17,4 ans | 18,8 ans | 20,2 ans | 21 ans | 21 ans | 21 ans |
| Décès (Insee, espérance de vie à 60 ans) | 81 ans | 84 ans | 85 ans | 86 ans | 86 ans | 86 ans | 86,7 ans |

La courbe descend jusque vers la génération 1970, puis reste plate : les jeunes vivront un peu plus longtemps, sans
retrouver le rendement de leurs aînés. **L'essentiel est l'écart** : les générations nées avant 1960 ont obtenu de 2 à
5 % par an, celles nées après 1970 environ 1,3 %. Le même effort placé (capitalisation, environ +1,9 % par an)
l'emporte à partir de la génération 1960. Pour chaque euro cotisé, la génération 1930 a reçu 2,5 fois plus que celle
de 1977, la génération 1950 1,5 fois plus.

## Pourquoi le rendement des jeunes reste positif

Un rendement réel positif veut dire qu'on récupère un peu plus que sa mise, une fois l'inflation déduite. C'est la
règle d'un système par répartition : à long terme, il rend à chaque génération la croissance de la masse des salaires
(salaires réels et nombre d'actifs). Les salaires réels continuant de croître (0,7 % par an dans le scénario réaliste)
et la vie s'allongeant, le rendement reste positif pour le salaire médian, même dans le scénario pessimiste (+0,9 % pour
la génération 2000) ; le cadre dirigeant né en 2000 y tombe à zéro (+0,4 % dans le scénario réaliste).

Ce n'est pas pour autant une bonne affaire : +1,3 % par an, c'est moins qu'un placement prudent (+1,9 %), deux fois
moins que les boomers (+2,8 %), quatre fois moins que la génération 1930 (+5,2 %) ; 1,50 € reçu pour 1 € cotisé contre
3,72 €. Et ce rendement suppose que les règles d'aujourd'hui soient tenues alors que le système est en déficit : si le
déficit projeté par le COR devait être comblé par les seuls jeunes, leur rendement baisserait encore.

Aucune version du simulateur n'a donné de rendement négatif au salaire médian des jeunes générations sur ce graphique,
avec les réglages par défaut : dès la première version (12 novembre), le salaire médian né en 2000 obtenait +1,24 %. Les
chiffres négatifs venaient de l'onglet Système mixte, et ce sont des gains **par rapport au statu quo**, pas des
rendements : jusqu'à −3 % pour les départs de la transition tant qu'existait la cotisation de transition, −3 % pour les
retraités gelés, et −29 % dans le mode « pensions baissent » retiré le 13 novembre.

## Ce que le graphique calcule

Pour chaque année de naissance de 1930 à 2006, la même personne : même profil, même place dans l'échelle des salaires
(son salaire suit le salaire moyen réel de chaque année), mais les règles, l'économie et la démographie de sa
génération.

- **Cotisations versées** : vieillesse de base et complémentaire, part du salarié et part de l'employeur, aux taux
  légaux de chaque année (`yearCalc`, [src/engine.js](src/engine.js)). Les allègements de charges ne sont pas déduits :
  l'État les compense aux caisses par une part de la TVA (intégralement pour l'Agirc-Arrco), le coût de la retraite
  reste donc la cotisation légale.
- **Pensions reçues** : pension de base (salaire annuel moyen des 10 à 25 meilleures années revalorisé, taux, durée,
  décote ou surcote), complémentaire (points achetés chaque année, valeur du point à la liquidation), revalorisées sur
  les salaires avant 1987 et sur les prix ensuite ; puis la réversion, la moitié du taux du régime (28 % au privé au
  lieu de 55 %) pendant cinq ans : toutes les pensions ne laissent pas un conjoint survivant qui y a droit (`simulate`).
- **Départ** : au premier âge du taux plein, selon les règles de la génération (âge légal, trimestres requis, décote) ;
  la suspension de la réforme de 2023 (LFSS 2026, article 105) est prise en compte.
- **Durée de vie** : l'espérance de vie à 60 ans de l'Insee, moyenne des femmes et des hommes, mesurée l'année des 60 ans
  (Insee jusqu'en 2025, puis l'hypothèse basse des projections de 2026 : 27,3 ans à 60 ans en 2070), avec l'écart du
  profil (`deathFor`, `deathDefault`).
- **Début de carrière** : l'âge moyen de première année complète cotisée de la génération (Drees, échantillon
  interrégimes de cotisants), décalé de l'écart entre le profil et la moyenne (`careerStart`, `startFor`).
- **Rendement** : le taux réel qui égalise cotisations et pensions (taux de rendement interne, `irr`), en euros
  constants. **Euros reçus pour 1 € cotisé** : la somme des pensions divisée par la somme des cotisations, en euros
  constants, sans actualisation.
- **Capitalisation, même effort** : les mêmes cotisations placées à 3 % par an au-dessus des prix, moins 0,6 % de frais,
  puis converties en rente au taux réel de 1 %, réversion comprise.
- **Le contexte à 30 ans** (trois petits graphiques sous le rendement, mêmes années de naissance) : l'inflation de
  l'année des 30 ans (Insee), le prix d'un logement en années de revenu (indice Friggit, depuis 1965) et le salaire net
  moyen en euros constants, prix seuls ou logement compris. Un rendement sur toute une vie lisse les chocs (1973,
  2003-2008) ; ils se voient à un âge donné.
- Les âges non entiers (décès, début de carrière) mêlent les deux âges entiers qui les encadrent ; votre propre
  génération garde exactement les âges choisis dans le formulaire, si bien que le point « vous » du graphique est
  celui des indicateurs.

## Les contrôles

### 1. Le calcul du rendement

Le rendement a été recalculé hors du simulateur, par une méthode indépendante (Newton, en Python), à partir des flux
exportés pour les générations 1930, 1950, 1977 et 2000 : mêmes valeurs à 0,001 point près. Chaque génération n'a
qu'un changement de signe dans ses flux (des cotisations, puis des pensions) : le rendement est unique.

### 2. Les données d'entrée

| Donnée | Ce qui est utilisé | Contrôle |
| --- | --- | --- |
| Cotisation vieillesse du régime général | Barème salarié et employeur, sous et au-dessus du plafond, de 1967 à 2026 | Identique, ligne par ligne, aux barèmes IPP (Institut des politiques publiques). Avant octobre 1967, la vieillesse était fondue dans les assurances sociales : part estimée au premier barème séparé |
| Complémentaire (Unirs, Arrco, Agirc-Arrco) | Taux sous le plafond, taux d'appel | Officiel depuis juillet 1993 (Insee) ; avant, ordres de grandeur |
| Rendement du point complémentaire | 10,8 % jusqu'en 1972, 9,3 % en 1993, 7,2 % en 2026 | Officiel en 2025-2026 ; avant 2019, trajectoire approchée |
| Salaires et prix | Salaire net moyen et indice des prix de l'Insee depuis 1950 | Séries Insee téléchargées par `npm run fetch-data` |
| Règles par génération | Âge légal, trimestres, meilleures années, décote | Réformes de 1993, 2003, 2010, 2014, 2023 et suspension de 2026 |
| Espérance de vie à 60 ans | Insee, 1946-2025 ; 27,3 ans en 2070, hypothèse basse des projections de 2026 | Insee ; Insee Première n° 2108 (juin 2026) |
| Début de carrière | 19,2 ans (génération 1946), 19,1 (1950), 22,7 (1976), stable ensuite | Drees, Les retraités et les retraites 2022, fiche 12 |

### 3. L'âge au décès : moyenne, médiane, hypothèse basse

L'auteur a demandé le 2 décembre 2026 un âge au décès prudent, pour tenir compte d'une vie plus difficile, économiquement
et psychologiquement, dont l'effet n'est pas encore mesuré : l'espérance de vie de l'Insee moins quatre ans (82 ans pour
la génération qui a 60 ans en 2026), puis, le même jour, « la limite basse des prévisions », à corriger si elle ne donnait
pas cela. Les vérifications :

- **La médiane est plus haute que la moyenne.** D'après la table de mortalité de l'Insee (survivants par âge, France
  métropolitaine, 2022), la moitié des personnes de 60 ans meurent avant 87,0 ans (84,6 pour les hommes, 89,1 pour les
  femmes), alors que l'espérance de vie, qui est l'âge moyen au décès, donne 85,2 ans : les décès précoces tirent la
  moyenne vers le bas. Un tiers meurent avant 82,2 ans, un quart avant 79,2 ans. Prendre la médiane relèverait l'âge
  d'environ deux ans : la moyenne est déjà le choix prudent.
- **L'hypothèse basse de l'Insee ne descend pas à 82 ou 83 ans.** Les projections de 2026 (Insee Première n° 2108)
  retiennent en 2070 une espérance de vie à la naissance de 89,5 ans pour les femmes et 86,7 pour les hommes, et une
  hypothèse basse trois ans en dessous (86,5 et 83,7) : à 60 ans, environ 28,5 et 26,2 ans, 27,3 en moyenne, contre 26,0
  en 2025. Pour le salaire médian né en 1977, qui aura 60 ans en 2037, cela donne 86 ans ; 87 ans pour la génération
  2000. Même les hommes seuls, dont l'espérance de vie est la plus courte, atteignent 84 ans en 2025.
- **L'espérance de vie du moment est déjà prudente** : elle ne compte aucun progrès après l'année des 60 ans, alors que
  les tables par génération de l'Insee, qui en comptent, sont plus hautes.

D'où le réglage par défaut : l'espérance de vie de l'Insee, son hypothèse basse après 2025, sans années retirées. Le
simulateur garde le cas pessimiste à portée de main : la présentation montre le salaire médian avec un décès à 80 ans
et sans réversion (+0,1 % par an, 1,02 € pour 1 €), et le curseur « Âge au décès » permet tous les choix. Retirer quatre
ans à toutes les générations baisserait leur rendement d'environ un demi-point (ligne « Décès 3 ans plus tôt » du
tableau de sensibilité), sans changer l'écart entre elles.

### 4. Le niveau des pensions

Le taux de remplacement net à la liquidation (première pension nette sur dernier salaire net) est comparé aux cas
types du COR (rapport annuel 2025, salarié non cadre du privé à carrière complète) :

| Génération | Simulateur | COR |
| --- | --- | --- |
| Années 1950 | 70 % | environ 75 % |
| 1977 | 70 % | 70 % |
| 2000 | 67 % | 67,5 % |

Pour les jeunes, l'accord est exact. Pour les aînés, le simulateur est un peu en dessous : il sous-estime plutôt leur
avantage.

### 5. La comparaison avec l'Insee (Destinie)

L'Insee a calculé ce même rendement avec son modèle de microsimulation Destinie, sur les vraies carrières des
salariés du privé jusqu'en 2009 et tous les paramètres historiques (Y. Dubois et A. Marino, « Le taux de rendement
interne du système de retraite français », Économie et Statistique n° 481-482, 2015) : **environ 2,5 % pour la
génération 1950, puis 1,75 % à partir de la génération 1970**, avec 1,3 % de gains de productivité, la législation de
2014 (départ à 62 ans) et la mortalité du scénario central des projections de l'Insee de 2010. Sa limite basse,
la variante à 1 % de productivité, donne encore environ 1,75 % pour la génération 1985 (figure III) : le rendement
réagit peu à la croissance, parce que les pensions sont indexées sur les prix.

Le simulateur donne 2,8 % pour 1950 et 1,2 à 1,3 % à partir de 1970 : la même forme, un peu plus haut pour les aînés,
environ un demi-point plus bas pour les jeunes. Les écarts s'expliquent, et vont tous dans le sens de la prudence pour
les jeunes :

- **l'espérance de vie** : Destinie supposait 30 ans d'espérance de vie à 60 ans en 2060 (28,0 pour les hommes, 32,3
  pour les femmes) ; l'hypothèse basse de 2026 en donne 27,0. Trois ans de moins pour les générations qui partent vers
  2050-2060, soit environ 0,3 point de rendement ;
- **la réversion** : Destinie la compte entière, et elle ajoute 0,4 point au rendement des couples ; le simulateur en
  compte la moitié ;
- **la loi** : 2014 (62 ans) pour Destinie, 2023 (64 ans) pour le simulateur, ce qui baisse le rendement des jeunes ;
- **la population** : l'Insee mesure une moyenne de vrais salariés, avec leurs périodes de chômage et leurs carrières
  courtes, que la répartition favorise ; le simulateur suit un profil à carrière complète.

Avec l'espérance de vie de 2010 et la réversion entière, le simulateur se rapprocherait de Destinie (+1,6 % pour la
génération 1977 avec trois ans de vie en plus, ligne « Décès 3 ans plus tard »).

## Le système mixte : les contrôles du 6 décembre 2026

Trois questions ont été posées au modèle d'ensemble ce jour-là ; les chiffres ci-dessous sont ceux d'aujourd'hui.

**1. Pourquoi l'épargne dépasse-t-elle la dette de transition ?** La dette de transition est le principal prêté à l'État
par les épargnants ; le prélèvement en paie les intérêts chaque année. Ces intérêts sont versés au fonds et crédités sur
les comptes : l'épargne dépasse la dette exactement de ces intérêts accumulés (`fundOther` : 531 Md€ en 2052, 15 % du
PIB ; 2 722 Md€ en 2070, 67 %). Le modèle suppose que ce portefeuille rapporte le taux garanti sans que le prélèvement
le paie : c'est vrai si le fonds le place (choix de l'auteur, dit dans l'outil et la présentation), faux s'il le
reprête à l'État.

| | Prélèvement 2052 | Prélèvement 2070 | Gros salaires, au plus | Bénéfices 2070 | Gain net 2070 (privé) |
| --- | --- | --- | --- | --- | --- |
| Le fonds place les intérêts (la proposition) | 63 Md€ | 129 Md€, 3,2 % du PIB | 9,7 % (2082) | 13,2 % de l'EBE | +48,8 % |
| Tout reprêté à l'État (`levyOnAssets`) | 67 Md€ | 166 Md€, 4,1 % du PIB | 14,0 % (2100) | 17,8 % de l'EBE | +48,6 % |

**2. Le prélèvement sur les gros salaires est-il tenable ?** Avec le barème du simulateur, une personne seule a un taux
marginal (cotisations, CSG, impôt) de 42 % au seuil de 3,3 SMIC brut (6 261 € par mois), 50 % à 10 000 €, 54 % à
15 600 €. Quand les gros salaires payaient 33 % des intérêts, le taux sur la tranche au-dessus du seuil atteignait 15 %
en 2052 et 28 % en 2079 : 70 à 82 % de taux marginal total (64 à 72 % s'il est déductible), au-delà des deux tiers que
le Conseil constitutionnel tient pour confiscatoires. Leur part est donc de 15 % : 5 % de la tranche en 2052, 9,7 % au
plus en 2082. Une garantie plus haute a été écartée par l'auteur : prix + 2,5 % donne +90 % de gain, mais 5,3 % du PIB
de prélèvement en 2070 et 24 % de l'excédent brut des entreprises.

**3. Toutes les ressources sont-elles des cotisations ?** Non : les cotisations font 66 % des ressources du système
(277 Md€ sur 417 en 2025, COR, `RESSOURCES_RETRAITE_2025`) ; le reste vient d'impôts affectés, de l'État employeur
au-delà du taux commun et de subventions. Seules les vraies cotisations sont placées (`contribShare`), et public et
privé sont séparés :

| | Toutes les ressources placées (avant) | Seules les cotisations (maintenant) |
| --- | --- | --- |
| Dette de transition et épargne en 2052 | 141 % < 168 % du PIB | 97 % < 111 % |
| Portefeuille du fonds (intérêts placés) | 969 Md€ en 2052, 4 459 en 2070 | 531 Md€, 2 722 Md€ |
| Intérêts à payer en 2052 / 2070 | 87 / 173 Md€ | 63 / 129 Md€ |
| Bénéfices des entreprises | 10,6 % de l'EBE en 2052, 18,7 % en 2070 | 7,2 %, 13,2 % |
| Surcoût de la transition 2030 / 2052 | 103 / 287 Md€ | 68 / 197 Md€ |
| Capital de la dette, au plus | 10 121 Md€ (2081) | 7 064 Md€ (2083) |
| Coût moyen 2027-2100 | 4,7 % du PIB | 3,8 % |
| Gain net 2070, salarié du privé | +48,1 % | +48,8 % |
| Gain net 2070, agent public | non distingué | +20,1 % |

Décomposition du gain du salarié du privé (+48,8 %) : +20,6 % avec une garantie égale à la croissance et des intérêts
payés par tous les salaires au prorata (la capitalisation seule) ; +19,7 points par la marge de prix + 1,5 % ;
+8,5 points parce que les intérêts sont payés par les bénéfices, les gros salaires et les grands héritages.

Agent public : ses cotisations au taux commun de 28 % ne financent qu'une part de sa pension (`PART_COTISATIONS_PUBLIC` =
0,4 : 0,31 au taux versé par l'État pour ses civils, 0,51 à leur taux d'équilibre, 0,57 à la CNRACL) ; seule cette part
est placée, et seule la part correspondante de la pension suit la part restée en répartition : première pension de 2070
à 120 % du statu quo (74 % + 46 %) au lieu de 149 % (34 % + 115 %). C'est une estimation, à affiner régime par régime.
L'État employeur verse 54,9 Md€ par an (78,28 % du traitement des civils en 2025, Cour des comptes) ; au taux commun,
les cotisations des civils feraient environ 20 Md€, dont 13 Md€ placés à terme, versés et réempruntés aussitôt.

Ce que ces contrôles ne couvrent pas : le rendement et le risque du portefeuille du fonds (supposé rapporter au moins
la garantie), et l'effet du prélèvement sur les bénéfices sur les prix, les salaires et l'investissement.

## Ce qui a été corrigé

| Date | Ce qui faussait le graphique | Correction |
| --- | --- | --- |
| 16 novembre | Toutes les générations mouraient au même âge | Chaque génération suit l'espérance de vie de son époque |
| 17 novembre | Les allègements de charges, comptés comme non payés, faisaient remonter la courbe des générations récentes, les seules à en bénéficier | Cotisations au taux légal : l'État compense les allègements par la TVA |
| 17 novembre | Décès à 82 ans au salaire médian, 4 à 5 ans sous l'espérance de vie de l'Insee : le rendement de la répartition était sous-estimé d'environ un demi-point pour toutes les générations | Espérance de vie de l'Insee : 86 ans pour la génération qui a 60 ans en 2026 |
| 17 novembre | Début de carrière à 21 ans pour toutes les générations, alors que les aînés commençaient vers 17 ans | Âge moyen de la Drees pour chaque génération |
| 17 novembre | Les textes du hold-up et du statu quo décalaient l'âge au décès à partir d'une autre génération que le graphique | Même ancrage partout |
| 2 décembre | Après 2025, une espérance de vie à 60 ans de 29 ans en 2070, « ordre de grandeur » des projections | L'hypothèse basse des projections de l'Insee de 2026 (27,3 ans), demandée par l'auteur comme limite prudente |
| 2 décembre | Réversion entière (55 % au privé) pour chaque pension | La moitié du taux du régime (choix de l'auteur) : toutes les pensions ne laissent pas un conjoint survivant qui y a droit |
| 2 décembre | Un essai à l'espérance de vie moins quatre ans, le même jour | Retiré : sous toutes les projections de l'Insee (voir le contrôle 3) |

## La sensibilité aux hypothèses

| Variante | 1930 | 1950 | 1960 | 1977 | 2000 | Croisement |
| --- | --- | --- | --- | --- | --- | --- |
| Réglage du site | +5,2 % | +2,8 % | +1,9 % | +1,3 % | +1,2 % | 1960 |
| Décès 3 ans plus tôt | +4,9 % | +2,5 % | +1,5 % | +0,9 % | +0,9 % | 1954 |
| Décès 3 ans plus tard | +5,4 % | +3,0 % | +2,2 % | +1,6 % | +1,5 % | 1966 |
| Même début de carrière (21 ans) pour tous | +5,4 % | +2,6 % | +1,8 % | +1,3 % | +1,2 % | 1960 |
| Même âge au décès (87 ans) pour tous | +5,5 % | +3,0 % | +2,1 % | +1,4 % | +1,3 % | 1963 |
| Sans réversion | +5,0 % | +2,7 % | +1,7 % | +1,1 % | +1,1 % | 1957 |
| Réversion entière (55 %) | +5,3 % | +2,9 % | +2,0 % | +1,4 % | +1,4 % | 1961 |
| Croissance de 1,3 % après 2026 | +5,2 % | +2,8 % | +1,9 % | +1,3 % | +1,3 % | 1960 |
| Euros constants du salaire moyen | +3,2 % | +2,2 % | +1,4 % | +0,7 % | +0,5 % | 1960 |
| Allègements comptés (vue de l'employeur) | +5,2 % | +2,8 % | +1,9 % | +1,7 % | +1,9 % | 1961 |
| Placement à 2 % au lieu de 3 % | inchangé | | | | | 1980 |
| Placement à 4 % au lieu de 3 % | inchangé | | | | | 1952 |

Ce qui résiste à toutes les variantes : la descente de 1930 à 1970, l'écart entre les générations du baby-boom et
celles d'après 1970, et le rapport de 2,5 environ entre les euros reçus par la génération 1930 et ceux de la génération
1977.

Ce qui n'y résiste pas : **l'année du croisement** dépend surtout du rendement supposé du placement. Avec un placement
prudent moitié actions, moitié obligations (3 % par an au-dessus des prix, avant 0,6 % de frais), il est en 1960 ; à
4 %, en 1952 ; à 2 %, en 1980. Il faut donc présenter le croisement comme « vers 1960, pour un placement prudent »,
jamais comme une date exacte, et s'appuyer d'abord sur l'écart entre générations.

## Ce qui reste discutable

- **Un profil type, pas une population** : un salaire médian, une carrière complète, sans chômage ni temps partiel.
  La répartition redistribue vers les carrières courtes et les bas salaires ; leur rendement est plus élevé.
- **Espérance de vie du moment, pas de génération** : l'Insee publie aussi des tables par génération, plus élevées pour
  les jeunes ; les utiliser relèverait un peu le rendement des générations récentes.
- **Le placement suit un rendement constant**, pas l'histoire des marchés : les obligations ont perdu de l'argent dans
  les années 1970, les actions ont beaucoup rapporté dans les années 1980 et 1990.
- **Après 2026, les règles ne changent plus**, alors que le système est en déficit (2,4 % du PIB en 2070 selon le COR) :
  le rendement des jeunes suppose que ce déficit soit emprunté. Toute nouvelle réforme le baissera.
- **Avant 1993 pour la complémentaire et avant 1967 pour la base**, les taux sont des ordres de grandeur ; ils pèsent
  surtout sur les générations 1930 à 1945.
- **Pensions et cotisations sont comptées brutes** : la CSG des retraités et celle des actifs ne sont comptées ni d'un
  côté ni de l'autre.

## Sources

- Insee, Y. Dubois et A. Marino, « Le taux de rendement interne du système de retraite français : quelle
  redistribution au sein d'une génération et quelle évolution entre générations ? », Économie et Statistique
  n° 481-482, 2015 : https://www.insee.fr/fr/statistiques/1305193
- Insee Première n° 2108, « Projections de population à l'horizon 2070 », 8 juin 2026 :
  https://www.insee.fr/fr/statistiques/9004289
- Insee, tables de mortalité annuelles (survivants par âge, T69SUR) : https://www.insee.fr/fr/statistiques/8210111
- COR, rapport annuel 2025, cas types : https://www.cor-retraites.fr
- Drees, Les retraités et les retraites, édition 2022, fiche 12 :
  https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2022-05/12-Les_dur%C3%A9es_d-assurance_valid%C3%A9es_par_les_actifs_pour_leur_retraite.pdf
- IPP, barèmes de la cotisation vieillesse du régime général :
  https://baremes.ipp.eu/parameters/prelevements-sociaux/prelevements_sociaux.cotisations_securite_sociale_regime_general.cnav/table/
- Cour des comptes, rapport sur la sécurité sociale 2025, chapitre sur les allègements généraux :
  https://www.ccomptes.fr/sites/default/files/2025-05/20250526-RALFSS-2025-Maitriser-dynamique-allegements-generaux-de-cotisations-sociales.pdf
- Les autres sources du simulateur sont dans l'onglet Méthode et dans [data/sources.json](data/sources.json).

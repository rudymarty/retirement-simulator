# Vérification du graphique « Rendement réel selon l'année de naissance »

> **Depuis le 2 décembre 2026**, l'âge au décès par défaut est l'espérance de vie à 60 ans de l'Insee **moins quatre ans**
> (hypothèse prudente de l'auteur, paramètre `DECES_PRUDENCE`), et la réversion par défaut la moitié du taux du régime
> (`REVERSION_PART`). Cette vérification a été faite avec l'espérance de vie de l'Insee : ses comparaisons valent avec
> `DECES_PRUDENCE` à 0. Avec la prudence, la courbe est plus basse : salaire médian +2,4 % pour la génération 1950 (2,9 %
> à l'Insee), +0,9 % pour 1980 (1,5 %), croisement avec le placement à la génération 1953 (1962) ; l'Insee trouvait
> avec Destinie 2,5 % pour 1950 et 1,75 % à partir de 1970.


Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026). État au 17 novembre 2026.

Ce graphique porte la thèse du « hold-up social » : il sera le plus regardé et le plus attaqué. Ce document dit ce qu'il
calcule, avec quelles données, ce qui a été contrôlé, ce qui a été corrigé, et ce qui reste discutable. Les chiffres
sont ceux du simulateur avec ses réglages par défaut : salaire médian (2 000 € net par mois en niveau 2026), salarié du
privé, scénario réaliste après 2026, euros constants de l'Insee.

## Le résultat

| Né·e en | 1930 | 1950 | 1960 | 1970 | 1977 | 1980 | 2000 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Rendement réel de la répartition, par an | +5,3 % | +2,9 % | +2,1 % | +1,6 % | +1,5 % | +1,5 % | +1,6 % |
| Euros reçus pour 1 € cotisé | 4,02 € | 2,41 € | 1,90 € | 1,66 € | 1,65 € | 1,64 € | 1,68 € |
| Premier emploi (Drees, décalé pour le profil) | 17,5 ans | 17,4 ans | 18,8 ans | 20,2 ans | 21 ans | 21 ans | 21 ans |
| Décès (Insee, espérance de vie à 60 ans) | 82 ans | 85 ans | 85 ans | 86,5 ans | 87 ans | 87 ans | 88,6 ans |

La courbe descend jusque vers la génération 1975, puis reste plate : les jeunes vivront plus longtemps, sans retrouver
le rendement de leurs aînés. Le même effort placé (capitalisation, environ +1,9 % par an) l'emporte à partir des
générations nées en 1962. Pour chaque euro cotisé, la génération 1930 a reçu 2,4 fois plus que celle de 1977, la
génération 1950 1,5 fois plus.

## Pourquoi le rendement des jeunes reste positif

Un rendement réel positif veut dire qu'on récupère un peu plus que sa mise, une fois l'inflation déduite. C'est la
règle d'un système par répartition : à long terme, il rend à chaque génération la croissance de la masse des salaires
(salaires réels et nombre d'actifs). Les salaires réels continuant de croître (0,7 % par an dans le scénario réaliste)
et la vie s'allongeant, le rendement reste positif, même dans le scénario pessimiste (+1,2 % pour le salaire médian né
en 2000, +0,4 % pour le cadre dirigeant).

Ce n'est pas pour autant une bonne affaire : +1,5 % par an, c'est moins qu'un placement prudent (+1,9 %), deux fois
moins que les boomers (+2,9 %), trois fois et demie moins que la génération 1930 (+5,3 %) ; 1,65 € reçu pour 1 € cotisé
contre 4,02 €. Et ce rendement suppose que les règles d'aujourd'hui soient tenues alors que le système est en déficit :
si le déficit projeté par le COR devait être comblé par les seuls jeunes, leur rendement baisserait encore.

Aucune version du simulateur n'a donné de rendement négatif aux jeunes générations sur ce graphique, avec les réglages
par défaut : dès la première version (12 novembre), le salaire médian né en 2000 obtenait +1,24 %. Les chiffres
négatifs venaient de l'onglet Système mixte, et ce sont des gains **par rapport au statu quo**, pas des rendements :
jusqu'à −3 % pour les départs de la transition tant qu'existait la cotisation de transition, −3 % pour les retraités
gelés, et −29 % dans le mode « pensions baissent » retiré le 13 novembre.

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
  les salaires avant 1987 et sur les prix ensuite ; puis la réversion, 55 % pendant cinq ans (`simulate`).
- **Départ** : au premier âge du taux plein, selon les règles de la génération (âge légal, trimestres requis, décote) ;
  la suspension de la réforme de 2023 (LFSS 2026, article 105) est prise en compte.
- **Durée de vie** : l'espérance de vie à 60 ans de l'Insee, moyenne des femmes et des hommes, mesurée l'année des 60 ans
  (Insee jusqu'en 2025, puis 29 ans à 60 ans en 2070), avec l'écart du profil (`deathFor`, `deathDefault`).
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
| Espérance de vie à 60 ans | Insee, 1946-2025 ; 29 ans en 2070 (projection Insee, ordre de grandeur) | Insee |
| Début de carrière | 19,2 ans (génération 1946), 19,1 (1950), 22,7 (1976), stable ensuite | Drees, Les retraités et les retraites 2022, fiche 12 |

### 3. Le niveau des pensions

Le taux de remplacement net à la liquidation (première pension nette sur dernier salaire net) est comparé aux cas
types du COR (rapport annuel 2025, salarié non cadre du privé à carrière complète) :

| Génération | Simulateur | COR |
| --- | --- | --- |
| Années 1950 | 70 % | environ 75 % |
| 1977 | 70 % | 70 % |
| 2000 | 67 % | 67,5 % |

Pour les jeunes, l'accord est exact. Pour les aînés, le simulateur est un peu en dessous : il sous-estime plutôt leur
avantage.

### 4. La comparaison avec l'Insee

L'Insee a calculé ce même rendement avec son modèle de microsimulation Destinie, sur les vraies carrières des
salariés du privé jusqu'en 2009 et tous les paramètres historiques (Y. Dubois et A. Marino, « Le taux de rendement
interne du système de retraite français », Économie et Statistique n° 481-482, 2015) : **environ 2,5 % pour la
génération 1950, puis 1,75 % à partir de la génération 1970**, avec 1,3 % de gains de productivité, la législation de
2014 (départ à 62 ans) et la mortalité projetée par l'Insee.

Avec les mêmes hypothèses de durée de vie et de croissance, le simulateur donne 2,7 % pour 1950 et 1,5 à 1,6 % à partir
de 1970 : le même ordre de grandeur et la même forme. Les écarts qui restent s'expliquent : l'Insee mesure une moyenne
de vrais salariés, avec leurs périodes de chômage et leurs carrières courtes, que la répartition favorise ; elle
applique la loi de 2014 (départ à 62 ans), le simulateur celle de 2023 (64 ans), qui baisse le rendement des jeunes.

## Ce qui a été corrigé

| Date | Ce qui faussait le graphique | Correction |
| --- | --- | --- |
| 16 novembre | Toutes les générations mouraient au même âge | Chaque génération suit l'espérance de vie de son époque |
| 17 novembre | Les allègements de charges, comptés comme non payés, faisaient remonter la courbe des générations récentes, les seules à en bénéficier | Cotisations au taux légal : l'État compense les allègements par la TVA |
| 17 novembre | Décès à 82 ans au salaire médian, 4 à 5 ans sous l'espérance de vie de l'Insee : le rendement de la répartition était sous-estimé d'environ un demi-point pour toutes les générations, et le croisement avançait à 1953 | Espérance de vie de l'Insee : 86 ans pour la génération qui a 60 ans en 2026, 87 ans pour celle de 1977 |
| 17 novembre | Début de carrière à 21 ans pour toutes les générations, alors que les aînés commençaient vers 17 ans | Âge moyen de la Drees pour chaque génération |
| 17 novembre | Les textes du hold-up et du statu quo décalaient l'âge au décès à partir d'une autre génération que le graphique | Même ancrage partout |

## La sensibilité aux hypothèses

| Variante | 1930 | 1950 | 1960 | 1977 | 2000 | Croisement |
| --- | --- | --- | --- | --- | --- | --- |
| Réglage du site | +5,3 % | +2,9 % | +2,1 % | +1,5 % | +1,6 % | 1962 |
| Décès 3 ans plus tôt | +5,1 % | +2,7 % | +1,7 % | +1,2 % | +1,3 % | 1958 |
| Décès 3 ans plus tard | +5,5 % | +3,2 % | +2,3 % | +1,8 % | +1,8 % | 1968 |
| Même début de carrière (21 ans) pour tous | +5,6 % | +2,8 % | +2,0 % | +1,5 % | +1,6 % | 1962 |
| Même âge au décès (87 ans) pour tous | +5,6 % | +3,1 % | +2,2 % | +1,5 % | +1,4 % | 1965 |
| Sans réversion | +5,1 % | +2,7 % | +1,8 % | +1,2 % | +1,3 % | 1959 |
| Croissance de 1,3 % après 2026 | +5,3 % | +2,9 % | +2,1 % | +1,6 % | +1,6 % | 1962 |
| Euros constants du salaire moyen | +3,4 % | +2,3 % | +1,6 % | +0,9 % | +0,9 % | 1962 |
| Allègements comptés (vue de l'employeur) | +5,3 % | +3,0 % | +2,1 % | +1,9 % | +2,2 % | 1966 |
| Placement à 2 % au lieu de 3 % | inchangé | | | | | aucun |
| Placement à 4 % au lieu de 3 % | inchangé | | | | | 1953 |

Ce qui résiste à toutes les variantes : la descente de 1930 à 1975, l'écart entre les générations du baby-boom et
celles d'après 1970, et le rapport de 2,4 à 3 entre les euros reçus par la génération 1930 et ceux de la génération
1977.

Ce qui n'y résiste pas : **l'année du croisement** dépend surtout du rendement supposé du placement. Avec un placement
prudent moitié actions, moitié obligations (3 % par an au-dessus des prix, avant 0,6 % de frais), il est en 1962 ; à
4 %, en 1953 ; à 2 %, la capitalisation ne bat la répartition pour aucune génération. Il faut donc présenter le
croisement comme « vers 1960, pour un placement prudent », jamais comme une date exacte.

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
- COR, rapport annuel 2025, cas types : https://www.cor-retraites.fr
- Drees, Les retraités et les retraites, édition 2022, fiche 12 :
  https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2022-05/12-Les_dur%C3%A9es_d-assurance_valid%C3%A9es_par_les_actifs_pour_leur_retraite.pdf
- IPP, barèmes de la cotisation vieillesse du régime général :
  https://baremes.ipp.eu/parameters/prelevements-sociaux/prelevements_sociaux.cotisations_securite_sociale_regime_general.cnav/table/
- Cour des comptes, rapport sur la sécurité sociale 2025, chapitre sur les allègements généraux :
  https://www.ccomptes.fr/sites/default/files/2025-05/20250526-RALFSS-2025-Maitriser-dynamique-allegements-generaux-de-cotisations-sociales.pdf
- Les autres sources du simulateur sont dans l'onglet Méthode et dans [data/sources.json](data/sources.json).

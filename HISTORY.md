# Historique du travail

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

Journal du projet « Retraites ? Le choix de la raison », du premier prototype à aujourd'hui : ce qui a été demandé,
ce qui a été fait, et pourquoi. Le guide de travail (architecture, règles à respecter, commandes) est dans
[CLAUDE.md](CLAUDE.md) ; le mode d'emploi dans [README.md](README.md).

## 12 novembre 2026 : le simulateur

**Demande.** Un site interactif pour comparer retraite par répartition et par capitalisation, avec le coût de la vie
et l'évolution entre générations : profils smicard·e, médian (2 000 € net), ingénieur·e (3 000 € net), puis avocat·e,
fonctionnaire, régimes spéciaux… ; des paramètres à manipuler (impôts, âge de départ, réversion, années retenues) ;
des indicateurs (versé / reçu, en euros courants et constants, rendement équivalent d'un placement) ; un graphique
mensuel des revenus et des charges ; des situations dans le temps (retraité·e depuis 15 ans, à 15 ans de la retraite,
10 ans de cotisation, année libre) ; entrées et sorties bien séparées, sur une seule page ; vraies données avant 2026
(inflation, SMIC converti des francs, taux de cotisation complets avec la part patronale) et trois projections après.

- `c8ab69a` Premier simulateur, dépôt git local.
- `50f1bfe` Code séparé en données / calcul / page ; nouveau design sobre ; graphique principal en colonnes empilées
  par mois, année après année.
- `f3b6e68` Données officielles déplacées dans `data/` (CSV et JSON avec titre, unité, statut, source, date), lues par
  un script de construction (option retenue : fichiers séparés + étape de construction).

## 14 novembre 2026 : données vérifiées, coût de la vie, système mixte

**Demandes.** Corriger l'affichage des blocs ; revérifier toutes les données et sources ; SMIC au 1er décembre 2026 ;
une phrase sur les « boomers » ; mieux expliquer le taux de remplacement ; boutons € courants / € constants ; taux
réel du crédit expliqué simplement ; inflation officielle et inflation ressentie ; pyramide des âges et fécondité ;
export CSV. Textes simples mais complets. Puis : un indice d'euros constants plus réaliste que l'inflation officielle,
choisi en haut à droite et appliqué partout ; les prix depuis 1950 ; les scripts dans un dossier d'outils.

- `ea2d895` Séries Insee et Eurostat récupérées par API (sans clé), démographie, coût de la vie, export CSV, mise en
  page adaptative.
- `977a15d` Choix de l'indice des euros constants (prix Insee, prix + logement, salaire moyen), prix par poste depuis
  1950, outils rangés dans `tools/`.

**Demande.** Un onglet de simulation d'avenir : passer à un système mixte (25 % de capitalisation puis le modèle
suisse, 67 %, d'ici 2052), en montrant qu'un effort des retraités actuels rend l'avenir plus serein. Puis : découper
les 42 ans de carrière en tranches (66 %, 33 %, 0 %), avec un nombre de tranches et des valeurs réglables. Puis :
tranches **glissantes** (chaque génération garde sa part), jeunes moins nombreux et moins payés, « compensation
d'équité » (le rendement des parents), épargne vue comme un crédit des Français à leur État. Puis : 7 tranches de
6 ans ; l'écart entre générations est une **injustice** (« on demande encore aux plus pauvres des futurs retraités de
payer pour les plus riches des retraités actuels »), pas une simple dette implicite ; insister sur l'épargne prêtée à
l'État, signe de confiance des Français dans leur économie.

- `db262dc` Onglet Système mixte : modèle d'ensemble par génération, statu quo calé sur le COR (déficit de 2,4 % du
  PIB en 2070), financement par la dette ou par baisse des pensions, tableau comparatif.
- `23b6b1b` Tranches glissantes par génération, pondération par effectifs, emploi et salaire par âge (Eurostat),
  compensation d'équité, épargne prêtée à l'État.
- `2637f7d` Proposition en 7 tranches de 6 ans (66 à 0 %), épargne prêtée à l'État mise en avant, paragraphe sur
  l'injustice.

**Demandes.** Onglets trop chargés ; scénarios en haut, description en liste ; modèles toujours glissants ; pourquoi
le rendement des parents et le taux de la dette étaient des réglages.

- `11c0b6f` Scénarios d'abord, description en liste, réglages repliés ; découpage par année retiré ; rendement des
  parents calculé par le simulateur (profil né 30 ans plus tôt) ; taux de la dette = OAT à 10 ans (3,37 % en 2025),
  ramené en réel avec l'inflation du scénario ; introductions longues coupées à trois lignes avec « Lire la suite ».

**Demande.** La part répartition chutait de 1 825 € à 1 303 € dès 2027 : la pension doit suivre le mix glissant subi.

- `5b05461` Le mode « les pensions baissent » coupait toutes les pensions de 29 % pour ne pas emprunter : retiré. La
  pension par répartition suit toujours la part de carrière restée en répartition ; le manque est emprunté.

**Demandes.** Gel des pensions de 2 ans, réglé en mois (0 à 60) ; la dette dépassait l'épargne sur le graphique du
financement, et il semblait ne pas s'actualiser.

- `c094ad9` Gel en mois (24 par défaut), compté depuis le début de la transition. Le graphique comparait l'épargne à
  la dette totale, statu quo compris : il compare maintenant l'épargne à la seule dette de transition. Moteur
  corrigé : épargne et dette mesurées toutes deux en fin d'année ; rente de l'épargne prêtée à l'État au taux de la
  dette. Introduction chiffrée qui suit les réglages.

## 15 novembre 2026 : proposition en courbe, propositions de loi, signature

**Demandes.** Séparer « Profil » et « Époque » ; dire que le statu quo est injuste pour les nouveaux retraités ;
tranches en courbe au carré, comme proposition de base ; cotisation de transition de 1,5 point ; signe < ou > entre
dette et épargne ; montrer que la compensation d'équité ne sera jamais versée et coûterait bien plus que tout ;
rappeler que le coût de la transition est celui des choix passés, à absorber tous ensemble ; un seul fichier HTML à
partager ; signer le code et la page.

- `f4e27c4` Proposition 66, 46, 29, 17, 7, 2, 0 % (courbe au carré), l'ancienne gardée « en ligne droite » ;
  cotisation de transition de 1,5 point pendant 25 ans ; statu quo chiffré pour le profil choisi ; indicateur
  « Dette et épargne » avec le signe ; barres du coût moyen de chaque solution (la justice : 24 % du PIB par an,
  jamais versée) ; « Ce qu'il faut retenir » réécrit ; sections Profil et Époque ; espace insécable réelle ;
  `dist/` réduit à un fichier HTML complet, signé.

**Demandes.** Une note sur les régimes spéciaux, trop favorisés, qui doivent disparaître progressivement ; la notion
de corps de métier (espérance de vie plus courte ou plus longue, départ avant 172 trimestres au taux plein) ; les
maladies graves ; un onglet sur les nouvelles règles à apporter pour l'équité sociale et humaine.

- `ed4c9ff` Onglet « Propositions » : un seul régime pour tous ; durée de cotisation selon l'espérance de vie du
  métier (4 trimestres par année, tableau par catégorie sociale : 162 trimestres pour les ouvriers, 181 pour les
  cadres) ; départ anticipé au taux plein pour maladie grave ; le système mixte. Faits sourcés (Insee Première
  n° 1584 et n° 1687, Drees 2025, loi de 2023, compte de pénibilité, inaptitude, handicap).

**Demandes.** Titre « Retraites ? Le choix de la raison » ; en-tête en trois colonnes (titre, légende empilée,
euros constants) ; signature sous le titre, en italique ; onglet « Solution : basculer vers un système mixte » ;
une note complète du travail dans le dépôt ; signature « Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026) » avec
l'icône de Claude ; puis une présentation de 45 à 60 minutes.

- `89116c6` Nouveau titre, en-tête en trois colonnes (deux rangées puis une colonne sur les écrans étroits),
  signature avec icône, titre de l'onglet, `CLAUDE.md` et ce fichier.

**Demande.** Une présentation de 45 à 60 minutes, sur le modèle `template-presentation` : les grandes lignes, les
points importants, les injustices avec leurs indicateurs, les conclusions, et surtout la solution du système mixte.
Titre de couverture sur deux lignes après le point d'interrogation ; dernière diapositive « Questions ? » seule.

- Présentation `presentation/` : 48 diapositives en six parties (introduction, l'outil, les injustices, la solution,
  des règles justes, conclusion), notes de l'orateur pour environ 50 minutes, schéma des tranches glissantes,
  captures du simulateur en thème sombre (`presentation/tools/captures.sh`), chaque chiffre sourcé dans son README.
- Template `template-presentation` 1.1.0 : option `deck.locale` pour écrire les nombres à la française (4,0 et non
  4.0), sans changement pour les autres présentations.

**Demande.** Une analyse critique de l'outil et de la présentation, avec le point de vue d'un opposant
politique, et ce qui rendrait la proposition plus solide.

- `AMELIORATIONS.md`, `OPPOSANT.md`, `ROBUSTESSE.md` (rédigés avec Claude Fable 5.1) : tests de résistance du modèle (le gain croît avec le taux de
  la dette : +104 % à 4,8 % d'OAT, dette supérieure à l'épargne dès 2082), faiblesses de fond, textes, interface,
  présentation, plaidoyer de l'opposant en seize attaques, et les réponses à inscrire dans la proposition (service
  des intérêts, règle d'or, OATi, exemption des petites pensions, garanties des comptes, discours).

**Demande.** Appliquer les recommandations de l'analyse ; placer « hold-up social », « la cigale et la fourmi »,
garder « boomers » et dire que la gérontocratie a voté pour garder ses privilèges ; signature « Claude Opus 5.5 /
Fable 5.1 ».

- Moteur : dans les deux mondes, le déficit s'emprunte et ses intérêts sont payés chaque année par un prélèvement sur
  les salaires (affiché en points) ; gain **net** par génération (pensions moins cotisation de transition et
  prélèvement, face au statu quo net de son propre prélèvement) ; règle d'or (la dette de transition ne dépasse jamais
  l'épargne) ; gel protégé (20 % de pensions épargnées, perte plafonnée à 4 %) ; allègements généraux de charges
  comptés sous 1,6 SMIC. Résultat : +29 % net pour un départ en 2070 (au lieu de +44 % brut), premiers gagnants
  nets en 2052, prélèvement de 4,1 points en 2052 et 8,6 au plus en 2080 ; le salaire médian passe à +1,7 % (né en
  1977) et +1,9 % (né en 1995) une fois les allègements comptés.
- Onglet Système mixte : « En bref » en tête, réglages des intérêts, de la règle d'or et du gel protégé, carte « Qui
  paie les intérêts », tableau de robustesse (scénarios, OAT à 4,8 %, taux = croissance), gains nets partout,
  « Rétablir la proposition », lien partageable (`#mix?…`), encadré « Un hold-up social », la cigale et la fourmi.
- Onglet Propositions : écart plafonné à huit trimestres, sens favorable d'abord, maladie grave sur la base des ALD,
  bascule à droits constants pour la fonction publique. Encadré boomers : la thèse de la gérontocratie.
- Présentation : 55 diapositives ; chiffres nets ; nouvelles diapositives « Qui paie les intérêts », « Et si les
  hypothèses changent ? », « Ce qui existe déjà en France », « Les objections, et les réponses », « Les garanties »,
  « Le calendrier », « Ce que nous vous demandons ».

**Demandes.** L'État doit garantir la valeur de l'argent placé, avec une petite marge ; les bénéfices des entreprises et
les grandes successions (héritages plafonnés à 2-3 M€ par enfant, le reste cédé en nature à la France) peuvent payer les
intérêts ; un texte « Bas salaire » mal placé ; « prélèvement au plus » pas clair ; pourquoi l'optimiste gagne moins
que le réaliste ; distinguer les sexes dans l'équité d'âge, limiter la réversion.

- Épargne prêtée à l'État rémunérée à un taux réel garanti (prix + 1,5 %, prêt indexé), qui sert aussi à la dette de
  transition ; part des intérêts payée par les salaires réglable (50 % par défaut), le reste par les bénéfices et les
  grands héritages, hors du calcul des générations ; tableau de robustesse par garantie ; explication du scénario
  optimiste (gain relatif au statu quo du même monde). Résultat : +33 % net en 2070, 2,0 points de salaire en 2052.
- Bug : la note des points d'attention portait la classe `info`, celle du bouton d'aide (16 px) ; renommée `n-info`.
- Propositions : les femmes (4,1 ans de plus à 60 ans, mêmes huit trimestres au plus, conditions), plafonner les grands
  héritages (CAE 2021), repenser la réversion (Drees 2025) ; paramètres et sources ajoutés.
- Présentation : 57 diapositives, deux nouvelles (héritages, réversion), chiffres à jour.

**Demandes (suite).** Un bloc dédié à qui paie les intérêts (25 % salaires, 25 % bénéfices, 50 % héritages) avec un
graphique jusqu'en 2100 ; citer les années Mitterrand (retraite à 60 ans) ; décès à 82 ans et réversion de cinq ans ;
fusionner OPPOSANT.md et ROBUSTESSE.md en attaques et réponses ; mettre AMELIORATIONS.md à jour.

- Moteur : intérêts répartis en trois sources, la part des héritages bornée par le produit du plafonnement (12 Md€ par
  an, estimation CAE, croissant avec l'économie), le manque retombant sur les salaires et les bénéfices ; durée de
  retraite calée sur un décès à 82 ans en 2026 ; profils : décès trois ans plus tôt, réversion cinq ans.
- Onglet : carte « Qui paie les intérêts : salaires, bénéfices, héritages » (colonnes empilées en Md€ jusqu'en 2100,
  trait de capacité des héritages, trait du statu quo), réglages des trois parts et du produit du plafonnement ;
  1983 et les deux septennats dans l'encadré boomers et le hold-up. Résultat : +49 % net en 2070, 1,6 point de salaire
  en 2052, 29 Md€ de bénéfices (4,8 % de l'EBE), 14 Md€ d'héritages.
- OPPOSANT.md : dix-sept attaques, chacune avec sa réponse (fait / reste) ; ROBUSTESSE.md supprimé ; AMELIORATIONS.md
  avec l'état des suites.
- Présentation : chiffres à jour, 1983 dans le hold-up, le trio qui paie les intérêts.

**Demandes.** Des parts réalistes pour les héritages, et jamais plus de 33 % pour les salaires ; une diapositive avec un
bloc par pays : ce qu'ils ont fait, ce qui a coincé.

- Moteur : les salaires paient exactement leur part (33 % au plus, réglage borné), le plafonnement des héritages ce qu'il
  peut (20 % demandés, 14 Md€ en 2052), les bénéfices des entreprises tout le reste (34 Md€ en 2052, 5,6 % de l'EBE) ;
  le manque des héritages ne retombe plus jamais sur les salaires. Gain net 2070 : +51 %.
- Présentation : la diapositive « Ailleurs » devient dix blocs (Suisse, Suède, Pays-Bas, Canada, Singapour, Australie,
  Royaume-Uni, Allemagne, Chili, Pologne et Hongrie), une phrase sur ce qui a été fait, une sur ce qui a coincé ; faits
  vérifiés pour le Chili (loi 21.735 de 2025), la Pologne (51,5 % des actifs des OFE repris en 2014), la Hongrie (2010)
  et la Suède (Falcon Funds, Allra, réforme de 2018) ; l'outil cite aussi la Pologne et la Hongrie.

**Demandes.** Le croisement est vers 1955, pas 1960 : tous les facteurs sont-ils comptés (espérance de vie, fin des
Trente Glorieuses) ? Pourquoi garder +1,5 point de cotisation pendant 25 ans, puisque les salaires paient déjà 33 % des
intérêts ?

- Générations : la croissance des salaires, l'inflation, les taux de cotisation et les règles de chaque génération
  étaient déjà comptés ; l'espérance de vie ne l'était pas (même âge au décès pour tous). Désormais, l'âge au décès
  choisi vaut pour votre génération, et chaque autre génération le décale de l'écart d'espérance de vie à 60 ans de son
  époque (Insee, puis hypothèse 2070) : 80 ans pour 1950, 84 ans pour 2000. Résultat : +5,1 % (1930), +2,2 % (1950),
  +1,4 % (1980), +1,7 % (2000) ; le croisement, calculé et non plus écrit, est la génération de 1953 ; le salaire médian
  né en 1995 (+1,6 %) et le cadre dirigeant né en 1947 (+1,7 %) sont presque à égalité ; la compensation d'équité tombe
  à 23 % du PIB.
- Système mixte : plus de cotisation de transition par défaut (le réglage reste). Gain net 2070 : +54 %, gagnants dès
  2040, départs de 2027 à 2039 à l'équilibre, seuls les retraités actuels perdent (−3 %, le gel) ; dette de transition
  130 % du PIB en 2052 sous l'épargne (170 %), règle d'or jamais déclenchée ; 1,5 point de salaire en 2052, 2,7 au plus
  en 2077.
- Présentation : diapositive 36 refaite (24 mois de gel, 33 % des intérêts au plus par les salaires sans cotisation en
  plus, 67 % au moins par les héritages et les bénéfices) ; chiffres à jour partout ; OPPOSANT.md, attaque 18.

**Demandes.** Ne geler les pensions qu'à partir de 70 ans (réglable) ; retirer la cotisation de 1,5 point ; faire payer la
part des salaires par les seuls gros salaires (au-dessus de 3,3 SMIC brut, réglable), le reste surtout par les
entreprises ; 25 % au plus pour les héritages, en comptant les bénéfices des entreprises reçues par l'État.

- Gel : seulement les retraités qui ont au moins 70 ans au début de la transition (`gelAge`) ; 48 Md€ sur quinze ans.
- Cotisation de transition : le réglage disparaît de la page.
- Gros salaires : distribution des salaires du privé de l'Insee (2023), prolongée par une loi de Pareto ; 3,3 SMIC brut =
  10 % des salariés, 10,6 % de la masse salariale au-dessus du seuil ; taux sur cette part : 14 % en 2052, 26 % au plus
  en 2077. Le salaire médian ne paie rien.
- Héritages : le surplus va à un fonds public qui le garde ; ses revenus (3 % par an, hypothèse) paient 25 % au plus :
  11 Md€ en 2052 (13 %), 23 % en 2100. Les bénéfices des entreprises : 44 Md€ en 2052, 54 % des intérêts.
- Résultats : +54 % net en 2070, gagnants dès 2040 ; dette 131 % < épargne 170 % en 2052.
- Présentation (diapositives 31 à 54), OPPOSANT.md (attaque 19, « vous matraquez les cadres »), AMELIORATIONS.md,
  CLAUDE.md.

**Remarque de l'auteur (17 novembre).** La courbe « Rendement réel selon l'année de naissance » faisait gagner les
jeunes nés après 2000 plus que les boomers ; la première version descendait, avec un croisement vers 1960.

- Cause : les allègements de charges, comptés par défaut depuis le 15 novembre comme des cotisations non payées. Seules
  les carrières d'après 1996-2003 en bénéficient, d'où la remontée. Or l'État les compense aux caisses par une part de
  la TVA (intégralement pour l'Agirc-Arrco) : le coût de la retraite reste la cotisation légale. Par défaut, les
  cotisations sont de nouveau comptées au taux légal ; la case « Allègements » donne la vue de l'employeur.
- Résultat : +5,1 % (1930), +2,2 % (1950), +0,9 % (1980), +1,0 % (2000) ; la petite remontée après 1980 (un dixième de
  point) vient des vies plus longues ; croisement à la génération de 1953 (vers 1960 avec un décès à 85 ans pour tous,
  comme dans la première version). Salaire médian né en 1977 : +0,9 %, 1,33 € pour 1 € ; né en 1995 : +1,0 % contre
  +1,7 % pour le cadre dirigeant né en 1947.

**Demandes (17 novembre).** Revérifier complètement le graphique « Rendement réel selon l'année de naissance » ;
appliquer les corrections ; montrer aussi les euros reçus pour 1 € cotisé ; expliquer pourquoi les jeunes ne sont plus
« négatifs » ; pourquoi 33 % des intérêts retombent sur 10 % des salariés.

- Vérification (VERIFICATION.md) : rendement recalculé hors du simulateur (identique), barème vieillesse identique à
  celui de l'IPP, taux de remplacement conformes aux cas types du COR, même ordre de grandeur que l'Insee (Destinie,
  2015 : 2,5 % pour 1950, 1,75 % à partir de 1970), sensibilités.
- Corrections : décès selon l'espérance de vie de l'Insee (86 ans pour la génération qui a 60 ans en 2026, au lieu de
  82) ; début de carrière selon l'âge moyen de la Drees pour chaque génération ; même ancrage dans les textes du
  hold-up et du statu quo. Résultat : +5,3 % (1930), +2,9 % (1950), +1,5 % (1980), +1,6 % (2000), croisement en 1962.
- Euros reçus pour 1 € cotisé : 4,02 € (1930), 2,41 € (1950), 1,65 € (1977), 1,68 € (2000) ; un graphique dédié, essayé, a été
  retiré à la demande de l'auteur : les chiffres restent dans l'encadré des boomers et sur la diapositive 16.
- Décision de l'auteur : la part des salaires reste payée par les seuls gros salaires (au-dessus de 3,3 SMIC brut,
  réglable), les entreprises payant la plus grosse part.
- Le contexte de chaque génération à 30 ans, sous le rendement : inflation de l'année (7,2 % pour la génération 1943,
  30 ans en 1973, jusqu'à 13,8 %), logement en années de revenu (2,7 ans pour 1950, 4,2 ans pour 1978, 30 ans en 2008),
  salaire net moyen prix seuls ou logement compris (logement compris, il ne progresse plus depuis la génération 1968).
  Une troisième courbe en pointillés (« pour suivre le niveau de vie ») a été essayée puis remplacée : une moyenne sur
  toute une vie lissait les chocs de 1973 et de 2003-2008.
- Le patrimoine dans l'onglet Générations : patrimoine brut moyen selon l'âge en 2015, 2021 et 2024 (Insee Focus n° 371 :
  211 k€ à 30 ans, 379 k€ à 45 ans, 469 k€ à 60 ans début 2024) et sa hausse depuis 1998 (séries longues de l'Insee, ×1,8,
  l'immobilier ×2,1, surtout de 1998 à 2010).
- Patrimoine moyen des 30-34, 45-49 et 60-64 ans de 1950 à 2024 : enquêtes de l'Insee de 1998 à 2024 (tranches d'âge
  publiées pour 1998, 2004, 2010 et 2018 ; âge par âge pour 2021 et 2024) ; avant 1998, estimation par le patrimoine
  moyen par adulte de la base WID (Garbinti, Goupille-Lebret et Piketty), à profil d'âge de 1998 (la WID n'a pas de
  découpage par âge pour la France, et la table B21 de leur annexe n'est plus en ligne). À 60-64 ans : 179 k€ en 1980,
  244 k€ en 1998, 468 k€ en 2010 (euros 2026) ; à 30-34 ans : 78 k€ en 1980, 199 k€ en 2010.
- Scénario « Statu quo financé » (onglet Système mixte, préréglage et tableau de comparaison, diapositive 40) : le
  déficit payé chaque année par le fonds des héritages et les entreprises, sans dette ; 53 Md€ en 2052, 98 Md€ en 2070
  (77 par les entreprises, 11 % de leur excédent brut) ; +0,8 % pour un départ en 2070 ; les règles ne changent pas.
- Une autre troisième courbe, le pouvoir d'achat du salaire pendant la carrière, logement compris, a aussi été retirée :
  elle ne montrait pas ce qu'ont vécu les générations 1960-1975 (fin des Trente Glorieuses pour l'emploi et les hausses
  de salaire, puis la flambée de l'immobilier après 2002, qui a valorisé leur patrimoine).
- Analyse « faut-il vraiment un système mixte ? » : OPPOSANT.md, attaque 20 (financer le statu quo : les héritages seuls
  ne couvrent qu'un sixième du déficit de 2070 ; avec les entreprises, tout le déficit, mais l'injustice demeure).
- Système mixte avec la vraie durée de vie : +37 % net en 2070 (dont +16 % de la capitalisation seule), gagnants dès
  2040, dette 131 % < épargne 167 % en 2052.
- Les rendements des jeunes n'ont jamais été négatifs sur ce graphique (vérifié dans chaque version depuis le
  12 novembre) ; les chiffres négatifs étaient des gains par rapport au statu quo, dans l'onglet Système mixte.
- Présentation : diapositives 3, 11, 14 à 17 (la 16 refaite autour des euros reçus), 20, 24, 25, 31 à 46 et 54.

**Demande (17 novembre).** Ne plus parler de hold-up social après 1960, ni de la cigale et de la fourmi pour le statu
quo : le hold-up est celui des boomers, nés avant 1960 ; « la cigale et la fourmi », c'est le système mixte, seule
alternative pour retrouver à terme une retraite rentable pour tous.

- Outil : encadré des boomers, principe du système mixte, statu quo (« la répartition seule »), encadré « Un hold-up
  social : les générations nées avant 1960 » (avec « Le hold-up est derrière nous »), statu quo financé, proposition 4.
- Présentation : diapositives 4 (« Deux façons de payer les retraites », la proposition les réunit), 15, 16, 20, 24
  (« Le statu quo : rien n'est épargné, rien n'est transmis »), 26, 27, 28 (« Le principe : la cigale et la fourmi »),
  54 ; CLAUDE.md et OPPOSANT.md (attaque 12) précisent le sens des mots.

**Demande (17 novembre).** Le décès : en répartition, on ne touche rien après (seule une réversion limitée et
temporaire) ; en capitalisation, le reste du capital revient à la famille, et s'il manque, il faut ajuster les
mensualités (l'État peut proposer des plans de lissage) ; à compter dans les chiffres et à dire. Les deux formules :
« La répartition, c'est un héritage intergénérationnel à l'envers » ; « La capitalisation, c'est un auto-héritage : de
son soi actuel à son soi futur ». En fin de présentation, les programmes retraite des six principaux candidats à la
présidentielle de 2027 : les résumer, dire ce qui rejoint la proposition, dénoncer ce qui est mauvais ou intenable
pour le budget, et montrer que le système mixte est de loin le plus intéressant.

- Outil : carte « Les deux systèmes, et leurs risques » (onglet Rendement) avec les deux formules et ce qui se passe
  au décès ; principe du système mixte et « Où va l'épargne » (le versement de l'épargne, le reste à la famille, les
  plans de lissage). Note chiffrée sous les résultats, pour le profil choisi : au décès, en répartition, la pension
  s'arrête (réversion de 55 % pendant 5 ans) ; en capitalisation, 191 k€ reviennent à la famille pour un salaire médian
  né en 1977 qui décède à 82 ans au lieu de 87 ; s'il vit jusqu'à 92 ans, une mensualité plus basse de 14 % dès le
  départ tient cinq ans de plus (plan de lissage), ou une rente viagère mutualise ce risque.
- Présentation (62 diapositives) : diapositive 3 (sixième partie), 4 (les deux formules, le décès ; notes avec
  191 000 € et 14 %), 45 (« Un compte à son nom » : le reste revient à la famille ; plans de lissage). Nouvelle partie
  « Et les candidats de 2027 ? » (diapositives 54 à 58, rose) : les six premiers des sondages (Le Pen, Mélenchon,
  Philippe, Glucksmann, Lisnard, Retailleau) ; « Six programmes en un coup d'œil » (âge, capitalisation, financement et
  coût) ; « Ce qui rejoint notre proposition » (quatre candidats sur six veulent déjà une part de capitalisation) ;
  « Ce qui ne tient pas » (coûts non financés ou sous-estimés, capitalisation sans garantie, efforts portés par les
  jeunes) ; « La cigale et la fourmi, la seule qui coche tout » (grille de cinq critères, lecture de l'auteur).
  Programmes et déclarations au 17 novembre 2026 (Public Sénat, LCP, sites des candidats, presse ; chiffrages de
  l'Institut Montaigne et de la Cour des comptes) : à revoir quand les programmes changeront et quand les chiffrages
  indépendants paraîtront, début 2027. Captures site et site-mix refaites (la note du décès décale les onglets) et
  repères des diapositives 7 et 60 déplacés.

**Demande (17 novembre).** Les graphiques du premier onglet débordent largement de leurs blocs : revérifier.

- Cause : dans l'onglet Cycle de vie, les deux cartes se partagent la hauteur de l'écran (3/5 et 2/5) avec une hauteur
  minimale fixe (400 et 300 px) qui leur permettait d'être plus petites que leur contenu ; le graphique, qui garde sa
  propre hauteur minimale, sortait alors de la carte. La note « Au décès » (trois lignes sous les résultats) a réduit la
  place et rendu le défaut visible : jusqu'à 59 px de débordement à 1280 px de large, 9 px même sur un grand écran.
  Corrigé : plus de hauteur minimale fixe sur les cartes (leur minimum est leur contenu), et la vue remplit l'écran
  sans jamais descendre sous ses cartes.
- Trouvé en même temps : dans l'onglet Contexte économique, les petits graphiques étaient dessinés avant l'apparition
  des « Lire la suite », qui agrandissent leur rangée ; ils gardaient l'ancienne hauteur (bande vide de 30 px). Les
  « Lire la suite » sont maintenant posés avant le dessin.
- Nouvelle vérification `npm run charts` (tools/verifier-graphiques.mjs) : chaque onglet, neuf tailles d'écran,
  chaque graphique dans sa carte et dessiné à la taille de sa zone ; elle retrouve les deux défauts sur l'ancienne
  version et n'en trouve plus aucun.

**Demande (18 novembre).** La compensation d'équité prenait le rendement des parents nés en 1947 (+3,2 %) : « pour mes
parents, on est plus proche des années de naissance 1955, soit 2,4 % ». Corriger et recalculer.

- La génération des parents suivait l'année de naissance du profil choisi (1977 par défaut, donc 1947). Elle est
  maintenant celle des parents des actifs au début de la transition : l'actif moyen a 42,5 ans (carrière de 22 à
  63 ans), né en 1984-1985 pour un début en 2027 ; ses parents, 30 ans plus tôt : 1955. Leur rendement, calculé par le
  simulateur pour le profil choisi : +2,3 % par an (+2,4 % pour la génération 1954).
- Recalcul : la compensation d'équité coûterait 15,2 % du PIB par an de 2027 à 2100 (24,4 % avant), trois fois la
  proposition (4,6 %) au lieu de cinq ; statu quo 1,4 %.
- Présentation : diapositives 25 (« Rendre justice coûterait 15 % du PIB, chaque année ») et 59 ; README de la
  présentation, AMELIORATIONS (F10, F11), OPPOSANT (attaque 11), CLAUDE.md. La diapositive 17 (« À 30 ans, vous et vos
  parents ») garde la comparaison du profil né en 1977 avec ses propres parents, nés en 1947.

## 1er décembre 2026 : la présentation retravaillée

**Demande.** Ajouter cinq diapositives proposées par l'auteur (ce que l'on attend d'une retraite ; à votre niveau, que
faire ? ; compter soi-même sur le graphique du salaire médian à 15 ans de la retraite ; ses chiffres avec un décès à
80 ans sans réversion et « le but n'est pas d'être rentable, ni défavorable » ; l'âge de départ, tous égaux ?), à la
bonne place, d'un ton professionnel ; une synthèse des injustices sur une diapositive ; le covid ; et une série de
corrections diapositive par diapositive, plus les suites des pistes d'AMELIORATIONS (objections, ce qui existe déjà,
T0, euros par mois, garanties, appel à l'action, manifeste de l'auteur).

- 62 → 76 diapositives, sept parties : une partie « Les objections » (halo vert-jaune), une objection par diapositive
  (neuf), qui remplace l'ancienne diapositive des objections et celle de la robustesse ; le tableau de robustesse est
  dans l'objection « Et si les taux montent ? », avec une ligne au taux de l'OAT de novembre 2026 (4,77 %, prix + 2,9 % :
  +95 % de gain mais 53 % pour les gros salaires, d'où une garantie fixée par la loi).
- Nouvelles diapositives : 2 (ce que l'on attend d'une retraite), 8 (à votre niveau), 13 (compter soi-même, capture
  `cycle-80.png` : décès à 80 ans, sans réversion), 23 (le covid : 94 % des décès après 65 ans, Drees ; dépression des
  18-24 ans de 10 à 22 %, pertes d'emploi, Insee ; +18 points de dette en 2020), 29 (synthèse des neuf injustices),
  50 à 59 (objections), 62 (tous égaux ?), 75 (« Pourquoi ce travail », le texte de l'auteur).
- Réécrites : 14 (1 706 € ; +0,1 % par an contre +2,1 % placé ; 1,02 € pour 1 € ; 583 k€ de capital), 21 (la répartition
  n'est pas robuste aux crises démographiques), 24 (à profil égal : 1947 contre 1995 pour le smicard, le salaire médian,
  le cadre dirigeant), 27 (les deux diapositives du statu quo réunies), 28 (« rendre justice » expliqué en une phrase),
  36 (la rente en part de la pension : 97 % + 5 % en 2045, 34 % + 107 % en 2070), 38 (l'épargne couvre la dette tant
  que son taux reste proche de la croissance, sinon la règle d'or), 39 (comment financer la transition, avant 40), 40
  (qui paie les intérêts, et pourquoi eux), 41 (la dette des choix passés face à la dette cachée : 9 964 Md€ de droits
  acquis fin 2021, Insee ; 1 573 Md€ pour les fonctionnaires de l'État ; 396,5 Md€ repris par la CADES ; le FRR, 150 Md€
  visés, 31 Md€ reçus), 43 (+800 € par mois pour un salaire médian parti en 2070), 44 (tableau agrandi, astérisque du
  statu quo financé : ses +0,8 % ne viennent que des intérêts que les salariés ne paient plus, et ne valent que sans
  crise), 45 (RAFP 47,8 Md€ et 0,08 % de frais, FRR 20,4 Md€), 46 (à la ligne avant « Ce qui tient »), 47 (les
  garanties personnelles), 48 (T0 et le coût du retard : 2032 → gagnants dès 2045, +34 % ; 2037 → 2050, +20 %), 63 (le
  sens favorable d'abord, le prorata : 20 ans ouvrier puis 22 ans technicien → 170 trimestres), 68 (sans les
  pourcentages des sondages), 74 (partager l'outil d'abord).
- Le covid : l'idée de l'auteur que « laisser faire » aurait réduit le nombre de retraités n'est pas sur la diapositive
  (environ 145 000 décès de plus qu'attendus en 2020-2022, Insee, pour quelque 17 millions de retraités : moins de 1 %) ;
  les notes gardent « nous aurions pu faire un autre choix ».
- `tools/chrome.sh` trouve aussi le Chromium « headless shell » de Playwright (le seul que `npm run export-browser`
  installe) ; la capture `mix-levy.png` est retirée (la diapositive 40 n'a plus de graphique).
- Vérifié : chaque clic des 76 diapositives (deckshots, 314 états, seule erreur le Wake Lock), rien ne déborde, le
  nombre de clics des notes égale celui des diapositives.

## 2 décembre 2026 : le capital de la dette de transition, la présentation reprise

**Demande.** « Pour la dette générée par le début de cotisation au capital, en année T0 + 1, comment cette première dette
de placement est payée ? Je ne parle pas des intérêts, mais de la première dette de placement elle-même. » Réponse : elle
n'est pas remboursée ; elle est refinancée par l'épargne des suivants (78 Md€ à T0, 4 714 Md€ en 2052, 9 835 Md€ au plus
en 2081, puis elle baisse d'elle-même), du même ordre que les 9 964 Md€ de pensions déjà promises. L'auteur a demandé
les deux suites proposées : une dixième objection, et une option de remboursement dans le simulateur. Puis : supprimer
le PDF de la présentation ; la diapositive de l'espérance de vie du métier plus lisible ; la 74 plus professionnelle et
moins basse, la règle de la réversion remplacée ; la réversion retirée des diapositives (gardée dans les calculs et les
propositions) ; la 75 reformulée en gardant la blague, en disant que « boomer », « hold-up social » sont des piques
voulues.

- Simulateur : réglage « Le capital de la dette de transition » (refinancé par défaut, ou chaque emprunt annuel remboursé
  en 60, 40 ou 25 ans), payé par le capital du fonds des héritages d'abord, ou par le prélèvement seul ; textes, titre et
  chiffres de « Qui paie les intérêts et le remboursement », lien partageable (`am`, `ams`), test du moteur. Rembourser
  coûte cher : en 40 ans, 7,9 % du PIB par an au plus (4,4 % refinancé), les gros salaires jusqu'à 47 %, les entreprises
  jusqu'à 30 % de leur excédent brut, gain d'un départ en 2070 +32 % au lieu de +37 %, premiers gagnants en 2046.
- Présentation (76 diapositives) : objection 3 « Et le capital de la dette, qui le rembourse ? » (dix objections) ;
  « Repenser la réversion » retirée, et la réversion du plan et des garanties ; les six règles à porter : un seul régime,
  l'espérance de vie du métier, la maladie grave, le système mixte, la règle d'or, les grands héritages ; « Diffusez ce
  simulateur » ; « Pourquoi ce travail » reformulée ; les encadrés de la diapositive 64 refaits (le nombre de trimestres
  en grand, le métier et l'écart dessous). OPPOSANT : attaque 23. Le PDF du 16 novembre est supprimé.

**Demande (2 décembre, suite).** Retirer la condition du partage des droits dans le couple (diapositive 64) ;
« grâce aux économies, proposer revenir à un âge de départ à 62 ans, progressivement : d'abord 64 max, puis 63,5, 63,
62,5, 62 », tous les deux ans, pour tout le monde, de 172 à 164 trimestres ; la pension sur toute la carrière, avec un
taux un peu plus haut ; parler de la CSG et de la CRDS ; citer la Cour des comptes (un Français sur deux part avant
l'âge légal) ; tenir compte de trois actualités (Éric Zemmour, Libération sur la capitalisation, la revalorisation de
2027) ; préparer un site statique sur le modèle de template-website, avec le simulateur et la présentation, compatible
avec GitHub Pages.

- Simulateur : règles proposées (case de la colonne de gauche, proposition 5 de l'onglet Propositions, avec le
  calendrier et l'effet sur cinq profils) ; taux neutre du régime de base 56 % (fonction publique : environ 105 % du
  traitement moyen, cité, non appliqué) ; option « Retour à 62 ans » du système mixte et scénario « Avec le retour à
  62 ans » : coût 1,8 % du PIB en 2035, 0,7 % en 2070, contre 1,9 % dans le statu quo ; gain net d'un départ en 2070
  +39 % ; dette 157 % < épargne 167 % en 2052 ; règle d'or onze ans. Proposition 8 : la CSG et la CRDS à revenu égal.
  La revalorisation 2027 dans la proposition 4. Sources : Cour des comptes (23 novembre 2026), PLFSS 2027, CADES 2024.
  Le retour à 62 ans reste une option : les chiffres de la proposition à 64 ans ne changent pas.
- Présentation (80 diapositives) : 63 « Revenir à 62 ans, grâce au système mixte », 64 « La pension calculée sur
  toute la carrière », 71 « Et Éric Zemmour : sortir de la répartition », 74 « Deux failles, deux réponses »
  (Libération) ; Zemmour dans les comparaisons ; la ligne « âge de départ, et son financement » de la grille ; la
  revalorisation 2027 dans l'objection sur le gel ; plan, « Ce qu'il faut retenir », « Portez ces propositions ».
- Site : `website/` (template-website 1.1.1), une page en français (constat, solution, chiffres, simulateur en
  onglets, compter soi-même, règles, dix objections, documents) ; `website/tools/sync.sh` copie le simulateur et la
  présentation (hors de git) et convertit les captures en WebP ; workflow GitHub Pages
  (`.github/workflows/pages.yml`) qui construit tout et publie. Vérifié : `check.mjs` sans problème, et un clone propre
  du dépôt refait le site (le simulateur et la présentation se construisent sans fichier hors de git).
- OPPOSANT : attaque 24 (le retour à 62 ans). La capture de l'onglet Système mixte est refaite (scénario en plus).

## 2 décembre 2026, fin : décès prudent, réversion, retour à 62 ans par défaut ; une diapositive par candidat

**Demande.** Reformuler la diapositive 24 ; signaler le Fonds de réserve vidé depuis 2011 (27) ; ajouter au vote des
boomers « malgré le sacrifice des jeunes pendant le covid » (30) ; dire que le manque est « prêté à l'État par les
cotisants » (36) ; les entreprises ont répercuté l'inflation sur le consommateur final (40) ; retirer la ligne du statu
quo (44) ; « démographie maîtrisée : pas besoin d'immigration retraite » (47) ; l'ajustement selon les professions (63,
64) ; une diapositive par candidat, sur le modèle de celle de Zemmour. Dans le simulateur : un décès plus réaliste,
« vers 82 ans (4 ans de moins) » selon l'âge, la réversion à la moitié, et le retour à 62 ans par défaut. Sur le site :
retirer l'encadré CSG et CRDS ; ne pas publier.

- Simulateur : `DECES_PRUDENCE` (4 ans retirés à l'espérance de vie de l'Insee, 82 ans pour la génération qui a 60 ans,
  83 pour le salaire médian né en 1977), `REVERSION_PART` (la moitié du taux du régime : 28 % au privé) ; le retour à
  62 ans dans la proposition par défaut (« La proposition à 64 ans » pour comparer). Nouveaux chiffres : salaire médian
  né en 1977 +0,9 % par an, 1,30 € pour 1 € ; générations : 3,16 € (1930), 1,95 € (1950), 1,30 € (1977) ; croisement
  1953 ; système mixte : +55 % net en 2070, gagnants dès 2030, 159 % de dette < 170 % d'épargne en 2052, règle d'or de
  2032 à 2044 ; capital de la dette au plus 11 103 Md€ (2082) ; justice 14,7 % du PIB.
- Présentation : 84 diapositives ; les chiffres refaits partout ; les corrections demandées ; sept diapositives de
  candidats (proposition, ce qui rejoint, ce qui ne tient pas, verdict) à la place de « Zemmour », « Ce qui rejoint »
  et « Ce qui ne tient pas » ; captures refaites.
- Site : chiffres à jour, encadré CSG et CRDS retiré ; pas de publication.
- VERIFICATION, OPPOSANT, AMELIORATIONS : une note sur les chiffres d'avant le 2 décembre.

## 2 décembre 2026, soir : passe complète avant diffusion ; espérance de vie de l'Insee, retour à 62 ans calé sur la Cour des comptes

**Demande.** Prendre en compte la vie plus difficile, mais avec la médiane plutôt que la moyenne et « la limite basse des
prévisions, même pour Destinie » ; 83 ans semblait cohérent, « si ce n'est vraiment pas le cas, corrige, il faut être
honnête ». Le texte doit dire que l'argument principal est l'écart entre générations, pas le croisement. Puis une
dernière passe complète sur tous les chiffres, les calculs et les choix : le document sera vu par de nombreuses
personnes, dont les hautes autorités.

- Vérifié dans les tables de mortalité de l'Insee (T69SUR, 2022) : l'âge médian au décès des personnes de 60 ans
  (87,0 ans) est plus élevé que l'âge moyen (85,2) ; un tiers meurent avant 82 ans. Projections de l'Insee de 2026
  (Insee Première n° 2108) : hypothèse basse en 2070, 86,5 ans pour les femmes et 83,7 pour les hommes à la naissance,
  27,3 ans à 60 ans en moyenne. Pour le salaire médian né en 1977, l'hypothèse basse donne 86 ans : 83 n'est pas la
  limite basse. Corrigé : `esperance_vie_60_2070` 29,0 → 27,3 (hypothèse basse), `DECES_PRUDENCE` retiré,
  `AGE_DECES_MEDIAN_60` ajouté (cité dans l'aide du curseur). Destinie : 1,75 % pour les jeunes même dans sa variante à
  1 % de productivité, avec l'espérance de vie de 2010 (30 ans à 60 ans en 2060, contre 27 aujourd'hui) et la
  réversion entière.
- Incohérence trouvée : le retour à 62 ans coûtait 2,1 % du PIB par an dans le modèle (tout le monde partant deux ans plus
  tôt), quatre fois le chiffrage de la Cour des comptes (10,4 Md€ en 2035 pour l'âge légal, 3,9 Md€ par année de durée
  requise en moins), cité pourtant sur la diapositive de R. Glucksmann. Corrigé : `RETOUR_62_PART` = 30 % des 62-63 ans
  avancent leur départ (`o.age62Share`), calé sur la Cour : 18 Md€ en 2035 et 9 Md€ en 2070 avec le système mixte,
  contre 20 puis 25 Md€ (0,6 % du PIB) dans le statu quo.
- Nouveaux chiffres : salaire médian né en 1977, décès à 86 ans, +1,3 % par an, 1,50 € pour 1 € ; générations : +5,2 %
  et 3,72 € (1930), +2,8 % et 2,25 € (1950), +1,3 % (1980), +1,2 % (2000) ; nés avant 1960 : 2 à 5 % par an, après
  1970 : environ 1,3 % ; croisement 1960 ; à profil égal (1947 → 1995) : smicard 2,44 → 1,27 €, médian 2,37 → 1,48 €,
  cadre dirigeant 2,13 → 1,15 € ; système mixte : +45 % net en 2070 (+45 % aussi à 64 ans), gagnants dès 2030 (de
  peu, +22 % en 2060), 141 % de dette < 168 % d'épargne en 2052, règle d'or jamais déclenchée ; intérêts 87 Md€ en
  2052 (55 % entreprises, 33 % gros salaires, 12 % héritages) ; capital de la dette au plus 10 121 Md€ (2081) ;
  justice 15,0 % du PIB contre 4,7 % pour la proposition.
- Présentation : chiffres refaits sur toutes les diapositives et dans les notes, le croisement remplacé par l'écart
  (18), les décès à 80 ans situés (un tiers avant 82 ans, 14), la comparaison avec Destinie expliquée (17, objection
  10), le retour à 62 ans chiffré comme la Cour des comptes (63, 80), « prêté à l'État par les épargnants » aussi sur les
  deux failles (78) ; table des sources refaite.
- Simulateur : texte Méthode (espérance de vie, réversion, retour à 62 ans, génération des parents : 1955, et non plus
  « né trente ans plus tôt »), aides du curseur décès et du retour à 62 ans.
- VERIFICATION.md refait (tableau, contrôle de l'âge au décès, Destinie, sensibilité) ; OPPOSANT : attaques 23 et 24
  refaites, attaque 25 (« l'âge au décès qui vous arrange ») ; site : chiffres à jour.

## 2 décembre 2026, nuit : un ton moins agressif, le manifeste dans les mots de l'auteur

**Demande.** « Reprendre un ton moins agressif en général. Garder smicard, boomer, et hold-up social, mais être moins
agressif dans le ton, tout en étant factuel sur les injustices. » Et la diapositive « Pourquoi ce travail » reprise avec
le texte de l'auteur.

- Présentation : « Les boomers, les mieux servis » (18) ; ses notes reconnaissent que les boomers ont eux aussi payé
  les pensions de leurs parents et que personne n'a choisi l'année de sa naissance. Le hold-up (30) : plus de vote
  imputé ni de « gérontocratie qui fait payer ses enfants » ; les boomers sont nombreux et votent plus que les jeunes,
  « certains parlent de gérontocratie », et la réforme de 2023, trois ans après le covid, a encore reporté l'effort sur
  les suivants ; le hold-up est « un transfert inscrit dans les règles », pas un vol commis par des personnes. Covid
  (23) : « un coût porté surtout par les jeunes », sans « une fois de plus » ni « au profit des plus âgés ». « Ceux que
  le système a le mieux servis » au lieu de « ceux qui en ont le plus profité » (39, objection 9) ; « cinq années de
  pension accordées » au lieu de « offertes » ; « demandez-lui » au lieu de « exigez » (82) ; candidats : « un
  financement crédible » (Le Pen, au lieu de « honnête »), « De bons objectifs » (Glucksmann), le chiffrage de LFI
  « trois fois inférieur à celui de l'Institut Montaigne ».
- Deux faits corrigés au passage : la subvention de la SNCF vient surtout de la démographie du régime (peu de cotisants
  pour beaucoup de retraités), pas seulement de règles plus favorables (25, 29, 62, simulateur) ; le Fonds de réserve
  n'a pas été « vidé en dix ans » : mis au service de la dette sociale dès 2011, il garde 20,4 Md€ fin 2024 (29,
  simulateur).
- « Pourquoi ce travail » (83) : le texte de l'auteur, orthographe, accords et ponctuation revus ; la plaisanterie du
  remède contre le cancer part avec l'ancien texte.
- Simulateur : l'encadré des boomers (Générations), la liste du hold-up (Système mixte), les régimes spéciaux
  (Propositions, avertissement du profil cheminot), au même ton ; site : la note finale reprend le manifeste.
- Captures refaites (l'encadré des boomers figure dans celle du graphique des générations) ; images du site
  resynchronisées.

## 6 décembre 2026 : un outil national de raisonnement ; le fonds, les gros salaires, ce qui marche

**Demande.** « En faire un outil national de raisonnement, critique et réflexion pour montrer du doigt ce qui marche ou
pas… un système résilient, qui profite à tous, et qui tente de lisser les injustices. Reprendre les arguments, les
calculs… Si tu trouves de gros problèmes, préviens-moi d'abord. » Trois gros points signalés, quatre décisions de
l'auteur.

- **Le fonds place les intérêts.** Le modèle laissait l'épargne dépasser la dette (168 % contre 141 % du PIB en 2052)
  sans dire d'où venait l'écart : ce sont les intérêts versés au fonds, crédités sur les comptes. L'auteur confirme sa
  lecture : le fonds les place (969 Md€ en 2052, 4 459 Md€ en 2070), il devient un fonds souverain ; `fundOther` dans le
  moteur, dit dans l'onglet Système mixte, la Méthode, les diapositives 38, 39 et les objections 2, 5 et 6. L'autre
  lecture (« tout reprêté à l'État », `levyOnAssets`) est une ligne du tableau de robustesse : 234 Md€ de prélèvement en
  2070 au lieu de 173. La règle d'or devient « le fonds ne peut jamais être en déficit ».
- **Les gros salaires à 15 % des intérêts au lieu de 33 %** : le taux sur la tranche au-dessus de 3,3 SMIC culminait à
  28 % (2079), au-delà des deux tiers de taux marginal total. Désormais 6,8 % en 2052, 12,6 % au plus ; les entreprises
  paient 73 % (63 Md€ en 2052, 10,6 % de l'excédent brut, 18,7 % en 2070) ; gain net 2070 : +48 %.
- **« Ce que c'est, ce que ce n'est pas »** (diapositive 40) : un compte garanti par l'État, proche des comptes
  notionnels suédois, avec ses trois différences ; le gain décomposé partout : +18 % (capitalisation seule), +17 %
  (marge garantie), +13 % (qui paie les intérêts).
- **« Ce qui marche, ce qui ne marche plus »** (diapositive 17, et un paragraphe du site) : pauvreté des 65 ans et plus
  de 35 % en 1970 à 10 % des retraités en 2022, niveau de vie à 100 %, minimum vieillesse, réversion, pensions toujours
  payées ; en face, démographie, rendement par génération, financement, règles inégales. Trois paramètres et trois
  sources ajoutés (72 paramètres, 72 sources).
- Présentation : 86 diapositives, tous les chiffres du système mixte refaits (tableaux des scénarios, du remboursement,
  de la robustesse, calendrier) ; table des sources renumérotée ; OPPOSANT : attaque 26 ; VERIFICATION : le contrôle du
  6 décembre ; un test de plus (28).
- Question de l'auteur en cours de route : une garantie à prix + 2,5 % ? Chiffrée (VERIFICATION), décision à prendre.

## 6 décembre 2026, suite : avant la publication

**Demandes de l'auteur.** Garantie maintenue à prix + 1,5 % ; chiffrer la fonction publique ; dire que les obstacles
juridiques sont des points de la loi à modifier ; mettre à jour les programmes des candidats ; une licence simple ;
mettre à jour OPPOSANT.md et AMELIORATIONS.md. La règle sur la CSG et la CRDS est validée ; la phrase « quand vous, vous
ne serez plus là » est assumée ; pas de version courte de l'exposé.

- Fonction publique : l'État employeur verse 54,9 Md€ par an (78,28 % du traitement des civils en 2025, Cour des comptes,
  septembre 2026) ; au taux commun, environ 20 Md€ de cotisations pour les civils, dont 13 Md€ placés à terme, versés et
  réempruntés aussitôt, sans décaissement net (`FPE_CONTRIBUTION_EMPLOYEUR`). Limite trouvée et dite dans l'onglet
  Système mixte : le modèle convertit en cotisations toutes les ressources du système, alors que les cotisations n'en font
  que 66 % (277 Md€ sur 417, COR, `RESSOURCES_RETRAITE_2025`) : montants en milliards majorés d'environ un tiers, gain
  plus faible pour un fonctionnaire.
- Présentation : « Des lois à changer » dans les conditions de la réussite (révision constitutionnelle, droit européen,
  contribution sur les bénéfices) ; candidats revus au 5 décembre : note de l'entourage du ministre du Travail sur le
  projet du RN (23 Md€ en 2032, contestée), accord LFI–Écologistes du 30 novembre (retour à 60 ans, vote du 10 au 13
  décembre), D. Lisnard à 65 ans et 43,5 annuités avec une part placée qui varie (40 % au programme, 3 points sur 27 à
  28 d'abord, 25 à 30 % à terme).
- Licence MIT (`LICENSE`, `package.json`, README, pied de page du site) ; 74 paramètres, 73 sources.
- OPPOSANT.md : tous les chiffres à jour, bandeau retiré ; AMELIORATIONS.md : état des suites à jour, l'analyse d'origine
  gardée comme telle.

## 6 décembre 2026, soir : public et privé séparés ; un fichier, deux espaces

**Demandes de l'auteur.** Séparer public et privé pour la lisibilité ; et, plutôt que deux outils, garder un seul fichier
réorganisé (choix fait sur proposition : « Un fichier, deux espaces »).

- Modèle d'ensemble : seules les vraies cotisations sont placées, 66 % des ressources du système (`contribShare`,
  277 Md€ sur 417, COR). Les grandeurs pour la France baissent d'un tiers : dette de transition 97 % du PIB en 2052 pour
  111 % d'épargne (141 % et 168 % avant), intérêts 63 Md€ (87), surcoût 68 Md€ en 2030 et 197 Md€ en 2052 (103 et 287),
  capital au plus 7 064 Md€ en 2083 ; coût moyen 3,8 % du PIB (4,7 %). Par génération : salarié du privé +49 % en 2070
  (cotisations = pension) ; agent public +20 % (`kappaPub` = 0,4, estimation : ses cotisations au taux commun ne
  financent qu'une part de sa pension). Décomposition du gain du privé : +21 % capitalisation seule, +20 % marge, +8 % qui
  paie. Gros salaires : 5 % en 2052, 9,7 % au plus (2082) ; entreprises 68 %, 7,2 % de l'excédent brut en 2052, 13 % en
  2070. La page montre le secteur du profil choisi et cite toujours les deux.
- Page : deux espaces en tête des résultats, « Le constat » (cycle de vie, rendement, générations, contexte, coût de la
  vie, démographie, profils, tableau, méthode) et « La solution » (système mixte, propositions) ; chaque espace ne montre
  que ses onglets ; l'onglet Système mixte a un sommaire (le système ; pour vous et chaque génération ; où va l'épargne,
  qui paie ; pour la France) et des intertitres. Les adresses (`#mix`, `#gen`…) ne changent pas.
- Présentation, site, table des sources, OPPOSANT et VERIFICATION refaits avec ces chiffres ; cadres des captures
  replacés (diapositives 9 et 83).

- Suite, à la demande de l'auteur (« continue ») : dans « Le constat », six entrées au lieu de neuf ; « Contexte » regroupe
  Économie, Coût de la vie et Démographie, « Données et méthode » regroupe Tableau et Méthode, dans une seconde rangée.

- « Comment raisonner » (demande de l'auteur) : une diapositive avant la conclusion (82 ; 87 diapositives) et une carte en
  tête de l'onglet Propositions reprennent la grille de la diapositive 2, les quatre attentes et les quatre épreuves, pour
  le système actuel et pour la proposition, avec son prix dans la même case.

## 6 décembre 2026 : avant le premier envoi sur GitHub

À la demande de l'auteur, tout l'historique est signé (clé SSH de signature, mention « Verified »), dates conservées ;
le dépôt est passé au format SHA-256, celui du dépôt créé sur GitHub ; les identifiants de commits cités dans ce
journal sont ceux d'après la conversion et la signature. Les commits suivants sont signés
d'office.

## 7 décembre 2026 : les documents de suivi remis à jour

À la demande de l'auteur : AMELIORATIONS.md réécrit (ce qui reste à faire, par ordre d'importance, puis ce qui a été
fait ; l'analyse du 15 novembre reste dans l'historique du dépôt) ; VERIFICATION.md : les contrôles du système mixte
réunis en une section, avec les chiffres actuels ; CLAUDE.md, DEVELOPPEMENT.md et OPPOSANT.md alignés (publication sur
GitHub Pages, deux espaces, public et privé, numéros de diapositives).

## Vérifications à chaque étape

`npm test` (cohérence des données, moteur), `npm run check` (chaque onglet avec chaque indice dans Chromium sans
interface), `npm run charts` (chaque graphique dans sa carte, neuf tailles d'écran), `tools/verifier-debordement.sh` à 500, 900 et 1440 px, `tools/verifier-export.sh`, captures d'écran
relues. Depuis le 6 décembre 2026, le site, le simulateur et la présentation sont publiés par GitHub Pages à chaque
envoi sur `main` (https://rudymarty.github.io/retirement-simulator/).

# Suggestions, critiques et améliorations

Fait par Rudy Marty, PhD, et Claude Opus 5.5 (2026). Cette analyse critique a été rédigée avec Claude Fable 5.1,
le 15 novembre 2026, après relecture complète de l'outil (les onze onglets, le moteur, les données) et des 48
diapositives, et après des tests de résistance du modèle du système mixte.

Le document a trois parties : ce qu'il faudrait améliorer dans l'outil et la présentation (contenu, style,
interface) ; le plaidoyer d'un opposant politique qui voudrait démonter la proposition ; et, en réponse, ce qui la
rendrait beaucoup plus difficile à attaquer. Les chiffres cités viennent du simulateur dans son état du 15 novembre
2026 (proposition par défaut : 7 tranches en courbe, épargne prêtée à l'État à 3,4 %, gel de 24 mois, +1,5 point
pendant 25 ans, scénario réaliste).

## 1. Tests de résistance : ce que le modèle montre quand on le pousse

| Hypothèses | Dette de transition / épargne en 2052 | En 2100 | Épargne dépassée | Gain, départ 2070 |
| --- | --- | --- | --- | --- |
| Réaliste, OAT 3,4 % (défaut) | 132 % < 168 % du PIB | 372 % / 380 % | jamais | +44 % |
| Réaliste, **OAT 4,8 %** (taux de novembre 2026) | 154 % < 197 % | **744 % / 498 %** | **2082** | **+104 %** |
| Pessimiste, OAT 3,4 % | 117 % < 155 % | 215 % / 346 % | jamais | +19 % |
| Pessimiste, OAT 4,8 % | 135 % < 180 % | 448 % / 448 % | à la limite | +65 % |
| Optimiste, OAT 3,4 % | 131 % < 164 % | 382 % / 344 % | **2088** | +38 % |
| Réaliste, taux de la dette = croissance | 120 % < 153 % | 241 % / 324 % | jamais | **+18 %** |
| Réaliste, sans gel ni cotisation de transition | 159 % < 168 % | 414 % / 380 % | 2088 | +44 % |
| Réaliste, épargne sur les marchés à +2,4 % | 132 % < 185 % | 372 % / 434 % | jamais | +56 % |

Trois leçons, qui commandent le reste du document :

1. **Le gain des générations futures grossit avec le taux auquel l'État s'endette.** À 4,8 %, un départ en 2070
   gagne +104 % au lieu de +44 %, et la dette de transition atteint 744 % du PIB. C'est le signe que, dans le
   modèle, une partie du gain est payée par la dette : les intérêts versés aux épargnants ne sont jamais prélevés
   sur personne, ils s'empilent dans la dette. Un économiste hostile le verra en une heure.
2. **La part du gain qui vient vraiment de la capitalisation** (ne plus dépendre du nombre de cotisants) est
   celle que l'on obtient quand le taux de la dette égale la croissance : **+18 %**. Le reste (+26 points) vient
   de l'écart entre le taux de la dette et la croissance, c'est-à-dire d'un transfert des contribuables futurs vers
   les retraités futurs, qui sont les mêmes personnes.
3. « L'épargne couvre la dette jusqu'en 2100 » **n'est pas robuste** : c'est faux dès que l'OAT dépasse ~4 %, et
   même dans le scénario optimiste. Il ne faut plus en faire un argument, mais une règle à garantir (voir § 5).

Le gel de 24 mois, présenté comme −3,5 % de pouvoir d'achat, dépend entièrement de l'inflation : −5,7 % à 3 %
d'inflation, **−9,3 % à 5 %** (138 € par mois sur une pension de 1 486 €). L'épisode 2022-2023 a montré que cela
arrive.

## 2. L'outil

### 2.1 Le fond : ce qui doit changer dans le modèle et les données

- **F1. Faire payer les intérêts.** Ajouter au modèle le service de la dette de transition : les intérêts sont
  prélevés chaque année (impôt ou prélèvement dédié, en % du PIB) et répartis sur les actifs au prorata des
  salaires. Afficher le gain **net** de chaque génération, après ce qu'elle paie comme contribuable. Décomposer le
  gain en « part démographique » (taux = croissance) et « part financière » (écart de taux). Tant que ce n'est pas
  fait, le +44 % est attaquable.
- **F2. Une règle d'or dans le modèle.** Si la dette de transition dépasse l'épargne, un stabilisateur automatique
  (prolongation de la cotisation de transition, ou prélèvement) la ramène en dessous. Le modèle le simule ; la loi
  l'inscrit. L'argument devient : « par construction, la dette de transition ne dépasse jamais l'épargne des
  Français ».
- **F3. La fonction publique.** Les cotisations employeur de l'État sont aujourd'hui notionnelles (l'État paie
  les pensions directement). Placer 66 % de ces cotisations sur des comptes exige des décaissements réels : un
  coût budgétaire que le modèle d'ensemble ne voit pas. À chiffrer à part (part des fonctionnaires dans la masse
  salariale, taux de 74 % pour l'État).
- **F4. Le SMIC et les allègements.** Au SMIC, l'employeur ne paie presque pas de cotisations retraite
  (allègements généraux, compensés par l'impôt). Le « +0,8 % par an » du smicard né en 1996 compte des cotisations
  patronales au taux légal : le rendement réel du salarié est meilleur. Proposer l'option « avec allègements » dans
  le profil SMIC, et ne plus utiliser ce chiffre en tête d'affiche sans cette précision.
- **F5. Entre générations, pas entre riches et pauvres d'une même génération.** L'onglet Profils montre, pour la
  même situation, que le cadre dirigeant a le **plus faible** rendement (+0,8 %) et le smicard un rendement
  supérieur : à l'intérieur d'une génération, la répartition redistribue vers le bas (plafond, minimum
  contributif). L'injustice démontrée par l'outil est générationnelle. La phrase « les plus modestes paient pour
  les plus aisés » doit dire « les plus modestes des jeunes paient pour les plus aisés des anciens », et jamais
  laisser croire que le système actuel favorise les riches en général.
- **F6. Le gel et les petites pensions.** Prévoir, dans le modèle et dans la proposition, l'exemption des pensions
  inférieures à un seuil (par exemple le minimum vieillesse majoré, autour de 1 200 €) et un plafond de perte (le
  gel s'arrête si l'inflation cumulée dépasse 4 %). Chiffrer ce que cela coûte à la transition (quelques pour
  cent du besoin, sans doute).
- **F7. Les hypothèses affichées comme des faits.** « 1,2 cotisant par retraité en 2070 » est l'hypothèse
  réaliste du simulateur, « 4,0 en 1960 » un ordre de grandeur : les présenter ainsi partout, et citer le ratio
  du COR (environ 1,7 aujourd'hui, 1,2 à 1,3 en 2070 selon le scénario : à vérifier dans le rapport 2026 et à citer
  mot pour mot).
- **F8. Des données vieillissantes.** L'espérance de vie par catégorie sociale date de 2009-2013 ; l'Insee a
  publié des mises à jour (à chercher : période 2020-2022). L'écart par niveau de vie date de 2012-2016.
- **F9. Ce que le modèle d'ensemble ignore**, à dire dans l'onglet Méthode : l'aléa de marché (le modèle
  d'ensemble est déterministe, seule la simulation individuelle a du Monte-Carlo), l'immigration, les périodes
  validées sans cotisation (chômage, maladie, enfants), la réversion, les indépendants, les carrières féminines,
  les réserves existantes (Agirc-Arrco, Fonds de réserve pour les retraites, RAFP).
- **F10. La compensation d'équité** (24 % du PIB par an) sera lue comme un épouvantail : « personne ne propose
  cela ». La garder comme mesure de l'écart, mais la nommer « ce que vaut l'écart entre générations », et ne pas
  la mettre sur le même graphique que des solutions réelles sans dire clairement qu'elle n'en est pas une.
- **F11. Le rendement des parents** (+3,2 %) sert de référence de justice. Un opposant dira que c'est le
  rendement exceptionnel d'un système jeune (règle d'Aaron : les premières générations gagnent toujours). Dire
  que la référence juste n'est pas « le rendement des parents » mais « un rendement au moins égal à la croissance,
  identique pour tous », et montrer que les jeunes sont même en dessous de cela avec les indices logement et
  salaire.
- **F12. Capital ou rente ?** La proposition parle de rente viagère. Préciser : rente obligatoire (sinon risque
  de longévité et de dilapidation), réversion de la rente, et sort du capital en cas de décès avant la retraite
  (transmis aux héritiers : c'est un argument fort, il faut l'assumer et le chiffrer).

### 2.2 Les textes et le ton

- Le ton est parfois celui d'un tract : « Les boomers sont les grands gagnants… ils ont donc tout intérêt à
  voter pour le maintien ». Imputer un vote à une génération braque la moitié de l'auditoire. Dire les faits
  (« ont bénéficié d'un contrat exceptionnel »), laisser le lecteur conclure.
- « Les régimes spéciaux sont trop favorisés » est une opinion ; le chiffre de la subvention SNCF (3,2 Md€ pour
  2,0 Md€) vient en partie de la fermeture du régime (moins de cotisants), pas seulement de sa générosité. Fonder
  la critique sur les âges de départ et les règles de calcul, pas sur la subvention.
- Les introductions de cartes restent longues ; « Lire la suite » cache parfois la phrase la plus importante
  (vérifier chaque carte : la première phrase doit porter le message).
- L'écriture avec points médians (smicard·e, né·e) est un marqueur politique pour une partie du public visé ;
  « au SMIC », « personne née en 1977 », « salarié ou salariée » disent la même chose sans ce marqueur. Choix à
  assumer en connaissance de cause.
- Harmoniser les unités : « Md€ », « % du PIB », « k€ » coexistent avec « milliards » dans les textes.

### 2.3 L'interface : ce qui n'est pas clair

- **Onze onglets**, c'est trop pour un premier visiteur. Regrouper : Contexte économique + Coût de la vie +
  Démographie sous un onglet « Le contexte » à sous-onglets ; Profils + Tableau + Méthode sous « Données ».
- **La page du Système mixte fait 4 400 pixels de haut.** Il manque un résumé en tête (trois chiffres : effort,
  gain, dette face à l'épargne) et une table des matières. Les réglages sont repliés, bien, mais le bouton
  « Régler le scénario » est discret : un visiteur ne devine pas qu'il peut changer le gel ou le taux.
- **« Pour vous (départ en 2041) : +1 % »** n'est pas compris : « +1 % de quoi ? ». Écrire « +1 % de pensions sur
  toute votre retraite, par rapport au système actuel ».
- **« Dette et épargne en 2052 : 132 % < 168 % du PIB »** est une équation, pas un message. Préférer « L'épargne
  des Français (168 % du PIB) dépasse la dette de transition (132 %) » avec le signe en sous-titre.
- **Onglet Cycle de vie** : la même couleur bleue sert à « cotisations salarié » pendant la carrière et à
  « pension » à la retraite (« Cotisations salarié, puis pension ») : deux notions, une couleur. L'axe mélange ce
  que coûte le salaire à l'employeur et ce que touche la personne ; une phrase d'introduction du graphique
  (« chaque colonne est ce que vous coûtez à votre employeur, découpé ») manque.
- **Onglet Rendement** : les boutons « utiliser » à côté des placements de référence ne disent pas ce qu'ils
  font (ils changent l'hypothèse de placement de toute la page).
- **Onglet Profils** : le tableau déborde à droite (colonne « Mise récupérée » coupée), rien n'indique qu'il
  défile.
- **Le sélecteur d'indice en haut à droite** change tous les chiffres de la page sans que rien ne signale ce qui a
  changé : un bandeau « Tous les montants sont en euros constants selon les prix + logement » après un changement,
  ou une surbrillance brève des chiffres.
- **Pas de lien partageable.** Un visiteur qui règle un scénario ne peut pas l'envoyer : encoder l'état dans
  l'adresse (`#mix?gel=24&surcot=1.5…`) et proposer « Copier le lien de ce scénario ».
- **Pas de bouton « Rétablir la proposition »** dans les réglages du système mixte (il existe pour le profil).
- **Infobulles au survol seulement** sur les graphiques : les valeurs clés devraient être lisibles sans survol
  (étiquettes de fin de courbe, déjà possibles dans `charts.js`).
- **Téléphone** : la colonne de gauche est très longue avant d'atteindre les résultats ; le bouton « Voir les
  résultats » existe mais n'est visible qu'en haut.
- **Accessibilité** : les textes `hint` en gris clair (`--text-3`) passent sous le contraste recommandé sur fond
  blanc ; les graphiques n'ont pas d'alternative texte pour un lecteur d'écran (un tableau repliable suffirait).

## 3. La présentation

- **Ce qui marche** : une idée par diapositive, les chiffres gros, le schéma des tranches glissantes, le fil
  « injustices puis solution ». Cinquante minutes tiennent.
- **Ce qui manque** :
  - une diapositive **« Les objections, et les réponses »** avant les conditions de réussite (2008, le Chili, la
    Suisse de 2024, « la dette explose », « double peine ») : ne pas la faire, c'est laisser l'opposant la faire ;
  - une diapositive **« Ce qui existe déjà en France »** : la fonction publique a un régime obligatoire par
    capitalisation depuis 2005 (RAFP, géré par l'ERAFP), l'Agirc-Arrco détient des réserves de plusieurs dizaines
    de milliards, le Fonds de réserve pour les retraites a été créé en 1999 puis vidé (à vérifier et chiffrer : ce
    sont trois arguments puissants, dont une leçon sur la sanctuarisation) ;
  - un **calendrier** : loi, caisse, premiers versements, premières rentes. « 2027 » tel quel sera moqué ;
    dire « T0 : la première année après la loi » et montrer ce que coûte chaque année de retard ;
  - les **euros par mois** : le gel = 52 € par mois sur une pension de 1 486 € ; la cotisation de transition
    ≈ 38 € par mois sur un salaire médian, employeur compris ; les chiffres en % du PIB ne parlent pas ;
  - les **garanties** : compte au nom de chacun, incessible, transmissible, rendement indexé, gouvernance
    publique, frais nuls ;
  - un **appel à l'action** final : que demande-t-on à l'auditoire ?
- **À corriger** :
  - diapositive 20 : préciser « entre générations » (voir F5) et remplacer le smicard par le salaire médian, ou
    préciser les allègements ;
  - diapositive 15 : le titre « Les boomers, grands gagnants » et la note sur le vote (voir § 2.2) ;
  - diapositive 34 : « l'épargne couvre la dette jusqu'en 2100 » doit devenir « tant que le taux de la dette reste
    proche de la croissance ; sinon la règle d'or s'applique » ;
  - diapositive 39 : le tableau est maigre et petit ; ajouter une ligne « OAT à 4,8 % » pour montrer la
    sensibilité, et agrandir ;
  - diapositive 44 : « les cadres partent deux ans plus tard » sera le titre de presse du lendemain ; montrer
    d'abord la version plafonnée (±8 trimestres) et le prorata par métier réel ;
  - les notes tiennent 50 minutes à condition de ne pas lire : prévoir une version courte (25 minutes, 20
    diapositives) pour les formats contraints.

## 4. Le plaidoyer de l'opposant

Ce que dirait quelqu'un qui veut démonter la proposition, dans l'ordre où il le dirait.

1. **« Votre gain est une illusion comptable. »** Les +44 % sont payés par une dette dont les intérêts ne sont
   prélevés sur personne. Montez le taux à 4,8 % : le gain double et la dette atteint 744 % du PIB. Un système
   dont le rendement augmente avec le taux d'endettement de l'État est une pyramide.
2. **« Vous doublez la dette publique. »** La France est déjà autour de 115 % du PIB. Vous ajoutez 132 % en 2052.
   Les agences de notation et les règles européennes ne distinguent pas « dette détenue par des Français » et
   dette tout court. Les taux monteront, et avec eux votre coût.
3. **« C'est un emprunt forcé. »** Vous obligez les salariés à prêter à l'État 66 % de leurs cotisations, à un
   taux fixé par l'État, sans pouvoir en sortir. L'URSS appelait cela un emprunt d'État.
4. **« Vous faites payer deux fois la génération de transition. »** Elle paie les pensions en cours par ses
   cotisations restantes, sa propre épargne, et la cotisation de transition pendant 25 ans.
5. **« Vous gelez les pensions des pauvres. »** Deux millions de retraités vivent sous le seuil de pauvreté ; 24
   mois de gel, c'est 138 € par mois si l'inflation revient à 5 %.
6. **« Vos chiffres sortent d'une intelligence artificielle, pas du COR. »** Modèle simplifié, carrière de 42 ans
   pour tout le monde, pas de chômage, pas d'immigration, pas de réversion dans le modèle d'ensemble, hypothèses
   démographiques maison.
7. **« Votre propre outil contredit votre slogan. »** L'onglet Profils montre que le cadre dirigeant a le pire
   rendement et le smicard un des meilleurs : la répartition redistribue, et vous voulez la réduire de deux tiers.
8. **« Le smicard à +0,8 % est faux. »** Vous comptez des cotisations patronales que son employeur ne paie pas.
9. **« Regardez la Suisse et le Chili. »** En Suisse, le deuxième pilier baisse ses taux de conversion et le
   peuple a rejeté sa réforme en 2024. Au Chili, les comptes individuels ont produit des pensions de misère et des
   émeutes. La capitalisation obligatoire a échoué partout où elle a été imposée.
10. **« 2008. »** Et si les marchés s'effondrent l'année de votre départ ? Votre mode « marchés » n'a aucun aléa.
11. **« La compensation d'équité est un épouvantail. »** Personne ne propose de verser 24 % du PIB ; vous
    l'inventez pour faire paraître votre transition modeste.
12. **« Les boomers ont payé aussi. »** Ils ont financé leurs parents avec moins de retraités, certes, mais ils ont
    élevé les enfants qui cotisent aujourd'hui, reconstruit le pays, et touché des pensions souvent modestes.
    Opposer les générations est un choix politique, pas une analyse.
13. **« Les cadres jusqu'à 67 ans, les ouvriers à 60 : c'est une retraite par caste. »** Classer les gens par
    métier pour fixer leur durée de cotisation est contraire à l'égalité devant la loi, impraticable (qui a été
    ouvrier combien d'années ?), et pénalise les femmes cadres, qui vivent moins que les hommes cadres.
14. **« La commission médicale décidera qui a le droit de mourir tôt. »** Le droit à la retraite anticipée pour
    maladie grave créera une file d'attente d'expertises, des recours, des fraudes, et des drames.
15. **« Fusionner les régimes, c'est baisser les pensions des fonctionnaires. »** Six derniers mois contre 25
    meilleures années : vous ne le dites pas, mais c'est une baisse pour eux.
16. **« L'État dépensera l'épargne. »** Le Fonds de réserve pour les retraites devait être sanctuarisé ; il a été
    vidé en dix ans. Pourquoi vos comptes seraient-ils mieux protégés ?

## 5. Rendre la proposition plus solide

Chaque réponse ci-dessous est une modification de la proposition, du modèle ou du discours : pas une réplique.

### 5.1 Le cœur : neutraliser l'attaque n° 1

- **Les intérêts sont payés, et on dit par qui.** Les intérêts de la dette de transition sont servis chaque année
  par un prélèvement affiché (la cotisation de transition en est le début) ; ils ne s'empilent pas. Le modèle
  l'intègre (F1) et montre le gain net par génération. L'honnêteté coûte des points de gain (on passera sans
  doute de +44 % à +25 ou +30 %) et rend l'argument inattaquable.
- **La règle d'or, inscrite dans la loi :** la dette de transition ne dépasse jamais l'épargne retraite des
  Français. Si elle s'en approche, la cotisation de transition se prolonge automatiquement. Le simulateur la
  simule (F2) : on montre qu'elle se déclenche rarement et peu.
- **Dire la vraie source du gain.** « Environ +18 % viennent de ce que la capitalisation ne dépend plus du
  nombre de cotisants ; le reste dépend du taux de la dette, et nous ne le promettons pas. » Promettre moins et
  tenir.
- **Indexer l'épargne sur l'inflation (OATi).** Prêter à l'État à un taux réel garanti (obligations indexées)
  plutôt qu'à un taux nominal : l'épargnant est protégé d'une inflation de type 1974-1984, l'État ne paie pas de
  prime de risque d'inflation, et le modèle devient plus simple (le taux réel est fixé par contrat).

### 5.2 La dette

- **Une dette adossée à des actifs** : créer un Fonds des retraites, personne publique, qui détient les OAT pour
  le compte des épargnants. Présenter toujours la **dette nette** (dette moins fonds) à côté de la dette brute, et
  demander un avis sur le traitement en comptabilité nationale (SEC 2010) : si le fonds est classé dans les
  administrations publiques, ses OAT se consolident et la dette au sens de Maastricht n'augmente pas ; les
  comptes des épargnants deviennent un engagement explicite, ce qu'ils sont déjà implicitement. Ce point mérite
  un expert, et peut retourner l'attaque n° 2.
- **Comparer à ce qui existe** : la Suède et ses fonds AP, le Japon (GPIF), la Norvège : des États qui portent
  des actifs de retraite sans que leur crédit en souffre.

### 5.3 L'effort et les perdants

- **Exempter les petites pensions du gel** (sous le minimum vieillesse majoré) et **plafonner la perte** (fin du
  gel si l'inflation cumulée dépasse 4 %) : l'attaque n° 5 tombe, pour un coût faible à chiffrer.
- **Traduire tout en euros par mois** : 52 € pour un retraité médian, 38 € pour un salarié médian employeur
  compris, et montrer en face la pension que son enfant gagnera.
- **Donner un sens à la cotisation de transition** : elle sert exactement à payer les intérêts (5.1) ; on sait où
  va chaque euro.

### 5.4 La garantie des comptes

- **Un compte au nom de chacun, incessible, insaisissable, transmissible aux héritiers en cas de décès avant la
  retraite, converti en rente à la retraite avec réversion.** L'inscrire dans une loi organique, avec le Fonds
  des retraites gouverné paritairement, frais de gestion plafonnés (moins de 0,2 %), rapport annuel au Parlement.
  La leçon du Fonds de réserve de 1999 (vidé) se raconte alors à notre avantage : « c'est pour cela que ce
  fonds-ci sera hors de portée du budget ».
- **Pas un euro pour la finance** par défaut : prêt à l'État, gestion publique. Le mode « marchés » reste une
  option pour plus tard, avec un fonds public indiciel et une désensibilisation automatique au risque dans les
  dix dernières années (cycle de vie). Le dire tue les attaques n° 3, 9 et 10 : l'URSS n'offrait ni compte
  individuel, ni transmission, ni rendement indexé.

### 5.5 Le modèle et sa crédibilité

- **Publier la sensibilité** dans l'onglet lui-même : un tableau 3 scénarios × 2 taux, toujours visible, avec les
  cas où la règle d'or se déclenche. Un outil qui montre ses points faibles est cru.
- **Corriger F3 à F9** (fonction publique, SMIC, données récentes, limites écrites) et **inviter le COR** à
  reproduire le calcul : le code est ouvert, les données sourcées, les tests publics. « Si nous nous trompons,
  montrez-le avec nos propres chiffres. »
- **Le Monte-Carlo dans le modèle d'ensemble** pour le mode marchés (mille trajectoires, montrer le 1er décile) :
  réponse à l'attaque n° 10.

### 5.6 Les règles d'équité (onglet Propositions)

- **Espérance de vie par métier** : plafonner à ±8 trimestres, appliquer la règle au prorata des années déclarées
  (les données existent dans les déclarations sociales), commencer par le seul sens favorable (partir plus tôt)
  financé par la caisse commune, et laisser le sens défavorable à une étape ultérieure. Remplacer « catégorie
  sociale » par « métier » dans tous les textes, et dire que la règle ne distingue pas les sexes parce qu'elle
  corrige le métier, pas la personne.
- **Maladie grave** : s'appuyer sur un dispositif qui existe (les affections de longue durée reconnues par
  l'Assurance maladie) plutôt que sur une commission nouvelle ; droit ouvert sur critères publics, décision
  motivée, recours.
- **Régimes spéciaux et fonction publique** : annoncer la conversion **à droits constants** (le passage aux 25
  meilleures années primes comprises se fait à pension inchangée le jour de la bascule, par un coefficient de
  conversion), et montrer un fonctionnaire type avant et après. Sinon l'attaque n° 15 gagne.

### 5.7 Le discours

- Toujours « entre générations », jamais « riches contre pauvres » (F5).
- Reconnaître ce que les anciens ont fait (attaque n° 12) dans la première minute : la solution n'est pas un
  procès, c'est une réparation partagée (le gel + la cotisation de transition + l'emprunt, personne seul).
- Répondre à la Suisse et au Chili avant qu'on les cite : la Suisse a un problème de taux de conversion garanti
  trop haut (défaut de conception évitable), le Chili avait des gestionnaires privés, des frais élevés et pas de
  pilier de solidarité ; notre proposition garde 34 % de répartition, zéro gestionnaire privé, zéro frais.
- Remplacer « ne sera jamais versé » par « personne ne propose de le verser : ce chiffre mesure l'écart, pas une
  dépense ».

## 6. Par où commencer

1. F1 + F2 : le service des intérêts et la règle d'or dans le moteur, le gain net par génération (une journée de
   travail, change tous les chiffres : à faire avant toute diffusion).
2. Le tableau de sensibilité visible dans l'onglet (une heure).
3. Exemption des petites pensions et plafond d'inflation du gel (deux heures).
4. Corriger le discours « modestes / aisés » (F5) dans l'outil et la diapositive 20 ; profil SMIC avec allègements.
5. La diapositive des objections, celle de ce qui existe déjà en France, le calendrier.
6. Le résumé en tête du Système mixte, les intitulés des deux indicateurs, le lien partageable.
7. Regrouper les onglets.
8. Mettre à jour l'espérance de vie par catégorie (Insee récent) et citer le ratio du COR mot pour mot.
9. Le traitement comptable de la dette (avis d'expert) et la structure du Fonds des retraites.
10. Une version courte de la présentation.

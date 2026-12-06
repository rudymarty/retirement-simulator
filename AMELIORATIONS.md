# Suggestions, critiques et améliorations

> **Lecture.** « État des suites » est à jour au 6 décembre 2026. Les sections 1 à 3 sont l'analyse d'origine du
> 15 novembre, gardée telle quelle avec les chiffres de ce jour-là : elles expliquent pourquoi le modèle a changé. Les
> chiffres actuels sont dans [VERIFICATION.md](VERIFICATION.md) et dans la table des sources de
> [presentation/README.md](presentation/README.md).


Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026). Cette analyse critique a été rédigée avec Claude Fable 5.1,
le 15 novembre 2026, après relecture complète de l'outil (les onze onglets, le moteur, les données) et des 48
diapositives, et après des tests de résistance du modèle du système mixte.

Ce document traite de l'outil et de la présentation (contenu, style, interface). Le plaidoyer d'un opposant politique,
avec la réponse apportée à chaque attaque et ce qui reste à faire, est dans [OPPOSANT.md](OPPOSANT.md). Les chiffres cités viennent du simulateur dans son état du 15 novembre
2026 (proposition par défaut : 7 tranches en courbe, épargne prêtée à l'État à 3,4 %, gel de 24 mois, +1,5 point
pendant 25 ans, scénario réaliste).

## État des suites (16 novembre 2026, chiffres revus le 6 décembre)

Ce qui a été fait depuis l'analyse du 15 novembre, et ce qui reste. Les sections suivantes sont l'analyse d'origine,
gardée telle quelle.

**Fait, dans le modèle.** F1 : les intérêts de tous les déficits sont payés chaque année, dans les deux mondes, et le
gain est net par génération. F2 : règle d'or. F4 : revu le 17 novembre, les cotisations sont comptées au taux légal (les allègements sont compensés aux caisses par la TVA), la case « Allègements » donne la vue de l'employeur. F5 : « entre
générations » partout, le SMIC retiré de la tête d'affiche. F6 : 20 % de pensions épargnées par le gel, perte
plafonnée à 4 %. F10 et F11 : la compensation d'équité présentée comme une mesure de l'écart, personne ne propose de
la verser. F12 : compte transmissible, rente réversible par choix. En plus : l'épargne prêtée à l'État est garantie en
valeur réelle (prix + 1,5 %, prêt indexé) ; les intérêts sont payés 15 % au plus par les salaires (33 % jusqu'au 6 décembre), par le plafonnement des grands héritages dans la limite
de ce qu'il rapporte (11 Md€ en 2052), et par les bénéfices des entreprises pour tout le reste ; la cotisation de
transition est supprimée (elle faisait payer les actifs deux fois, avec leur part des intérêts) ; le gel ne touche que
les retraités de 70 ans et plus ; la part des salaires n'est payée que par les gros salaires, sur leur part au-dessus de
3,3 SMIC brut (distribution Insee 2023) ; la part des héritages vient des revenus du fonds public qui garde le surplus
(25 % au plus) ; les bénéfices des entreprises paient la plus grosse part : gain net de +48 %
pour un départ en 2070, gagnants dès 2030, plus aucun perdant parmi les départs après 2027 ; décès selon l'espérance
de vie de l'Insee (depuis le 17 novembre, au lieu de 82 ans) et réversion de cinq ans ; chaque génération vit selon l'espérance de vie à 60 ans de son
époque, et entre dans la vie active à l'âge moyen de sa génération (Drees) : le croisement est à la génération de 1960,
les euros reçus pour 1 € cotisé sont cités dans l'encadré des boomers (onglet Générations ; vérification complète dans
[VERIFICATION.md](VERIFICATION.md)) ; tableau
de robustesse (garanties, scénarios).

**Fait, dans l'interface.** « En bref » en tête du Système mixte ; intitulés des indicateurs réécrits ; carte « Qui paie
les intérêts » avec les trois sources jusqu'en 2100 ; « Rétablir la proposition » ; lien partageable ; la note des
points d'attention ne s'écrase plus sous les onglets (collision de classe `info`) ; propositions 5 (héritages) et 6
(réversion), et les femmes dans la règle 2.

**Fait, dans la présentation.** 57 diapositives ; chiffres nets ; qui paie les intérêts, robustesse, ce qui existe déjà,
objections, garanties, calendrier, appel à l'action, héritages, réversion ; cigale et fourmi, hold-up social, boomers,
1983. Le 1er décembre, à la demande de l'auteur : 76 diapositives ; toutes les pistes du § 3 traitées (une objection par
diapositive, dont la Suisse de 2024, le Chili, 2008, la double peine et la dette ; ce qui existe déjà, chiffré ; T0 et le
coût du retard ; les euros par mois du salaire médian ; les garanties personnelles ; partager l'outil en premier appel) ;
diapositive 20 devenue « à profil égal » (24) ; 34 avec la condition sur le taux de la dette (38) ; le tableau de
robustesse agrandi avec la ligne « OAT de novembre 2026 » (53) ; l'espérance de vie du métier montre d'abord le sens
favorable et le prorata (63). Le titre « Les boomers, grands gagnants » est gardé (décision de l'auteur ; devenu « les mieux servis » le 2 décembre), et la
diapositive 75 dit, dans ses mots, que l'outil n'est pas un argument politique. Le 2 décembre : une dixième objection sur le capital de la dette (refinancé ; le
simulateur chiffre son remboursement en 60, 40 ou 25 ans), la réversion retirée des diapositives (gardée dans l'outil). Puis le retour progressif à 62 ans (option du système
mixte, coût chiffré), la pension sur toute la carrière au taux neutre, la CSG et la CRDS, Éric Zemmour et deux failles
de la capitalisation des candidats, et un site statique pour GitHub Pages.

**Décisions de l'auteur.** Le ton, offensif jusqu'au 2 décembre, est devenu factuel et moins agressif (§ 2.2). Le décès suit l'espérance de vie de l'Insee pour chaque génération (82 ans jusqu'au 17 novembre ; l'écart avec l'Insee faussait le graphique par génération, voir VERIFICATION.md). Les
allègements, d'abord comptés par défaut, ne le sont plus depuis le 17 novembre : compensés aux caisses par la TVA, ils
ne réduisent pas le coût de la retraite, et les compter faisait remonter la courbe des jeunes (salaire médian né en
1977 : +1,5 % par an, 1,65 € reçu pour 1 € cotisé ; né en 1995 : +1,5 %). Pas de cotisation de transition : les actifs paient leur part par les intérêts.

**Fait le 6 décembre.** Le fonds place les intérêts qu'il reçoit (l'écart entre l'épargne et la dette, dit partout) ;
F3 chiffré en ordre de grandeur (environ 13 Md€ par an placés pour les civils de l'État, sans décaissement net) ; le
modèle dit qu'il convertit toutes les ressources en cotisations.

**Reste.** Un modèle d'ensemble qui sépare la fonction publique et les ressources hors cotisations, F7 (citer le ratio du COR mot pour mot), F8 (espérance de vie
par catégorie récente), F9 (aléa de marché dans le modèle d'ensemble) ; le regroupement des onglets, le téléphone et
l'accessibilité (§ 2.3) ; la base fiscale du plafonnement des héritages et
l'incidence d'une taxe sur les bénéfices (OPPOSANT.md, attaque 17) ; les tables de mortalité par génération de l'Insee
au lieu de l'espérance de vie du moment (OPPOSANT.md, attaque 18) ; le couple seuil et part des gros salaires, dont le
taux atteint 12,6 % de leur part au-dessus du seuil en 2079 (attaque 19).

## 1. Tests de résistance : ce que le modèle montre quand on le pousse (15 novembre, avant les corrections)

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

Trois leçons, qui commandent le reste de l'analyse :

1. **Le gain des générations futures grossit avec le taux auquel l'État s'endette.** À 4,8 %, un départ en 2070
   gagne +104 % au lieu de +44 %, et la dette de transition atteint 744 % du PIB. C'est le signe que, dans le
   modèle, une partie du gain est payée par la dette : les intérêts versés aux épargnants ne sont jamais prélevés
   sur personne, ils s'empilent dans la dette. Un économiste hostile le verra en une heure.
2. **La part du gain qui vient vraiment de la capitalisation** (ne plus dépendre du nombre de cotisants) est
   celle que l'on obtient quand le taux de la dette égale la croissance : **+18 %**. Le reste (+26 points) vient
   de l'écart entre le taux de la dette et la croissance, c'est-à-dire d'un transfert des contribuables futurs vers
   les retraités futurs, qui sont les mêmes personnes.
3. « L'épargne couvre la dette jusqu'en 2100 » **n'est pas robuste** : c'est faux dès que l'OAT dépasse ~4 %, et
   même dans le scénario optimiste. Il ne faut plus en faire un argument, mais une règle à garantir (OPPOSANT.md, attaque 2).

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
- **F10. La compensation d'équité** (15 % du PIB par an depuis le 18 novembre 2026 ; 24 % quand les parents étaient nés en 1947) sera lue comme un épouvantail : « personne ne propose
  cela ». La garder comme mesure de l'écart, mais la nommer « ce que vaut l'écart entre générations », et ne pas
  la mettre sur le même graphique que des solutions réelles sans dire clairement qu'elle n'en est pas une.
- **F11. Le rendement des parents** (+2,3 %, génération 1955, celle des parents des actifs de 2027 ; +3,2 % avec la génération 1947) sert de référence de justice. Un opposant dira que c'est le
  rendement exceptionnel d'un système jeune (règle d'Aaron : les premières générations gagnent toujours). Dire
  que la référence juste n'est pas « le rendement des parents » mais « un rendement au moins égal à la croissance,
  identique pour tous », et montrer que les jeunes sont même en dessous de cela avec les indices logement et
  salaire.
- **F12. Capital ou rente ?** La proposition parle de rente viagère. Préciser : rente obligatoire (sinon risque
  de longévité et de dilapidation), réversion de la rente, et sort du capital en cas de décès avant la retraite
  (transmis aux héritiers : c'est un argument fort, il faut l'assumer et le chiffrer).

### 2.2 Les textes et le ton

**Décision de l'auteur (2 décembre 2026, nuit) : un ton moins agressif, factuel sur les injustices** ; « boomers »,
« hold-up social » et « smicard » sont gardés. Les deux premières remarques ci-dessous sont faites : aucun vote n'est
imputé à une génération (« certains parlent de gérontocratie », une fois, attribué), et la critique des régimes spéciaux
repose sur les âges de départ et sur la démographie du régime de la SNCF (peu de cotisants pour beaucoup de retraités).
Le manifeste final reste dans les mots de l'auteur.

Décision précédente (15 novembre 2026) : le ton reste offensif. « Boomers », « gérontocratie », « hold-up social »
et « la cigale et la fourmi » sont placés dans l'outil et la présentation, en les attribuant à la thèse de l'auteur
et en gardant les faits sourcés à côté. Les remarques ci-dessous restent valables pour un public qu'il faudrait
convaincre plutôt que mobiliser.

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

La suite est dans [OPPOSANT.md](OPPOSANT.md) : vingt attaques, chacune avec sa réponse et ce qui reste à faire.

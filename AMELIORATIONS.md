# Ce qui reste à améliorer

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026). État au 6 décembre 2026.

Ce document dit ce qui reste à faire sur l'outil, la présentation et le site, par ordre d'importance, puis rappelle ce
qui a été fait. L'analyse critique d'origine, du 15 novembre 2026 (tests de résistance du premier modèle, douze
défauts de fond notés F1 à F12, remarques sur les textes, l'interface et la présentation), a été traitée presque en
entier ; elle reste lisible dans l'historique du dépôt (`git log -- AMELIORATIONS.md`), et le journal
[HISTORY.md](HISTORY.md) raconte chaque étape. Le plaidoyer d'un opposant, avec la réponse à chaque attaque, est dans
[OPPOSANT.md](OPPOSANT.md) ; les contrôles des calculs, dans [VERIFICATION.md](VERIFICATION.md).

## 1. Le fond : ce que le modèle ne sait pas encore

1. **Un regard extérieur.** Tous les chiffres de la proposition viennent du simulateur. Aucun économiste des retraites
   ou des finances publiques n'a relu le modèle du système mixte ; le Conseil d'orientation des retraites ne l'a pas
   refait. L'auteur le demandera après la diffusion.
2. **La part de la pension d'un agent public financée par ses cotisations.** Le modèle retient 40 % (estimation : 31 %
   au taux que l'État verse pour ses civils, 51 % à leur taux d'équilibre, 57 % à la CNRACL). Le gain d'un agent public
   (+20 % pour un départ en 2070) en dépend directement : à mesurer régime par régime, avec un fonctionnaire type avant
   et après.
3. **Le portefeuille du fonds.** Les intérêts versés au fonds sont placés par lui (531 Md€ en 2052, 2 722 Md€ en 2070).
   Le modèle suppose que ce portefeuille rapporte au moins la garantie, prix + 1,5 % ; son rendement, son risque et ce
   que l'État compléterait après un krach ne sont pas simulés. Le modèle d'ensemble reste sans aléa (seule la
   simulation individuelle tire des marchés au hasard).
4. **L'effet du prélèvement sur les bénéfices.** Les entreprises paient 7 % de leur excédent brut en 2052 et 13 % en
   2070. L'effet sur les prix, les salaires et l'investissement n'est pas étudié ; ni le risque que de hauts salaires
   soient versés autrement (dividendes) pour éviter leur part.
5. **Le produit du plafonnement des héritages.** 12 Md€ par an en 2026 est une estimation d'après les moyennes du
   Conseil d'analyse économique ; il faudrait les données fiscales par montant transmis.
6. **Le traitement en comptabilité nationale.** Un fonds public qui prête à l'État : sa créance se retranche-t-elle de la
   dette au sens de Maastricht ? À faire confirmer ; présenter la dette nette à côté de la dette brute.
7. **Des données à rafraîchir.** L'espérance de vie par catégorie sociale date de 2009-2013 et l'écart par niveau de vie
   de 2012-2016 ; les tables de mortalité par génération de l'Insee remplaceraient l'espérance de vie du moment ; le
   nombre de cotisants par retraité du COR est repris en ordre de grandeur, pas mot pour mot.
8. **Le retour à 62 ans.** La part des 62-63 ans qui avancent leur départ (30 %) est calée sur la Cour des comptes, pas
   mesurée ; les allocations que touchaient les 62-63 ans sans emploi ne sont pas déduites, ni l'effet sur l'emploi des
   seniors.
9. **Ce que le modèle d'ensemble ignore toujours** : l'immigration, les périodes validées sans cotisation (chômage,
   maladie, enfants), les indépendants, les carrières des femmes, les réserves existantes (Agirc-Arrco, Fonds de
   réserve, RAFP). C'est dit dans l'onglet Méthode.
10. **Des règles à préciser** : le seuil d'exemption du gel en euros (autour de 1 200 €) plutôt qu'en part des pensions ;
    l'option par défaut quand la vie dure plus longtemps que prévu (plan de lissage ou rente viagère) ; le coût de la
    règle de la maladie grave (effectifs en affection de longue durée par âge).

## 2. Le droit

- **Trois lois à changer**, dites comme telles dans la présentation : une révision constitutionnelle, sans doute, pour
  plafonner les héritages ; l'examen du droit européen de l'égalité (directive 79/7) pour la règle des femmes ; une
  contribution nouvelle sur les bénéfices. Aucune n'a fait l'objet d'une consultation juridique.
- **La loi organique** (compte incessible et insaisissable, gouvernance du fonds, frais plafonnés, règle d'or, rapport
  au Parlement) reste à écrire.

## 3. L'interface

- **Sur téléphone**, la colonne des hypothèses est très longue avant les résultats ; le bouton « Voir les résultats »
  n'est visible qu'en haut.
- **Accessibilité** : les textes d'aide en gris clair passent sous le contraste recommandé sur fond blanc ; les
  graphiques n'ont pas d'alternative en texte pour un lecteur d'écran (un tableau repliable suffirait) ; les valeurs
  clés ne se lisent qu'au survol.
- **Onglet Cycle de vie** : la même couleur bleue sert aux cotisations du salarié pendant la carrière et à la pension
  ensuite ; une phrase d'introduction du graphique manque (« chaque colonne est ce que vous coûtez à votre employeur,
  découpé »).
- **Onglet Rendement** : les boutons « utiliser » à côté des placements de référence ne disent pas qu'ils changent
  l'hypothèse de placement de toute la page.
- **Onglet Profils** : le tableau est large ; rien n'indique qu'il défile.
- **Le sélecteur d'indice** change tous les chiffres de la page sans rien signaler.
- **L'écriture avec points médians** (smicard·e, né·e) est un marqueur pour une partie du public : choix assumé.
- **Les unités** : « Md€ », « % du PIB » et « k€ » voisinent avec « milliards » dans les textes.

## 4. La présentation et le site

- **Les programmes des candidats** sont à jour au 5 décembre 2026 ; ils bougent (vote des Écologistes du 10 au 13
  décembre, détail de D. Lisnard annoncé pour décembre ou janvier, chiffrages indépendants attendus début 2027) : à
  revoir avant chaque diffusion.
- **Pas de version courte** de l'exposé (87 diapositives, environ une heure et demie) : décision de l'auteur, le sujet
  ne se résume pas.
- **Le site** n'a pas de lien pour signaler une erreur (le README en a un) ; la grille « Comment raisonner » n'y figure
  pas ; il n'existe qu'en français.
- **La publication** : le dépôt est sur GitHub ; l'envoi sur le Forgejo de l'auteur attend une adresse SSH joignable.

## 5. Ce qui a été fait

**Dans le modèle.** Les intérêts de tous les déficits sont payés chaque année, dans les deux mondes comparés, et le gain
de chaque génération est net de ce qu'elle paie (F1). La règle d'or : le fonds ne peut jamais être en déficit (F2). La
fonction publique est chiffrée et séparée du privé ; seules les vraies cotisations, 66 % des ressources du système,
sont placées (F3). Les cotisations sont comptées au taux légal, les allègements étant compensés aux caisses par la TVA
(F4). L'injustice est dite « entre générations », jamais entre riches et pauvres du même âge (F5). Le gel épargne 20 %
des pensions, les plus petites, et sa perte est plafonnée à 4 % (F6). La compensation d'équité est présentée comme une
mesure de l'écart, que personne ne propose de verser (F10, F11). Le compte est transmissible, la rente réversible par
choix (F12). S'y ajoutent : la garantie en valeur réelle (prix + 1,5 %) ; aucune cotisation de transition ; le gel
limité aux retraités de 70 ans et plus ; les intérêts payés par les bénéfices des entreprises, par les gros salaires
(15 % au plus, pour rester sous un taux marginal confiscatoire) et par les revenus du fonds des héritages ; les intérêts
placés par le fonds, qui devient un fonds souverain ; le gain décomposé (capitalisation seule, marge garantie, qui
paie) ; l'espérance de vie de l'Insee pour chaque génération, dans son hypothèse basse après 2025 ; l'âge moyen d'entrée
dans la vie active de chaque génération ; le retour à 62 ans, calé sur la Cour des comptes ; le capital de la dette
refinancé ou remboursé ; le statu quo financé ; un tableau de robustesse, avec la ligne « tout reprêté à l'État ».

**Dans l'interface.** Deux espaces, « Le constat » et « La solution » ; six entrées au lieu de neuf dans le constat ; un
sommaire et des intertitres dans l'onglet Système mixte ; « En bref » en tête ; les indicateurs réécrits en phrases
(« +4 % de pensions sur toute votre retraite », l'épargne et la dette expliquées) ; la carte « Qui paie les intérêts » ;
la grille « Comment raisonner » ; « Rétablir la proposition » ; un lien à copier pour chaque scénario.

**Dans les textes.** Un ton factuel et moins agressif (2 décembre) : aucun vote imputé à une génération, la critique
des régimes spéciaux fondée sur les âges de départ et la démographie du régime ; « boomers », « hold-up social » et
« smicard » gardés ; le manifeste final dans les mots de l'auteur.

**Dans la présentation.** De 48 à 87 diapositives : une objection par diapositive (dix), ce qui existe déjà en France,
dix pays étrangers, les garanties, le calendrier et le coût du retard, les euros par mois, l'appel à l'action, « Ce qui
marche, ce qui ne marche plus », « Ce que c'est, ce que ce n'est pas », « Comment raisonner », une diapositive par
candidat de 2027.

**Autour.** Un site publié par GitHub Pages avec le simulateur et la présentation ; la licence MIT ; des commits
signés ; 29 tests ; la vérification de chaque onglet, de chaque graphique et de chaque clic de la présentation.

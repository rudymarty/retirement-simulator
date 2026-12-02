# Présentation : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

L'exposé qui accompagne le simulateur : ce que l'on attend d'une retraite, les deux systèmes, l'outil, les injustices
chiffrées, la solution d'un système mixte par générations, les objections et nos réponses, des règles justes pour tous, et
la comparaison avec les principaux candidats de 2027. 80 diapositives, environ 85 minutes (75 à 95 selon le rythme),
avec le texte de l'orateur dans les notes de chaque diapositive et l'endroit de chaque clic.

Faite avec [Slidev](https://sli.dev) et l'habillage commun
[template-presentation](template-presentation/README.md) (version 1.1.0 : nombres à la française par
`deck.locale: fr-FR`). Le fichier à partager, [`standalone/retraites-le-choix-de-la-raison.html`](standalone/retraites-le-choix-de-la-raison.html)
(construit par `npm run export-html`, jamais dans git), contient toute la présentation : il s'ouvre d'un double clic,
sans serveur ni connexion.

## Les parties

| Partie | Diapositives | Halo | Contenu |
| --- | --- | --- | --- |
| Introduction | 1 à 7 | bleu | ce que l'on attend d'une retraite, la question, le plan, les deux façons de payer (la cigale, la fourmi), cotisants par retraité, poids des retraites |
| L'outil | 8 à 15 | bleu-vert | que faire à son niveau, le simulateur, les données, les profils, les euros constants, compter soi-même (salaire médian, décès à 80 ans, sans réversion), ce que rapportent les cotisations (« rentable » ?), les limites |
| Les injustices | 16 à 30 | ambre | rendement par génération (les boomers), 1 € cotisé, parents et enfants, démographie (pas robuste aux crises), niveau de vie, le covid, à profil égal, régimes spéciaux, espérance de vie, statu quo, coût de la justice, la synthèse en une diapositive, le hold-up social des générations nées avant 1960 |
| La solution | 31 à 49 | vert | T0, principe, tranches glissantes en courbe, droits respectés (part de la rente), épargne prêtée à l'État, financer la transition, qui paie les intérêts et pourquoi eux, la dette des choix passés comparée à la dette cachée, gagnants nets, première pension (en euros pour le salaire médian), scénarios, ce qui existe déjà, dix pays, garanties personnelles, calendrier (coût du retard), conditions |
| Les objections | 50 à 60 | vert-jaune | une objection par diapositive : la dette, la dette publique, le capital de la dette (refinancé ou remboursé), les taux (tableau de robustesse, OAT à 4,8 %), le Chili, 2008, la Suisse, la double peine, le gel, l'intelligence artificielle |
| Des règles justes | 61 à 68 | violet | un seul régime, le retour à 62 ans (grâce au système mixte), la pension sur toute la carrière, tous égaux devant l'âge de départ ?, espérance de vie du métier (le sens favorable d'abord, le prorata), maladie grave, grands héritages (la réversion reste dans le simulateur, pas dans l'exposé) |
| Les candidats de 2027 | 69 à 75 | rose | les principaux candidats : programmes, Éric Zemmour (sortir de la répartition), convergences, ce qui ne tient pas, deux failles et deux réponses (Libération), la comparaison |
| Conclusion | 76 à 80 | bleu | ce qu'il faut retenir, vérifier soi-même, ce que nous demandons (diffuser le simulateur d'abord), pourquoi ce travail (les piques sont voulues), questions |

## Présenter

Il faut Node.js 22.12 ou plus récent (24 LTS, `.nvmrc`).

```bash
nvm install        # une fois : le Node.js de .nvmrc
npm ci             # une fois, puis après chaque changement de package-lock.json
npm run dev        # http://localhost:3030/, vue de l'orateur : http://localhost:3030/#/presenter/
```

Touches : espace ou flèches (clic suivant, diapositive suivante), `o` vue d'ensemble, `f` plein écran, `g` aller à une
diapositive. Dans le fichier autonome, la vue de l'orateur est `retraites-le-choix-de-la-raison.html#/presenter/` :
l'ouvrir dans une seconde fenêtre du même navigateur, elle pilote la première.

## Exporter

```bash
npm run export-html       # standalone/retraites-le-choix-de-la-raison.html : toute la présentation en un fichier
npm run export-browser    # une fois : le Chromium de Playwright, pour l'export PDF
npm run export            # pdf/retraites-le-choix-de-la-raison.pdf, l'état final de chaque diapositive
```

Vérifier chaque clic : `node ~/Projects/tools/templates/template-presentation/verify/deckshots.mjs
standalone/retraites-le-choix-de-la-raison.html <dossier>` (une image par état ; la seule erreur attendue est le refus
du « Wake Lock » par le navigateur sans interface).

## Refaire les captures

```bash
bash tools/captures.sh    # construit la page du simulateur, puis public/screens/*.png en thème sombre
```

Le script ouvre `dist/simulateur-retraite.html` dans Chromium sans interface (thème sombre, double résolution) et
découpe chaque carte d'après sa position ; `cycle-80.png` est le graphique du cycle de vie avec un décès à 80 ans et sans
réversion (le script règle ces deux champs avant la capture). Les cadres orange des diapositives 9, 13 et 77 sont placés
en % de l'image : à revoir si la page change de mise en page. Le Chromium vient de `npm run export-browser` (le « headless
shell » de Playwright, que `../tools/chrome.sh` trouve).

## Organisation

| Chemin | Contenu |
| --- | --- |
| `slides.md` | les diapositives et leurs notes ; l'en-tête règle l'habillage (`deck:` parties, adresse, `locale`) |
| `components/SlidingBands.vue` | le schéma des tranches glissantes (diapositive 34) |
| `style.css` | les blocs propres à cette présentation (`layer`, `chip`, `hatch`) |
| `public/screens/` | les captures du simulateur, faites par `tools/captures.sh` |
| `template-presentation/` | l'habillage commun, copie de `~/Projects/tools/templates/template-presentation/addon` : jamais modifiée ici |

## Sources des chiffres

Tous les chiffres viennent du simulateur (`../dist/simulateur-retraite.html`, scénario réaliste, indice des prix de
l'Insee, profil « salaire médian », cotisations au taux légal (les allègements sont compensés aux caisses par la TVA), réglages par défaut du système mixte : proposition
en courbe, épargne prêtée à l'État garantie prix + 1,5 %, intérêts payés chaque année 33 % au plus par les gros salaires (la part
au-dessus de 3,3 SMIC brut), 25 % au plus par les revenus du fonds public des héritages plafonnés (12 Md€ reçus par an,
3 % de revenus), le reste par les bénéfices des entreprises, décès
selon l'espérance de vie à 60 ans de l'Insee de chaque génération (87 ans pour 1977 ; diapositives 13 et 14 : 80 ans, sans réversion), premier emploi selon l'âge moyen de la Drees pour chaque génération, réversion de cinq ans,
règle d'or, gel de 24 mois pour les retraités de 70 ans et plus, avec 20 % de pensions épargnées et perte plafonnée à 4 %, aucune cotisation de transition), lui-même fondé sur les sources de
`../data/sources.json`.

| Diapositive | Chiffre | Source |
| --- | --- | --- |
| 3 | cotisation retraite de 28 % du salaire brut | taux 2026 du privé (Urssaf, Agirc-Arrco), onglet Système mixte |
| 5 | 191 000 € transmis pour un décès cinq ans plus tôt ; −14 % de mensualité pour tenir cinq ans de plus | onglet Cycle de vie, note « Au décès » (salaire médian né en 1977, tout capitalisé) |
| 6 | 4,0 cotisants par retraité en 1960, 1,7 en 2026 | COR, rapport annuel 2026 (ordres de grandeur) |
| 6 | 1,2 en 2070 | hypothèse « réaliste » du simulateur (`data/hypotheses/scenarios.json`) |
| 7 | 422 Md€, 14,1 % du PIB ; déficit 2,4 % du PIB en 2070 | COR, rapport annuel 2026 |
| 10 | 47 séries, 63 paramètres, 62 sources | `npm run build` du simulateur |
| 12 | +4,1 % par an depuis 1950 ; logement 18 % | Insee (IPC) ; Banque de France |
| 13, 14 | salaire médian né en 1977, décès à 80 ans, sans réversion : 1 706 € net par mois (70 %) ; +0,1 % par an, placé +2,1 % ; 1,02 € (353 k€ versés, 361 k€ reçus) ; 583 k€ de capital au départ. Avec le décès de l'Insee (87 ans) et la réversion : +1,5 %, 1,65 € (581 k€) ; parents nés en 1947 : 2,55 € | onglet Cycle de vie (indicateurs, âge au décès 80, case de la réversion décochée) ; capture `cycle-80.png` |
| 17, 18 | +5,3 % (vers 1930), +2,9 % (1950), +1,5 % (1980), +1,6 % (2000) ; premier emploi à 17 et 21 ans (Drees) ; décès à 85, 87, 89 ans (Insee) ; croisement : génération de 1962 | onglet Générations (encadré et texte du graphique) |
| 19 | 4,02 € (1930), 2,41 € (1950), 1,65 € (1977), 1,68 € (2000) ; 2,4 fois | onglet Générations, encadré des boomers |
| 20 | 15,5 % / 26,2 % ; 2,6 / 4,3 années ; 2,7 / 1,9 ; 60 ans en 2007 / 64 ans en 2041 ; +3,2 % / +1,5 % | onglet Générations, « Au même âge, vous et vos aînés » |
| 21 | espérance de vie à 60 ans 15,4 / 18,4 ans (1950), 23,9 / 28,0 (2025) | Insee |
| 22 | 100,2 % en 2023 | COR, rapport annuel 2026 |
| 23 | 94 % des décès du covid en 2020 à 65 ans ou plus, âge médian 86 ans ; moins d'un décès à l'hôpital pour 100 000 personnes de 18 à 29 ans ; syndromes dépressifs des 18-24 ans 10 % (2019), 22 % (mai 2020) ; 9 % des 18-24 ans en emploi ont perdu leur travail au printemps 2020, contre 2 % des 30 ans et plus ; dette publique 97,6 % puis 115,7 % du PIB | Drees, Études et résultats n° 1250 (décembre 2022) ; Insee, France, portrait social 2021, « Moins à risque face à la Covid-19, les jeunes adultes subissent les contrecoups économiques et sociaux de l'épidémie » ; Insee, dette publique 2020 (première estimation) |
| 24 | nés en 1947 / en 1995 : smicard 2,64 € (+3,3 %) / 1,45 € (+1,1 %) ; salaire médian 2,55 € (+3,2 %) / 1,67 € (+1,5 %) ; cadre dirigeant 2,27 € (+2,9 %) / 1,30 € (+0,8 %) | simulateur, `forBirth()` pour chaque profil, ancré comme l'onglet Générations (génération 1977, décès et premier emploi par défaut du profil) |
| 25 | 56,2 à 59,8 ans ; 63,5 ans | Drees, Les retraités et les retraites, édition 2025, fiche 15 |
| 25 | 3,2 Md€ de subvention pour 2,0 Md€ de cotisations | COR, fiche régime de la SNCF |
| 26 | 6,4 et 3,2 ans ; 13 ans | Insee Première n° 1584 (2016) et n° 1687 (2018) |
| 27 | 98 Md€ en 2070 ; 666 k€, 663 k€ ; +1,5 % / +1,9 % | modèle du simulateur calé sur le COR (2,4 % du PIB) ; onglet Système mixte, scénario « Statu quo » |
| 28 | 1,4 %, 4,6 %, 15,2 % du PIB par an ; parents nés en 1955 (ceux des actifs de 2027, âge moyen 42,5 ans), +2,3 % par an | onglet Système mixte, « Ce que coûterait la justice » |
| 29 | la synthèse reprend les chiffres des diapositives 6, 19, 20, 22 à 28 | voir ces lignes |
| 30 | 1983 (65 → 60 ans) ; +2,4 / +2,6 ans à 60 ans de 1981 à 1995 ; +6,3 / +5,4 depuis 1983 | Légifrance, ordonnance n° 82-270 ; Insee, espérance de vie à 60 ans |
| 34 | 19, 29, 40, 49, 58, 63, 66 % | modèle du simulateur (`mixTransition`), proposition |
| 35 | 19 % / 30 % ; 98 / 144 Md€ ; gagnants nets dès 2040 / 2035 | onglet Système mixte, les deux découpages |
| 36 | départ à T0 : 100 % ; 2045 : 97 % + 5 % de rente = 101 % ; 2070 : 34 % + 107 % = 141 % (en % de la première pension du statu quo) ; −19 % sans emprunt | modèle du simulateur : cohortes de `mixTransition` (`paygNew` et `fundNew` rapportés à `newSq`) |
| 37 | garantie prix + 1,5 % ; repère OAT 3,37 % en 2025, +1,6 % réel | réglage de la proposition ; oblig.fr |
| 38 | 131 % < 167 % du PIB ; 71 Md€ | onglet Système mixte |
| 39 | 70 ans, 24 mois, −3,5 %, 52 €/mois sur 1 486 €, 68 Md€ ; 3,3 SMIC ; salaire médian 0 € ; deux tiers des intérêts au moins | onglet Système mixte, « Un effort partagé » ; brut médian 2 527 € |
| 40 | 82 Md€ ; 54 %, 44 Md€, 7,4 % de l'EBE ; 33 % au plus, 3,3 SMIC brut, un salarié sur dix, 141 € pour 1 000 € au-dessus du seuil en 2052, 27 % en 2080 dont 6 statu quo ; 13 %, 11 Md€, 22 % en 2100 ; +37 % net, +16 % à garantie = croissance | onglet Système mixte, « Qui paie les intérêts » ; distribution des salaires : Insee Première n° 2020 ; EBE : Insee Première n° 2105 ; héritages : CAE 2021 |
| 41 | 98 Md€ (2030), 274 Md€ (2052) ; 9 964 Md€ de droits à pension acquis fin 2021 (hypothèse centrale ; 8 324 à 12 173 Md€ selon le taux d'actualisation), quatre années de PIB ; 1 573 Md€ d'engagements de retraite de l'État fin 2024 ; 396,5 Md€ de dette sociale reprise par la CADES depuis 1996 ; FRR : 150 Md€ visés pour 2020, 31,4 Md€ reçus, 2,1 Md€ par an versés à la CADES depuis 2011 | onglet Système mixte ; Insee, comptes nationaux, tableau 29 (`pension-entitlements_2021.xls`) ; Compte général de l'État 2024, note 25 ; CADES, rapport financier annuel 2024 ; COR, séance du 14 décembre 2016 ; FRR, rapport annuel 2024 |
| 42, 43 | −3 % ; ±0,1 % (2027 à 2039) ; +37 % dès 2040 ; 2 342 € / 1 933 € (+21 %) ; salaire médian parti en 2070 : 1 946 € net dans le statu quo, +41 % (environ +800 €) | onglet Système mixte, graphiques ; `forBirth()` du salaire médian né en 2006 et gain de la cohorte 2070 avant intérêts (le salaire médian ne paie rien) |
| 44 | tableau des scénarios, dont le statu quo financé (53 Md€ en 2052, 98 Md€ en 2070, dont 77 par les entreprises, 11,3 % de l'EBE ; +0,8 %, qui ne vient que des intérêts que les salariés ne paient plus) | onglet Système mixte, « Comparer les scénarios » et préréglage « Statu quo financé » |
| 45 | RAFP 2005, 47,8 Md€ d'actifs fin 2024, 0,08 % de frais ; 85,6 Md€ ; FRR 1999, 20,4 Md€ fin 2024 | ERAFP, rapport annuel 2024 ; Agirc-Arrco, communiqué du 27 mars 2025 ; FRR, rapport annuel 2024 ; LFSS 1999 et réforme de 2010 |
| 46 | dix pays | Suisse : LPP 1985, votation du 22 septembre 2024 ; Suède : Pensionsmyndigheten, affaires Falcon Funds et Allra, réforme de 2018 ; Pays-Bas : Wtp 2023 ; Canada : réforme du RPC de 1997 ; Singapour : CPF ; Australie : Superannuation Guarantee 1992, 12 % en 2025 ; Royaume-Uni : auto-enrolment 2012 ; Allemagne : Riester 2001 ; Chili : décret-loi 3500 de 1981, loi 21.735 de 2025 ; Pologne : loi du 6 décembre 2013 (51,5 % des actifs des OFE à la ZUS en 2014) ; Hongrie : loi de décembre 2010 |
| 47 | 0,08 % de frais par an | ERAFP, rapport annuel 2024 |
| 48 | T0 = 2027 : gagnants dès 2040, +37 % en 2070 ; T0 = 2032 : 2045, +34 % ; T0 = 2037 : 2050, +20 % | onglet Système mixte, année de début de la transition |
| 53 | dette de transition : 78 Md€ (T0 = 2027), 4 714 Md€ (2052), 9 835 Md€ au plus (2081), puis elle baisse ; refinancée : 4,4 % du PIB par an au plus, gros salaires 27 %, +37 % ; remboursée en 60, 40, 25 ans : 6,9, 7,9, 8,4 % du PIB, gros salaires 40, 47, 50 %, gain +34, +32, +30 % (entreprises jusqu'à 26, 30, 32 % de leur excédent brut) ; 9 964 Md€ de droits acquis | onglet Système mixte, réglage « Le capital de la dette de transition » (fonds des héritages d'abord) ; Insee, tableau 29 |
| 59 | revalorisation 2027 : +1,8 % jusqu'à 1 260 € de pension totale, 4,1 Md€ d'économies ; supprimé par le Sénat (18 novembre), échec de la CMP (26 novembre) | PLFSS 2027, article 35 ; JeChange, 27 novembre 2026 (`REVALO_2027`) |
| 63 | 64 ans au plus, puis 63,5 ; 63 ; 62,5 ; 62 ans tous les deux ans dès T0 + 2, de 172 à 164 trimestres ; 47 % des nouveaux retraités de 2025 partis avant l'âge légal ; coût 59 Md€ (1,8 % du PIB) en 2035, 0,7 % en 2070, statu quo 2,0 % puis 1,9 % ; dette 157 % < épargne 167 % en 2052 ; +39 % en 2070 ; règle d'or onze ans | onglet Système mixte, scénario « Avec le retour à 62 ans » ; Cour des comptes, note du 23 novembre 2026 (`DEPARTS_AVANT_AGE_LEGAL`) |
| 64 | taux de base 50 → 56 % (neutre pour le salaire médian né en 1977 et en 1995) ; fonction publique : 105 % du traitement moyen au lieu de 75 % du dernier ; profils nés vers 1975 : smicard 1 288 € (+4 %), carrière hachée 1 428 € (+2 %), médian 1 689 € (−1 %), ingénieur 2 344 € (−3 %), cadre dirigeant 3 969 € (0 %) | onglet Propositions, proposition 5 (`neutralTaux`, règles proposées) |
| 51, 52, 54 à 60 | 82 Md€, 54 / 33 / 13 % ; +37 %, +16 % ; 131 % < 167 % ; 71 Md€ ; robustesse : prix + 0,5 % (150 %, 9 %, +11 %), garantie = croissance (153 %, 13 %, +16 %), prix + 2,5 % (187 %, 45 %, +75 %), OAT de novembre 2026 à 4,77 %, soit prix + 2,9 % (196 %, 53 %, +95 %), pessimiste (136 % < 175 %, 34 %, +50 %), optimiste (126 % < 158 %, 21 %, +23 %) ; RAFP 0,08 % ; Suisse : 67,1 % de non, taux de conversion de 6,8 % à 6 % ; −19 % sans emprunt ; gel ; Destinie 2,5 % (1950) et 1,75 % (1970) | onglet Système mixte, « Robustesse » (`OAT_10_ANS_RECENT`) ; ERAFP 2024 ; résultats officiels de la votation du 22 septembre 2024 (Le Temps, RTS) ; Insee (Destinie, 2015) |
| 62, 66, 67 | 164 à 180 trimestres ; 170 trimestres pour 20 ans ouvrier et 22 ans technicien ((20 × 164 + 22 × 175) / 42) ; 4,1 ans, 37,5 % ; 62 ans, 55 ans, 50 % | onglet Propositions (Insee, Drees fiche 05, Service Public, Code du travail numérique) |
| 65 | 6,4 ans ; compte de prévention réduit à six facteurs en 2017 | Insee Première n° 1584 ; ordonnance n° 2017-1389 du 22 septembre 2017 |
| 68 | 300 Md€, 15 Md€, 4,2 M€, 13 M€, 70 000 € ; 10 à 15 Md€ reçus par an, 25 % des intérêts au plus, 11 Md€ en 2052 | CAE note n° 69 (2021) ; estimation du simulateur |
| 70, 73 | RN : 60 à 62 ans, 40 à 42 annuités, 2e pilier obligatoire (Caisse des dépôts, 4 à 6 % visés), décote de 5 % par trimestre, 18,6 Md€ en 2032 | Public Sénat, 17 novembre 2026 ; Institut Montaigne, chiffrage du programme législatif 2024 (34,7 Md€ par an) |
| 70, 73 | LFI : 60 ans, 40 annuités ; 27 Md€ selon LFI ; 85,8 Md€ (médian, 2022) et 70,1 Md€ (révision NUPES) | Institut Montaigne, présidentielle 2022 et législatives 2022 |
| 70, 73 | Horizons : 65 ans, 45 annuités, capitalisation collective, 500 € au premier emploi | edouardphilippe.fr/programme/retraites ; CNews, 15 novembre 2026 |
| 70, 73 | PP : retour à 62 ans, pénibilité, pas de capitalisation ; retour à 62 ans : 10,4 Md€ en 2035, 14,3 Md€ avec 42 annuités | programme Place publique ; Cour des comptes, simulation présentée au Sénat (2025) |
| 70, 73 | NE : 65 ans, 40 % des cotisations sur un compte individuel, socle de 1 000 €, gel au-dessus de 2 000 à 2 200 € | unenouvelleenergie.fr (FAQ, 29 novembre 2025) ; presse |
| 70, 73 | LR : 63 ans au plus tôt (décote de 7 % par an), taux plein à 65 ans, capitalisation pour les jeunes (au moins 4 %), heures supplémentaires exonérées | LCP, 22 septembre 2026 |
| 71 | Zemmour : sortir de la répartition en 20 à 30 ans, nés avant 1980 en répartition, 64 puis 65 ans dès 2032, CSG d'activité supprimée (90 Md€) ; hausse de la dette selon l'iFRAP | Europe 1 et CNews, « Objectif Élysée 2027 », 26 novembre 2026 ; MonVote2027 ; PolitiqueMatin |
| 74 | six candidats pour une part de capitalisation ; deux failles : rendements pas garantis, financement de la transition | Libération, F. Durupt, 28 novembre 2026 (et sa reprise par l'Université populaire de Toulouse) |
| 75 | grille de comparaison | lecture de l'auteur, d'après les programmes publiés au 26 novembre 2026 |

## Crédits

Habillage et mouvement : template-presentation, adapté de [nekomeowww/talks](https://github.com/nekomeowww/talks)
(ISC). Polices : Nunito, Comfortaa, JetBrains Mono (SIL Open Font License). Icônes : Phosphor, par Iconify.

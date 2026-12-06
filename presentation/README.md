# Présentation : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

L'exposé qui accompagne le simulateur : ce que l'on attend d'une retraite, les deux systèmes, l'outil, les injustices
chiffrées, la solution d'un système mixte par générations, les objections et nos réponses, des règles justes pour tous, et
la comparaison avec les principaux candidats de 2027. 87 diapositives, environ 90 minutes (80 à 100 selon le rythme),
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
| Les injustices | 16 à 31 | ambre | ce qui marche et ce qui ne marche plus, rendement par génération (les boomers), 1 € cotisé, parents et enfants, démographie (pas robuste aux crises), niveau de vie, le covid, à profil égal, régimes spéciaux, espérance de vie, statu quo, coût de la justice, la synthèse en une diapositive, le hold-up social des générations nées avant 1960 |
| La solution | 32 à 51 | vert | T0, principe, tranches glissantes en courbe, droits respectés (part de la rente), épargne prêtée à l'État (le fonds place les intérêts), ce que c'est et ce que ce n'est pas, financer la transition, qui paie les intérêts et pourquoi eux, la dette des choix passés comparée à la dette cachée, gagnants nets, première pension (en euros pour le salaire médian), scénarios, ce qui existe déjà, dix pays, garanties personnelles, calendrier (coût du retard), conditions |
| Les objections | 52 à 62 | vert-jaune | une objection par diapositive : la dette, la dette publique, le capital de la dette (refinancé ou remboursé), les taux (tableau de robustesse, OAT à 4,8 %), le Chili, 2008, la Suisse, la double peine, le gel, l'intelligence artificielle |
| Des règles justes | 63 à 70 | violet | un seul régime, le retour à 62 ans (grâce au système mixte), la pension sur toute la carrière, tous égaux devant l'âge de départ ?, espérance de vie du métier (le sens favorable d'abord, le prorata), maladie grave, grands héritages (la réversion reste dans le simulateur, pas dans l'exposé) |
| Les candidats de 2027 | 71 à 81 | rose | le tableau des programmes, puis une diapositive par candidat (ce qu'il propose, ce qui rejoint notre proposition, ce qui ne tient pas) : Le Pen, Mélenchon, Philippe, Glucksmann, Lisnard, Retailleau, Zemmour ; deux failles et deux réponses (Libération) ; la comparaison |
| Conclusion | 82 à 87 | bleu | comment raisonner (la grille de la diapositive 2), ce qu'il faut retenir, vérifier soi-même, ce que nous demandons (diffuser le simulateur d'abord), pourquoi ce travail (le manifeste de l'auteur, dans ses mots), questions |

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
réversion (le script règle ces deux champs avant la capture). Les cadres orange des diapositives 9, 13 et 81 sont placés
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
en courbe avec le retour à 62 ans, épargne prêtée à l'État garantie prix + 1,5 %, intérêts payés chaque année 15 % au plus par les gros salaires (la part
au-dessus de 3,3 SMIC brut), 25 % au plus par les revenus du fonds public des héritages plafonnés (12 Md€ reçus par an,
3 % de revenus), le reste par les bénéfices des entreprises, seules les vraies cotisations placées (66 % des ressources du système) et gains d'un salarié du privé sauf mention, décès
à l'espérance de vie à 60 ans de l'Insee de chaque génération, dans son hypothèse basse après 2025 (86 ans pour 1977 ; diapositives 13 et 14 : 80 ans, sans réversion), retour à 62 ans pour la part des 62-63 ans calée sur la Cour des comptes (30 %), premier emploi selon l'âge moyen de la Drees pour chaque génération, réversion de 28 % (la moitié du taux du régime) pendant cinq ans,
règle d'or, gel de 24 mois pour les retraités de 70 ans et plus, avec 20 % de pensions épargnées et perte plafonnée à 4 %, aucune cotisation de transition), lui-même fondé sur les sources de
`../data/sources.json`.

| Diapositive | Chiffre | Source |
| --- | --- | --- |
| 3 | cotisation retraite de 28 % du salaire brut ; rendement 2,3 fois (boomers) et 4,2 fois (1930) celui de la génération 2000 | taux 2026 du privé (Urssaf, Agirc-Arrco) ; onglet Générations |
| 5 | 173 000 € transmis pour un décès cinq ans plus tôt (81 ans au lieu de 86) ; −16 % de mensualité pour tenir cinq ans de plus | onglet Cycle de vie, note « Au décès » (salaire médian né en 1977, tout capitalisé) |
| 6 | 4,0 cotisants par retraité en 1960, 1,7 en 2026 ; 1,2 en 2070 | COR, rapport annuel 2026 ; hypothèse « réaliste » du simulateur (`data/hypotheses/scenarios.json`) |
| 7 | 422 Md€, 14,1 % du PIB ; déficit 2,4 % du PIB en 2070 | COR, rapport annuel 2026 |
| 10 | 47 séries, 74 paramètres, 73 sources | `npm run build` du simulateur |
| 12 | +4,1 % par an depuis 1950 ; logement 18 % | Insee (IPC) ; Banque de France |
| 13, 14 | salaire médian né en 1977, décès à 80 ans, sans réversion : 1 706 € net par mois (70 %) ; +0,1 % par an, placé +2,1 % ; 1,02 € (353 k€ versés, 361 k€ reçus) ; 583 k€ de capital au départ ; un tiers des personnes de 60 ans meurent avant 82 ans. Avec le réglage par défaut (décès à 86 ans, réversion de 28 %) : +1,3 %, 1,50 € (528 k€) ; parents nés en 1947 : 2,37 € | onglet Cycle de vie ; capture `cycle-80.png` ; Insee, tables de mortalité 2022 (`AGE_DECES_MEDIAN_60`) |
| 17 | pauvreté : 35 % des 65 ans et plus en 1970, 10,0 % des retraités en 2022, 14,4 % pour l'ensemble ; niveau de vie 100,2 % ; Aspa 1 043,59 € par mois, 723 020 allocataires fin 2023 ; 4,4 millions de pensions de réversion ; 42 régimes | Drees, Les retraités et les retraites, édition 2025 (fiches 09 et 03) ; CCSS, juin 2010 ; COR 2026 ; Service-public.fr ; étude d'impact du projet de loi de 2020 (`TAUX_PAUVRETE_RETRAITES`, `TAUX_PAUVRETE_AGES_1970`, `ASPA_2026`) |
| 18, 19 | +5,2 % (1930), +2,8 % (1950), +1,3 % (1980), +1,2 % (2000) ; premier emploi à 17 et 21 ans (Drees) ; décès à 84, 86, 87 ans (Insee, hypothèse basse après 2025) ; nés avant 1960 : 2 à 5 % par an, après 1970 : environ 1,3 % ; croisement vers 1960 ; Destinie : 2,5 % (1950), 1,75 % (1970), 1,75 % encore avec 1 % de productivité | onglet Générations ; Insee (Destinie, 2015, figure III) ; Insee Première n° 2108 (projections 2026) |
| 20 | 3,72 € (1930), 2,25 € (1950), 1,50 € (1977), 1,48 € (2000) ; 2,5 fois ; une fois et demie | onglet Générations, encadré des boomers |
| 21 | 15,5 % / 26,2 % ; 2,6 / 4,3 années ; 2,7 / 1,9 ; 60 ans en 2007 / 64 ans en 2041 ; +3,0 % / +1,3 % | onglet Générations, « Au même âge, vous et vos aînés » |
| 22 | espérance de vie à 60 ans 15,4 / 18,4 ans (1950), 23,9 / 28,0 (2025) | Insee |
| 23 | 100,2 % en 2023 | COR, rapport annuel 2026 |
| 24 | 94 % des décès du covid en 2020 à 65 ans ou plus, âge médian 86 ans ; moins d'un décès à l'hôpital pour 100 000 personnes de 18 à 29 ans ; syndromes dépressifs des 18-24 ans 10 % (2019), 22 % (mai 2020) ; 9 % des 18-24 ans en emploi ont perdu leur travail au printemps 2020, contre 2 % des 30 ans et plus ; dette publique 97,6 % puis 115,7 % du PIB | Drees, Études et résultats n° 1250 (décembre 2022) ; Insee, France, portrait social 2021 ; Insee, dette publique 2020 |
| 25 | nés en 1947 / en 1995 : smicard 2,44 € (+3,2 %) / 1,27 € (+0,7 %) ; salaire médian 2,37 € (+3,0 %) / 1,48 € (+1,2 %) ; cadre dirigeant 2,13 € (+2,8 %) / 1,15 € (+0,5 %) | simulateur, `forBirth()` pour chaque profil, ancré comme l'onglet Générations |
| 26 | 56,2 à 59,8 ans ; 63,5 ans ; 3,2 Md€ de subvention pour 2,0 Md€ de cotisations (surtout la démographie du régime : peu de cotisants pour beaucoup de retraités) | Drees, Les retraités et les retraites, édition 2025, fiche 15 ; COR, fiche régime de la SNCF |
| 27 | 6,4 et 3,2 ans ; 13 ans | Insee Première n° 1584 (2016) et n° 1687 (2018) |
| 28 | 98 Md€ en 2070 ; 591 k€ ; +1,2 % / +1,9 % ; 663 k€ ; 2,1 Md€ par an retirés du Fonds de réserve depuis 2011 | modèle calé sur le COR ; onglet Système mixte, scénario « Statu quo » ; FRR, rapports annuels |
| 29 | 1,5 %, 3,8 %, 15,0 % du PIB par an ; parents nés en 1955, +2,1 % par an | onglet Système mixte, « Ce que coûterait la justice » |
| 30 | la synthèse reprend les chiffres des diapositives 6, 20, 21, 23 à 29 | voir ces lignes |
| 31 | 1983 (65 → 60 ans) ; +2,4 / +2,6 ans à 60 ans de 1981 à 1995 ; +6,3 / +5,4 depuis 1983 | Légifrance, ordonnance n° 82-270 ; Insee |
| 35 | 19, 29, 40, 49, 58, 63, 66 % ; 19 % en 2027, 49 % en 2045, 66 % en 2063 | modèle du simulateur (`mixTransition`) |
| 36 | 19 % / 30 % ; 68 / 98 Md€ en 2030 (retour à 62 ans compris) | onglet Système mixte, les deux découpages |
| 37 | départ à T0 : 100 % ; 2045 : 97 % + 5 % de rente, 101 % ; 2070 : 34 % + 115 %, 149 % (salarié du privé ; agent public : 99 % + 2 %, puis 74 % + 46 %) ; −13 % sans emprunt | cohortes de `mixTransition` (`paygNew` et `fundNew` rapportés à `newSq`) ; mode « équilibre » |
| 38 | garantie prix + 1,5 % ; repère OAT 3,37 % en 2025, +1,6 % réel ; intérêts placés par le fonds : 531 Md€ en 2052, 2 722 Md€ en 2070 | réglage de la proposition ; oblig.fr |
| 39 | 97 % < 111 % du PIB en 2052, 160 % < 227 % en 2070 ; écart = portefeuille du fonds, 15 % du PIB en 2052, 67 % en 2070 (`fundOther`) ; 52 Md€ ; règle d'or jamais déclenchée avec les réglages par défaut | onglet Système mixte |
| 40 | comptes notionnels suédois (16 points, équilibrage automatique, 1999 ; 2,5 points placés) ; décomposition du gain 2070 d'un salarié du privé (+49 %) : +21 % (garantie = croissance, intérêts payés par tous les salaires), +20 % (marge), +8 % (qui paie) ; agent public : +20 % | Pensionsmyndigheten ; onglet Système mixte, « L'épargne retraite prêtée à l'État » |
| 41 | 70 ans, 24 mois, −3,5 %, 52 €/mois sur 1 486 €, 65 Md€ sur quinze ans ; 3,3 SMIC ; salaire médian 0 € ; 85 % des intérêts au moins | onglet Système mixte, « Un effort partagé » |
| 42 | 63 Md€ ; 68 %, 43 Md€, 7,2 % de l'EBE (13,2 % en 2070) ; 15 % au plus (33 % jusqu'au 6 décembre : taux marginal de 42 à 54 % au seuil, plus 28 % en 2079), 3,3 SMIC brut (environ 6 260 €), un salarié sur dix, 50 € pour 1 000 € au-dessus du seuil en 2052, 9,7 % en 2082 dont 3 statu quo ; 17 %, 11 Md€, 25 % en 2100 ; +49 % net (privé) : +21, +20, +8 ; +20 % (public) | onglet Système mixte, « Qui paie les intérêts » ; Insee Première n° 2020 et n° 2105 ; CAE 2021 |
| 43 | 68 Md€ (2030), 197 Md€ (2052) ; 97 % / 111 % ; 9 964 Md€ de droits à pension acquis fin 2021 (8 324 à 12 173 selon le taux d'actualisation) ; 1 573 Md€ ; 396,5 Md€ ; FRR : 150 Md€ visés, 31,4 Md€ reçus, 2,1 Md€ par an depuis 2011 | onglet Système mixte ; Insee, tableau 29 ; Compte général de l'État 2024 ; CADES 2024 ; COR (2016) ; FRR 2024 |
| 44, 45 | −3 % ; à l'équilibre jusqu'en 2029 ; gagnants dès 2030 (+0,7 %), +24 % en 2060, +49 % en 2070 (salarié du privé ; agent public : +20 %) ; 2 383 € / 1 930 € (+23 %) ; salaire médian parti en 2070 : 1 946 € net, +50 % en moyenne sur la retraite (environ +980 €) | onglet Système mixte, graphiques ; `forBirth()` du salaire médian né en 2006 |
| 46 | proposition (62 ans) : 133 Md€/an, 97 % < 111 %, 10 % en 2082, +49 %, 2030 ; à 64 ans : 120, 87 % < 111 %, 9 % en 2081, +48 %, 2040 ; ligne droite : 152, 110 % < 130 %, 9 % en 2082, +49 % ; 3 tranches : 158, 114 % < 133 %, 9 % en 2080, +49 % ; prudent : 83, 60 % < 65 %, 7 % en 2100, +26 % ; statu quo financé : +0,4 % (53 Md€ en 2052, 98 Md€ en 2070 dont 77 par les entreprises, 11,3 % de l'EBE) | onglet Système mixte, « Comparer les scénarios » |
| 47 | RAFP 2005, 47,8 Md€ d'actifs fin 2024, 0,08 % de frais ; 85,6 Md€ ; FRR 1999, 20,4 Md€ fin 2024 | ERAFP 2024 ; Agirc-Arrco, 27 mars 2025 ; FRR 2024 ; LFSS 1999 et réforme de 2010 |
| 48 | dix pays | Suisse : LPP 1985, votation du 22 septembre 2024 ; Suède : Pensionsmyndigheten, Falcon Funds et Allra, réforme de 2018 ; Pays-Bas : Wtp 2023 ; Canada : RPC 1997 ; Singapour : CPF ; Australie : Superannuation Guarantee 1992, 12 % en 2025 ; Royaume-Uni : auto-enrolment 2012 ; Allemagne : Riester 2001 ; Chili : décret-loi 3500 de 1981, loi 21.735 de 2025 ; Pologne : loi du 6 décembre 2013 ; Hongrie : loi de décembre 2010 |
| 49 | 0,08 % de frais par an | ERAFP 2024 |
| 50 | T0 = 2027 : gagnants dès 2030, +49 % en 2070 ; T0 = 2032 : 2035, +45 % ; T0 = 2037 : 2040, +28 % | onglet Système mixte, année de début de la transition |
| 53, 54 | 63 Md€, 68 / 15 / 17 % ; +49 % (privé), +20 % (public), +25 % à garantie = croissance ; 97 % < 111 %, écart de 15 % du PIB placé par le fonds ; 52 Md€ | onglet Système mixte |
| 55 | dette de transition : 50 Md€ (T0), 3 468 Md€ (2052), 7 064 Md€ au plus (2083), puis elle baisse ; refinancée : 3,4 % du PIB au plus, gros salaires 10 %, +49 % ; remboursée en 60, 40, 25 ans : 5,2, 5,9, 6,2 % du PIB, gros salaires 13, 16, 16 %, gain +48, +47, +46 % | onglet Système mixte, « Le capital de la dette de transition » ; Insee, tableau 29 |
| 56 | prix + 1,5 % : 97 % < 111 %, 10 %, +49 % ; + 0,5 % : 96 % < 100 %, 3 %, +20 % (règle d'or déclenchée quatre années) ; = croissance : 97 % < 102 %, 5 %, +25 % ; + 2,5 % : 97 % < 125 %, 16 %, +90 % (bénéfices : 24 % de l'EBE en 2070) ; OAT de novembre 2026 (4,77 %, prix + 2,9 %) : 97 % < 131 %, 19 %, +111 % (6,7 % du PIB, 29 % de l'EBE) ; pessimiste : 100 % < 117 %, 13 %, +63 % ; optimiste : 93 % < 105 %, 7 %, +34 % ; tout reprêté à l'État (`levyOnAssets`) : 111 % = 111 %, 14 %, +49 %, 166 Md€ en 2070 au lieu de 129 ; gains d'un salarié du privé | onglet Système mixte, « Robustesse » (`OAT_10_ANS_RECENT`) |
| 57 à 60 | RAFP 0,08 % ; Suisse : 67,1 % de non, taux de conversion de 6,8 % à 6 % ; −13 % sans emprunt ; équilibre jusqu'aux départs de 2029 | ERAFP 2024 ; résultats de la votation du 22 septembre 2024 (Le Temps, RTS) ; onglet Système mixte |
| 61 | gel : −3,5 %, 52 € sur 1 486 €, 4 % au plus ; revalorisation 2027 : +1,8 % jusqu'à 1 260 €, 4,1 Md€ ; Sénat 18 novembre, CMP 26 novembre | onglet Système mixte ; PLFSS 2027, article 35 ; JeChange, 27 novembre 2026 (`REVALO_2027`) |
| 62 | 47 séries, 74 paramètres, 73 sources ; Destinie 2,5 % (1950) et 1,75 % (1970, même avec 1 % de productivité), simulateur 2,8 % et 1,3 % | `npm run build` ; Insee (Destinie, 2015) |
| 65 | 64 ans au plus, puis 63,5 ; 63 ; 62,5 ; 62 ans tous les deux ans dès T0 + 2, de 172 à 164 trimestres ; 47 % des nouveaux retraités de 2025 partis avant l'âge légal ; coût 19 Md€ en 2035, 14 Md€ en 2070 (0,3 % du PIB), statu quo 20 puis 25 Md€ (0,6 %) ; dette 97 % < épargne 111 % en 2052 ; +49 %, contre +48 % à 64 ans ; gagnants dès 2030 ; Cour des comptes : 10,4 Md€ en 2035 pour l'âge légal, 3,9 Md€ par année de durée en moins | onglet Système mixte, la proposition (`RETOUR_62_PART` = 30 %) ; Cour des comptes, février 2025 et audition du 5 mars 2025 ; note du 23 novembre 2026 (`DEPARTS_AVANT_AGE_LEGAL`) |
| 66 | taux de base 50 → 56 % (neutre pour le salaire médian né en 1977 et en 1995) ; fonction publique : 105 % du traitement moyen au lieu de 75 % du dernier ; profils nés vers 1975 : smicard 1 288 € (+4 %), carrière hachée 1 428 € (+2 %), médian 1 689 € (−1 %), ingénieur 2 344 € (−3 %), cadre dirigeant 3 969 € (0 %) | onglet Propositions, proposition 5 (`neutralTaux`, règles proposées) |
| 64, 68, 69 | 164 à 180 trimestres ; 170 trimestres pour 20 ans ouvrier et 22 ans technicien ; 4,1 ans ; 62 ans, 55 ans, 50 % | onglet Propositions (Insee, Drees fiche 05, Service Public, Code du travail numérique) |
| 67 | 6,4 ans ; compte de prévention réduit à six facteurs en 2017 | Insee Première n° 1584 ; ordonnance n° 2017-1389 du 22 septembre 2017 |
| 70 | 300 Md€, 15 Md€, 4,2 M€, 13 M€, 70 000 € ; 10 à 15 Md€ reçus par an, 25 % des intérêts au plus, 11 Md€ en 2052 | CAE note n° 69 (2021) ; estimation du simulateur |
| 72 à 78 | RN : 60 à 62 ans, 40 à 42 annuités, 2e pilier obligatoire (Caisse des dépôts, 4 à 6 % visés), financé sur les cotisations logement et formation, décote de 5 % par trimestre, 18,6 Md€ en 2032 ; 23 Md€ selon une note de l'entourage du ministre du Travail (non publiée, contestée par le RN) ; 35 Md€ par an (programme de 2024) | Public Sénat, 17 novembre 2026 ; franceinfo et France Inter, 30 novembre 2026 ; Institut Montaigne |
| 72 à 78 | LFI : 60 ans, 40 annuités ; accord avec les Écologistes du 30 novembre (abrogation de 2023, retour à 60 ans ; vote des adhérents du 10 au 13 décembre, franceinfo avec AFP, 1er décembre) ; 27 Md€ selon LFI ; 85,8 Md€ (médian, 2022) et 70,1 Md€ (révision NUPES) | Institut Montaigne, présidentielle 2022 et législatives 2022 |
| 72 à 78 | Horizons : 65 ans, 45 annuités, capitalisation collective, 500 € au premier emploi | edouardphilippe.fr/programme/retraites ; CNews, 15 novembre 2026 |
| 72 à 78 | PP : retour à 62 ans, pénibilité, pas de capitalisation ; retour à 62 ans : 10,4 Md€ en 2035, 14,3 Md€ avec 42 annuités | programme Place publique ; Cour des comptes (2025) |
| 72 à 78 | NE : 65 ans et 43,5 annuités ; 40 % des cotisations sur un compte individuel au programme, 3 points sur 27 à 28 d'abord puis 25 à 30 % à terme (22 et 26 novembre), transition chiffrée à 30 Md€ ; socle de 1 000 €, gel au-dessus de 2 000 à 2 200 € | unenouvelleenergie.fr (FAQ, 29 novembre 2025 ; compte rendu du 23 novembre 2026) ; Économie Matin |
| 72 à 78 | LR : 63 ans au plus tôt (décote de 7 % par an), taux plein à 65 ans, capitalisation pour les jeunes (au moins 4 %), heures supplémentaires exonérées | LCP, 22 septembre 2026 ; LCI, 16 novembre 2026 |
| 79 | Zemmour : sortir de la répartition en 20 à 30 ans, nés avant 1980 en répartition, 64 puis 65 ans dès 2032, CSG d'activité supprimée (90 Md€) ; hausse de la dette selon l'iFRAP | Europe 1 et CNews, « Objectif Élysée 2027 », 26 novembre 2026 ; MonVote2027 ; PolitiqueMatin |
| 80 | six candidats pour une part de capitalisation ; deux failles : rendements pas garantis, financement de la transition | Libération, F. Durupt, 28 novembre 2026 |
| 81 | grille de comparaison ; +49 % en 2070 | lecture de l'auteur, d'après les programmes publiés au 5 décembre 2026 |
| 82 | grille « Comment raisonner » : les quatre attentes et les quatre épreuves de la diapositive 2, pour le système actuel et pour la proposition ; cinq réformes depuis 1993 (1993, 2003, 2010, 2014, 2023) ; 3 % du PIB d'intérêts et 13 % de l'EBE en 2070 | diapositives 6, 20, 25, 26, 42, 44, 56 ; onglet Propositions, « Comment raisonner » |
| 83 | 3,72 €, 2,25 €, 1,50 € ; 5,2 %, 2,8 %, 1,3 % ; 98 Md€ ; 15 % du PIB ; 97 % < 111 % ; 0,3 % / 0,6 % du PIB ; +49 % | voir les lignes 20, 29, 39, 65 |

## Crédits

Habillage et mouvement : template-presentation, adapté de [nekomeowww/talks](https://github.com/nekomeowww/talks)
(ISC). Polices : Nunito, Comfortaa, JetBrains Mono (SIL Open Font License). Icônes : Phosphor, par Iconify.

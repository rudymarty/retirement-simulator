# Présentation : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

L'exposé qui accompagne le simulateur : les deux systèmes, l'outil, les injustices chiffrées, la solution d'un système
mixte par générations, des règles justes pour tous, et la comparaison avec les six principaux candidats de 2027. 62 diapositives, environ 60 minutes (50 à 65 selon le rythme), avec le texte de l'orateur dans les notes de chaque diapositive et l'endroit de chaque clic.

Faite avec [Slidev](https://sli.dev) et l'habillage commun
[template-presentation](template-presentation/README.md) (version 1.1.0 : nombres à la française par
`deck.locale: fr-FR`). Le fichier à partager, [`standalone/retraites-le-choix-de-la-raison.html`](standalone/retraites-le-choix-de-la-raison.html)
(construit par `npm run export-html`, jamais dans git), contient toute la présentation : il s'ouvre d'un double clic,
sans serveur ni connexion.

## Les parties

| Partie | Diapositives | Halo | Contenu |
| --- | --- | --- | --- |
| Introduction | 1 à 6 | bleu | la question, le plan, les deux façons de payer (la cigale, la fourmi), cotisants par retraité, poids des retraites |
| L'outil | 7 à 12 | bleu-vert | le simulateur, les données, les profils, les euros constants, un exemple, les limites |
| Les injustices | 13 à 26 | ambre | rendement par génération (les boomers), parents et enfants, démographie, niveau de vie, entre générations, régimes spéciaux, espérance de vie, statu quo (rien n'est épargné), coût de la justice, le hold-up social des générations nées avant 1960 |
| La solution | 27 à 47 | vert | principe, tranches glissantes en courbe, droits respectés, épargne prêtée à l'État, qui paie les intérêts, effort partagé, dette des choix passés, gagnants nets, première pension, scénarios, robustesse, ce qui existe déjà, dix pays (un bloc chacun), objections, garanties, calendrier, conditions |
| Des règles justes | 48 à 53 | violet | un seul régime, espérance de vie du métier (plafond de huit trimestres, les femmes), maladie grave, les grands héritages, la réversion |
| Les candidats de 2027 | 54 à 58 | rose | les six premiers des sondages : programmes, convergences, ce qui ne tient pas, la comparaison |
| Conclusion | 59 à 62 | bleu | ce qu'il faut retenir, vérifier soi-même, ce que nous demandons, questions |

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

Vérifier chaque clic : `node ~/Projects/templates/template-presentation/verify/deckshots.mjs
standalone/retraites-le-choix-de-la-raison.html <dossier>` (une image par état ; la seule erreur attendue est le refus
du « Wake Lock » par le navigateur sans interface).

## Refaire les captures

```bash
bash tools/captures.sh    # construit la page du simulateur, puis public/screens/*.png en thème sombre
```

Le script ouvre `dist/simulateur-retraite.html` dans Chromium sans interface (thème sombre, double résolution) et
découpe chaque carte d'après sa position. Les cadres orange des diapositives 7 et 47 sont placés en % de l'image : à
revoir si la page change de mise en page.

## Organisation

| Chemin | Contenu |
| --- | --- |
| `slides.md` | les diapositives et leurs notes ; l'en-tête règle l'habillage (`deck:` parties, adresse, `locale`) |
| `components/SlidingBands.vue` | le schéma des tranches glissantes (diapositive 30) |
| `style.css` | les blocs propres à cette présentation (`layer`, `chip`, `hatch`) |
| `public/screens/` | les captures du simulateur, faites par `tools/captures.sh` |
| `template-presentation/` | l'habillage commun, copie de `~/Projects/templates/template-presentation/addon` : jamais modifiée ici |

## Sources des chiffres

Tous les chiffres viennent du simulateur (`../dist/simulateur-retraite.html`, scénario réaliste, indice des prix de
l'Insee, profil « salaire médian », cotisations au taux légal (les allègements sont compensés aux caisses par la TVA), réglages par défaut du système mixte : proposition
en courbe, épargne prêtée à l'État garantie prix + 1,5 %, intérêts payés chaque année 33 % au plus par les gros salaires (la part
au-dessus de 3,3 SMIC brut), 25 % au plus par les revenus du fonds public des héritages plafonnés (12 Md€ reçus par an,
3 % de revenus), le reste par les bénéfices des entreprises, décès
selon l'espérance de vie à 60 ans de l'Insee de chaque génération (87 ans pour 1977), premier emploi selon l'âge moyen de la Drees pour chaque génération, réversion de cinq ans,
règle d'or, gel de 24 mois pour les retraités de 70 ans et plus, avec 20 % de pensions épargnées et perte plafonnée à 4 %, aucune cotisation de transition), lui-même fondé sur les sources de
`../data/sources.json`.

| Diapositive | Chiffre | Source |
| --- | --- | --- |
| 2 | cotisation retraite de 28 % du salaire brut | taux 2026 du privé (Urssaf, Agirc-Arrco), onglet Système mixte |
| 5 | 4,0 cotisants par retraité en 1960, 1,7 en 2026 | COR, rapport annuel 2026 (ordres de grandeur) |
| 5 | 1,2 en 2070 | hypothèse « réaliste » du simulateur (`data/hypotheses/scenarios.json`) |
| 6 | 422 Md€, 14,1 % du PIB ; déficit 2,4 % du PIB en 2070 | COR, rapport annuel 2026 |
| 8 | 47 séries, 63 paramètres, 62 sources | `npm run build` du simulateur |
| 10 | +4,1 % par an depuis 1950 ; logement 18 % | Insee (IPC) ; Banque de France |
| 11 | +1,5 % ; +1,9 % ; 1,65 € (353 k€ → 581 k€) ; 2,55 € ; décès à 87 ans | indicateurs du simulateur et « Au même âge », né·e en 1977 |
| 14, 15 | +5,3 % (vers 1930), +2,9 % (1950), +1,5 % (1980), +1,6 % (2000) ; premier emploi à 17 et 21 ans (Drees) ; décès à 85, 87, 89 ans (Insee) ; croisement : génération de 1962 | onglet Générations (encadré et texte du graphique) |
| 16 | 4,02 € (1930), 2,41 € (1950), 1,65 € (1977), 1,68 € (2000) ; 2,4 fois | onglet Générations, encadré des boomers |
| 17 | 15,5 % / 26,2 % ; 2,6 / 4,3 années ; 2,7 / 1,9 ; 60 ans en 2007 / 64 ans en 2041 ; +3,2 % / +1,5 % | onglet Générations, « Au même âge, vous et vos aînés » |
| 18 | espérance de vie à 60 ans 15,4 / 18,4 ans (1950), 23,9 / 28,0 (2025) | Insee |
| 19 | 100,2 % en 2023 | COR, rapport annuel 2026 |
| 20 | +1,5 % (salaire médian, né en 1995), +2,9 % (cadre dirigeant, né en 1947, parti en 2007) | onglet Système mixte, encadré « Un hold-up social » |
| 21 | 56,2 à 59,8 ans ; 63,5 ans | Drees, Les retraités et les retraites, édition 2025, fiche 15 |
| 21 | 3,2 Md€ de subvention pour 2,0 Md€ de cotisations | COR, fiche régime de la SNCF |
| 22 | 6,4 et 3,2 ans ; 13 ans | Insee Première n° 1584 (2016) et n° 1687 (2018) |
| 23 | 98 Md€ en 2070 | modèle du simulateur calé sur le COR (2,4 % du PIB) |
| 24 | 666 k€, 663 k€ ; +1,5 % / +1,9 % ; +2,9 % (1950) | onglet Système mixte, scénario « Statu quo » |
| 25 | 1,4 %, 4,6 %, 15,2 % du PIB par an ; parents nés en 1955 (ceux des actifs de 2027, âge moyen 42,5 ans), +2,3 % par an | onglet Système mixte, « Ce que coûterait la justice » |
| 26 | 1983 (65 → 60 ans) ; +2,4 / +2,6 ans à 60 ans de 1981 à 1995 ; +6,3 / +5,4 depuis 1983 | Légifrance, ordonnance n° 82-270 ; Insee, espérance de vie à 60 ans |
| 30 | 19, 29, 40, 49, 58, 63, 66 % | modèle du simulateur (`mixTransition`), proposition |
| 31 | 19 % / 30 % ; 98 / 144 Md€ ; gagnants nets dès 2040 / 2035 | onglet Système mixte, les deux découpages |
| 32 | 100 % ; 97 % ; −19 % sans emprunt | onglet Système mixte, description et « Ce qu'il faut retenir » |
| 33 | garantie prix + 1,5 % ; repère OAT 3,37 % en 2025, +1,6 % réel | réglage de la proposition ; oblig.fr |
| 34 | 131 % < 167 % du PIB ; 71 Md€ | onglet Système mixte |
| 35 | 82 Md€ ; 44 Md€ de bénéfices (54 %, 7,4 % de l'EBE) ; gros salaires : 3,3 SMIC brut, un salarié sur dix, 14 % de leur part au-dessus du seuil en 2052, 27 % en 2080 dont 6 statu quo ; fonds des héritages 11 Md€ (13 %), 22 % en 2100 ; +37 % net, +16 % à garantie = croissance | onglet Système mixte, « Qui paie les intérêts » ; distribution des salaires : Insee Première n° 2020 ; EBE : Insee Première n° 2105 ; héritages : CAE 2021 |
| 36 | 70 ans, 24 mois, −3,5 %, 52 €/mois, 68 Md€ ; 3,3 SMIC, 141 € pour 1 000 € au-dessus du seuil (2052) ; 67 %, 44 et 11 Md€ | onglet Système mixte, « Un effort partagé » ; brut médian 2 527 € |
| 37 | 98 Md€ (2030), 274 Md€ (2052) | onglet Système mixte, « Ce qu'il faut retenir » |
| 38, 39 | −3 % ; ±0,1 % (2027 à 2039) ; +37 % dès 2040 ; 2 342 € / 1 933 € (+21 %) | onglet Système mixte, graphiques |
| 43 | dix pays | Suisse : LPP 1985, votation du 22 septembre 2024 ; Suède : Pensionsmyndigheten, affaires Falcon Funds et Allra, réforme de 2018 ; Pays-Bas : Wtp 2023 ; Canada : réforme du RPC de 1997 ; Singapour : CPF ; Australie : Superannuation Guarantee 1992, 12 % en 2025 ; Royaume-Uni : auto-enrolment 2012 ; Allemagne : Riester 2001 ; Chili : décret-loi 3500 de 1981, loi 21.735 de 2025 ; Pologne : loi du 6 décembre 2013 (51,5 % des actifs des OFE à la ZUS en 2014) ; Hongrie : loi de décembre 2010 |
| 40 | tableau des scénarios, dont le statu quo financé (53 Md€ en 2052, 98 Md€ en 2070, dont 77 par les entreprises, 11,3 % de l'EBE ; +0,8 %) | onglet Système mixte, « Comparer les scénarios » et préréglage « Statu quo financé » |
| 41 | tableau de robustesse (garanties, scénarios) | onglet Système mixte, « Robustesse » |
| 42 | RAFP 2005 ; 85,6 Md€ ; FRR 1999 | ERAFP ; Agirc-Arrco, communiqué du 27 mars 2025 ; LFSS 1999 et réforme de 2010 |
| 49, 50, 51 | 164 à 180 trimestres ; 4,1 ans, 37,5 % ; 62 ans, 55 ans, 50 % | onglet Propositions (Insee, Drees fiche 05, Service Public, Code du travail numérique) |
| 52 | 300 Md€, 15 Md€, 4,2 M€, 13 M€, 70 000 € ; 10 à 15 Md€ reçus par an, 25 % des intérêts au plus, 11 Md€ en 2052 | CAE note n° 69 (2021) ; estimation du simulateur |
| 53 | 39 Md€, 4,4 millions, 87 %, 884 000 | Drees 2025 fiche 03 ; COR |
| 4 | 191 000 € transmis pour un décès cinq ans plus tôt ; −14 % de mensualité pour tenir cinq ans de plus | onglet Cycle de vie, note « Au décès » (salaire médian né en 1977, tout capitalisé) |
| 55 | sondages : RN 30 à 35 %, LFI 16 à 20 %, Horizons 11 à 15 %, PP 10 à 13 %, NE 8 à 10 %, LR 4 à 6 % | Elabe (12-13 nov.), OpinionWay (9-10 et 10-12 nov.), Cluster17 (9-10 nov. 2026) |
| 55, 57 | RN : 60 à 62 ans, 40 à 42 annuités, 2e pilier obligatoire (Caisse des dépôts, 4 à 6 % visés), décote de 5 % par trimestre, 18,6 Md€ en 2032 | Public Sénat, 17 novembre 2026 ; Institut Montaigne, chiffrage du programme législatif 2024 (34,7 Md€ par an) |
| 55, 57 | LFI : 60 ans, 40 annuités ; 27 Md€ selon LFI ; 85,8 Md€ (médian, 2022) et 70,1 Md€ (révision NUPES) | Institut Montaigne, présidentielle 2022 et législatives 2022 |
| 55, 57 | Horizons : 65 ans, 45 annuités, capitalisation collective, 500 € au premier emploi | edouardphilippe.fr/programme/retraites ; CNews, 15 novembre 2026 |
| 55, 57 | PP : retour à 62 ans, pénibilité, pas de capitalisation ; retour à 62 ans : 10,4 Md€ en 2035, 14,3 Md€ avec 42 annuités | programme Place publique ; Cour des comptes, simulation présentée au Sénat (2025) |
| 55, 57 | NE : 65 ans, 40 % des cotisations sur un compte individuel, socle de 1 000 €, gel au-dessus de 2 000 à 2 200 € | unenouvelleenergie.fr (FAQ, 29 novembre 2025) ; presse |
| 55, 57 | LR : 63 ans au plus tôt (décote de 7 % par an), taux plein à 65 ans, capitalisation pour les jeunes (au moins 4 %), heures supplémentaires exonérées | LCP, 22 septembre 2026 |
| 58 | grille de comparaison | lecture de l'auteur, d'après les programmes publiés au 17 novembre 2026 |

## Crédits

Habillage et mouvement : template-presentation, adapté de [nekomeowww/talks](https://github.com/nekomeowww/talks)
(ISC). Polices : Nunito, Comfortaa, JetBrains Mono (SIL Open Font License). Icônes : Phosphor, par Iconify.

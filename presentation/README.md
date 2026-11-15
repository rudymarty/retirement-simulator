# Présentation : Retraites ? Le choix de la raison

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

L'exposé qui accompagne le simulateur : les deux systèmes, l'outil, les injustices chiffrées, la solution d'un système
mixte par générations, et des règles justes pour tous. 55 diapositives, environ 55 minutes (45 à 60 selon le rythme), avec le texte de l'orateur dans les notes de chaque diapositive et l'endroit de chaque clic.

Faite avec [Slidev](https://sli.dev) et l'habillage commun
[template-presentation](template-presentation/README.md) (version 1.1.0 : nombres à la française par
`deck.locale: fr-FR`). Le fichier à partager, [`standalone/retraites-le-choix-de-la-raison.html`](standalone/retraites-le-choix-de-la-raison.html)
(construit par `npm run export-html`, jamais dans git), contient toute la présentation : il s'ouvre d'un double clic,
sans serveur ni connexion.

## Les parties

| Partie | Diapositives | Halo | Contenu |
| --- | --- | --- | --- |
| Introduction | 1 à 6 | bleu | la question, le plan, la cigale et la fourmi, cotisants par retraité, poids des retraites |
| L'outil | 7 à 12 | bleu-vert | le simulateur, les données, les profils, les euros constants, un exemple, les limites |
| Les injustices | 13 à 26 | ambre | rendement par génération (les boomers), parents et enfants, démographie, niveau de vie, entre générations, régimes spéciaux, espérance de vie, statu quo (tout est cigale), coût de la justice, le hold-up social |
| La solution | 27 à 47 | vert | principe, tranches glissantes en courbe, droits respectés, épargne prêtée à l'État, qui paie les intérêts, effort partagé, dette des choix passés, gagnants nets, première pension, scénarios, robustesse, ce qui existe déjà, exemples étrangers, objections, garanties, calendrier, conditions |
| Des règles justes | 48 à 51 | violet | un seul régime, espérance de vie du métier (plafond de huit trimestres), maladie grave |
| Conclusion | 52 à 55 | bleu | ce qu'il faut retenir, vérifier soi-même, ce que nous demandons, questions |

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
l'Insee, profil « salaire médian », allègements de charges comptés, réglages par défaut du système mixte : proposition
en courbe, épargne prêtée à l'État à 3,4 %, intérêts payés chaque année, règle d'or, gel de 24 mois avec 20 % de
pensions épargnées et perte plafonnée à 4 %, +1,5 point pendant 25 ans), lui-même fondé sur les sources de
`../data/sources.json`.

| Diapositive | Chiffre | Source |
| --- | --- | --- |
| 2 | cotisation retraite de 28 % du salaire brut | taux 2026 du privé (Urssaf, Agirc-Arrco), onglet Système mixte |
| 5 | 4,0 cotisants par retraité en 1960, 1,7 en 2026 | COR, rapport annuel 2026 (ordres de grandeur) |
| 5 | 1,2 en 2070 | hypothèse « réaliste » du simulateur (`data/hypotheses/scenarios.json`) |
| 6 | 422 Md€, 14,1 % du PIB ; déficit 2,4 % du PIB en 2070 | COR, rapport annuel 2026 |
| 8 | 42 séries, 50 paramètres, 50 sources | `npm run build` du simulateur |
| 10 | +4,1 % par an depuis 1950 ; logement 18 % | Insee (IPC) ; Banque de France |
| 11 | +1,7 % ; +1,9 % ; 1,73 € (317 k€ → 548 k€) ; 2,52 € | indicateurs du simulateur et « Au même âge », né·e en 1977 |
| 14, 15 | +5,8 % (vers 1930), +2,8 % (1950), +1,8 % (1980), +1,9 % (2000) ; +1,3 % sans allègements | onglet Générations |
| 16 | 2,34 € (1949), 1,73 € (1977), 1,77 € (1995) | onglet Générations, cartes |
| 17 | 15,5 % / 26,2 % ; 2,6 / 4,3 années ; 2,7 / 1,9 ; 61 ans en 2008 / 64 ans en 2041 ; +3,2 % / +1,7 % | onglet Générations, « Au même âge, vous et vos aînés » |
| 18 | espérance de vie à 60 ans 15,4 / 18,4 ans (1950), 23,9 / 28,0 (2025) | Insee |
| 19 | 100,2 % en 2023 | COR, rapport annuel 2026 |
| 20 | +1,9 % (salaire médian, né en 1995), +2,4 % (cadre dirigeant, né en 1947) | onglet Système mixte, encadré « Un hold-up social » |
| 21 | 56,2 à 59,8 ans ; 63,5 ans | Drees, Les retraités et les retraites, édition 2025, fiche 15 |
| 21 | 3,2 Md€ de subvention pour 2,0 Md€ de cotisations | COR, fiche régime de la SNCF |
| 22 | 6,4 et 3,2 ans ; 13 ans | Insee Première n° 1584 (2016) et n° 1687 (2018) |
| 23 | 98 Md€ en 2070 | modèle du simulateur calé sur le COR (2,4 % du PIB) |
| 24 | 600 k€, 542 k€ ; +1,9 % / +1,9 % ; +2,8 % (1950) | onglet Système mixte, scénario « Statu quo » |
| 25 | 1,4 %, 4,4 %, 24,5 % du PIB par an | onglet Système mixte, « Ce que coûterait la justice » |
| 30 | 19, 29, 40, 49, 58, 63, 66 % | modèle du simulateur (`mixTransition`), proposition |
| 31 | 19 % / 30 % ; 71 / 117 Md€ ; gagnants nets dès 2052 / 2046 | onglet Système mixte, les deux découpages |
| 32 | 100 % ; 97 % ; −13 % sans emprunt | onglet Système mixte, description et « Ce qu'il faut retenir » |
| 33 | OAT 3,4 % (3,37 % en 2025), +1,6 % au-dessus des prix | oblig.fr ; inflation du scénario réaliste |
| 34 | 112 % < 168 % du PIB ; 63 Md€ | onglet Système mixte |
| 35 | 4,1 pt en 2052, 8,6 pt en 2080 dont 2,1 statu quo ; +29 % net, +44 % brut, +10 % à taux = croissance | onglet Système mixte, « Qui paie les intérêts », encadré État |
| 36 | 24 mois, −3,5 %, 52 €/mois, 111 Md€ ; +1,5 point, 38 €/mois, 359 Md€ ; 22 % | onglet Système mixte, « Un effort partagé » ; brut médian 2 527 € |
| 37 | 71 Md€ (2030), 274 Md€ (2052) | onglet Système mixte, « Ce qu'il faut retenir » |
| 38, 39 | −3 % ; +29 % ; 2 365 € / 1 933 € (+22 %) | onglet Système mixte, graphiques |
| 40 | tableau des scénarios | onglet Système mixte, « Comparer les scénarios » |
| 41 | tableau de robustesse | onglet Système mixte, « Robustesse » |
| 42 | RAFP 2005 ; 85,6 Md€ ; FRR 1999 | ERAFP ; Agirc-Arrco, communiqué du 27 mars 2025 ; LFSS 1999 et réforme de 2010 |
| 43 | Suisse 1985 (réforme rejetée en 2024) ; Suède 1999, 2,5 points sur 18,5 % | onglet Système mixte, « Conditions et limites » |
| 49, 50, 51 | 164 à 180 trimestres ; 62 ans, 55 ans, 50 % | onglet Propositions (Insee, Service Public, Code du travail numérique) |

## Crédits

Habillage et mouvement : template-presentation, adapté de [nekomeowww/talks](https://github.com/nekomeowww/talks)
(ISC). Polices : Nunito, Comfortaa, JetBrains Mono (SIL Open Font License). Icônes : Phosphor, par Iconify.

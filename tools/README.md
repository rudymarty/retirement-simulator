# Outils

Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).

Scripts pour construire, mettre à jour et vérifier le simulateur. Tous se lancent depuis la racine du dépôt.
Aucune dépendance à installer : Node 18 ou plus, Python 3, `curl`, et Chromium pour les vérifications visuelles
(celui de Playwright est trouvé automatiquement ; sinon `CHROME=/chemin/vers/chrome`).

## Construire

| Script | Commande | Rôle |
|---|---|---|
| `build.mjs` | `npm run build` | Écrit `dist/simulateur-retraite.html`, le fichier unique à partager, et dans `build/` les données lues par `index.html` (`donnees.js`) et la version publiée sur claude.ai (`artefact.html`). |
| `load-data.cjs` | (utilisé par les autres) | Lit `data/` (CSV et JSON) et reconstruit l'objet de données du moteur. |

## Mettre à jour les données

| Script | Commande | Rôle |
|---|---|---|
| `fetch-officiel.mjs` | `npm run fetch-data` | Télécharge les séries officielles (Insee, Eurostat, Banque des règlements internationaux) et réécrit leurs CSV dans `data/officiel/`. Les valeurs annoncées mais pas encore publiées se déclarent dans `data/annonces.json`. |
| `insee-descendance-finale.py` | `python3 tools/insee-descendance-finale.py` | Régénère `data/officiel/descendance-finale.csv` depuis l'Insee Focus n° 239. |
| `insee-series.py` | `python3 tools/insee-series.py …` | Explore la base de l'Insee : lister les jeux de données, chercher une série par mots du titre, télécharger une série complète. Sert à trouver l'identifiant (« idbank ») d'une nouvelle série. |

## Vérifier

| Script | Commande | Rôle |
|---|---|---|
| — | `npm test` | Cohérence des données et tests du moteur de calcul. |
| `verifier-pages.sh` | `npm run check` | Ouvre les 10 onglets avec les 3 indices d'euros constants et signale toute erreur JavaScript. |
| `verifier-liens.sh` | `npm run links` | Teste chaque lien de `data/sources.json` (403 ou 000 : souvent un site qui refuse les robots). |
| `verifier-export.sh` | `bash tools/verifier-export.sh` | Simule l'export CSV de l'onglet Tableau et affiche le fichier produit. |
| `verifier-debordement.sh` | `bash tools/verifier-debordement.sh 500 cycle` | Cherche ce qui dépasse à droite de l'écran à une largeur donnée. |
| `verifier-graphiques.mjs` | `npm run charts` | Ouvre chaque onglet à neuf tailles d'écran (1920×1080 à 1000×900, ou celles données : `node tools/verifier-graphiques.mjs 1280x800`) et vérifie que chaque graphique reste dans sa carte et que son dessin a la taille de sa zone. Pilote Chrome en temps réel par son protocole de débogage (Node 22, sans dépendance) : avec `--virtual-time-budget`, les ResizeObserver ne se déclenchent pas comme dans un navigateur. |
| `captures.sh` | `bash tools/captures.sh` | Captures d'écran de tous les onglets, à plusieurs largeurs et en thème sombre, dans `captures/` (non versionné). |
| `chrome.sh` | (utilisé par les autres) | Trouve Chromium (celui de Playwright, complet ou « headless shell » installé par `npm run export-browser` dans `presentation/`, sinon celui du système) et fixe les options communes. Sans interface, Chrome ne descend pas sous ~485 px de large. |

La palette des graphiques a été validée pour les daltonismes avec le validateur du skill *dataviz* de Claude Code
(contrastes et écarts de couleur en thèmes clair et sombre) ; les couleurs sont dans `src/style.css`.

## Historique

`data/` a été créé une fois, par conversion de l'ancien `src/data.js` (voir `git show 50f1bfe:src/data.js`) ;
les séries officielles ont ensuite été remplacées par les téléchargements de `fetch-officiel.mjs`. Les retouches
ponctuelles du code faites pendant le développement sont dans l'historique git, pas dans des scripts.

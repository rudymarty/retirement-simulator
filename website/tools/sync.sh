#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Copie dans le site ce que le reste du dépôt fabrique.
#
#   bash website/tools/sync.sh            le simulateur et la présentation construits, dans site/docs/ (hors de git)
#   bash website/tools/sync.sh --images   et aussi les captures du simulateur, en WebP, dans site/assets/img/screens/
#
# Le simulateur : `npm run build` à la racine du dépôt (dist/simulateur-retraite.html) ; la présentation :
# `npm ci && npm run export-html` dans presentation/ (standalone/*.html). Les captures viennent de la présentation
# (presentation/public/screens, faites par presentation/tools/captures.sh) ; il faut ImageMagick avec WebP.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=..
SIM="$ROOT/dist/simulateur-retraite.html"
DECK="$ROOT/presentation/standalone/retraites-le-choix-de-la-raison.html"
[ -f "$SIM" ] || { echo "manque $SIM : npm run build à la racine du dépôt" >&2; exit 1; }
[ -f "$DECK" ] || { echo "manque $DECK : npm ci && npm run export-html dans presentation/" >&2; exit 1; }
rm -rf site/docs && mkdir -p site/docs/presentation
cp "$SIM" site/docs/simulateur-retraite.html
cp "$DECK" site/docs/presentation/retraites-le-choix-de-la-raison.html
if [ "${1:-}" = "--images" ]; then
  OUT=site/assets/img/screens; mkdir -p "$OUT"
  for shot in site site-mix gen-chart mix-gen mix-fin mix-new cycle-80; do
    convert "$ROOT/presentation/public/screens/$shot.png" -resize "1440x>" -quality 82 -define webp:method=6 "$OUT/$shot.webp"
  done
  echo "captures : $(ls "$OUT" | wc -l) images WebP"
fi
echo "copiés dans site/docs/ : le simulateur et la présentation"

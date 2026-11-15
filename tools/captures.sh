#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Captures d'écran de chaque onglet, à plusieurs largeurs, en thème clair et sombre.
# Usage : bash tools/captures.sh [dossier de sortie]      (défaut : captures/ , ignoré par git)
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/chrome.sh
OUT="${1:-captures}"; mkdir -p "$OUT"
F="file://$PWD/dist/simulateur-retraite.html"
for t in cycle rend gen ctx cost demo mix regles prof table meth; do
  timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --window-size=1440,1700 --virtual-time-budget=6000 --screenshot="$OUT/$t-1440.png" "$F#$t" 2>/dev/null
done
for w in 1000 820 500; do
  timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --window-size=$w,3000 --virtual-time-budget=6000 --screenshot="$OUT/cycle-$w.png" "$F#cycle" 2>/dev/null
done
timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --force-dark-mode --blink-settings=preferredColorScheme=0 --window-size=1440,1700 --virtual-time-budget=6000 --screenshot="$OUT/demo-sombre.png" "$F#demo" 2>/dev/null
echo "Captures dans $OUT/"

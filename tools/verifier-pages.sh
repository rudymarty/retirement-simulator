#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Ouvre chaque onglet de la page (index.html et le fichier unique de dist/) dans Chromium sans interface,
# pour chacun des trois indices d'euros constants, et signale toute erreur JavaScript.
# Usage : npm run check     (lance d'abord npm run build)
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/chrome.sh
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
TABS="cycle rend gen ctx cost demo mix regles prof table meth"
fail=0
for f in index.html dist/simulateur-retraite.html; do
  [ -f "$f" ] || { echo "manquant : $f (lancez npm run build)"; exit 1; }
  for d in ipc logement salaire; do
    page="$TMP/page-$d.html"
    if [ "$f" = index.html ]; then page="$PWD/index.html"; [ "$d" = ipc ] || continue
    else { cat "$f"; echo "<script>setTimeout(()=>document.querySelector('#seg-defl [data-d=\"$d\"]').click(),500)</script>"; } > "$page"; fi
    for t in $TABS; do
      timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --window-size=1300,900 --enable-logging=stderr --v=0 --virtual-time-budget=6000 --dump-dom "file://$page#$t" >/dev/null 2>"$TMP/err.txt" || true
      e=$(grep -E "Uncaught|CONSOLE.*rror" "$TMP/err.txt" | head -1 || true)
      if [ -n "$e" ]; then echo "ERREUR $f [$d] #$t : $e"; fail=1; fi
    done
  done
done
[ $fail = 0 ] && echo "Aucune erreur : $(echo $TABS | wc -w) onglets × 3 indices." || exit 1

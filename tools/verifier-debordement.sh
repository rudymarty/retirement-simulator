#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Cherche les éléments qui dépassent à droite de l'écran (page qui défile de côté) à une largeur donnée.
# Usage : bash tools/verifier-debordement.sh [largeur] [onglet]      (défaut : 500 cycle)
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/chrome.sh
W="${1:-500}"; TAB="${2:-cycle}"; TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
{ cat dist/simulateur-retraite.html; cat <<'JS'
<script>
setTimeout(() => {
  const vw = document.documentElement.clientWidth, out = [];
  for (const e of document.querySelectorAll('body *')) {
    const r = e.getBoundingClientRect(), p = e.parentElement;
    if (r.width > 0 && r.right > vw + 1 && !e.closest('.tabs,.tblwrap') && p && p.getBoundingClientRect().right <= vw + 1)
      out.push(e.tagName.toLowerCase() + '.' + (e.className.baseVal ?? e.className) + '#' + e.id + ' (' + Math.round(r.right) + ' px)');
  }
  document.body.setAttribute('data-debordement', 'largeur ' + vw + ' px : ' + (out.length ? out.slice(0, 15).join(' ; ') : 'aucun débordement'));
}, 2500);
</script>
JS
} > "$TMP/p.html"
timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --window-size="$W",900 --virtual-time-budget=6000 --dump-dom "file://$TMP/p.html#$TAB" 2>/dev/null | grep -o 'data-debordement="[^"]*"' | sed 's/^data-debordement="//; s/"$//'

#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Simule un clic sur « Télécharger en CSV » (onglet Tableau) et affiche le début et la fin du fichier produit.
# Usage : bash tools/verifier-export.sh
set -euo pipefail
cd "$(dirname "$0")/.."
source tools/chrome.sh
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
{ cat dist/simulateur-retraite.html; cat <<'JS'
<script>
setTimeout(() => {
  const orig = URL.createObjectURL;
  URL.createObjectURL = b => { b.text().then(t => { const lines = t.split('\r\n'); const pre = document.createElement('pre'); pre.id = 'csv';
    pre.textContent = lines.slice(0, 4).join('\n') + '\n…\n' + lines.slice(-3).join('\n') + '\n(' + (lines.length - 2) + ' lignes de données)'; document.body.appendChild(pre); }); return orig.call(URL, b); };
  HTMLAnchorElement.prototype.click = function () { document.body.setAttribute('data-fichier', this.download); };
  document.getElementById('tab-table').click();
  document.getElementById('btn-export').click();
}, 2000);
</script>
JS
} > "$TMP/p.html"
timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --window-size=1200,900 --virtual-time-budget=6000 --dump-dom "file://$TMP/p.html" 2>/dev/null \
  | python3 -c 'import sys,re,html; s=sys.stdin.read(); m=re.search(r"<pre id=\"csv\">(.*?)</pre>", s, re.S); f=re.search(r"data-fichier=\"([^\"]*)\"", s); print("Fichier :", f.group(1) if f else "aucun"); print(html.unescape(m.group(1)) if m else "Pas de CSV produit")'

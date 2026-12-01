#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Captures d'écran du simulateur, en thème sombre, pour les diapositives : public/screens/*.png.
# Usage (depuis presentation/) : bash tools/captures.sh      (construit d'abord la page : npm run build à la racine)
# Chaque capture : un onglet ouvert à une taille de fenêtre donnée ; soit la fenêtre entière, soit une carte découpée
# d'après sa position dans la page (sélecteur CSS), au double de la résolution. Les fenêtres hautes montrent toute la page
# sans défilement.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$(cd .. && pwd)"
source "$ROOT/tools/chrome.sh"
(cd "$ROOT" && npm run build >/dev/null)
PAGE="$ROOT/dist/simulateur-retraite.html"
OUT=public/screens; TMP="$(mktemp -d)"; mkdir -p "$OUT"
trap 'rm -rf "$TMP"' EXIT

# shoot <nom> <onglet> <largeur> <hauteur> [sélecteur] [script avant la capture]
shoot() {
  local name=$1 tab=$2 w=$3 h=$4 sel=${5:-} pre=${6:-}
  { cat "$PAGE"; cat <<JS
<script>
setTimeout(() => { ${pre}
  setTimeout(() => {
    const s = '${sel}', e = s && document.querySelector(s);
    if (e) { const r = e.getBoundingClientRect(); console.log('RECT ' + JSON.stringify([r.left, r.top, r.width, r.height])); }
    else console.log('RECT null');
  }, 400);
}, 2500);
</script>
JS
  } > "$TMP/page.html"
  local rect
  rect=$(timeout 60 "$CHROME" "${CHROME_OPTS[@]}" --force-dark-mode --blink-settings=preferredColorScheme=0 --force-device-scale-factor=2 \
    --window-size=$w,$h --virtual-time-budget=9000 --enable-logging=stderr --v=0 --screenshot="$TMP/shot.png" "file://$TMP/page.html#$tab" 2>&1 \
    | grep -o 'RECT [^"]*' | head -1 | cut -c6-)
  python3 - "$TMP/shot.png" "$OUT/$name.png" "$rect" <<'PY'
import sys, json
from PIL import Image
src, dst, rect = sys.argv[1], sys.argv[2], json.loads(sys.argv[3] or 'null')
im = Image.open(src)
if rect:
    x, y, w, h = [round(v * 2) for v in rect]
    im = im.crop((max(0, x), max(0, y), min(im.width, x + w), min(im.height, y + h)))
im.save(dst, optimize=True)
print(dst, im.size)
PY
}

shoot site        cycle  1440 900
shoot site-mix    mix    1440 900
# le graphique du cycle de vie, salaire médian à 15 ans de la retraite, décès à 80 ans, sans réversion (diapositives 13 et 14)
shoot cycle-80    cycle  1440 1250 '#shot-cycle' "const d = document.getElementById('in-death'); d.value = 80; d.dispatchEvent(new Event('input')); const c = document.getElementById('in-couple'); c.checked = false; c.dispatchEvent(new Event('change')); document.getElementById('plot-flows').closest('.card').id = 'shot-cycle'"
shoot gen-chart   gen    1440 5000 '#shot-gen1' "document.getElementById('plot-gen1').closest('.card').id='shot-gen1'"
shoot mix-new     mix    1440 5000 '#shot-new' "document.getElementById('plot-mix-new').closest('.card').id='shot-new'"
shoot mix-gen     mix    1440 5000 '#shot-gen' "document.getElementById('plot-mix-gen').closest('.card').id='shot-gen'"
shoot mix-fin     mix    1440 5000 '#shot-fin' "document.getElementById('plot-mix-fin').closest('.card').id='shot-fin'"
shoot demo        demo   1440 5000 '#shot-demo' "document.getElementById('plot-pyr') ? document.getElementById('plot-pyr').closest('.card').id='shot-demo' : 0"

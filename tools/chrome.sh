#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Trouve un Chromium ou Chrome pour les vérifications sans interface (variable CHROME pour forcer un chemin) : celui de
# Playwright, complet ou « headless shell » (npm run export-browser dans presentation/), sinon celui du système.
# Usage : source tools/chrome.sh ; "$CHROME" --headless=new ...
if [ -z "${CHROME:-}" ]; then
  for c in "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome \
      "$HOME"/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell chromium chromium-browser google-chrome google-chrome-stable; do
    if command -v "$c" >/dev/null 2>&1 || [ -x "$c" ]; then CHROME="$c"; break; fi
  done
fi
[ -n "${CHROME:-}" ] || { echo "Chromium introuvable : définissez CHROME=/chemin/vers/chrome" >&2; exit 1; }
export CHROME
# Options communes. Attention : sans interface, Chrome ne descend pas sous ~485 px de large ;
# une capture plus étroite est simplement rognée.
CHROME_OPTS=(--headless=new --no-sandbox --disable-gpu --hide-scrollbars)

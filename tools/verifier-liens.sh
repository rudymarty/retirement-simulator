#!/usr/bin/env bash
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
# Vérifie que chaque lien de data/sources.json répond. Certains sites refusent les robots (403, ou 000 = délai
# dépassé) alors que la page existe : les ouvrir à la main avant de conclure.
# Usage : npm run links
set -uo pipefail
cd "$(dirname "$0")/.."
python3 -c 'import json; [print(k, v["url"]) for k, v in json.load(open("data/sources.json")).items() if v.get("url")]' |
while read -r id url; do
  code=$(curl -s -o /dev/null -m 25 -L -A "Mozilla/5.0 (X11; Linux x86_64)" -w "%{http_code}" "$url")
  printf '%s  %s\n' "$code" "$id"
done

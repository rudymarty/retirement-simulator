#!/usr/bin/env python3
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
"""Explorer la Banque de données macroéconomiques (BDM) de l'Insee, sans clé d'accès.

  python3 tools/insee-series.py flux [mot]               liste les jeux de données (« dataflows »)
  python3 tools/insee-series.py chercher FLUX "mot&mot"   séries d'un jeu dont le titre contient tous les mots
  python3 tools/insee-series.py serie IDBANK [IDBANK…]    valeurs complètes d'une ou plusieurs séries (CSV)

Exemples :
  python3 tools/insee-series.py chercher SMIC-COTISATIONS "vieillesse"
  python3 tools/insee-series.py chercher IPC-2025/A..SO...INDICE....BRUT..FALSE "ensemble des ménages&- france -&énergie"
  python3 tools/insee-series.py serie 000822484
Quand un jeu est trop volumineux, l'Insee propose des filtres (clé après le « / ») : le script les affiche.
"""
import re
import sys
import urllib.request

API = 'https://api.insee.fr/series/BDM/V1'

def get(path):
    req = urllib.request.Request(API + path, headers={'User-Agent': 'simulateur-retraite (outil)'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read().decode('utf-8')

def series_blocks(xml):
    for m in re.finditer(r'<Series ([^>]*)>(.*?)</Series>', xml, re.S):
        attrs = dict(re.findall(r'(\w+)="([^"]*)"', m.group(1)))
        obs = sorted(re.findall(r'TIME_PERIOD="([^"]+)" OBS_VALUE="([^"]*)"', m.group(2)))
        yield attrs, obs

def main(argv):
    if len(argv) < 2 or argv[1] not in ('flux', 'chercher', 'serie'):
        print(__doc__); return 1
    if argv[1] == 'flux':
        mot = (argv[2] if len(argv) > 2 else '').lower()
        xml = get('/dataflow')
        for m in re.finditer(r'<str:Dataflow[^>]*id="([^"]+)".*?<com:Name xml:lang="fr">([^<]*)<', xml, re.S):
            if mot in (m.group(1) + m.group(2)).lower():
                print(m.group(1), '|', m.group(2))
    elif argv[1] == 'chercher':
        flux, mots = argv[2], [w.lower() for w in (argv[3] if len(argv) > 3 else '').split('&') if w]
        try:
            xml = get('/data/' + flux + '?lastNObservations=1')
        except Exception as e:
            print('Erreur :', e); return 1
        if 'trop volumineuse' in xml:
            print('Jeu trop volumineux. Filtres proposés par l’Insee :')
            for t in re.findall(r'(/data/[^<]+)', xml): print('  ', t)
            return 1
        for attrs, obs in series_blocks(xml):
            titre = attrs.get('TITLE_FR', '')
            if all(w in titre.lower() for w in mots):
                print(attrs.get('IDBANK'), attrs.get('FREQ'), '|', titre, '|', obs[-1] if obs else '')
    else:
        xml = get('/data/SERIES_BDM/' + '+'.join(argv[2:]))
        print('idbank,periode,valeur')
        for attrs, obs in series_blocks(xml):
            print('#', attrs.get('IDBANK'), attrs.get('TITLE_FR', ''))
            for p, v in obs: print(f"{attrs.get('IDBANK')},{p},{v}")
    return 0

if __name__ == '__main__':
    sys.exit(main(sys.argv))

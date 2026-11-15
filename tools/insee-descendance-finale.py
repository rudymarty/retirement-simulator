#!/usr/bin/env python3
# Fait par Rudy Marty, PhD, et Claude Opus 5.5 / Fable 5.1 (2026).
"""Régénère data/officiel/descendance-finale.csv à partir de l'Insee Focus n° 239 (tableaux de la page web).

  python3 tools/insee-descendance-finale.py

Tableau 1 : descendance finale observée des générations 1885 à 1969 (femmes, à 50 ans).
Tableau 5 : estimation de l'Insee pour les générations suivantes (jusqu'en 1985), marquée « estimé ».
"""
import html
import os
import re
import urllib.request

URL = 'https://www.insee.fr/fr/statistiques/5391774'
OUT = os.path.join(os.path.dirname(__file__), '..', 'data', 'officiel', 'descendance-finale.csv')

def tables(page):
    for t in re.findall(r'<table.*?</table>', page, re.S):
        rows = []
        for r in re.findall(r'<tr.*?</tr>', t, re.S):
            rows.append([html.unescape(re.sub(r'<[^>]+>', '', c)).strip() for c in re.findall(r'<t[hd][^>]*>(.*?)</t[hd]>', r, re.S)])
        yield rows

def main():
    req = urllib.request.Request(URL, headers={'User-Agent': 'Mozilla/5.0 (simulateur-retraite)'})
    page = urllib.request.urlopen(req, timeout=60).read().decode('utf-8')
    tabs = list(tables(page))
    vals = {}
    for r in tabs[0][1:]:
        if r[1]: vals[int(r[0])] = (float(r[1].replace(',', '.')) / 100, 'officiel')
    for r in tabs[4][1:]:
        g = int(r[0])
        if g not in vals and r[1]: vals[g] = (float(r[1].replace(',', '.')) / 100, 'estimé')
    head = """# titre: Nombre moyen d’enfants par femme selon l’année de naissance de la mère (descendance finale)
# unite: enfants par femme
# statut: officiel
# source: insee-descendance-finale
# consulte: {date}
# note: Enfants nés en France, comptés à 50 ans. Générations 1970 à 1985 : estimation de l’Insee, ces femmes n’avaient pas encore 50 ans en 2019. Il faut environ 2,05 enfants par femme pour qu’une génération en remplace une autre.
generation,enfants_par_femme,statut
"""
    import datetime
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(head.format(date=datetime.date.today().isoformat()) + ''.join(f'{g},{v:.3f},{s}\n' for g, (v, s) in sorted(vals.items())))
    print(f'{OUT} : {len(vals)} générations ({min(vals)}–{max(vals)})')

if __name__ == '__main__':
    main()

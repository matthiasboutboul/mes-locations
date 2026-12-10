# Construit js/loyers-communes.js à partir des 4 fichiers de la carte des loyers (ANIL), publiés chaque décembre
# sur data.gouv.fr (« Carte des loyers – Indicateurs de loyers d'annonce par commune ») :
# pred-app-mef-dhup.csv, pred-app12-mef-dhup.csv, pred-app3-mef-dhup.csv, pred-mai-mef-dhup.csv.
# Usage : python3 outils/carte-des-loyers.py DOSSIER_DES_CSV js/loyers-communes.js
# Pour un nouveau millésime : changer 'millesime', 'trimestre' et, si le guide d'utilisation les change, les surfaces de 'ref'.
import csv, json, sys
F = [('app','pred-app-mef-dhup.csv'),('app12','pred-app12-mef-dhup.csv'),('app3','pred-app3-mef-dhup.csv'),('mai','pred-mai-mef-dhup.csv')]
num = lambda s: float(s.replace(',', '.'))
tables, idx, com = {}, {}, {}
for k, f in F:
    with open(sys.argv[1].rstrip('/') + '/' + f, encoding='cp1252', newline='') as h: R = list(csv.DictReader(h, delimiter=';'))
    tab, pos = [], {}
    for r in R:
        t = (round(num(r['loypredm2']), 2), round(num(r['lwr.IPm2']), 2), round(num(r['upr.IPm2']), 2), round(num(r['R2_adj']), 2))
        if t not in pos: pos[t] = len(tab); tab.append(list(t))
        c = com.setdefault(r['INSEE_C'], {'n': r['LIBGEO'], 'd': r['DEP']})
        assert c['n'] == r['LIBGEO']
        c[k] = (pos[t], int(r['nbobs_com']))
    tables[k] = tab
lines = []
for code in sorted(com):
    c = com[code]; assert all(k in c for k, _ in F), code
    assert '|' not in c['n'] and '\n' not in c['n']
    lines.append('|'.join([code, c['n'], c['d']] + [str(c[k][0]) for k, _ in F] + [str(c[k][1]) for k, _ in F]))
out = {'millesime': '2025', 'trimestre': '3e trimestre 2025',
       'source': 'Estimations ANIL, à partir des données du Groupe SeLoger et de leboncoin',
       'ref': {'app': 52, 'app12': 37, 'app3': 72, 'mai': 92},
       'types': [k for k, _ in F], 'tables': tables}
js = ('/* Carte des loyers, millésime 2025 : loyers d\'annonce charges comprises, logements non meublés, en €/m².\n'
      '   Source : Estimations ANIL, à partir des données du Groupe SeLoger et de leboncoin.\n'
      '   Données publiées sur data.gouv.fr (« Carte des loyers – Indicateurs de loyers d\'annonce par commune en 2025 »).\n'
      '   Une ligne par commune : code INSEE | nom | département | n° de ligne dans chaque table (app, app12, app3, mai)\n'
      '   | nombre d\'annonces dans la commune pour chaque type. Table : [indicateur, borne basse, borne haute, R² ajusté]. */\n'
      'window.LOYERS_COMMUNES = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':'))[:-1] +
      ',"communes":' + json.dumps('\n'.join(lines), ensure_ascii=False) + '};\n')
open(sys.argv[2], 'w', encoding='utf-8').write(js)
print(len(com), 'communes', {k: len(v) for k, v in tables.items()}, 'taille', len(js.encode()) // 1024, 'Ko')

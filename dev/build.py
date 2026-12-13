#!/usr/bin/env python3
"""Fabrique index.html (à la racine du dépôt) à partir de dev/template.html.

Usage : python3 dev/build.py <révision>
Le modèle contient trois images d'exemple à insérer (__IMG_nom__, en base64), le numéro de révision (__REV__)
et, sur l'accueil, la date et l'heure de fabrication (__DATE__, heure de Paris), pour voir d'un coup d'œil si la
page affichée est la dernière.
"""
import base64, os, sys, datetime
try:
    from zoneinfo import ZoneInfo
    now = datetime.datetime.now(ZoneInfo('Europe/Paris'))
except Exception:
    now = datetime.datetime.now()
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
t = open(os.path.join(here, 'template.html'), encoding='utf-8').read()
for n in ['manekineko', 'sunset', 'damier']:
    data = base64.b64encode(open(os.path.join(here, 'images', n + '.jpg'), 'rb').read()).decode()
    t = t.replace('__IMG_%s__' % n, data)
assert '__REV__' in t
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, 'index.html')
t = t.replace('__DATE__', now.strftime('%Y-%m-%d %H:%M'))
open(out, 'w', encoding='utf-8').write(t.replace('__REV__', sys.argv[1] if len(sys.argv) > 1 else 'dev'))

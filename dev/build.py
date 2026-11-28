#!/usr/bin/env python3
"""Fabrique index.html (à la racine du dépôt) à partir de dev/template.html.

Usage : python3 dev/build.py <révision>
Le modèle contient trois images d'exemple à insérer (__IMG_nom__, en base64) et le numéro de révision (__REV__).
"""
import base64, os, sys
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
t = open(os.path.join(here, 'template.html'), encoding='utf-8').read()
for n in ['manekineko', 'sunset', 'damier']:
    data = base64.b64encode(open(os.path.join(here, 'images', n + '.jpg'), 'rb').read()).decode()
    t = t.replace('__IMG_%s__' % n, data)
assert '__REV__' in t
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, 'index.html')
open(out, 'w', encoding='utf-8').write(t.replace('__REV__', sys.argv[1] if len(sys.argv) > 1 else 'dev'))

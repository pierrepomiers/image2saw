# Vérifie que l'aide [ ? ] (en français et en anglais) et le README parlent bien des réglages présents dans la page.
import re,sys,json,os
here=os.path.dirname(os.path.abspath(__file__)); root=os.path.dirname(here)
t=open(os.path.join(here,'template.html'),encoding='utf-8').read(); readme=open(os.path.join(root,'README.md'),encoding='utf-8').read().lower()
def block(lang):
    m=re.search(r'<div data-doc="%s".*?\n  </div>'%lang,t,re.S).group(0)
    return re.sub(r'<[^>]+>',' ',m).replace('&lt;','<').replace('&gt;','>').lower()
fr,en=block('fr'),block('en')
EN=dict(re.findall(r'^  ("(?:[^"\\]|\\.)*"): ("(?:[^"\\]|\\.)*"),?$',re.search(r'const EN = \{(.*?)\n\};',t,re.S).group(1),re.M))
EN={json.loads(k):json.loads(v) for k,v in EN.items()}
sl=re.search(r'const SLIDERS = \{(.*?)\n\};',t,re.S).group(1)
labels=[m.group(1) for m in re.finditer(r'\{ label: "([^"]+)"[^}]*\}',sl) if 'fx: true' not in m.group(0)]
segs=re.search(r'const SEGS = \{(.*?)\n\};',t,re.S).group(1)
paths=re.findall(r'"([^"]+)"\]',re.search(r'path:\s*\[(.*?)\]\],',segs).group(1)+']')
paths=[x.replace('\\\\','\\') for x in paths]   # un nom de parcours peut contenir « \ », doublé dans le code
rows=[r for r in re.findall(r'<div class="row wide"[^>]*><span>([^<]+)</span>',t)]
buttons=[b for b in re.findall(r'class="(?:filebtn )?cmd"[^>]*>([^<]+)<',t) if b!='?']
terms=sorted(set(labels+paths+rows+buttons+['égaliseur']))
bad=[]
for w in terms:
    if w.lower() not in fr: bad.append((w,'aide en français'))
    if w.lower() not in readme: bad.append((w,'README'))
    e=EN.get(w,w)
    if e.lower() not in en: bad.append((e,'aide en anglais'))
gone=[w for w in ['sommet','découverte','dynamique'] if w in fr or w in readme]
print('réglages vérifiés :',', '.join(terms))
if bad or gone:
    for w,where in bad: print('MANQUE',repr(w),'dans',where)
    for w in gone: print('À RETIRER',repr(w))
    sys.exit(1)
print('aide (fr, en) et README à jour')

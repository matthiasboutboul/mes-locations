#!/usr/bin/env python3
"""Fabrique « Mes-locations.html » : tout l'outil dans un seul fichier, qui s'ouvre d'un double-clic, sans Internet.

Le fichier contient la page, le lecteur de bail, la carte des loyers et les bibliothèques de lecture des PDF
(pdf.js) et des scans (tesseract.js, en français). Ces textes sont rangés dans des balises
<script type="text/plain"> et ne sont exécutés qu'au moment où l'outil en a besoin.

Lancer depuis la racine du dépôt :  python3 outils/fichier-unique.py [fichier de sortie]
"""
import base64, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'Mes-locations.html')


def lire(chemin):
    with open(os.path.join(ROOT, chemin), encoding='utf-8') as f:
        return f.read()


def b64(chemin):
    with open(os.path.join(ROOT, chemin), 'rb') as f:
        return base64.b64encode(f.read()).decode('ascii')


def remplacer(s, avant, apres):
    assert s.count(avant) == 1, 'introuvable ou en double : ' + avant[:80]
    return s.replace(avant, apres)


def module_vers_script(code, nom_global):
    """Module ES de pdf.js -> script classique, enfermé dans une fonction (pas de collision de noms)."""
    code = code.replace('import.meta.url', 'self.location.href')
    m = re.search(r'export\s*\{([^}]*)\};?\s*$', code)
    assert m, 'export final introuvable'
    paires = []
    for item in m.group(1).split(','):
        item = item.strip()
        if not item:
            continue
        a = re.match(r'^(\S+)\s+as\s+(\S+)$', item)
        paires.append(f'{a.group(2)}:{a.group(1)}' if a else f'{item}:{item}')
    fin = f'self.{nom_global}={{{",".join(paires)}}};' if nom_global else ''
    return '(function(){"use strict";\n' + code[:m.start()] + '\n' + fin + '})();'


# ---- Textes à ranger dans la page ----
emb = {}
emb['js-lecture-bail-js'] = lire('js/lecture-bail.js')
emb['js-loyers-communes-js'] = lire('js/loyers-communes.js')

# pdf.js : la bibliothèque, et son « worker » (lecture du PDF en arrière-plan)
emb['pdfjs'] = module_vers_script(lire('vendor/pdfjs/pdf.min.js'), 'pdfjsLib')
emb['pdfjs-worker'] = module_vers_script(lire('vendor/pdfjs/pdf.worker.min.js'), None)
# Images JPEG 2000 et JBIG2 des scans : petits modules wasm, servis depuis la page.
wasm = {n: b64('vendor/pdfjs/wasm/' + n) for n in ('openjpeg.wasm', 'jbig2.wasm', 'qcms_bg.wasm')}
emb['pdfjs-wasm'] = 'self.ATLAS_WASM=' + repr(wasm).replace("'", '"') + ';'

# tesseract.js : la bibliothèque, puis un worker complet (données du français + moteur + worker)
emb['tess'] = lire('vendor/tesseract/tesseract.min.js')
emb['tess-worker'] = (
    'self.ATLAS_FRA="' + lire('vendor/tesseract/lang/fra.traineddata.gz.b64.txt').replace('\n', '').strip() + '";\n'
    + '(function(){var rf=self.fetch.bind(self);self.fetch=function(u,i){var s=String((u&&u.url)||u);'
    + 'if(/\\.traineddata(\\.gz)?$/.test(s)){var b=atob(self.ATLAS_FRA),a=new Uint8Array(b.length);'
    + 'for(var k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return Promise.resolve(new Response(a,{status:200}));}return rf(u,i);};})();\n'
    + lire('vendor/tesseract/core/tesseract-core-lstm.wasm.js') + '\n'
    + lire('vendor/tesseract/worker.min.js'))

for k, v in emb.items():
    assert '</script' not in v.lower() and '<!--' not in v, 'texte non rangeable dans la page : ' + k

# ---- Lecture des PDF : mêmes fonctions, bibliothèques prises dans la page ----
pdf = lire('js/bail-pdf.js')
pdf = remplacer(pdf, "  const abs = p => new URL(p, document.baseURI).href;",
"""  const abs = p => new URL(p, document.baseURI).href;
  // Version en un seul fichier : les bibliothèques sont rangées dans la page.
  const EMB = id => document.getElementById('emb-' + id).textContent;
  const runJs = txt => { const s = document.createElement('script'); s.textContent = txt; document.head.appendChild(s); };
  const blobUrl = txt => URL.createObjectURL(new Blob([txt], { type: 'text/javascript' }));
  const WASM_URL = 'https://atlas-local.invalid/wasm/';
  const wasmBytes = n => { const b = atob(window.ATLAS_WASM[n]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
  const fetchWasm = (u, init, rf) => { const s = String((u && u.url) || u); if (s.startsWith(WASM_URL)) { const n = s.slice(WASM_URL.length); return Promise.resolve(self.ATLAS_WASM[n] ? new Response(wasmBytes(n), { status: 200, headers: { 'Content-Type': 'application/wasm' } }) : new Response('', { status: 404 })); } return rf(u, init); };""")
pdf = remplacer(pdf, """  const loadPdfjs = () => pdfjsP || (pdfjsP = import(abs('vendor/pdfjs/pdf.min.js')).then(m => {
    m.GlobalWorkerOptions.workerSrc = abs('vendor/pdfjs/pdf.worker.min.js');
    return m;
  }).catch(e => { pdfjsP = null; throw e; }));""",
"""  const loadPdfjs = () => pdfjsP || (pdfjsP = Promise.resolve().then(() => {
    runJs(EMB('pdfjs-wasm'));
    const rf = window.fetch.bind(window); window.fetch = (u, i) => fetchWasm(u, i, rf);
    runJs(EMB('pdfjs'));
    const m = window.pdfjsLib; if (!m) throw new Error('pdf.js absent');
    try {
      const pre = EMB('pdfjs-wasm') + '(function(){var W="' + WASM_URL + '",rf=self.fetch.bind(self);self.fetch=function(u,i){var s=String((u&&u.url)||u);if(s.indexOf(W)===0){var n=s.slice(W.length),d=self.ATLAS_WASM[n];if(!d)return Promise.resolve(new Response("",{status:404}));var b=atob(d),a=new Uint8Array(b.length);for(var k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return Promise.resolve(new Response(a,{status:200,headers:{"Content-Type":"application/wasm"}}));}return rf(u,i);};})();';
      m.GlobalWorkerOptions.workerPort = new Worker(blobUrl(pre + EMB('pdfjs-worker')));
    } catch (e) { runJs(EMB('pdfjs-worker')); }   // sans worker possible : lecture dans la page, plus lente
    return m;
  }).catch(e => { pdfjsP = null; throw e; }));""")
pdf = remplacer(pdf, """  const loadTess = () => tessP || (tessP = loadScript(abs('vendor/tesseract/tesseract.min.js'))
    .then(""", """  const loadTess = () => tessP || (tessP = Promise.resolve().then(() => runJs(EMB('tess')))
    .then(""")
pdf = remplacer(pdf, "wasmUrl: abs('vendor/pdfjs/wasm/')", 'wasmUrl: WASM_URL')
pdf = remplacer(pdf, """      workerPath: abs('vendor/tesseract/worker-atlas.js'),
      corePath: abs('vendor/tesseract/core/'),
      langPath: abs('vendor/tesseract/lang/'),""",
"""      workerPath: blobUrl(EMB('tess-worker')),
      corePath: 'https://atlas-local.invalid/core/tesseract-core-lstm.wasm.js',
      langPath: 'https://atlas-local.invalid/lang',""")
emb['js-bail-pdf-js'] = pdf
assert '</script' not in pdf.lower() and '<!--' not in pdf

# ---- La page : loadJs prend d'abord le texte rangé dans la page ----
page = lire('index.html')
page = remplacer(page, "const loadJs = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src;",
    "const loadJs = src => new Promise((res, rej) => { const e = document.getElementById('emb-' + src.replace(/[^a-z0-9]/gi, '-'));"
    " if (e) { const s = document.createElement('script'); s.textContent = e.textContent; document.head.appendChild(s); return res(); }"
    " const s = document.createElement('script'); s.src = src;")
blocs = ''.join(f'<script type="text/plain" id="emb-{k}">{v}</script>\n' for k, v in emb.items())
# En haut de la page : la carte des loyers est demandée dès l'ouverture, avant la fin de la lecture du fichier.
i = page.index('<body>') + len('<body>')   # le premier : un autre est dans le modèle de quittance
page = page[:i] + '\n<!-- Bibliothèques et données rangées dans la page (version en un seul fichier) -->\n' + blocs + page[i:]
with open(OUT, 'w', encoding='utf-8') as f:
    f.write(page)
print(f'{OUT} : {os.path.getsize(OUT) / 1e6:.1f} Mo')

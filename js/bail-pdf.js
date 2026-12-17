/* Atlas — lecture d'un bail dans le navigateur : PDF, photos des pages, document Word ou OpenDocument.
   Texte de chaque page avec pdf.js (et les cases d'un formulaire PDF rempli) ; pour les pages scannées
   et les photos, reconnaissance du texte (OCR) avec tesseract.js en français. Les bibliothèques sont
   hébergées avec le site (dossier vendor/) : le fichier lu n'est envoyé à aucun service. */
(function () {
  'use strict';
  const abs = p => new URL(p, document.baseURI).href;
  let pdfjsP = null, tessP = null;

  const loadPdfjs = () => pdfjsP || (pdfjsP = import(abs('vendor/pdfjs/pdf.min.js')).then(m => {
    m.GlobalWorkerOptions.workerSrc = abs('vendor/pdfjs/pdf.worker.min.js');
    return m;
  }).catch(e => { pdfjsP = null; throw e; }));

  const loadScript = src => new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Chargement impossible : ' + src));
    document.head.appendChild(s);
  });
  const loadTess = () => tessP || (tessP = loadScript(abs('vendor/tesseract/tesseract.min.js'))
    .then(() => { if (!window.Tesseract) throw new Error('tesseract absent'); return window.Tesseract; })
    .catch(e => { tessP = null; throw e; }));

  const abortErr = () => { const e = new Error('Lecture arrêtée'); e.name = 'AbortError'; return e; };
  const withAbort = (p, signal) => !signal ? p : new Promise((res, rej) => {
    if (signal.aborted) return rej(abortErr());
    const on = () => rej(abortErr());
    signal.addEventListener('abort', on, { once: true });
    p.then(v => { signal.removeEventListener('abort', on); res(v); }, e => { signal.removeEventListener('abort', on); rej(e); });
  });

  /* Formulaire PDF rempli : la valeur d'une case n'est pas dans le texte de la page. On la remet à sa place,
     juste après son intitulé sur la même ligne (« Loyer mensuel : 850 € »), ou en fin de page. Une case
     cochée devient « ☒ » devant son intitulé (« ☒ Logement meublé »). */
  const FLD_NOM = /^(?:text|texte|champ|field|zone|case|check ?box|bouton|button|untitled)[\s_-]*\d*$/i;
  const fieldVal = a => {
    if (a.hidden) return null;
    if (a.fieldType === 'Btn') {
      if (a.pushButton) return null;
      const v = a.fieldValue;
      if (a.radioButton) return { box: v != null && v !== 'Off' && v === a.buttonValue };
      return { box: v != null && v !== 'Off' && v !== '' && (a.exportValue == null || v === a.exportValue) };
    }
    let v = a.fieldValue;
    if (Array.isArray(v)) v = v.join(', ');
    if (a.fieldType === 'Ch' && Array.isArray(a.options)) { const o = a.options.find(x => x.exportValue === v); if (o && o.displayValue) v = o.displayValue; }
    v = String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
    return v ? { v } : null;
  };
  const pageText = async page => {
    const tc = await page.getTextContent();
    const items = tc.items.filter(it => typeof it.str === 'string');
    const after = new Map(), before = new Map(), tail = [];
    const add = (m, k, s) => m.set(k, (m.get(k) || '') + s);
    let annots = [];
    try { annots = await page.getAnnotations({ intent: 'display' }); } catch (e) {}
    for (const a of annots) {
      if (!a || a.subtype !== 'Widget' || !a.rect) continue;
      const f = fieldVal(a); if (!f) continue;
      const [x1, y1, x2, y2] = a.rect, fh = Math.abs(y2 - y1);
      let left = -1, lx = -Infinity, right = -1, rx = Infinity, above = -1, ay = Infinity;
      items.forEach((it, k) => {
        if (!it.str.trim()) return;
        const x = it.transform[4], y = it.transform[5], h = it.height || Math.abs(it.transform[3]) || 10;
        const fy = fh > 2.2 * h ? Math.max(y1, y2) - h * 0.7 : (y1 + y2) / 2;
        if (Math.abs(y + h * 0.35 - fy) <= Math.max(5, h * 0.7)) {
          if (x <= x1 + 2 && x > lx) { left = k; lx = x; }
          if (x >= x2 - 2 && x < rx) { right = k; rx = x; }
        } else if (y > Math.max(y1, y2) && y - Math.max(y1, y2) < 3 * h && x < x2 && x + (it.width || 0) > x1 - 2 && y < ay) { above = k; ay = y; }
      });
      if (f.box != null) {
        // Case à cocher : intitulé à droite (le plus courant), sinon à gauche.
        const mark = f.box ? '☒' : '☐';
        if (right >= 0) add(before, right, mark + ' '); else if (left >= 0) add(after, left, ' ' + mark);
        continue;
      }
      if (left >= 0) {
        const it = items[left], w = it.width || 0;
        // Intitulé et pointillés dans le même morceau de texte (« Loyer : ........ € ») : la valeur prend la place des pointillés.
        if (w && it.transform[4] + w > x1 + 4) {
          const s = it.str, at = Math.max(0, Math.min(s.length, Math.round((x1 - it.transform[4]) / w * s.length)));
          const re = /[_.…]{3,}/g; let m, done = false;
          while ((m = re.exec(s))) if (m.index + m[0].length >= at - 2 && m.index <= at + 12) { it.str = s.slice(0, m.index) + f.v + s.slice(m.index + m[0].length); done = true; break; }
          if (!done) it.str = s.slice(0, at).replace(/\s*$/, ' ') + f.v + ' ' + s.slice(at).replace(/^\s*/, '');
        } else add(after, left, ' ' + f.v);
      } else if (above >= 0) {
        let k = above; while (k < items.length - 1 && !items[k].hasEOL) k++;
        add(after, k, (items[k].hasEOL ? '\n' : ' ') + f.v + (items[k].hasEOL ? '' : '\n'));
      } else {
        const lab = [a.alternativeText, a.fieldName].map(x => String(x || '').replace(/[_:\s]+$/, '').trim()).find(x => x && !FLD_NOM.test(x) && /\p{L}{3}/u.test(x));
        tail.push(lab ? `${lab} : ${f.v}` : f.v);
      }
    }
    let s = '';
    items.forEach((it, k) => { s += (before.get(k) || '') + it.str + (after.get(k) || '') + (it.hasEOL ? '\n' : ''); });
    if (tail.length) s += (s && !s.endsWith('\n') ? '\n' : '') + tail.join('\n') + '\n';
    return s;
  };

  /* Une page est lisible si elle a assez de lettres et des mots français courants
     (sinon : page scannée, ou texte illisible incrusté par un mauvais logiciel). */
  const COMMON = /(?:^|[^\p{L}])(le|la|les|de|des|du|et|en|au|aux|par|pour|est|sera|une?|dans|sur|que|qui)(?=[^\p{L}]|$)/giu;
  const readable = s => {
    const letters = (s.match(/\p{L}/gu) || []).length;
    if (letters < 60) return false;
    const common = (s.match(COMMON) || []).length;
    return common >= 3 && common / letters > 0.004;
  };

  /* Part de mots courants parmi les mots (0,2 à 0,4 pour du vrai français, moins de 0,13 pour le texte
     qu'on obtient d'une page à l'envers ou de côté). */
  const sens = s => { const w = (s.match(/\p{L}{2,}/gu) || []).length; return w < 12 ? 0 : (s.match(COMMON) || []).length / w; };

  /* Page tapée mais courte (« Fait à …, le … », signatures) : quelques vrais mots suffisent, inutile de la scanner. */
  const courte = s => {
    const w = s.match(/\p{L}{2,}/gu) || [], letters = (s.match(/\p{L}/gu) || []).length;
    if (letters < 12 || w.length < 3) return false;
    return w.filter(x => /[aeiouyàâäéèêëîïôöûüù]/i.test(x) && !/(.)\1\1/.test(x)).length / w.length >= 0.85;
  };

  /* Grande image sur la page (scan, photo) : une signature ou un logo ne comptent pas. */
  const bigImage = async (pdfjs, page) => {
    const O = pdfjs.OPS, ops = [O.paintImageXObject, O.paintInlineImageXObject, O.paintImageMaskXObject, O.paintImageXObjectRepeat];
    let ol; try { ol = await page.getOperatorList(); } catch (e) { return false; }
    return ol.fnArray.some((fn, k) => {
      if (!ops.includes(fn)) return false;
      const a = ol.argsArray[k] || [], o = a[0] && typeof a[0] === 'object' ? a[0] : null;
      const w = typeof a[1] === 'number' ? a[1] : o && o.width, h = typeof a[2] === 'number' ? a[2] : o && o.height;
      return !w || !h || (Math.min(w, h) >= 400 && w * h >= 300000);
    });
  };

  const render = async (page, width) => {
    const v1 = page.getViewport({ scale: 1 });
    const vp = page.getViewport({ scale: Math.min(4, width / v1.width) });
    const c = document.createElement('canvas');
    c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    return c;
  };
  // Image tournée d'un quart de tour (90), d'un demi-tour (180) ou de trois quarts (270), dans le sens des aiguilles d'une montre.
  const turn = (src, deg) => {
    deg = ((deg % 360) + 360) % 360;
    const w = src.width, h = src.height, c = document.createElement('canvas');
    c.width = deg % 180 ? h : w; c.height = deg % 180 ? w : h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.translate(c.width / 2, c.height / 2); ctx.rotate(deg * Math.PI / 180); ctx.drawImage(src, -w / 2, -h / 2);
    return c;
  };
  const toJpeg = (c, width) => new Promise(res => {
    let src = c;
    if (c.width > width) {
      src = document.createElement('canvas');
      src.width = width; src.height = Math.round(c.height * width / c.width);
      src.getContext('2d').drawImage(c, 0, 0, src.width, src.height);
    }
    src.toBlob(b => res(b), 'image/jpeg', 0.82);
  });

  const newWorker = async (signal, log) => {
    const T = await withAbort(loadTess(), signal);
    return withAbort(T.createWorker('fra', 1, {
      workerPath: abs('vendor/tesseract/worker-atlas.js'),
      corePath: abs('vendor/tesseract/core/'),
      langPath: abs('vendor/tesseract/lang/'),
      workerBlobURL: false, cacheMethod: 'none', gzip: true,
      logger: m => { if (m && m.status === 'recognizing text') log(m.progress || 0); }
    }), signal);
  };

  /* Reconnaissance d'une page. Si le texte reconnu n'a pas de sens, la page est peut-être de travers :
     on essaie les trois autres sens (au plus sur deux pages par document), et le bon sens sert pour la suite. */
  const ocrPage = async (worker, c, st, signal) => {
    const rec = async deg => { const cc = deg ? turn(c, deg) : c; try { const r = await withAbort(worker.recognize(cc), signal); return (r && r.data && r.data.text) || ''; } finally { if (cc !== c) cc.width = cc.height = 0; } };
    let txt = await rec(st.rot);
    const sc = sens(txt);
    if (st.auto && st.tries < 2 && sc < 0.15 && (txt.match(/\p{L}{2,}/gu) || []).length >= 20) {
      st.tries++;
      let best = null;
      for (const d of [180, 90, 270]) {
        const t2 = await rec((st.rot + d) % 360), s2 = sens(t2);
        if (s2 >= 0.17 && s2 >= sc * 2 && (!best || s2 > best.s)) { best = { d, t: t2, s: s2 }; if (s2 >= 0.22) break; }
      }
      if (best) { st.rot = (st.rot + best.d) % 360; st.auto = false; txt = best.t; }
    } else if (sc >= 0.17) st.auto = false;
    return txt;
  };

  /* Lit un PDF (File, Blob ou ArrayBuffer).
     options : onProgress({phase, page, index, total, ratio}), signal, ocr (vrai), maxPages (150),
               images (faux) : renvoie aussi une image JPEG des pages scannées,
               ocrMax : seules les pages scannées jusqu'à ce numéro sont reconnues (lent) ; les autres sont
               rangées dans skippedPages. Le texte tapé est lu sur toutes les pages (rapide).
               annexAt(textes) : numéro de la première page d'annexe ; les pages scannées à partir de là
               ne sont pas reconnues.
               force (faux) : relire toutes les pages comme un scan, même si elles ont du texte
               (texte incrusté par un scanner, souvent faux).
               rotation (0, 90, 180 ou 270) : tourner les pages avant de les reconnaître ; à 0, le sens est
               cherché tout seul si une page ne donne rien. */
  const read = async (src, opt = {}) => {
    const { onProgress = () => {}, signal, ocr = true, maxPages = 150, images = false, imageWidth = 1400, ocrMax = Infinity, annexAt = null, force = false, rotation = 0 } = opt;
    const check = () => { if (signal && signal.aborted) throw abortErr(); };
    onProgress({ phase: 'load' });
    let pdfjs;
    try { pdfjs = await loadPdfjs(); } catch (e) { throw Object.assign(new Error('lib'), { code: 'lib' }); }
    check();
    const data = src instanceof ArrayBuffer ? new Uint8Array(src) : new Uint8Array(await src.arrayBuffer());
    const task = pdfjs.getDocument({ data, isEvalSupported: false, enableXfa: false, useSystemFonts: true, wasmUrl: abs('vendor/pdfjs/wasm/') });
    let pdf;
    try { pdf = await withAbort(task.promise, signal); }
    catch (e) {
      task.destroy();
      if (e && e.name === 'AbortError') throw e;
      throw Object.assign(new Error('pdf'), { code: e && e.name === 'PasswordException' ? 'password' : 'pdf' });
    }
    const out = { pages: [], numPages: pdf.numPages, truncated: pdf.numPages > maxPages, ocrPages: [], unreadPages: [], skippedPages: [], ocrFailed: false, images: [], rotation: 0 };
    let worker = null;
    try {
      const n = Math.min(pdf.numPages, maxPages);
      const toOcr = [], mixed = new Set();
      for (let i = 1; i <= n; i++) {
        check();
        const p = await pdf.getPage(i);
        let t = '';
        try { t = await pageText(p); } catch (e) {}
        out.pages.push(t);
        let scan = force || (!readable(t) && !courte(t));
        // Page courte avec une grande image : une page scannée sous un en-tête tapé (« Page 2 », nom de l'agence…).
        if (!scan && t.trim().length < 140 && await bigImage(pdfjs, p)) { scan = true; mixed.add(i); }
        if (scan) (i <= ocrMax ? toOcr : out.skippedPages).push(i);
        p.cleanup();
        onProgress({ phase: 'text', page: i, total: n });
      }
      const cut = annexAt ? +annexAt(out.pages) || 0 : 0;
      if (cut) toOcr.splice(0, toOcr.length, ...toOcr.filter(i => i < cut));
      if (toOcr.length && (ocr || images)) {
        let cur = 0;
        if (ocr) {
          onProgress({ phase: 'ocr-init', total: toOcr.length });
          try {
            worker = await newWorker(signal, r => onProgress({ phase: 'ocr', page: toOcr[cur], index: cur + 1, total: toOcr.length, ratio: r }));
          } catch (e) {
            if (e && e.name === 'AbortError') throw e;
            out.ocrFailed = true; out.ocrError = String((e && e.message) || e);
          }
        }
        const st = { rot: ((+rotation || 0) % 360 + 360) % 360, auto: !rotation, tries: 0 };
        for (cur = 0; cur < toOcr.length; cur++) {
          check();
          const i = toOcr[cur];
          if (!worker && !images) break;
          onProgress({ phase: worker ? 'ocr' : 'image', page: i, index: cur + 1, total: toOcr.length, ratio: 0 });
          const p = await pdf.getPage(i);
          const c = await render(p, 1700);
          if (worker) {
            try {
              const txt = await ocrPage(worker, c, st, signal), old = out.pages[i - 1].trim();
              // Relecture demandée, ou page courte sur une image : le texte reconnu ne remplace le texte tapé que s'il a du sens.
              if (force || mixed.has(i) ? (readable(txt) && sens(txt) >= 0.15 && sens(txt) >= sens(old)) || (txt.trim().length > old.length * 2 + 20 && sens(txt) >= 0.1) : txt.trim().length > old.length) out.pages[i - 1] = txt;
              out.ocrPages.push(i);
            } catch (e) {
              if (e && e.name === 'AbortError') throw e;
              out.unreadPages.push(i);
            }
          } else out.unreadPages.push(i);
          if (images) { const r = st.rot ? turn(c, st.rot) : c; out.images.push({ page: i, blob: await toJpeg(r, imageWidth) }); if (r !== c) r.width = r.height = 0; }
          c.width = c.height = 0;
          p.cleanup();
        }
        for (const i of toOcr.slice(cur)) if (!out.ocrPages.includes(i) && !out.unreadPages.includes(i)) out.unreadPages.push(i);
        out.rotation = st.rot;
      }
    } finally {
      if (worker) worker.terminate().catch(() => {});
      pdf.destroy();
    }
    return out;
  };

  /* Photos des pages (JPEG, PNG, WebP… : une photo par page, dans l'ordre donné).
     Mêmes options et même résultat que read ; ocr à faux sert à préparer seulement les images. */
  const decode = async f => {
    if (window.createImageBitmap) { try { return await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch (e) {} }
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(f), im = new Image();
      im.onload = () => { URL.revokeObjectURL(u); res(im); };
      im.onerror = () => { URL.revokeObjectURL(u); rej(Object.assign(new Error('image'), { code: 'image' })); };
      im.src = u;
    });
  };
  const photo = async (files, opt = {}) => {
    const { onProgress = () => {}, signal, ocr = true, images = false, imageWidth = 1400, rotation = 0, maxPages = 60 } = opt;
    const list = [].concat(files).slice(0, maxPages), check = () => { if (signal && signal.aborted) throw abortErr(); };
    const out = { pages: [], numPages: [].concat(files).length, truncated: [].concat(files).length > maxPages, ocrPages: [], unreadPages: [], skippedPages: [], ocrFailed: false, images: [], rotation: 0, photos: true };
    onProgress({ phase: 'load' });
    // Toutes les photos s'ouvrent-elles ? (une photo HEIC d'iPhone, par exemple, ne s'ouvre pas partout)
    const bad = [];
    for (let i = 0; i < list.length; i++) { try { const b = await decode(list[i]); if (b.close) b.close(); } catch (e) { bad.push(i + 1); } }
    if (bad.length) throw Object.assign(new Error('image'), { code: 'image', pages: bad });
    check();
    let worker = null, cur = 0;
    if (ocr) {
      onProgress({ phase: 'ocr-init', total: list.length });
      try { worker = await newWorker(signal, r => onProgress({ phase: 'ocr', page: cur + 1, index: cur + 1, total: list.length, ratio: r })); }
      catch (e) { if (e && e.name === 'AbortError') throw e; out.ocrFailed = true; out.ocrError = String((e && e.message) || e); }
    }
    const st = { rot: ((+rotation || 0) % 360 + 360) % 360, auto: !rotation, tries: 0 };
    try {
      for (cur = 0; cur < list.length; cur++) {
        check();
        onProgress({ phase: worker ? 'ocr' : 'image', page: cur + 1, index: cur + 1, total: list.length, ratio: 0 });
        const bm = await decode(list[cur]), w = bm.width || bm.naturalWidth, h = bm.height || bm.naturalHeight, long = Math.max(w, h);
        // Environ 2 600 points sur le grand côté : assez net pour l'OCR, sans le ralentir.
        const k = long > 2600 ? 2600 / long : long < 1500 ? Math.min(2, 1500 / long) : 1;
        const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(bm, 0, 0, c.width, c.height);
        if (bm.close) bm.close();
        let txt = '';
        if (worker) {
          try { txt = await ocrPage(worker, c, st, signal); out.ocrPages.push(cur + 1); }
          catch (e) { if (e && e.name === 'AbortError') throw e; out.unreadPages.push(cur + 1); }
        } else if (ocr) out.unreadPages.push(cur + 1);
        out.pages.push(txt);
        if (images) { const r = st.rot ? turn(c, st.rot) : c; out.images.push({ page: cur + 1, blob: await toJpeg(r, imageWidth) }); if (r !== c) r.width = r.height = 0; }
        c.width = c.height = 0;
      }
    } finally { if (worker) worker.terminate().catch(() => {}); }
    out.rotation = st.rot;
    return out;
  };

  /* Document Word (.docx) ou OpenDocument (.odt) : le texte, page par page quand le traitement de texte
     a noté où tombent les pages. Les tableaux donnent une ligne par rangée. */
  const unzip = async (buf, want) => {
    const d = new DataView(buf), u8 = new Uint8Array(buf);
    let e = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) if (d.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw Object.assign(new Error('zip'), { code: 'office' });
    let p = d.getUint32(e + 16, true);
    const n = d.getUint16(e + 10, true), dec = new TextDecoder();
    for (let k = 0; k < n && d.getUint32(p, true) === 0x02014b50; k++) {
      const meth = d.getUint16(p + 10, true), size = d.getUint32(p + 20, true), nl = d.getUint16(p + 28, true), xl = d.getUint16(p + 30, true), cl = d.getUint16(p + 32, true), off = d.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nl));
      p += 46 + nl + xl + cl;
      if (name !== want) continue;
      const start = off + 30 + d.getUint16(off + 26, true) + d.getUint16(off + 28, true), raw = u8.subarray(start, start + size);
      if (meth === 0) return dec.decode(raw);
      if (meth !== 8 || typeof DecompressionStream === 'undefined') throw Object.assign(new Error('zip'), { code: 'office' });
      const s = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      return dec.decode(await new Response(s).arrayBuffer());
    }
    return null;
  };
  const ent = s => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(lt|gt|amp|quot|apos));/gi, (m, h, n, w) => h ? String.fromCodePoint(parseInt(h, 16)) : n ? String.fromCodePoint(+n) : { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" }[w.toLowerCase()]);
  const PAGE = '\f';
  const docxText = x => {
    x = x.replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, '');
    let s = '', cell = 0;
    const re = /<(\/?)w:(p|t|tab|br|cr|tc|tr|sym|lastRenderedPageBreak|noBreakHyphen|softHyphen|pageBreakBefore)\b([^>]*?)(\/?)>/g;
    let m;
    while ((m = re.exec(x))) {
      const [, close, tag, attrs, self] = m;
      if (tag === 't' && !close && !self) { const e = x.indexOf('</w:t>', re.lastIndex); s += ent(x.slice(re.lastIndex, e)); re.lastIndex = e + 6; }
      else if (tag === 'tab' && !close) s += '\t';
      else if ((tag === 'br' || tag === 'cr') && !close) s += /w:type="page"/.test(attrs) ? PAGE : '\n';
      else if (tag === 'lastRenderedPageBreak' || (tag === 'pageBreakBefore' && !/w:val="(?:0|false)"/.test(attrs))) s += PAGE;
      else if (tag === 'noBreakHyphen') s += '-';
      else if (tag === 'sym') { const c = (/w:char="([0-9A-F]+)"/i.exec(attrs) || [])[1] || ''; s += /^F0(?:FE|FD|78|FB)$/i.test(c) ? '☒' : /^F0(?:A8|6F|71|A1)$/i.test(c) ? '☐' : ''; }
      else if (tag === 'tc' && !close) cell++;
      else if (tag === 'tc' && close) { cell--; s = s.replace(/[ \t\n]*$/, '') + '\t'; }
      else if (tag === 'tr' && close) s = s.replace(/[ \t]*$/, '') + '\n';
      else if (tag === 'p' && (close || self)) s += cell > 0 ? ' ' : '\n';
    }
    return s;
  };
  const odtText = x => {
    let s = '';
    const re = /<(\/?)(text:p|text:h|text:tab|text:line-break|text:s|text:soft-page-break|table:table-cell|table:table-row|text:note)\b([^>]*?)(\/?)>|([^<]+)/g;
    let m, cell = 0, note = 0;
    while ((m = re.exec(x))) {
      const [, close, tag, attrs, self, txt] = m;
      if (txt != null) { if (!note) s += ent(txt); continue; }
      if (tag === 'text:note') { if (!self) note += close ? -1 : 1; }
      else if (tag === 'text:tab') s += '\t';
      else if (tag === 'text:line-break') s += '\n';
      else if (tag === 'text:s') s += ' '.repeat(Math.min(50, +((/text:c="(\d+)"/.exec(attrs) || [])[1] || 1)));
      else if (tag === 'text:soft-page-break') s += PAGE;
      else if (tag === 'table:table-cell' && !close && !self) cell++;
      else if (tag === 'table:table-cell' && close) { cell--; s = s.replace(/[ \t\n]*$/, '') + '\t'; }
      else if (tag === 'table:table-row' && close) s = s.replace(/[ \t]*$/, '') + '\n';
      else if ((tag === 'text:p' || tag === 'text:h') && (close || self)) s += cell > 0 ? ' ' : '\n';
    }
    return s;
  };
  const office = async file => {
    const buf = file instanceof ArrayBuffer ? file : await file.arrayBuffer();
    let x = await unzip(buf, 'word/document.xml'), s;
    if (x != null) s = docxText(x);
    else if ((x = await unzip(buf, 'content.xml')) != null) s = odtText(x.replace(/<office:annotation\b[\s\S]*?<\/office:annotation>/g, ''));
    else throw Object.assign(new Error('office'), { code: 'office' });
    const pages = s.split(PAGE).map(p => p.replace(/\t+\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n'));
    // Saut de page en tête ou en double : pas de page vide.
    const keep = pages.filter((p, k) => p.trim() || k === 0);
    return { pages: keep, numPages: keep.length, truncated: false, ocrPages: [], unreadPages: [], skippedPages: [], ocrFailed: false, images: [] };
  };

  /* Texte brut (fichier .txt ou texte collé) : une seule page, sauf sauts de page. */
  const text = s => {
    const pages = String(s || '').replace(/\r\n?/g, '\n').split('\f').filter((p, k) => p.trim() || k === 0);
    return { pages, numPages: pages.length, truncated: false, ocrPages: [], unreadPages: [], skippedPages: [], ocrFailed: false, images: [] };
  };
  const textFile = async file => {
    const b = await file.arrayBuffer();
    let s; try { s = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { s = new TextDecoder('windows-1252').decode(b); }
    return text(s.replace(/^\uFEFF/, ''));
  };

  window.AtlasPDF = { read, readable, photo, office, text, textFile };
})();

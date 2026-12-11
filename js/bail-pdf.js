/* Atlas — lecture d'un PDF dans le navigateur.
   Texte de chaque page avec pdf.js ; pour les pages scannées, reconnaissance du texte (OCR)
   avec tesseract.js en français. Les bibliothèques sont hébergées avec le site (dossier vendor/) :
   le fichier lu n'est envoyé à aucun service. */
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

  const pageText = async page => {
    const tc = await page.getTextContent();
    let s = '';
    for (const it of tc.items) if (typeof it.str === 'string') s += it.str + (it.hasEOL ? '\n' : '');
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

  /* Page tapée mais courte (« Fait à …, le … », signatures) : quelques vrais mots suffisent, inutile de la scanner. */
  const courte = s => {
    const w = s.match(/\p{L}{2,}/gu) || [], letters = (s.match(/\p{L}/gu) || []).length;
    if (letters < 12 || w.length < 3) return false;
    return w.filter(x => /[aeiouyàâäéèêëîïôöûüù]/i.test(x) && !/(.)\1\1/.test(x)).length / w.length >= 0.85;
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
  const toJpeg = (c, width) => new Promise(res => {
    let src = c;
    if (c.width > width) {
      src = document.createElement('canvas');
      src.width = width; src.height = Math.round(c.height * width / c.width);
      src.getContext('2d').drawImage(c, 0, 0, src.width, src.height);
    }
    src.toBlob(b => res(b), 'image/jpeg', 0.82);
  });

  /* Lit un PDF (File, Blob ou ArrayBuffer).
     options : onProgress({phase, page, index, total, ratio}), signal, ocr (vrai), maxPages (150),
               images (faux) : renvoie aussi une image JPEG des pages scannées,
               ocrMax : seules les pages scannées jusqu'à ce numéro sont reconnues (lent) ; les autres sont
               rangées dans skippedPages. Le texte tapé est lu sur toutes les pages (rapide).
               annexAt(textes) : numéro de la première page d'annexe ; les pages scannées à partir de là
               ne sont pas reconnues. */
  const read = async (src, opt = {}) => {
    const { onProgress = () => {}, signal, ocr = true, maxPages = 150, images = false, imageWidth = 1400, ocrMax = Infinity, annexAt = null } = opt;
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
    const out = { pages: [], numPages: pdf.numPages, truncated: pdf.numPages > maxPages, ocrPages: [], unreadPages: [], skippedPages: [], ocrFailed: false, images: [] };
    let worker = null;
    try {
      const n = Math.min(pdf.numPages, maxPages);
      const toOcr = [];
      for (let i = 1; i <= n; i++) {
        check();
        const p = await pdf.getPage(i);
        const t = await pageText(p);
        out.pages.push(t);
        if (!readable(t) && !courte(t)) (i <= ocrMax ? toOcr : out.skippedPages).push(i);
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
            const T = await withAbort(loadTess(), signal);
            worker = await withAbort(T.createWorker('fra', 1, {
              workerPath: abs('vendor/tesseract/worker-atlas.js'),
              corePath: abs('vendor/tesseract/core/'),
              langPath: abs('vendor/tesseract/lang/'),
              workerBlobURL: false, cacheMethod: 'none', gzip: true,
              logger: m => { if (m && m.status === 'recognizing text') onProgress({ phase: 'ocr', page: toOcr[cur], index: cur + 1, total: toOcr.length, ratio: m.progress || 0 }); }
            }), signal);
          } catch (e) {
            if (e && e.name === 'AbortError') throw e;
            out.ocrFailed = true; out.ocrError = String((e && e.message) || e);
          }
        }
        for (cur = 0; cur < toOcr.length; cur++) {
          check();
          const i = toOcr[cur];
          if (!worker && !images) break;
          onProgress({ phase: worker ? 'ocr' : 'image', page: i, index: cur + 1, total: toOcr.length, ratio: 0 });
          const p = await pdf.getPage(i);
          const c = await render(p, 1700);
          if (images) out.images.push({ page: i, blob: await toJpeg(c, imageWidth) });
          if (worker) {
            try {
              const r = await withAbort(worker.recognize(c), signal);
              const txt = (r && r.data && r.data.text) || '';
              if (txt.trim().length > out.pages[i - 1].trim().length) out.pages[i - 1] = txt;
              out.ocrPages.push(i);
            } catch (e) {
              if (e && e.name === 'AbortError') throw e;
              out.unreadPages.push(i);
            }
          } else out.unreadPages.push(i);
          c.width = c.height = 0;
          p.cleanup();
        }
        for (const i of toOcr.slice(cur)) if (!out.ocrPages.includes(i) && !out.unreadPages.includes(i)) out.unreadPages.push(i);
      }
    } finally {
      if (worker) worker.terminate().catch(() => {});
      pdf.destroy();
    }
    return out;
  };

  window.AtlasPDF = { read, readable };
})();

// Mêmes baux fictifs, « abîmés » comme dans un vrai PDF ou un scan : on mesure ce que le lecteur perd.
// Lancer depuis la racine du dépôt :  node outils/essais-lecture/bruit.js   (--detail pour voir les cases manquées)
const path = '../../js/lecture-bail.js';
const L = require(path), today = new Date(2026, 11, 11);
const corpus = [...require('./baux-commerciaux.js'), ...require('./baux-habitation.js'), ...require('./baux-controle.js'), ...require('./baux-pieges.js'), ...require('./baux-inhabituels.js')];
let seed = 31; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const wrap = (t, w, hyph) => t.split('\n').map(par => { const out = []; let line = '';
  for (const word of par.split(' ')) {
    if ((line + ' ' + word).length > w && line) {
      if (hyph && word.length > 7 && /^[a-zà-ÿ]+$/i.test(word) && rnd() < 0.5) { const k = 3 + Math.floor(rnd() * (word.length - 5)); out.push(line + ' ' + word.slice(0, k) + '-'); line = word.slice(k); continue; }
      out.push(line); line = word;
    } else line = line ? line + ' ' + word : word;
  } out.push(line); return out.join('\n'); }).join('\n');
const T = {
  apostrophes: t => t.replace(/'/g, '’'),
  insecables: t => t.replace(/(\d) (\d{3})/g, '$1 $2').replace(/ (€|:|;|»)/g, ' $1').replace(/« /g, '« '),
  lignes60: t => wrap(t, 60, false),
  lignes45: t => wrap(t, 45, false),
  cesure: t => wrap(t, 55, true),
  majuscules: t => t.toUpperCase(),
  scan: t => t.replace(/1er\b/g, 'ler').replace(/€/g, () => rnd() < 0.5 ? 'E' : '€').replace(/m²/g, 'm2').replace(/ô/g, 'o').replace(/é/g, () => rnd() < 0.2 ? 'e' : 'é'),
  espaces: t => t.replace(/ /g, () => rnd() < 0.15 ? '  ' : ' ').replace(/\n/g, ' \n'),
  coupure: null, // la page est coupée au milieu
  lignes35: t => wrap(t, 35, false),
  lignes80: t => wrap(t, 80, true),
  scanword: t => T.scan(T.word(t)),
  tout: t => T.scan(wrap(t.replace(/'/g, '’').replace(/(\d) (\d{3})/g, '$1\u00a0$2'), 50, true)).replace(/ /g, () => rnd() < 0.1 ? '  ' : ' '),
  majlignes: t => wrap(t.toUpperCase(), 55, false),
  word: t => wrap(t.replace(/'/g, '’').replace(/(\d) (\d{3})/g, '$1 $2').replace(/ (€|:)/g, ' $1'), 70, false),
};
const only = process.argv.find(a => a.startsWith('--t=')), dbg = process.argv.find(a => a.startsWith('--cas='));
const res = {};
for (const [tn, f] of Object.entries(T)) {
  if (only && only.slice(4) !== tn) continue;
  let ok = 0, tot = 0; const miss = {}, ex = [];
  for (const c of corpus) {
    let pages = c.pages;
    if (tn === 'coupure') { const all = pages.join('\n'); const lines = all.split('\n'); const k = Math.floor(lines.length / 2); const l = lines[k]; let h = l.indexOf(' ', Math.floor(l.length / 2)); if (h < 0) h = l.length; pages = [lines.slice(0, k).join('\n') + '\n' + l.slice(0, h), l.slice(h + 1) + '\n' + lines.slice(k + 1).join('\n')]; }
    else pages = pages.map(f);
    const r = L.lire(pages, { today, com: !!c.com });
    if (dbg && c.n.startsWith(dbg.slice(6))) { console.log(pages.join('\n=== page ===\n')); console.log(JSON.stringify(r.fields, null, 0).slice(0, 3000)); }
    for (const [k, want] of Object.entries(c.e)) {
      tot++; const v = r.fields[k] && r.fields[k].v;
      const w2 = tn === 'majuscules' && want instanceof RegExp ? new RegExp(want.source, 'i') : want;
      const good = w2 instanceof RegExp ? typeof v === 'string' && w2.test(v) : typeof want === 'number' ? typeof v === 'number' && Math.abs(v - want) < 0.005 : v === want;
      const sale = typeof v === 'string' && ((/^(bailleur|locataire)$/.test(k) && (v.length > 70 || /[a-zà-ÿ]\.\s+\p{Lu}\p{Ll}/u.test(v))) || (k === 'adresse' && v.length > 110) || (k === 'activite' && v.length > 90));
    if (good && !sale) ok++; else { miss[k] = (miss[k] || 0) + 1; ex.push(`${c.n.slice(0, 3)} ${k}: ${JSON.stringify(v)} ≠ ${want}`); }
    }
  }
  res[tn] = ok / tot;
  console.log(`${tn.padEnd(12)} ${ok}/${tot} (${(100 * ok / tot).toFixed(1)} %)  ${Object.entries(miss).sort((a, b) => b[1] - a[1]).map(([k, n]) => k + ' ' + n).join(', ')}`);
  if (process.argv.includes('--detail')) ex.forEach(x => console.log('     ', x));
}

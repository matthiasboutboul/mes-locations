// Essais du lecteur de bail sur des baux entièrement fictifs, avec les bonnes réponses.
// Lancer depuis la racine du dépôt :  node outils/essais-lecture/noter.js
// Ajouter « --controle » pour le jeu de contrôle (d'autres tournures), « --pieges » pour les baux pleins de faux montants, « --inhabituels » pour des baux rares (notaire, avenant, loyer binaire, paiement par semestre…). Pour juger une nouvelle correction, écrivez d'abord de nouveaux baux fictifs, notez-les, puis corrigez.
// N'y mettez jamais un vrai bail : ces fichiers sont publics.
const L = require('../../js/lecture-bail.js'), today = new Date(2026, 11, 11);
const corpus = process.argv.includes('--inhabituels') ? require('./baux-inhabituels.js') : process.argv.includes('--pieges') ? require('./baux-pieges.js') : process.argv.includes('--controle') ? require('./baux-controle.js') : [...require('./baux-commerciaux.js'), ...require('./baux-habitation.js')];
let ok = 0, tot = 0; const fails = {};
for (const c of corpus) {
  const r = L.lire(c.pages, { today, com: !!c.com }), bad = [];
  for (const [k, want] of Object.entries(c.e)) {
    tot++; const f = r.fields[k], v = f && f.v;
    const good = want instanceof RegExp ? typeof v === 'string' && want.test(v) : typeof want === 'number' ? typeof v === 'number' && Math.abs(v - want) < 0.005 : v === want;
    // Un nom ou une adresse avec la phrase suivante collée compte comme faux.
    const sale = typeof v === 'string' && ((/^(bailleur|locataire)$/.test(k) && (v.length > 70 || /[a-zà-ÿ]\.\s+\p{Lu}\p{Ll}/u.test(v))) || (k === 'adresse' && v.length > 110) || (k === 'activite' && v.length > 90));
    if (good && !sale) ok++; else { bad.push(`${k} : lu ${JSON.stringify(v)}, attendu ${want instanceof RegExp ? want : JSON.stringify(want)}`); fails[k] = (fails[k] || 0) + 1; }
  }
  if (c.kind) { tot++; if (r.kind === c.kind) ok++; else { bad.push(`nature : lu ${r.kind}, attendu ${c.kind}`); fails.kind = (fails.kind || 0) + 1; } }
  // Cases qui doivent rester vides (l'outil ne sait pas les remplir sans se tromper).
  for (const k of c.sans || []) { tot++; if (!r.fields[k]) ok++; else { bad.push(`${k} : lu ${JSON.stringify(r.fields[k].v)}, devrait rester vide`); fails[k] = (fails[k] || 0) + 1; } }
  console.log(`${c.n.padEnd(62)} ${r.kind.padEnd(11)} ${bad.length ? bad.length + ' erreur(s)' : 'tout bon'}`); for (const b of bad) console.log('      ' + b);
}
console.log(`\nCases justes : ${ok}/${tot} (${Math.round(100 * ok / tot)} %)` + (Object.keys(fails).length ? '\nCases manquées : ' + Object.entries(fails).sort((a, b) => b[1] - a[1]).map(([k, n]) => k + ' ' + n).join(', ') : ''));
process.exitCode = ok === tot ? 0 : 1;

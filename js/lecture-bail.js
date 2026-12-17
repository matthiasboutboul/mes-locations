/* Mes locations — lecture d'un bail d'habitation (loi du 6 juillet 1989) ou d'un bail commercial (Code de commerce).
   Cherche par mots-clés, dans le texte du PDF, les renseignements de la fiche d'un logement,
   avec la page et le passage du bail. Tout se passe dans le navigateur : rien n'est envoyé. */
(function (root) {
  'use strict';
  const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
  const NB = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, douze: 12, 'dix-huit': 18, 'vingt-trois': 23, 'vingt-quatre': 24, 'trente-six': 36 };
  const DUREES_COM = [108, 120, 144, 12, 24, 36];
  const DUREES = [36, 72, 12, 9];

  const clean = s => String(s || '').replace(/\r\n?/g, '\n').replace(/[    \t\f]/g, ' ')
    .replace(/[‘’ʼ´`]/g, "'").replace(/[“”„]/g, '"').replace(/[‐-―−]/g, '-')
    .replace(/â‚¬/g, '€').replace(/(\d[\d .]*(?:,\d{1,2})?)\s?E(?=[\s.,;:)\/]|$)/gm, (m0, n, o, str) =>
      // « 3E TRIMESTRE », « 2E ÉTAGE » : un rang, pas des euros.
      /^ ?(?:trim|etage|étage|arr|ann|sem|clas|si[eè]cle|rang|cat)/i.test(str.slice(o + m0.length, o + m0.length + 14)) || (n.replace(/\D/g, '').length < 2 && !/,/.test(n)) ? m0 : n.trimEnd() + ' €')
    .replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/ﬀ/g, 'ff').replace(/œ/g, 'oe').replace(/Œ/g, 'OE')
    .replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2').replace(/(\p{Lu})-\n(\p{Lu})/gu, '$1-$2').replace(/(^|[\s(])[{|](?=\d{2,3}(?:[,.]\d{2})?\s*(?:€|euros?\b))/gm, '$11')
    // Lecture d'un scan : « 1°" mars » = « 1er mars », « 4°m° trimestre » = « 4eme trimestre ».
    .replace(/\b1\s?°\s?(?:"|'|r\b|er\b)/g, '1er').replace(/\b([2-4])\s?°\s?m\s?[e°]?(?=\s)/g, '$1eme')
    // Les scans mettent souvent une ligne vide entre chaque ligne : on les resserre.
    .replace(/ {2,}/g, ' ').replace(/ *\n */g, '\n').replace(/\n{2,}/g, '\n');
  // Mots collés par la lecture d'un scan, dans une adresse : « 4Rue VictorHugo » = « 4 Rue Victor Hugo ».
  const unglue = s => s.replace(/(\d)(?=(?:rue|avenue|boulevard|bd|all[ée]e|chemin|impasse|place|route|quai|cours|square|r[ée]sidence|bis|ter)\b)/gi, '$1 ')
    .replace(/(\p{Ll}{2,})(\p{Lu}\p{Ll}{2,})/gu, '$1 $2').replace(/\b([Qq])ual\b/g, '$1uai');
  // Minuscules sans accents, même longueur que le texte d'origine (les positions restent valables).
  const fold = s => { let o = ''; for (let i = 0; i < s.length; i++) { const c = s[i], d = (c.normalize('NFD')[0] || c).toLowerCase(); o += d.length === 1 ? d : c; } return o; };
  const dayNum = s => /^(1\s?er|ler|premier)$/.test(s) ? 1 : parseInt(s, 10);
  // Nombres de 1 à 39 écrits en lettres (« vingt-trois », « trente et un ») : jours et années des dates en toutes lettres.
  const N39 = '(?:(?:vingt|trente)(?:[\\s-]+et)?[\\s-]+)?(?:dix[\\s-]+(?:sept|huit|neuf)|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize)\\b|vingt\\b|trente\\b';
  const NV = { premier: 1, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30 };
  const motsNb = s => s.split(/[\s-]+/).reduce((n, w) => n + (NV[w] || 0), 0);
  const mkDate = (d, m, y) => {
    if (y < 100) y += y < 60 ? 2000 : 1900;
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d && y >= 1970 && y <= 2100 ? dt : null;
  };
  const fr = n => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const qOf = s => /^(1|l|premier)/.test(s) ? 1 : /^(2|deuxieme|second)/.test(s) ? 2 : /^(3|troisieme)/.test(s) ? 3 : /^(4|quatrieme)/.test(s) ? 4 : 0;
  const STREET = /\b(?:rue|avenue|av\.|boulevard|bd|allee|chemin|impasse|place|route|quai|cours|square|residence|lieu-dit|lotissement|hameau|voie|passage|promenade|faubourg|sentier|chaussee|cite|parvis|esplanade|montee|traverse|clos|domaine|villa)\b/;
  const CITY = /\b(\d{5})\s+([A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ'\- ]{1,40}?)(?=\s*(?:$|\n|[,.;():]|\s-\s|\s(?:au|aux|et|dans|comprenant|represente|representee|ci-apres|designe|designee|sont|est|qui|destin[a-zé]*)\b))/;

  /* Annexes jointes au bail (diagnostics, état des lieux, notice, règlement de copropriété…) : elles citent d'autres
     dates, d'autres montants et les règles générales de la loi, qui tromperaient la lecture. On s'arrête à la première
     page (après la première) qui commence par le titre d'une annexe. Titres sans ambiguïté : partout. Titres qui
     peuvent aussi être une clause du bail : après la signature du bail, ou si un titre sans ambiguïté suit plus loin.
     Rien n'est coupé si ce qui précède ne ressemble pas à un bail. */
  const ANX_FORT = /^(?:annexe\b[^a-z]{0,12})?(?:dossier de diagnostics? techniques?|diagnostic de performance energetique|diagnostic (?:amiante|termites?|plomb|bruit)|constat de risque d'exposition au plomb|etat de l'installation interieure d|etat des risques (?:et pollutions|naturels|technologiques)|notice d'information relative aux droits|inventaire (?:precis et limitatif )?des categories de charges|etat (?:previsionnel|recapitulatif) des travaux)/;
  const ANX_FAIBLE = /^(?:annexe\b[^a-z]{0,12})?(?:reglement de copropriete|etat descriptif de division|etat des lieux (?:d'entree|de sortie)|acte de caution|engagement de caution|attestation d'assurance|notice d'information)/;
  const SIGNE = /\bfait a [a-z]|\bfait en (?:deux|trois|quatre|\d) |\ben (?:deux|trois|quatre|\d) exemplaires|\blu et approuve|\bbon pour accord|\bsignature du (?:bailleur|preneur|locataire)/;
  const annexeDes = pages => {
    let premier = 0;
    for (let i = 1; i < pages.length; i++) {
      const tete = fold(pages[i]).split('\n').map(x => x.trim()).filter(Boolean).slice(0, 3);
      const nf = tete.filter(x => ANX_FORT.test(x)).length, nb = tete.filter(x => ANX_FAIBLE.test(x)).length;
      if (!nf && !nb || nf + nb > 1) continue; // plusieurs titres en tête : liste des annexes dans le bail
      const fort = nf > 0;
      if (!premier) {
        const avant = fold(pages.slice(0, i).join('\n')).replace(/\s+/g, ' ');
        if (!/\bloyer/.test(avant) || !/\bbail\b|\blocation\b/.test(avant)) return 0;
        if (fort || SIGNE.test(avant)) return i + 1;
        premier = i + 1;
      } else if (fort) return premier;
    }
    return 0;
  };

  /* En-têtes et pieds de page répétés (« Bail – paraphes », « Page 2 / 5 ») : ils s'intercalent au milieu des phrases.
     On retire les lignes du haut ou du bas des pages qui reviennent sur au moins la moitié des pages. */
  const EDGE = /^(?:page\s*)?#\s*(?:\/|sur)\s*#$|^page\s*#$|^paraphes?\b|^initiales?\b/;
  const sansEntetes = pages => {
    const key = l => fold(l).replace(/\d+/g, '#').replace(/[\s_.…-]+/g, ' ').trim();
    const edges = p => { const ix = p.split('\n').map((l, i) => [l, i]).filter(([l]) => l.trim()); return [...ix.slice(0, 2), ...ix.slice(-2)]; };
    const cnt = new Map();
    if (pages.length >= 2) for (const p of pages) for (const k of new Set(edges(p).map(([l]) => key(l)))) if (k.length >= 4 && k.length <= 120) cnt.set(k, (cnt.get(k) || 0) + 1);
    const need = Math.max(2, Math.ceil(pages.length * 0.6));
    return pages.map((p, pi) => {
      const ls = p.split('\n'), drop = new Set();
      // Jamais un titre d'annexe (« État des lieux d'entrée ») : il sert à repérer où finit le bail.
      for (const [l, i] of edges(p)) { const k = key(l); if (EDGE.test(k) || ((cnt.get(k) || 0) >= need && !(pi === 0 && i === edges(p)[0][1]) && !ANX_FORT.test(k) && !ANX_FAIBLE.test(k))) drop.add(i); }
      return drop.size ? ls.filter((l, i) => !drop.has(i)).join('\n') : p;
    });
  };
  /* Formulaire en tableau (« Destination | salon de thé ») : le texte lu n'a pas de deux-points entre l'intitulé et la valeur.
     On l'ajoute (« Destination : salon de thé ») quand le document a au moins trois lignes de ce genre. */
  const LBL = new RegExp('^(?:(?:article|art\\.?|chapitre|titre)\\s+[\\divx]+\\s*[-.:]?\\s*|[ivx]{1,5}\\s*[-.)]\\s*|\\d{1,2}\\s*[-.)]\\s*)?(?:le |la |les )?(?:nom(?: et prenoms?)?(?: ou (?:denomination|raison sociale))? (?:du ou des|du|des|de la) (?:bailleu\\w*|locataires?|preneurs?)(?:\\(s\\))?|domicile du bailleur|qualite du bailleur|(?:le |la |les )?(?:bailleu(?:r|rs|resse)|preneur|locataires?|proprietaires?(?: \\(bailleur\\))?)'
    + '|destination(?: des (?:lieux|locaux))?|activites?(?: autorisees?| exercees?)?|locaux(?: loues| vides| meubles)?|logement(?: loue| meuble| vide| nu)?|adresse(?: du logement| des locaux| du bien)?|designation(?: des locaux| du logement)?|objet|localisation du logement'
    + '|duree(?: du bail| du contrat)?|date (?:d\'effet|de prise d\'effet|de debut)|prise d\'effet|montant du loyer(?: mensuel)?|loyer(?: mensuel| annuel| trimestriel)?(?: hors charges| hc| ht| hors taxes)*'
    + '|charges(?: recuperables| mensuelles)?|provisions? sur charges|depot de garantie|taxe fonciere|impots(?: et taxes)?|tva|indexation|revision|indice(?: de reference| de base)?'
    + '|surface(?: habitable)?|superficie|nombre de pieces(?: principales)?|chauffage|classe (?:energie|energetique)|etiquette energie|dpe)(?= )');
  const NOLBL = /^ (?:de|du|des|d'|et|a|au|aux|en|est|sont|sera|seront|pour|par|peut|pourra|ne|n'|qui|que|se|s'|sur|dans|doit|devra|sans|avec)\b/;
  const formLabels = pages => {
    const hits = [];
    pages.forEach((p, pi) => { const ls = p.split('\n');
      ls.forEach((l, i) => { if (l.includes(':') || !/\p{Ll}/u.test(l)) return; const f = fold(l), m = LBL.exec(f); if (!m || NOLBL.test(f.slice(m[0].length)) || f.length < m[0].length + 2) return;
        // Pas une phrase coupée en fin de ligne : la ligne d'avant finit une phrase, est un titre, ou est elle-même une rubrique.
        const prev = i ? ls[i - 1].trim() : '', last = hits[hits.length - 1];
        if (prev && !/[.;:!?»)]$/.test(prev) && /\p{Ll}/u.test(prev) && !(last && last[0] === pi && last[1] === i - 1)) return;
        hits.push([pi, i, m[0].length]); }); });
    if (hits.length < 3) return pages;
    const out = pages.map(p => p.split('\n'));
    for (const [pi, i, n] of hits) out[pi][i] = out[pi][i].slice(0, n) + ' :' + out[pi][i].slice(n);
    return out.map(ls => ls.join('\n'));
  };

  function lire(pagesIn, opt) {
    opt = opt || {};
    const T0 = opt.today || new Date();
    const tout = formLabels(sansEntetes((pagesIn || []).map(clean))), anx = annexeDes(tout);
    const pages = anx ? tout.slice(0, anx - 1) : tout, annexes = anx ? { de: anx, a: tout.length } : null;
    const starts = []; let T = '';
    pages.forEach(p => { starts.push(T.length); T += p + '\n'; });
    const F = fold(T), G = F.replace(/\n/g, ' ');
    const letters = (T.match(/\p{L}/gu) || []).length;
    const R = {}, W = [];

    const pageOf = i => { let k = 0; while (k + 1 < starts.length && starts[k + 1] <= i) k++; return k + 1; };
    const lineStart = i => { const k = T.lastIndexOf('\n', i - 1); return k < 0 ? 0 : k + 1; };
    const lineEnd = i => { const k = T.indexOf('\n', i); return k < 0 ? T.length : k; };
    const excerpt = (a, b) => {
      b = Math.max(b, a + 1);
      let s = lineStart(a), e = lineEnd(b - 1), pre = '', post = '';
      if (a - s > 80) { s = T.indexOf(' ', a - 70) + 1 || a - 70; pre = '…'; }
      if (e - b > 70) { const k = T.indexOf(' ', b + 50); e = k > 0 && k < b + 80 ? k : b + 60; post = '…'; }
      let x = T.slice(s, e).replace(/\s*\n\s*/g, ' ').trim();
      if (x.length > 230) { x = x.slice(0, 228) + '…'; post = ''; }
      return pre + x + post;
    };
    const put = (k, v, a, b, extra) => {
      if (R[k] || v == null || v === '' || (typeof v === 'number' && isNaN(v))) return;
      while (a < b - 1 && /\s/.test(T[a] || '')) a++;
      R[k] = Object.assign({ v, page: pageOf(a), ex: excerpt(a, b) }, extra || {});
    };
    // Fin de la rubrique : la ligne suivante qui commence une autre rubrique (a), 2°, 3., B., IV., Article…).
    const ITEM = /\n\s*(?:[a-h]\)|[1-9]\s?°|\d{1,2}\.\s|[a-h]\.\s|[ivx]{1,5}\.\s|article\b|-\s|•)/g;
    const cut = (from, to) => { ITEM.lastIndex = from; const m = ITEM.exec(F); return m && m.index < to ? m.index : to; };
    const scan = (anchors, take, win) => {
      for (const re of anchors) {
        const S = re.source.includes('\\n') ? F : G;
        re.lastIndex = 0; let m;
        while ((m = re.exec(S))) {
          const a = m.index, b = a + m[0].length;
          const r = take(b, cut(b, Math.min(F.length, b + (win || 160))), a, m);
          if (r) return Object.assign({ a }, r);
          if (!m[0].length) re.lastIndex++;
        }
      }
      return null;
    };

    /* Montants : « 680 euros », « 590,00 € », « 1 180 € », « 1.150,00 € », « 680 (six cent…) euros » */
    const AMT = /(\d{1,3}(?:[ .\n]\d{3})+|\d+)(?:,(\d{1,2})(?!\d)|\.(\d{2})(?!\d))?(?:\s*\([^)\n]{0,90}\))?\s*\)?\s*(?:€|euros?\b|eur\b)/g;
    const amounts = (from, to, annual) => {
      const out = []; AMT.lastIndex = from; let m;
      while ((m = AMT.exec(F)) && m.index < to) {
        if (/\d/.test(F[m.index - 1] || '') || (/[,.]/.test(F[m.index - 1] || '') && /\d/.test(F[m.index - 2] || ''))) { AMT.lastIndex = m.index + 1; continue; }
        const j = m.index + m[0].length, after = F.slice(j, j + 16);
        if (/^\s*(?:\/|par |le |du )\s*m(?:2|²|etre)/.test(after) || /^\s*m(?:2|²)\b/.test(after) || (!annual && /^\s*(?:\/\s*an\b|par an\b|annuel)/.test(after))) continue;
        const ent = parseInt(m[1].replace(/[ .\n]/g, ''), 10), dec = m[2] ? +m[2] / (m[2].length === 1 ? 10 : 100) : m[3] ? +m[3] / 100 : 0;
        out.push({ v: Math.round((ent + dec) * 100) / 100, i: m.index, j });
      }
      return out;
    };
    const amountIn = (from, to) => amounts(from, to)[0] || null;

    /* Dates : « 01/09/2024 », « 1er septembre 2024 » */
    const D1 = /\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4}|\d{2})\b/g;
    const D2 = new RegExp(`\\b(1\\s?er|ler|premier|\\d{1,2})\\s+(${MOIS.join('|')})\\s+(\\d{4})\\b`, 'g');
    // « le quinze septembre deux mille vingt-trois »
    const D3 = new RegExp(`\\b(1\\s?er|premier|${N39})\\s+(${MOIS.join('|')})\\s+deux[\\s-]+mille(?:[\\s-]+(${N39}))?`, 'g');
    const dateIn = (from, to) => {
      let best = null;
      for (const re of [D1, D2, D3]) {
        re.lastIndex = from; let m;
        while ((m = re.exec(F)) && m.index < to) {
          const dt = re === D1 ? mkDate(+m[1], +m[2], +m[3]) : re === D2 ? mkDate(dayNum(m[1]), MOIS.indexOf(m[2]) + 1, +m[3])
            : mkDate(/^1/.test(m[1]) ? 1 : motsNb(m[1]), MOIS.indexOf(m[2]) + 1, 2000 + (m[3] ? motsNb(m[3]) : 0));
          if (dt) { if (!best || m.index < best.i) best = { v: dt, i: m.index, j: m.index + m[0].length }; break; }
        }
      }
      return best;
    };

    /* ---------- Nature du document ---------- */
    const count = (re, s) => (s.match(re) || []).length;
    const sCom = count(/bail commercial|l\.? ?145-\d|code de commerce|fonds de commerce|propriete commerciale|baux commerciaux|indice des loyers commerciaux/g, G);
    const sPro = count(/bail professionnel|usage (?:exclusivement )?professionnel|article 57 a\b/g, G);
    const sHab = count(/6 juillet 1989|89-462|residence principale|usage d'habitation|bail d'habitation|location (?:d'un |de )?logement|contrat de location|logement (?:meuble|nu|vide)|locataire/g, G);
    let kind = 'habitation';
    if (letters < 150) kind = 'vide';
    else if (!/\bbail\b|\blocation\b|\blocataire|\bbailleu|\bpreneur/.test(G)) kind = 'pasbail';
    else if (/bail mobilite/.test(G)) kind = 'mobilite';
    else if (sCom >= 2 && sCom > sHab) kind = 'commercial';
    else if (sPro >= 2 && sPro > sHab) kind = 'professionnel';
    if (kind === 'vide' || kind === 'pasbail') return { kind, fields: R, warn: W, letters, pages: pages.length, annexes };
    // Formulaire imprimé rempli à la main, puis scanné : la reconnaissance de texte ne lit pas l'écriture manuscrite.
    // On le reconnaît aux pointillés restés dans le texte lu (« né(e) le………… »). Rien n'est rempli : mieux vaut une case vide qu'une erreur.
    {
      const nOcr = Array.isArray(opt.ocrPages) ? opt.ocrPages.length : opt.ocrPages == null ? -1 : +opt.ocrPages;
      const dots = (T.match(/\.{5,}|…{2,}|_{5,}/g) || []).length;
      if (nOcr >= Math.max(1, pages.length / 2) && dots >= 5 && dots >= 2 * pages.length) return { kind: 'manuscrit', fields: R, warn: W, letters, pages: pages.length, annexes };
    }
    // Fiche d'un local commercial : on lit le bail comme un bail commercial, sauf s'il cite la loi de 1989.
    const habLaw = /6 juillet 1989|89-462/.test(G);
    if (opt.com && kind === 'habitation' && !habLaw) kind = 'commercial';
    const comMode = kind === 'commercial' || (!!opt.com && kind === 'professionnel');

    /* ---------- Bail commercial : période, loyer, charges, durée, indice, TVA, taxe foncière, activité ---------- */
    if (comMode) {
      const perOf = (pre, post) => /annuel|par an\b|l'an\b|par annee/.test(pre) ? 12 : /trimestriel/.test(pre) ? 3 : /mensuel/.test(pre) ? 1
        : /^[\s,.]*(?:(?:h\.?\s?t\.?|hors (?:taxes?|tva|charges)|h\.?\s?c\.?|et)[\s,.]*)*(?:par an\b|l'an\b|annuel|par annee)/.test(post) ? 12
        : /^[\s,.]*(?:(?:h\.?\s?t\.?|hors (?:taxes?|tva|charges)|h\.?\s?c\.?|et)[\s,.]*)*(?:par trimestre|trimestriel)/.test(post) ? 3
        : /^[\s,.]*(?:(?:h\.?\s?t\.?|hors (?:taxes?|tva|charges)|h\.?\s?c\.?|et)[\s,.]*)*(?:par mois|mensuel)/.test(post) ? 1 : 0;
      const pay = /(?:payable|payables|payer|paiement|acquitte|acquittera|regle|reglera|exigible|versera|verse)[^.]{0,90}?(mensuellement|trimestriellement|semestriellement|annuellement|par mois|par trimestre|chaque mois|chaque trimestre|par termes? (?:mensuels?|trimestriels?)|par trimestres?|par semestres?|chaque semestre|par an\b|chaque annee)/.exec(G);
      let horsPer = false;
      if (pay) {
        const w = pay[1], i = pay.index + pay[0].length - w.length;
        if (/semestr|annuel|an\b|annee/.test(w)) { horsPer = true; W.push(`Le bail prévoit un paiement ${/semestr/.test(w) ? 'par semestre' : 'une fois par an'} (page ${pageOf(i)}) : l’outil gère le paiement au mois ou au trimestre. Choisissez la période et indiquez le loyer à la main.`); }
        else put('periode', /mois|mensuel/.test(w) ? 'mois' : 'trimestre', i, i + w.length);
      }
      // Loyer : le montant qui suit « loyer », de préférence le loyer annuel, ramené à chaque échéance.
      const cands = []; const LR = /\bloyer\b/g; let m;
      while ((m = LR.exec(G)) && cands.length < 12) {
        const b = m.index + m[0].length, am = amounts(b, Math.min(G.length, b + 260), true)[0];
        if (!am || am.v < 100 || am.v > 5000000) continue;
        const pre0 = G.slice(Math.max(0, m.index - 40, G.lastIndexOf('. ', m.index) + 1), am.i);
        if (/garantie|depot|plancher|caution|indemnite|penalite|droit d'entree|pas-de-porte|pas de porte|charges? (?:et|ou) |provision/.test(pre0)) continue;
        // Loyer binaire : « loyer minimum garanti annuel de 36 000 € » + un pourcentage du chiffre d'affaires.
        const mini = /minimum/.test(pre0);
        if (mini && !/loyer (?:de base )?minimum garanti|minimum garanti/.test(G.slice(m.index, am.i))) continue;
        if (/^[^.]{0,20}(?:de reference|precedent|ancien)/.test(G.slice(b, b + 30))) continue;
        if (/precedemment|precedent|anterieur|ancien(?:ne)? (?:bail|loyer|locataire|preneur|occupant)/.test(G.slice(Math.max(G.lastIndexOf('. ', m.index), m.index - 150), m.index))) continue;
        const ctx = G.slice(Math.max(0, m.index - 30, G.lastIndexOf('. ', m.index) + 1), am.i);
        cands.push({ v: am.v, a: m.index, i: am.i, j: am.j, per: perOf(G.slice(m.index, am.i), G.slice(am.j, am.j + 40)), mini,
          neuf: /porte a|nouveau loyer|desormais|ramene a|augmente a|reevalue a|fixe a compter|a compter du[^.]{0,40}loyer/.test(ctx), init: /\binitial|d'origine|de depart/.test(ctx) });
      }
      const pick = a => a.find(c => c.per === 12) || a.find(c => c.per) || a[0];
      // Un avenant cite l'ancien loyer (« loyer initial de… ») puis le nouveau (« porté à… ») : on garde le nouveau.
      const lc = pick(cands.filter(c => c.neuf && !c.mini)) || pick(cands.filter(c => !c.init && !c.mini)) || pick(cands.filter(c => !c.mini)) || pick(cands);
      if (lc && !horsPer) {
        let per = R.periode ? (R.periode.v === 'mois' ? 1 : 3) : 0, note = '';
        if (!per) { per = lc.per === 1 ? 1 : 3; put('periode', per === 1 ? 'mois' : 'trimestre', lc.a, lc.j, { how: 'deduit', note: lc.per === 1 || lc.per === 3 ? `le loyer est fixé ${per === 1 ? 'par mois' : 'par trimestre'} : vérifiez qu’il se paie bien ainsi` : 'le bail ne dit pas clairement la période de paiement : vérifiez' }); }
        const src = lc.per || per, v = Math.round(lc.v * per / src * 100) / 100;
        if (!lc.per) note = 'le bail ne dit pas si ce montant est annuel, trimestriel ou mensuel : vérifiez';
        else if (src !== per) note = `${src === 12 ? 'loyer annuel' : src === 3 ? 'loyer trimestriel' : 'loyer mensuel'} de ${fr(lc.v)} €, ramené ${per === 3 ? 'au trimestre' : 'au mois'}`;
        if (lc.mini) note = (note ? note + ' ; ' : '') + 'c’est le loyer minimum garanti : une part variable (selon le chiffre d’affaires) peut s’y ajouter, vérifiez';
        // Nouveau loyer d'un avenant : sa date d'effet, pas celle du bail d'origine.
        let depuis = null;
        if (lc.neuf) { const s0 = G.lastIndexOf('. ', lc.a), dd = dateIn(s0 < 0 ? 0 : s0 + 2, lc.j + 80); if (dd) depuis = dd.v; }
        put('loyer', v, lc.a, lc.j, note || depuis ? Object.assign(note ? { note } : {}, depuis ? { depuis } : {}) : null);
        const per2 = per;
        // Provision pour charges, ramenée à la même période.
        const ch = scan([/provisions? (?:annuelles? |trimestrielles? |mensuelles? )?(?:(?:sur|pour|de|des|au titre des) )+charges/g, /forfait (?:annuel |trimestriel |mensuel )?(?:de |des |pour )?charges/g,
          /\bcharges\s*:\s*(?:une |un |le |la )?(?:provisions?|forfait)(?: (?:annuel|trimestriel|mensuel)(?:le)?s?)?/g, /\bprovisions? (?:annuelles?|trimestrielles?|mensuelles?)(?= (?:de|d'un montant de) )/g],
          (b, to, a) => {
            // « provision trimestrielle de 600 euros » seule : seulement si la phrase parle de charges.
            if (!/charges/.test(G.slice(a, b)) && !/charges/.test(G.slice(Math.max(G.lastIndexOf('. ', a), a - 250), a))) return null;
            const am = amounts(b, Math.min(to, b + 160), true)[0]; return am && am.v > 0 && am.v < 1000000 ? { v: am.v, b: am.j, per: perOf(G.slice(a, am.i), G.slice(am.j, am.j + 40)), forf: /forfait/.test(G.slice(a, b)) } : null; }, 160);
        if (ch) {
          const s2 = ch.per || per2, cv = Math.round(ch.v * per2 / s2 * 100) / 100;
          put('charges', cv, ch.a, ch.b, ch.per && s2 !== per2 ? { note: `${s2 === 12 ? 'montant annuel' : s2 === 3 ? 'montant trimestriel' : 'montant mensuel'} de ${fr(ch.v)} €, ramené ${per2 === 3 ? 'au trimestre' : 'au mois'}` } : !ch.per ? { note: 'période du montant non précisée : vérifiez' } : null);
          put('chargesMode', ch.forf ? 'forfait' : 'provision', ch.a, ch.b);
        }
      }
      // Durée : 9, 10 ou 12 ans ; bail dérogatoire de 3 ans au plus.
      const DR = /(?:duree|pour une periode|consenti(?:e)? (?:et accepte(?:e)? )?pour|conclu(?:e)? pour|loue(?:e)? pour|(?:bail|contrat) est fait pour|accorde(?:e)? pour)[^.]{0,90}?\b(un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix-huit|dix|douze|vingt-trois|vingt-quatre|trente-six|\d{1,3})\s*(?:\(\s*\d{1,3}\s*\)\s*)?(annees|ans|mois)\b/g;
      while ((m = DR.exec(G))) {
        const pre = G.slice(m.index, m.index + m[0].length);
        if (/preavis|conge|garantie|travaux|essai|au moins|minimum|minimale|maximum|maximale|inferieure|superieure|n'excedant|ne pouvant|ne peut/.test(pre)) continue;
        const n = NB[m[1]] || +m[1], months = /^an|^annee/.test(m[2]) ? n * 12 : n;
        if (DUREES_COM.includes(months)) { put('duree', months, m.index, m.index + m[0].length); break; }
        if (months > 0 && months < 36) { W.push(`Le bail indique une durée de ${months} mois (page ${pageOf(m.index)}) : choisissez la durée la plus proche à la main.`); break; }
        if (months > 36 && months <= 300 && months % 12 === 0) { W.push(`Le bail indique une durée de ${months / 12} ans (page ${pageOf(m.index)}). La fiche propose 9, 10 ou 12 ans, ou 3 ans au plus pour un bail dérogatoire : vérifiez le type de bail et choisissez la durée à la main.`); break; }
      }
      if (!R.duree && /bail derogatoire|l\.? ?145-5\b|en derogation (?:au|aux dispositions du) statut/.test(G)) W.push('Ce bail semble être un bail dérogatoire (trois ans au plus) : vérifiez la durée.');
      // Indice, trimestre et année de l'indice de base.
      const IDXR = [['ILC', /\bilc\b|indice des loyers commerciaux/g], ['ILAT', /\bilat\b|indice des loyers des activites tertiaires/g], ['ICC', /\bicc\b|indice (?:insee |national |de l'insee )*du cout de la construction/g]];
      const ctx = []; const CR = /indexation|indexe(?:e|s)?\b|echelle mobile|variation de l'indice|revision/g; while ((m = CR.exec(G))) ctx.push(m.index);
      let ix = null;
      for (const [code, re] of IDXR) { re.lastIndex = 0; let h, firstH = null;
        while ((h = re.exec(G))) { if (!firstH) firstH = h; if (ctx.some(p => p >= h.index - 700 && p <= h.index + 300)) break; }
        const hit = h || firstH; if (hit && (!ix || (h && !ix.ctx) || (!!h === ix.ctx && hit.index < ix.i))) ix = { code, i: hit.index, j: hit.index + hit[0].length, ctx: !!h }; }
      if (ix) {
        put('indice', ix.code, ix.i, ix.j);
        // D'abord la phrase qui cite l'indice (« révisé tous les trois ans en fonction de l'indice… »), puis ses alentours.
        const s0 = G.lastIndexOf('. ', ix.i), s1 = G.indexOf('. ', ix.j), sen = G.slice(s0 < 0 ? 0 : s0 + 2, s1 < 0 ? G.length : s1);
        const AN = /chaque annee|annuellement|tous les ans|date anniversaire|echelle mobile|indexation annuelle/, TRI = /tous les trois ans|triennal/;
        const win = AN.test(sen) || TRI.test(sen) ? sen : G.slice(Math.max(0, ix.i - 400), ix.j + 500);
        put('indexation', AN.test(win) ? 'annuelle' : TRI.test(win) ? 'triennale' : 'annuelle', ix.i, ix.j, AN.test(win) || TRI.test(win) ? null : { how: 'deduit', note: 'le bail cite un indice sans dire clairement la fréquence : vérifiez' });
        const QY = /\b(1 ?er|ler|premier|1|2 ?(?:e|eme|nd)?|deuxieme|second|3 ?(?:e|eme)?|troisieme|4 ?(?:e|eme)?|quatrieme)\s+trimestre\s+(?:de l'annee\s+|de\s+|)?((?:19|20)\d\d)\b|\bt([1-4])\s*((?:19|20)\d\d)\b|\btrimestre\s*([1-4])\s*(?:de\s+)?((?:19|20)\d\d)\b/g;
        QY.lastIndex = Math.max(0, ix.i - 400); let q;
        while ((q = QY.exec(G)) && q.index < ix.j + 900) {
          const qq = q[1] ? qOf(q[1].replace(/\s/g, '')) : +(q[3] || q[5]), yy = +(q[2] || q[4] || q[6]);
          if (!(qq >= 1 && qq <= 4)) continue;
          const after = G.slice(q.index + q[0].length, q.index + q[0].length + 40), vm = /^[^0-9]{0,22}?(\d{3,4}(?:[,.]\d{1,2})?)\b/.exec(after);
          const val = vm ? parseFloat(vm[1].replace(',', '.')) : null;
          put('trim', qq, q.index, q.index + q[0].length);
          if (yy >= 2000 && yy <= T0.getFullYear()) put('idxAn', yy, q.index, q.index + q[0].length + (vm ? vm.index + vm[0].length : 0), val && val > 50 && val < 5000 ? { val } : null);
          break;
        }
      }
      // TVA
      const tvaNo = /(?:tva|taxe sur la valeur ajoutee)\s*:\s*(?:non applicable|neant|sans objet|non)\b|(?:tva|taxe sur la valeur ajoutee)[^.]{0,60}n'ayant pas opte|n'ayant pas opte[^.]{0,40}(?:tva|taxe sur la valeur ajoutee)|hors (?:du )?champ (?:d'application )?de la (?:tva|taxe sur la valeur ajoutee)|non (?:assujetti|soumis)\w* a la (?:tva|taxe sur la valeur ajoutee)|n'(?:est|a) pas (?:assujetti|soumis|opte)\w*[^.]{0,30}(?:tva|taxe sur la valeur ajoutee)|exonere\w* de (?:la )?(?:tva|taxe sur la valeur ajoutee)|sans (?:tva|taxe sur la valeur ajoutee)/.exec(G);
      const tvaYes = /assujetti\w* a la (?:tva|taxe sur la valeur ajoutee)|(?:tva|taxe sur la valeur ajoutee) en sus|majore\w* de la (?:tva|taxe sur la valeur ajoutee)|augmente\w* de la (?:tva|taxe sur la valeur ajoutee)|option (?:pour|a) la (?:tva|taxe sur la valeur ajoutee)|soumis\w* a la (?:tva|taxe sur la valeur ajoutee)|outre la (?:tva|taxe sur la valeur ajoutee)|(?:tva|taxe sur la valeur ajoutee) au taux|soumett\w*[^.]{0,30}? a la (?:tva|taxe sur la valeur ajoutee)|opte\w* pour (?:l'assujettissement|la (?:tva|taxe sur la valeur ajoutee)|l'application de la (?:tva|taxe sur la valeur ajoutee))/.exec(G);
      if (tvaNo) put('tva', false, tvaNo.index, tvaNo.index + tvaNo[0].length);
      else if (tvaYes) put('tva', true, tvaYes.index, tvaYes.index + tvaYes[0].length);
      // Taxe foncière à la charge du locataire ?
      { const TF = /taxes? foncieres?|impots? fonciers?/g; let t1;
        while ((t1 = TF.exec(G))) {
          const a = Math.max(G.lastIndexOf('. ', t1.index) + 2, t1.index - 250), e0 = G.indexOf('. ', t1.index), b = e0 < 0 ? Math.min(G.length, t1.index + 250) : Math.min(e0, t1.index + 250), sen = G.slice(a, b);
          if (/a la charge (?:exclusive )?du bailleur|bailleur (?:conserve|supporte|supportera|assume|prend en charge)|supportee? par le bailleur/.test(sen)) { put('tfLoc', false, t1.index, t1.index + 13); break; }
          if (/(?:preneur|locataire)[^.]{0,100}(?:rembours|supporter|supportera|prendra en charge|aura a sa charge|acquitter|acquittera|paiera|payer)|a la charge (?:exclusive )?du (?:preneur|locataire)|rembours\w* (?:au bailleur )?par le (?:preneur|locataire)|incomb\w* au (?:preneur|locataire)|supportee? par le (?:preneur|locataire)|(?:re)?factur\w* au (?:preneur|locataire)|mise? a la charge du (?:preneur|locataire)/.test(sen)) { put('tfLoc', true, t1.index, t1.index + 13); break; }
        } }
      // Activité (destination des locaux)
      { const DA = /(?:destin(?:e|es|ee|ees|ation)\b[^.]{0,50}?\b(?:exclusivement |uniquement |principalement )?(?:a l'(?:usage|activite|exercice|exploitation)(?: exclusive?)? (?:de |d'|du |des )|a usage (?:exclusif )?(?:de |d'|du )|aux? activites? (?:de |d'|du |des )|au |aux |a (?!usage|titre|compter|partir|la condition|l'exclusion|toute))|activite (?:autorisee|exercee|du preneur)\s*:|usage exclusif (?:de |d'|du )|\b(?:destination(?: des (?:lieux|locaux))?|activites?(?: autorisees?| exercees?)?)\s*[:–]\s*|(?:loue(?:e|s|es)?|consenti) pour (?:l'exploitation|l'exercice|l'activite) (?:de |d'|du |des )|\b(?:pour|que) l'(?:activite|exploitation|exercice)(?: exclusive?)? (?:de |d'|du |des ))\s*/g;
        while ((m = DA.exec(G))) {
          const from = m.index + m[0].length; let x = T.slice(from, from + 160).replace(/\s*\n\s*/g, ' ').split(/[.;(]/)[0].replace(/\s+/g, ' ');
          x = x.replace(/^(?:la |le |l'|les |une |un |des |d'|de |du )/i, '').replace(/^(?:activit[ée]s? |usage |exploitation |exercice )(?:de |d'|du |des )(?:la |le |l')?/i, '')
            .replace(/^(?:(?:d'|l')?un |le )?(?:fonds de )?commerce (?:de |d'|du |des )(?:la |le |l')?/i, '');
          x = x.replace(/,?\s+(?:[àa] l'exclusion|et pour|pour (?:lesquel|laquel)|sous r[ée]serve|conform[ée]ment|ainsi que (?:toutes?|tous)|telle que|tel que|et (?:plus )?g[ée]n[ée]ralement|ou toute|[àa] l'exception)\b.*$/i, '').replace(/[\s,:-]+$/, '').trim();
          if (x.length >= 3 && x.length <= 90 && /\p{L}{3}/u.test(x) && !/^(?:cet|ce |ces |cette |exclusivement|uniquement|usage|activite|locaux|lieux|present|a |au )\b/i.test(fold(x))) { put('activite', x[0].toUpperCase() + x.slice(1), m.index, from + x.length); break; }
        }
        // Sans rubrique « destination » : « une boutique…, à usage de quincaillerie, droguerie ».
        const DA2 = /\ba usage (?:exclusif )?(?:de |d'|du )(?!habitation|bureaux? (?:et|ou) d'habitation)/g;
        while (!R.activite && (m = DA2.exec(G))) {
          const from = m.index + m[0].length; let x = T.slice(from, from + 120).replace(/\s*\n\s*/g, ' ').split(/[.;(]/)[0].replace(/\s+/g, ' ');
          x = x.replace(/,\s+(?:pour (?:une|un|neuf|dix|douze|trois|six|\d)|moyennant|[àa] compter|d'une (?:surface|superficie)|sis|situ[ée]|comprenant|le tout|dans (?:un|le|l'))\b.*$/i, '').replace(/[\s,:-]+$/, '').trim();
          if (x.length >= 3 && x.length <= 60 && /\p{L}{3}/u.test(x) && !/^(?:habitation|commercial|professionnel|mixte|exclusif)\b/i.test(fold(x))) put('activite', x[0].toUpperCase() + x.slice(1), m.index, from + x.length);
        } }
      // Clause d'indexation qui ne joue qu'à la hausse : réputée non écrite (Cass. 3e civ., 14 janvier 2016, n° 14-24.681).
      { const hs = /(?:indexation|indice|indexe)[^.]{0,160}?(?:qu'en cas de hausse|qu'a la hausse|uniquement a la hausse|seulement a la hausse)|(?:ne pourra|ne saurait|ne peut)(?: en aucun cas| jamais)?(?: etre)? inferieur au loyer (?:de l'annee |de la periode )?precedent/.exec(G);
        if (hs && R.indice) W.push(`Le bail prévoit que l’indexation ne joue qu’à la hausse (page ${pageOf(hs.index)}). Les tribunaux jugent cette stipulation non écrite (Cass. 3e civ., 14 janvier 2016) : si l’indice baisse, le loyer baisse aussi. L’outil calcule donc l’indexation dans les deux sens.`); }
    }

    /* ---------- Loyer ---------- */
    const okLoyer = (a, b) => !/^\s*(?:de reference|annuel|de la periode|du logement objet|du dernier|acquitte|precedent)/.test(G.slice(b, b + 30)) &&
      !/(?:complement|reference|montant total|dernier|precedent|ancien|hors)\s+(?:de |du |d')?$/.test(G.slice(Math.max(0, a - 24), a));
    const loy = scan([
      /montant du loyer(?: mensuel| principal| de base| initial| hors charges| hc)*/g,
      /loyer (?:mensuel |principal |de base |nu |initial )*(?:hors charges|h\.? ?c\.?\b)/g,
      /loyer (?:principal |de base |initial )?mensuel/g,
      /moyennant (?:un|le) loyer/g,
      /\bloyer (?:initial |de base |principal )?(?:est |sera )?(?:fixe|convenu|consenti)/g,
      /\bloyer (?:mensuel )?(?:est|sera) (?:de|egal a)\b|\bloyer (?:mensuel )?s'eleve a/g,
      /(?:^|\n)\s*loyer\s*:?/g, /\bloyer\s*:/g
    ], (b, to, a) => {
      if (!okLoyer(a, b)) return null;
      const m = amountIn(b, Math.min(to, b + 140));
      return m && m.v >= 30 && m.v <= 30000 ? { v: m.v, b: m.j } : null;
    });
    if (comMode) {}
    else if (loy) {
      // « Loyer du logement : 900 €. Loyer du garage : 60 €. Soit un loyer total de 960 € » : le loyer dû est le total.
      const tm = /\b(?:soit un |pour un )?loyer (?:mensuel )?(?:total|global)(?: mensuel)?(?: de| :|\s*=)?/.exec(G), tot = tm && amountIn(tm.index + tm[0].length, tm.index + tm[0].length + 40);
      if (tot && tot.v > loy.v && tot.v < loy.v * 2 && /garage|parking|stationnement|\bcave\b|\bbox\b|annexe/.test(G.slice(Math.max(0, tm.index - 300), tm.index))
        && !/charges? comprises?|\bc\.?c\.?\b|toutes charges|y compris (?:les )?charges|avec (?:les )?charges/.test(G.slice(tm.index, tot.j + 40)))
        put('loyer', tot.v, tm.index, tot.j, { note: `loyer total : ${fr(loy.v)} € pour le logement, le reste pour le garage, le parking ou la cave : vérifiez` });
      else put('loyer', loy.v, loy.a, loy.b);
    }
    else {
      const an = scan([/loyer annuel(?: hors charges)?/g], (b, to) => {
        const m = amounts(b, Math.min(to, b + 140), true)[0];
        return m && m.v >= 360 && m.v <= 360000 ? { v: Math.round(m.v / 12 * 100) / 100, b: m.j } : null;
      });
      if (an) put('loyer', an.v, an.a, an.b, { note: 'loyer annuel divisé par 12' });
    }

    /* ---------- Charges ---------- */
    let chMode = '', chOther = false;
    // Case laissée vide dans un modèle de bail : « fixé à : ________ », « ……… ».
    const blankAt = i => /^[^\n]{0,50}?(?:\n[^\n]{0,30}?)?(?:_{3,}|\.{4,}|…{2,}|[-_]{4,})/.test(T.slice(i, i + 90)) && !amountIn(i, i + 64);
    const CH = [
      [/montant (?:mensuel )?(?:du |de )forfait (?:mensuel )?(?:de |des |pour )?charges/g, 'forfait'],
      [/montant (?:des |de la )?provisions? (?:mensuelles? )?(?:(?:sur|pour|de|des) )+charges/g, 'provision'],
      [/provisions? (?:mensuelles? )?(?:(?:sur|pour|de|des) )+charges(?: recuperables)?/g, 'provision'],
      [/forfait (?:mensuel )?(?:de |des |pour )?charges|charges (?:mensuelles )?forfaitaires?/g, 'forfait'],
      [/montant (?:mensuel )?des charges(?: recuperables)?/g, ''],
      [/(?:^|\n)\s*charges(?: mensuelles| recuperables)?\s*:?/g, ''], [/\bcharges(?: en sus| mensuelles| recuperables)?\s*:/g, '']
    ];
    for (const [re, mode] of comMode ? [] : CH) {
      const r = scan([re], (b, to, a) => {
        if (/hors\s*$/.test(F.slice(Math.max(0, a - 6), a))) return null;
        const m = amountIn(b, Math.min(to, b + 120));
        return m && m.v >= 0 && m.v <= 5000 ? { v: m.v, b: m.j } : null;
      });
      if (r) {
        put('charges', r.v, r.a, r.b); chMode = mode;
        if (mode) chOther = (mode === 'forfait' ? /provision/ : /forfait/).test(G.slice(r.a, r.b + 80));
        else { // « Charges : 25 euros par mois à titre de provision », « Charges : forfait de 80 € »
          let e = G.indexOf('. ', r.b); if (e < 0 || e > r.b + 60) e = r.b + 60;
          const w = G.slice(r.a, e), p = /provision/.test(w), f = /forfait/.test(w); if (p !== f) chMode = p ? 'provision' : 'forfait'; }
        break;
      }
    }
    if (!comMode && !R.charges) { // le montant avant les mots : « plus 50 € de charges forfaitaires »
      const m = /\b(plus|outre|et|\+|dont)\s+(\d{1,4}(?:[,.]\d{1,2})?)\s*(?:€|euros?)\s+(?:de|pour|par mois de|au titre des?)\s+(provisions? (?:sur |pour |de )?charges|charges(?: forfaitaires?| mensuelles| recuperables)?|forfait (?:de |des |pour )?charges)/.exec(G);
      const cv = m && parseFloat(m[2].replace(',', '.'));
      if (m && m[1] !== 'dont') { put('charges', cv, m.index, m.index + m[0].length); chMode = /forfait/.test(m[3]) ? 'forfait' : /provision/.test(m[3]) ? 'provision' : ''; }
      // « Le loyer est de 650 € par mois toutes charges comprises, dont 50 € de charges » : loyer hors charges = 600 €.
      else if (m && loy && R.loyer && R.loyer.v === loy.v && m.index > loy.a && m.index - loy.a < 260 && !/\.\s/.test(G.slice(loy.b, m.index))
        && /charges comprises|toutes charges|\bc\.?c\.?\b|y compris (?:les )?charges|charges incluses/.test(G.slice(loy.a, m.index)) && cv > 0 && cv < loy.v / 2) {
        const hc = Math.round((loy.v - cv) * 100) / 100;
        R.loyer = Object.assign({}, R.loyer, { v: hc, ex: excerpt(loy.a, m.index + m[0].length), note: `le bail donne ${fr(loy.v)} € charges comprises, dont ${fr(cv)} € de charges : loyer hors charges ${fr(hc)} €` });
        put('charges', cv, m.index, m.index + m[0].length); chMode = /forfait/.test(m[3]) ? 'forfait' : /provision/.test(m[3]) ? 'provision' : '';
      }
    }
    const modal = scan([/modalites? de reglement des charges(?: recuperables)?/g], (b, to) => {
      const s = F.slice(b, Math.min(to, b + 170)), p = /provision/.test(s), f = /forfait/.test(s);
      return p !== f ? { v: p ? 'provision' : 'forfait', b: b + Math.min(s.length, 90) } : null;
    }, 170);
    const CHK = '(?:[☒☑■✓✔✗✘]|\\[ ?x ?\\]|\\( ?x ?\\))';
    const box = new RegExp(CHK + '\\s*(?:des\\s+)?(provisions?|forfait)', 'g').exec(G);
    if (comMode && !R.chargesMode && !box && !modal) { const pv = /(?:par |sous forme de |au moyen de )provisions? (?:mensuelles?|trimestrielles?)|provisions? (?:mensuelles?|trimestrielles?) (?:sur|pour|de|au titre des) charges|forfait (?:annuel |trimestriel |mensuel )?(?:de |des |pour )?charges/.exec(G);
      if (pv) put('chargesMode', /forfait/.test(pv[0]) ? 'forfait' : 'provision', pv.index, pv.index + pv[0].length); }
    if (box) put('chargesMode', /^prov/.test(box[1]) ? 'provision' : 'forfait', box.index, box.index + box[0].length);
    else if (modal) put('chargesMode', modal.v, modal.a, modal.b);
    else if (chMode && R.charges) R.chargesMode = { v: chMode, page: R.charges.page, ex: R.charges.ex, note: chOther ? `le bail parle aussi de ${chMode === 'forfait' ? 'provision' : 'forfait'} : vérifiez` : '' };
    else {
      const first = re => { let m; while ((m = re.exec(G))) if (!blankAt(m.index + m[0].length)) return m; return null; };
      const fo = first(/forfait (?:mensuel )?(?:de |des )?charges|charges forfaitaires/g),
        pr = first(/provisions? (?:mensuelles? )?(?:sur|pour|de) charges|versement d'une provision|provision mensuelle|regularisation annuelle|regularisation (?:de ces|des) charges/g);
      if (fo && !pr) put('chargesMode', 'forfait', fo.index, fo.index + fo[0].length);
      else if (pr && !fo) put('chargesMode', 'provision', pr.index, pr.index + pr[0].length);
    }

    /* ---------- Dépôt de garantie ---------- */
    // D'abord un montant écrit ; « un mois de loyer » ne sert qu'en dernier recours.
    let depMois = null;
    for (const re of [/montant du depot de garantie/g, /depot de garantie/g, /\ba titre de garantie,?\s+(?:le (?:preneur|locataire) )?(?:verse|versera|a verse|remet|remettra)/g]) {
      if (R.depot) break;
      re.lastIndex = 0; let m;
      while (!R.depot && (m = re.exec(G))) {
        const a = m.index, b = a + m[0].length, to = cut(b, Math.min(F.length, b + 200));
        const w = F.slice(b, Math.min(to, b + 60));
        if (/^[^.\n]{0,40}?\b(?:neant|aucun|sans objet)\b/.test(w) || /\b(?:aucun|sans)\s+$/.test(F.slice(Math.max(0, a - 12), a))) { put('depot', 0, a, b + 12); break; }
        const am = amountIn(b, to);
        if (am && am.v > 0 && am.v < 100000) { put('depot', am.v, a, am.j); break; }
        const before = amounts(Math.max(0, a - 110), a).pop();
        if (before && a - before.j <= 40 && before.v > 0) { put('depot', before.v, before.i, b); break; }
        const mm = /\b(un|une|1|deux|2)\s+mois\s+de\s+loyer/.exec(G.slice(b, to));
        if (mm && !depMois) depMois = { n: NB[mm[1]] || +mm[1], a, b: b + mm.index + mm[0].length };
      }
    }
    if (comMode && !R.depot && R.loyer) {
      const dm = /depot de garantie[^.]{0,160}?\b(un|une|1|deux|2|trois|3|six|6)\s+mois\s+de\s+loyer|depot de garantie[^.]{0,160}?\b(un|1|deux|2)\s+(?:trimestres?|termes?)\s+de\s+loyer/.exec(G);
      if (dm) { const mois = dm[1] ? (NB[dm[1]] || +dm[1]) : (NB[dm[2]] || +dm[2]) * (R.periode && R.periode.v === 'mois' ? 1 : 3), lm = R.periode && R.periode.v === 'mois' ? R.loyer.v : R.loyer.v / 3;
        put('depot', Math.round(lm * mois * 100) / 100, dm.index, dm.index + dm[0].length, { note: `calculé : ${mois} mois de loyer`, how: 'deduit' }); }
    }
    if (!comMode && !R.depot && depMois && R.loyer) put('depot', Math.round(R.loyer.v * depMois.n * 100) / 100, depMois.a, depMois.b, { note: `calculé : ${depMois.n} mois de loyer`, how: 'deduit' });

    if (!comMode && R.depot && R.loyer && R.depot.v > 0) {
      const p0 = Math.max(0, starts[R.depot.page - 1] || 0), at = G.indexOf(fold(R.depot.ex.replace(/^…/, '').slice(0, 25)), p0);
      const mm = at >= 0 ? /\b(un|une|1|deux|2)\s+mois\s+de\s+loyer/.exec(G.slice(at, at + 320)) : null;
      if (mm) { const n = NB[mm[1]] || +mm[1], c = Math.round(R.loyer.v * n * 100) / 100;
        if (Math.abs(c - R.depot.v) > 1) R.depot.note = `le bail parle aussi de ${n} mois de loyer, soit ${fr(c)} € : vérifiez le montant`; }
    }

    /* ---------- Début et durée ---------- */
    const deb = scan([
      /date de prise d'effet(?: du (?:present )?(?:contrat|bail))?/g, /date d'effet(?: du (?:contrat|bail))?/g, /prise d'effet/g, /(?:prend(?:ra|ront|re)?|prenant|pris) effet/g,
      /entree en jouissance/g, /date d'entree(?: dans les lieux)?/g, /debut du bail/g
    ], (b, to) => { const d = dateIn(b, Math.min(to, b + 90)); return d ? { v: d.v, b: d.j } : null; }, 90) ||
      scan([/(?:a compter (?:\w+ment )?du|a partir du|commenc\w* a courir (?:le|du|a compter du|a partir du)|commence le|commencant le|debutant le|debutera le|\bdu(?=\s+(?:1\s?er|ler|premier|\d{1,2})\s+[a-z]+\s+\d{4}\s+(?:au|jusqu'au)\s))/g], (b, to, a) => {
        const ctx = G.slice(Math.max(0, a - 160), a);
        if (!/duree|consenti|conclu|\bbail\b|contrat|location|loue/.test(ctx) || /revis|indexation|penalit|interet|regularis/.test(G.slice(Math.max(0, a - 70), a))) return null;
        const d = dateIn(b, Math.min(to, b + 24));
        // « À compter du 1/09/94 plusieurs formalités sont obligatoires » : texte de loi imprimé, pas la date du bail.
        if (!d || /^[\s,]*(?:plusieurs |les |des |certaines )?(?:formalit|obligation|disposition)|^[^.]{0,40}obligatoire/.test(G.slice(d.j, d.j + 60))) return null;
        return { v: d.v, b: d.j };
      }, 30);
    if (deb) put('debut', iso(deb.v), deb.a, deb.b);

    const DURV = /\b(trois|3|six|6|un|une|1|douze|12|neuf|9|deux|2|dix|10|huit|8|sept|7|cinq|5|quatre|4|36|72|24|18)\s*(ans?|annees?|mois)\b/;
    let dureeAutre = null;
    const dur = scan([
      /duree (?:initiale )?du ?(?:present )?(?:contrat|bail)(?: de location)?/g, /pour une (?:duree|periode)(?: initiale)?(?: de| d')?/g,
      /(?:consenti|conclu|accorde|fait)e? pour/g, /(?:^|\n)\s*duree(?: du bail| initiale)?\s*:?/g, /\bduree\b/g
    ], (b, to) => {
      if (comMode) return null;
      const s = G.slice(b, Math.min(to, b + 70)), m = DURV.exec(s);
      // « une durée au moins égale à trois ans » : le minimum de la loi, pas la durée choisie.
      if (!m || /preavis|conge|validite|garantie|travaux|diagnostic|essai|absence|au moins|minimum|minimale|maximum|maximale|inferieure|superieure/.test(s.slice(0, m.index))) return null;
      const n = NB[m[1]] || +m[1], months = /^an|^annee/.test(m[2]) ? n * 12 : n;
      if (!DUREES.includes(months)) { if (!dureeAutre) dureeAutre = { months, ex: excerpt(b - 20, b + m.index + m[0].length), page: pageOf(b) }; return null; }
      return { v: months, b: b + m.index + m[0].length };
    }, 70);
    const dur2 = dur || comMode ? null : scan([/\bpour\s+(?=(?:une duree de\s+)?(?:trois|3|six|6|un|une|1|douze|12|neuf|9)\s*(?:\(\s*\d+\s*\)\s*)?(?:ans?|annees?|mois)\b)/g], (b, to, a) => {
      if (!/prend(?:ra)? effet|bail|contrat|loue|location|conclu|consenti/.test(G.slice(Math.max(G.lastIndexOf('. ', a), a - 120), a))
        || /preavis|conge|essai|travaux|garantie|caution|diagnostic|validite|engage|penalit|delai|retard|revision/.test(G.slice(Math.max(G.lastIndexOf('. ', a), a - 120), a))) return null;
      const m = DURV.exec(G.slice(b, b + 40)); if (!m) return null;
      const n = NB[m[1]] || +m[1], months = /^an|^annee/.test(m[2]) ? n * 12 : n;
      return DUREES.includes(months) ? { v: months, b: b + m.index + m[0].length } : null;
    }, 40);
    if (dur) put('duree', dur.v, dur.a, dur.b);
    else if (dur2) put('duree', dur2.v, dur2.a, dur2.b);
    else if (dureeAutre) W.push(`Le bail indique une durée de ${dureeAutre.months % 12 ? dureeAutre.months + ' mois' : dureeAutre.months / 12 + ' an' + (dureeAutre.months > 12 ? 's' : '')} (page ${dureeAutre.page}), que la fiche ne propose pas : choisissez la durée à la main.`);

    /* ---------- Vide ou meublé ---------- */
    if (!comMode) {
      const headEnd = Math.min(F.length, starts[1] || F.length, 900);
      let sm = 0, sv = 0, am = -1, av = -1;
      const MR = /(non[ -]?)?\bmeubl(?:ee?s?)\b/g, VR = /\b(?:logements?|locations?|locaux|local|lieux|appartement|maison|biens?)\s+(?:loue(?:e|s|es)?\s+)?(?:nue?s?|vides?)\b|\bvides? de (?:tout )?meubles?\b/g;
      const tally = (from, to, w) => {
        let n = 0, m; MR.lastIndex = from;
        while ((m = MR.exec(G)) && m.index < to && n < 4) { n++; if (m[1]) { sv += w; if (av < 0) av = m.index; } else { sm += w; if (am < 0) am = m.index; } }
        n = 0; VR.lastIndex = from;
        while ((m = VR.exec(G)) && m.index < to && n < 4) { n++; sv += w; if (av < 0) av = m.index; }
      };
      tally(0, headEnd, 5); tally(headEnd, F.length, 1);
      const bx = new RegExp(CHK + '\\s*(?:logement\\s+|location\\s+)?(non[ -]?meublee?|meublee?|vide|nue?)\\b', 'g'); let c;
      while ((c = bx.exec(G))) { if (/meubl/.test(c[1]) && !/^non/.test(c[1])) { sm += 10; am = c.index; } else { sv += 10; av = c.index; } }
      const x = /inventaire (?:et etat detaille )?du mobilier|liste (?:des|du) (?:meubles|mobilier|elements de mobilier)|2015-981|titre ier bis|article 25-3/.exec(G);
      if (x) { sm += 3; if (am < 0) am = x.index; }
      if (sm > sv && sm >= 2) put('type', 'meuble', am, am + 30);
      else if (sv > sm && sv >= 1) put('type', 'vide', av, av + 30);
    }

    /* ---------- Classe énergie ---------- */
    const dp = comMode ? null : scan([
      /niveau de performance(?: energetique)?(?: du logement)?/g, /(?:classe|etiquette|categorie)(?: d')?\s*(?:energie|energetique|de performance energetique|dpe)/g,
      /diagnostic de performance energetique/g, /performance energetique/g, /consommation (?:d'energie|energetique)/g, /\bdpe\b/g
    ], (b, to) => {
      let e = Math.min(Math.max(to, lineEnd(lineEnd(b) + 1)), b + 90);
      // « … est classé en catégorie » en fin de ligne, la lettre au début de la suivante : « D. Le chauffage… »
      if (/(?:classe|categorie|etiquette|lettre)\s*:?\s*$/.test(fold(T.slice(b, e))) && T[e] === '\n') e = Math.min(lineEnd(e + 1), e + 40);
      const s = T.slice(b, e), re = /\b([A-G])\b/g; let m;
      while ((m = re.exec(s))) {
        const k = m.index, nx = s[k + 1] || '', pre = fold(s.slice(Math.max(0, k - 26), k));
        if (nx === "'") continue;
        // « C. » ou « C) » en début de ligne : une liste, pas la classe (sauf juste après « Classe : » à la ligne d'avant).
        if ((nx === '.' || nx === ')') && /^\s*$/.test(T.slice(T.lastIndexOf('\n', b + k - 1) + 1, b + k)) 
          && !/(?:(?:classe|categorie|etiquette|lettre)\s*:?|(?:energie|energetique|dpe)\s*:)\s*\n\s*$/.test(F.slice(Math.max(0, b - 30), b + k))
          && !(/^[.)]?[ \t]*$/.test(T.slice(b + k + 1, lineEnd(b + k))) && /(?:energie|energetique|dpe)\s*\n\s*$/.test(F.slice(Math.max(0, b - 30), b + k)))) continue;
        if (!/(?:classe|categorie|etiquette|lettre|energie|energetique|dpe|logement)\)?\s*:?\s*["«(]?\s*$|[:=(«-]\s*$|(?:^|\n)\s*$/.test(pre)) continue;
        return { v: m[1], b: b + k + 1 };
      }
      return null;
    }, 90);
    if (dp) put('dpe', dp.v, dp.a, dp.b);

    /* ---------- Révision : IRL, clause, date ---------- */
    {
      if (!comMode) {
      const anchors = []; const AR = /\birl\b|indice de reference des loyers|indice (?:insee )?des loyers|revision|revise/g; let m;
      while ((m = AR.exec(G))) anchors.push(m.index);
      const QRE = /\b(1 ?er|ler|premier|1|2 ?(?:e|eme|nd)?|deuxieme|second|3 ?(?:e|eme)?|troisieme|4 ?(?:e|eme)?|quatrieme)\s+trimestre\b|\btrimestre\s*(?:n°\s*)?([1-4])\b|\bt([1-4])\s*20\d\d\b/g;
      while ((m = QRE.exec(G))) {
        const i = m.index;
        if (!anchors.some(p => p >= i - 220 && p <= i + 60)) continue;
        const q = m[1] ? qOf(m[1].replace(/\s/g, '')) : +(m[2] || m[3]);
        if (q >= 1 && q <= 4) { put('trim', q, i, i + m[0].length); break; }
      }
      const no = /(?:pas de|aucune|sans) revision(?: du loyer)?|loyer (?:ne sera|n'est) pas revis|non revisable|ne (?:fera|pourra faire) l'objet d'aucune revision/.exec(G);
      if (no) put('clause', false, no.index, no.index + no[0].length);
      else {
        const rv = /revis\w*/g; let x;
        while ((x = rv.exec(G))) { const w = G.slice(Math.max(0, x.index - 250), x.index + 300); if (/\birl\b|indice de reference des loyers/.test(w)) { put('clause', true, x.index, x.index + 60); break; } }
        if (!R.clause && R.trim) R.clause = { v: true, page: R.trim.page, ex: R.trim.ex };
      }
      }
      const DM = new RegExp(`\\b(1 ?er|ler|premier|\\d{1,2})\\s+(${MOIS.join('|')})\\b(?!\\s+\\d{4})`);
      const rd = scan([...(comMode ? [/date d'indexation(?: du loyer)?/g, /indexe(?:e|s)? (?:chaque annee |annuellement |tous les ans )?(?:le|au)\b/g] : []), /date de (?:la )?revision(?: du loyer)?/g, /revise(?:e)?s? (?:chaque annee |annuellement |tous les ans )?(?:le|au)\b/g, /chaque annee,? le\b/g, /tous les ans,? le\b/g],
        (b, to) => {
          const s = G.slice(b, Math.min(to, b + 80));
          const an = s.search(/anniversaire/), d = dateIn(b, Math.min(to, b + 80)), dm = DM.exec(s);
          const first = [an >= 0 ? an : 1e9, d ? d.i - b : 1e9, dm ? dm.index : 1e9], k = first.indexOf(Math.min(...first));
          if (Math.min(...first) === 1e9) return null;
          if (k === 0) return { v: 'anniv', b: b + an + 12 };
          if (k === 1) return { v: d.v, b: d.j };
          return { v: { d: dayNum(dm[1].replace(/\s/g, '')), m: MOIS.indexOf(dm[2]) }, b: b + dm.index + dm[0].length };
        }, 80);
      if (rd && rd.v !== 'anniv') {
        let dt = rd.v instanceof Date ? rd.v : null;
        if (!dt) {
          const base = R.debut ? new Date(R.debut.v + 'T00:00:00') : T0;
          dt = new Date(base.getFullYear(), rd.v.m, Math.min(rd.v.d, 28));
          if (rd.v.d > 28) { const last = new Date(base.getFullYear(), rd.v.m + 1, 0).getDate(); dt.setDate(Math.min(rd.v.d, last)); }
          if (R.debut && dt.getMonth() === base.getMonth() && dt.getDate() === base.getDate()) dt = null;   // = date anniversaire
          else if (dt <= base) dt.setFullYear(dt.getFullYear() + 1);
        }
        if (dt && !(R.debut && iso(dt) === R.debut.v)) put('revDate', iso(dt), rd.a, rd.b);
      }
    }

    /* ---------- Jour de paiement ---------- */
    for (const re of [
      /\b(?:le|avant le|au plus tard le|jusqu'au|des le|chaque)\s+(1 ?er|ler|premier|\d{1,2})(?:\s+jour)?\s+(?:de chaque mois|du mois|de chaque trimestre(?: civil)?|du trimestre|du premier mois de chaque trimestre|de chaque|chaque mois|de chacun des mois|de chaque periode|de chaque echeance)/g,
      /payables? (?:d'avance |mensuellement |a terme echu |a echoir |par avance )*(?:le |au plus tard le |avant le )(1 ?er|ler|premier|\d{1,2})\b/g,
      /date (?:ou periode )?de paiement\s*:?\s*(?:le\s+)?(1 ?er|ler|premier|\d{1,2})\b/g,
      // Loyer trimestriel : « les 1er janvier, 1er avril, 1er juillet et 1er octobre », « les premiers janvier, avril… »
      /\b(?:les?|aux)\s+(1 ?er|ler|premiers?|\d{1,2})\s+(?:janvier|fevrier|mars)[,\s]+(?:(?:1 ?er|ler|premier|\d{1,2})\s+)?(?:avril|mai|juin)\b/g
    ]) {
      if (R.jour) break;
      let m;
      while ((m = re.exec(G))) { const d = /^premiers$/.test(m[1]) ? 1 : dayNum(m[1].replace(/\s/g, '')); if (d >= 1 && d <= 31) { put('jour', d, m.index, m.index + m[0].length); break; } }
    }
    if (!R.jour) {
      // « payable par trimestre civil et d'avance » : sans jour écrit, le loyer est dû le 1er de la période.
      const m = /\bpayables?\s+(?:(?:mensuellement|trimestriellement|par (?:mois|trimestre)(?: civil)?)\s+)?(?:et\s+)?(?:d'avance|par avance|a terme a echoir|a echoir)\b|\bpayables?\s+d'avance\s+(?:par (?:mois|trimestre)(?: civil)?|mensuellement|trimestriellement)\b/.exec(G);
      if (m && !/\b(?:le|avant le|au plus tard le)\s+\d{1,2}\b/.test(G.slice(m.index + m[0].length, m.index + m[0].length + 40)))
        put('jour', 1, m.index, m.index + m[0].length, { how: 'deduit', note: '« payable d’avance » sans jour précisé : le 1er de la période' });
    }
    if (!R.jour) {
      const m = /\b(?:chaque|en|au|a|des le)\s+debut (?:de |du )?(?:chaque )?mois\b|\bdebut de chaque mois\b/.exec(G);
      if (m && /loyer|payer|paiement|payable|verse/.test(G.slice(Math.max(0, m.index - 220), m.index))) put('jour', 1, m.index, m.index + m[0].length, { how: 'deduit', note: '« début de mois » : le 1er du mois' });
    }

    /* ---------- Adresse du logement ---------- */
    const addrFrom = from => {
      let s = unglue(T.slice(from, from + 260).replace(/^[\s:,\-]+/, '').replace(/^(?:au|aux|à|a|en)\s+/i, ''));
      // « sis à Exempleville (99998), 12 rue des Essais » = « 12 rue des Essais, 99998 Exempleville »
      const vc = /^([A-ZÀ-Ý][\p{L}'\- ]{1,40}?(?:\n[\p{L}'\- ]{2,30}?)?)\s*\((\d{5})\)\s*,?\s*(\d{1,4}(?: ?\n)?[^\n,.;:()]{4,80}(?:(?<=\b(?:du|de|des|la|le|les|aux?|rue|avenue|boulevard|all[ée]e|chemin|impasse|place|route|quai|cours|square|d'|l'))\n[^\n,.;:()]{2,40})?)/u.exec(s);
      if (vc && STREET.test(fold(vc[3]))) s = `${vc[3].replace(/\s*\n\s*/g, ' ').trim()}, ${vc[2]} ${vc[1].replace(/\s*\n\s*/g, ' ').trim()}` + s.slice(vc[0].length);
      const L = s.split('\n'); let x = L[0];
      // Adresse coupée en fin de ligne : on joint les lignes suivantes jusqu'au code postal et à la ville (4 lignes au plus).
      for (let i = 1; i < 4 && L[i] && (x + L[i]).length < 220; i++) {
        if (/\b\d{5}\s*$/.test(x) || (!/\d{5}/.test(x) && (/\d{5}/.test(L[i]) || (i < 3 && L[i + 1] && /\d{5}/.test(L[i + 1]))))) x += ' ' + L[i]; else break;
      }
      const st = /,?\s*(?:comprenant|d'une (?:surface|superficie|contenance)|consistant|compose|designee?s?\b|ci-apres|a usage|dans un immeuble|faisant partie|dependant|type d'habitat|ainsi (?:determine|designe))|;|\(/.exec(fold(x));
      if (st) x = x.slice(0, st.index);
      const c = CITY.exec(x); if (c) x = x.slice(0, c.index + c[0].length);
      x = x.replace(/[\s,.;:\-]+$/, '').trim();
      const fx = fold(x);
      return x.length >= 8 && x.length <= 180 && (STREET.test(fx.replace(/rez-de-chaussee/g, '')) || /\b\d{5}\b/.test(x)) && !/^\[/.test(x) ? x : null;
    };
    const ad = scan([
      /localisation du logement\s*:?/g, /adresse (?:du |des )?(?:logement|bien|local|locaux|lieux)(?: loues?)?\s*:?/g, /designation (?:du logement|des locaux|du bien)\s*:?/g,
      /(?:logement|appartement|maison|studio|bien|local|locaux|pavillon|chambre)s?(?: meublee?s?| vides?| nue?s?| d'habitation)?,?\s+(?:situee?s?|sise?s?)(?:\s+au|\s+a|\s*:)?/g,
      /\b(?:situee?s?|sise?s?)\s+(?:au|a l'adresse suivante|a l'adresse)\s*:?/g, /\b(?:est |sont )?(?:situee?s?|sise?s?)\s+a\b/g,
      // « situé 8 rue des Écoles » (sauf le siège ou le domicile d'une partie)
      /(?<!siege (?:social )?(?:est )?|demeurant |domicilie\w* )\b(?:situee?s?|sise?s?)\s*,?\s*(?=\d{1,4}(?:\s?(?:bis|ter))?,?\s+\D)/g,
      // « Logement : appartement F2, 2e étage, 15 rue des Décimales 99998 Ville »
      /^\s*(?:(?:article|art\.?|chapitre|titre)[ \t]+\S+[ \t]*[-–.:][ \t]*|\S+[ \t]*[-–.][ \t]*)?(?:le |les )?(?:(?:logement|bien|lieux|locaux)(?: meublee?s?| vides?| nue?s?| loue(?:e|s|es)?)?|objet(?: du (?:contrat|bail))?|designation|description)\s*:(?:[^\n]|\n(?![^\n:]{0,40}:)){0,160}?(?=\b\d{1,4}(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|allee|chemin|impasse|place|route|quai|cours|square|residence|passage|promenade|faubourg)\b)/gm,
      /\b(?:le |les )?(?:logement|bien|lieux|locaux)(?: loue(?:e|s|es)?)? (?:est|sont|consiste en)\b(?:[^\n]|\n(?![^\n:]{0,40}:)){0,160}?(?=\b\d{1,4}(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|allee|chemin|impasse|place|route|quai|cours|square|residence|passage|promenade|faubourg)\b)/gm,
      /\badresse\s*:\s*(?=\d{1,4}(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|allee|chemin|impasse|place|route|quai|cours|square|residence|passage|promenade|faubourg)\b)/g,
      ...(comMode ? [/(?:immeuble|batiment|ensemble immobilier|centre commercial|galerie marchande)s?,?\s+(?:situee?s?|sise?s?)(?:\s+au|\s+a|\s*:)?/g, /\blocal commercial,?\s+(?:situee?s?|sise?s?)(?:\s+au|\s+a|\s*:)?/g] : []),
      /\b(?:appartement|maison|studio|logement|pavillon|boutique|local|locaux|magasin|atelier|entrepot|bureaux?|cellule)\b[^.\n:]{0,80}?(?:,\s*|\s+au\s+)(?=\d{1,4}(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|allee|chemin|impasse|place|route|quai|cours|square|residence|passage|promenade|faubourg)\b)/g
    ], (b, to, a) => {
      if (!/:/.test(G.slice(a, b)) && /\b(?:demeurant|domicil\w*|siege|bailleu\w*|locataires?|preneurs?|proprietaires?|caution|garant|mandataire|agence)\b/.test(G.slice(a, b))) return null;
      if (/^adresse\s*:/.test(G.slice(a, b)) && (!/designation|logement|lieux|\bbien\b|locaux|local|appartement|maison|studio/.test(G.slice(Math.max(0, a - 250), a)) || /bailleu|locataire|preneur|proprietaire|caution|garant|mandataire|agence|siege|domicil|demeurant/.test(G.slice(Math.max(0, a - 120, G.lastIndexOf('. ', a)), a)))) return null;
      const v = addrFrom(b); if (!v) return null; const k = T.indexOf(v.slice(-6), b); return { v, b: k >= 0 && k < b + 300 ? k + 6 : b + 40 }; }, 260);
    if (ad) {
      const cp = /\b(\d{5})\b/.exec(ad.v);
      put('adresse', ad.v, ad.a, Math.max(ad.b, ad.a + 10), cp && /\bparis\b/i.test(ad.v) && !/^75/.test(cp[1]) ? { note: `code postal lu : ${cp[1]}, alors que ceux de Paris commencent par 75 : vérifiez` } : null);
      if (cp) put('zone', /^20/.test(cp[1]) ? 'corse' : /^9[78]/.test(cp[1]) ? 'dom' : 'metro', ad.a, ad.b, { how: 'deduit', note: 'd’après le code postal' });
    }

    /* ---------- Propriétaire et locataire ---------- */
    const partyName = s => {
      let x = s.replace(/^\s*\(s\)/, '').replace(/^[\s,;:.»"'\-)]+/, '').replace(/^(?:et|entre|1\)|2\)|a\)|b\))\s*:?\s+/i, '');
      x = x.replace(/^(?:le |la |les )?(?:bailleu\w*|locataires?|colocataires?|preneurs?)(?:\(s\))?\s*:\s*/i, '')
        // Contrat type : « Nom et prénom du bailleur : … »
        .replace(/^nom(?:\s+et\s+pr[ée]noms?)?(?:,?\s+ou\s+(?:d[ée]nomination|raison\s+sociale))?\s+(?:du ou des|du|de la|des)\s+(?:bailleu\w*|locataires?|preneurs?)(?:\s*\(s\))?\s*:\s*/i, '');
      // Le nom s'arrête à la virgule, à la parenthèse « (née le… », ou à la ligne suivante si elle commence par un numéro de rue.
      const f = fold(x), m = /,|\s-\s|\(|\n\s*(?=\d)|\n\s*(?=[a-z][a-z' ()]{2,40}:)|(?<!\b(?:m|mm|mme|mlle|me|dr|st|ste|cie|co|ets|sa))\.\s+(?=[a-z])|\s(?:demeurant|domicilie|residant|ne le|nee le|nes le|ne\(e\)|dont |au capital|immatricule|represente|agissant|adresse(?=\s|:)|telephone|tel\b|tel\.|courriel|e-mail|email|siege|de nationalite|profession)/.exec(f);
      if (m) x = x.slice(0, m.index);
      x = x.replace(/\s*\n\s*/g, ' ').replace(/[\s,;:.\-]+$/, '').replace(/\s+et$/i, '').trim();
      x = x.replace(/soci[ée]t[ée] civile immobili[èe]re\s+/i, 'SCI ');
      x = x.replace(/^(?:(?:[Ll]a|[Ll]e|[Ll]')\s*(?:soci[ée]t[ée]\s+)?|[Ss]oci[ée]t[ée]\s+)(?:d[ée]nomm[ée]e\s+)?(?=(?:SCI|SARL|SAS|SASU|SA|EURL|SNC|[A-ZÀ-Ý]{2,})\b)/, '');
      return x.length >= 3 && x.length <= 120 && /[A-ZÀ-Ý]/.test(x) && !/^\[|soussign|ci-apres|^[a-zà-ÿ]/.test(x) ? x : null;
    };
    const partyAddr = s => {
      const f = fold(s).replace(/\n/g, ' '), m = /(?:demeurant|domicilie(?:e|s|es)?|residant|dont le siege(?: social)? est(?: situe| fixe| etabli)?|siege social\s*:?|siege\s*:|adresse postale\s*:?)\s*(?:au|a|à|:)?\s*/.exec(f);
      if (!m) return null;
      let x = s.slice(m.index + m[0].length);
      const st = /,\s*(?:personne|represente|designe|ci-apres|immatricul|agissant|ne le|nee le|telephone|tel\b|adresse electronique|courriel|e-mail|au capital|rcs|siret|qualite)|\s(?:represente|ci-apres|designe)/.exec(fold(x));
      if (st) x = x.slice(0, st.index);
      const c = CITY.exec(x); if (c) x = x.slice(0, c.index + c[0].length);
      x = unglue(x.replace(/\s*\n\s*/g, ' ').replace(/[\s,.;:\-]+$/, '').trim());
      return x.length >= 6 && x.length <= 160 && (STREET.test(fold(x)) || /\b\d{5}\b/.test(x)) ? x : null;
    };
    // Adresse sans mot d'annonce : une ligne « 8 quai du Modèle » suivie d'une ligne « 99998 Exempleville ».
    const addrLines = s => {
      const m = /(?:^|\n)\s*(\d{1,4}(?:\s?(?:bis|ter|[a-d]))?,?\s+[^\n\d]{3,60}?)\s*,?\s*\n\s*(\d{5}\s+[^\n]{2,40})/i.exec(s);
      if (!m) return null;
      const c = CITY.exec(m[2]);
      return unglue(`${m[1].trim()}, ${(c ? c[0] : m[2]).trim()}`.replace(/[\s,.;:\-]+$/, ''));
    };
    const contactOf = s => { const e = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.exec(s); if (e) return e[0]; const p = /(?:\+33\s?|\b0)[1-9](?:[\s.-]?\d{2}){4}\b/.exec(s); return p ? p[0].replace(/\s+/g, ' ') : null; };
    const blocks = { bailleur: null, locataire: null };
    {
      // « ci-après dénommé le bailleur », et en tête du bail : « … (le Bailleur) », « …, bailleur, »
      const ROLE = /(?:(?:ci-?apres|ci-?dessous|ensemble|designee?s?|denommee?s?|appelee?s?|nommee?s?)[^\n.;]{0,40}?(?:«\s*|"\s*)?\b(?:le|la|les)\s+|\(\s*(?:ci-?apres\s+)?(?:le|la|les)\s+|,\s*(?:en qualite de\s+)?)(bailleu(?:r|rs|resse)s?|locataires?|colocataires?|preneurs?)\b/g;
      const BND = /entre les soussignee?s\s*:?|\ba la requete de\s*:?|soussignee?s\s*:|designation des parties|\bont comparu\s*:?|\ba comparu\s*:?|\bentre\s*:|\bentre\b|\bet\s*:|\bd'une part\b|\bd'autre part\b/g,
        BN2 = /\n\s*(?:et|ET|Et)\s*(?::|,|\s+(?=(?:(?:la|le|les|l')\s*)?(?:[A-ZÀ-Ý]|(?:soci[ée]t[ée]|monsieur|madame|mademoiselle|messieurs|mesdames|m\.|mme|mlle)(?![a-zà-ÿ]))))/g;
      let m, prevEnd = 0;
      while ((m = ROLE.exec(G))) {
        if (/^[(,]/.test(m[0]) && (m.index > 1500 || !(m[0][0] === '(' ? /^\s*\)/ : /^[ \t]*(?:[,.;)]|\n\s*(?:et\b|[A-ZÀ-Ý])|$)/).test(T.slice(m.index + m[0].length, m.index + m[0].length + 12)))) continue;
        const role = /^bailleu/.test(m[1]) ? 'bailleur' : 'locataire';
        if (!blocks[role]) {
          let from = Math.max(prevEnd, m.index - 450), x;
          for (const [re, S] of [[BND, G], [BN2, T]]) { re.lastIndex = from; while ((x = re.exec(S)) && x.index < m.index) from = Math.max(from, x.index + x[0].length); }
          // Titre du bail avant la première partie (« BAIL COMMERCIAL », « Statut des baux commerciaux… ») : on le saute.
          for (let k = 0; k < 4; k++) { const e = T.indexOf('\n', from); if (e < 0 || e >= m.index - 3) break;
            const ln = fold(T.slice(from, e)).trim();
            if (/^(?:bail|contrat|statut|soumis|conclu|regi|code|articles?\b|loi\b|en application|\(|entre les soussignes\s*:?$)|baux commerciaux|code de commerce|89-462|6 juillet 1989/.test(ln) && !/^entre\s*:?\s*\S/.test(ln)) from = e + 1; else break; }
          const s = T.slice(from, m.index), name = partyName(s);
          // Le bloc d'une partie ne contient pas la rubrique de l'autre (« Le bailleur : … » avant « …, colocataires »).
          if (name && !(role === 'locataire' ? /\bbailleu\w*(?:\(s\))?\s*:/ : /\b(?:locataire|preneur)s?(?:\(s\))?\s*:/).test(fold(s))) blocks[role] = { s, a: from, b: m.index, name };
        }
        prevEnd = m.index + m[0].length;
        if (blocks.bailleur && blocks.locataire) break;
      }
      const LB = {
        bailleur: /(?:nom(?:\set\sprenoms?)?(?:,?\sou\s(?:denomination|raison\ssociale))?\sdu\sbailleur|(?:^|\n)\s*(?:le |la |le\(s\) |les )?bailleu(?:r|rs|resse)s?(?:\(s\))?(?=[\s:])|(?:^|\n)\s*(?:le |la )?proprietaires?(?:\s*\((?:le )?bailleu\w*\))?\s*:|\bbailleur\s*:|\b(?:le|la)\sbailleu(?:r|resse)\s*,)\s*:?/g,
        locataire: /(?:nom(?:\set\sprenoms?)?\sdu\s(?:ou\sdes\s)?locataires?|(?:^|\n)\s*(?:le |les |le\(s\) )?(?:locataire|colocataire|preneur)s?(?:\(s\))?(?=[\s:])|\blocataires?(?:\(s\))?\s*:|\b(?:le|la)\slocataire\s*,)\s*:?/g
      };
      for (const role of ['bailleur', 'locataire']) {
        if (blocks[role]) continue;
        const re = LB[role]; let y;
        while ((y = re.exec(F))) {
          const b = y.index + y[0].length; let off = 0, s = T.slice(b, b + 260);
          if (!s.split('\n')[0].trim()) { off = s.indexOf('\n') + 1; s = s.slice(off); }
          const stop = /\n\s*(?:(?:le|la|les)\s)?(?:locataire|colocataire|preneur|bailleu|nom(?:\set\sprenoms?)?\sdu|ne\sle|nee\sle|adresse|type|nombre|prise|date|duree|loyer|provision|charges|paiement|revision|depot|etiquette|designation|objet|article|[ivx]+\.|\d\.|[a-h]\))/.exec(fold(s));
          if (stop) s = s.slice(0, stop.index);
          const name = partyName(s);
          if (name) { blocks[role] = { s, a: y.index, b: b + off + Math.min(s.length, 120), name }; break; }
        }
      }
      // Aucun rôle nommé : « Entre : M. X, … Et : Mme Y, … ». Dans un bail, le bailleur est toujours cité en premier.
      let ordre = false;
      if (!blocks.bailleur && !blocks.locataire) {
        const e1 = /\bentre(?: les soussignes)?\s*:?\s*/.exec(G.slice(0, 1500)), e2 = e1 && /\bet\s*:\s*|\n\s*et\s+/.exec(F.slice(e1.index + e1[0].length, 1500));
        if (e2) {
          const a1 = e1.index + e1[0].length, a2 = a1 + e2.index + e2[0].length, s1 = T.slice(a1, a1 + e2.index), s2 = T.slice(a2, a2 + 260).split('\n')[0];
          const n1 = partyName(s1), n2 = partyName(s2);
          if (n1 && n2) { blocks.bailleur = { s: s1, a: e1.index, b: a1 + e2.index, name: n1 }; blocks.locataire = { s: s2, a: a2 - e2[0].length, b: a2 + s2.length, name: n2 }; ordre = true; }
        }
      }
      const ORD = ordre ? { how: 'deduit', note: 'le bail ne dit pas qui est le bailleur : c’est la première partie citée, vérifiez' } : null;
      const bl = blocks.bailleur, lo = blocks.locataire;
      if (bl) {
        put('bailleur', bl.name, bl.a, bl.b, ORD);
        const adr = partyAddr(bl.s) || addrLines(bl.s); if (adr) put('bailleurAdr', adr, bl.a, bl.b);
        const f = fold(bl.s + ' ' + bl.name);
        let bt = null, note = '';
        if (/\bsci\b|societe civile immobiliere/.test(f)) {
          if (/familial/.test(f)) bt = 'sci';
          else if (R.duree && R.duree.v === 72) bt = 'societe';
          else { bt = 'sci'; note = 'vérifiez que la SCI est familiale (entre parents jusqu’au 4e degré) ; sinon, choisissez « Une autre société »'; }
        } else if (/\b(?:sarl|sas|sasu|sa|eurl|snc|societe|office public|oph|esh|fonciere|personne morale)\b/.test(f)) bt = 'societe';
        else if (/\b(?:m\.|mme|monsieur|madame)\s/i.test(bl.name)) bt = 'physique';
        // « EXEMPLE IMMO, représentée par M. … » : une société, représentée par une personne.
        else if (new RegExp(fold(bl.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s,]*representee par').test(f.replace(/\s+/g, ' '))) { bt = 'societe'; note = 'le bail dit « représentée par » : vérifiez qu’il s’agit bien d’une société'; }
        else if (/\b(?:m\.|mme|mlle|monsieur|madame|mr|personne physique)\b|^(?:m|mme)\b/.test(f)) bt = 'physique';
        if (bt) put('bailleurType', bt, bl.a, bl.b, { how: 'deduit', note });
      }
      if (lo) {
        put('locataire', lo.name, lo.a, lo.b, ORD && { how: 'deduit', note: 'le bail ne dit pas qui est le locataire : c’est la deuxième partie citée, vérifiez' });
        const c = contactOf(lo.s); if (c) put('contact', c, lo.a, lo.b);
      }
      // Rubriques à part, souvent dans les formulaires : « Adresse du bailleur : … », « Adresse électronique du locataire : … ».
      if (bl && !R.bailleurAdr) {
        const re = /\b(?:adresse|domicile|siege(?:\s+social)?)(?:\s+postale)?\s+(?:du|de\s+la|des)\s+(?:bailleu(?:r|rs|resse)s?|proprietaires?)(?:\s*\([^)\n]{0,30}\))?[ \t]*:?[ \t]*\n?/g; let x;
        while (!R.bailleurAdr && (x = re.exec(F))) {
          const b = x.index + x[0].length, one = T.slice(b, lineEnd(b)), adr = partyAddr('demeurant ' + (/\b\d{5}\s*[^\s\d,.]/.test(one) ? one : T.slice(b, lineEnd(lineEnd(b) + 1))));
          if (adr) put('bailleurAdr', adr, x.index, b + one.length);
        }
      }
      if (lo && !R.contact) {
        const re = /\b(?:adresse\s+(?:e-?mail|electronique|mail|courriel)|e-?mail|courriel|(?:numero\s+de\s+)?telephone|tel\.?|portable)(?:\s+\(?facultatif\)?)?\s+(?:du|de\s+la|des)\s+(?:co)?(?:locataire|preneur)s?(?:\(s\))?[ \t]*:?[ \t]*\n?/g; let x;
        while (!R.contact && (x = re.exec(F))) {
          const b = x.index + x[0].length, c = contactOf(T.slice(b, lineEnd(b)));
          if (c) put('contact', c, x.index, b + c.length);
        }
      }
      const fa = /\bfait a\s+([^,]{2,40}?)\s*,?\s+le\b/.exec(G);
      if (fa) { const v = T.substr(fa.index + fa[0].indexOf(fa[1]), fa[1].length).trim(); if (/^[A-ZÀ-Ý]/.test(v) && !/\d/.test(v)) put('ville', v, fa.index, fa.index + fa[0].length + 12); }
    }

    /* ---------- Chauffage, immeuble, encadrement ---------- */
    const ch = comMode ? null : scan([/modalites? de production (?:de |du )?chauffage/g, /(?:mode|type|systeme) de chauffage/g, /\bchauffage\b/g, /\bchauffee? (?:par|au|a l'|grace a)/g], b => {
      let e = lineEnd(b);
      { const r0 = F.slice(b, e);
        // « … : individuel, » + « électrique » à la ligne : on lit la suite ; « … : individuel » seul : non.
        if (e - b < 60 && !/collecti|pompe a chaleur|\bpac\b|chaudiere|\bgaz\b|fioul|fuel|electrique|radiateur|convecteur|poele|\bbois\b|granule/.test(r0) && (!/individuel/.test(r0) || /(?:,|\b(?:et|ou|par|au|a|en|de|du))\s*$/.test(r0))
          && !/[.;]\s*$/.test(r0) && !/^\s*[A-ZÀ-Ý][^\n:.]{0,60}:/.test(T.slice(e + 1, e + 80))) e = lineEnd(e + 1); }
      const dot = F.indexOf('. ', b); if (dot > 0 && dot < e) e = dot; e = Math.min(e, b + 120);
      const s = F.slice(b, e).replace(/\n/g, ' ');
      const v = /collecti/.test(s) ? 'collectif' : /pompe a chaleur|\bpac\b/.test(s) ? 'pac' : /chaudiere|\bgaz\b|fioul|fuel/.test(s) ? 'chaudiere' : /electrique|radiateur|convecteur/.test(s) ? 'elec' : /poele|\bbois\b|granule/.test(s) ? 'autre' : null;
      return v ? { v, b: e } : null;
    }, 120);
    if (ch) put('chauffage', ch.v, ch.a, ch.b);
    {
      let m;
      // Modèle où les deux choix restent écrits (« monopropriété - copropriété ») : on ne tranche que si un lot de copropriété est cité.
      if ((m = /regime juridique de l'immeuble\s*:?\s*(.{0,40})/.exec(G)) && /copropriete|mono ?propriete/.test(m[1])) {
        const co = /(?:^|[^o])copropriete/.test(m[1]), mo = /mono ?propriete/.test(m[1]);
        if (co !== mo) put('copro', co, m.index, m.index + m[0].length);
        else if (/\blot n|tantiemes|\d\/\d{3,}/.test(G.slice(m.index, m.index + 180))) put('copro', true, m.index, m.index + Math.min(180, m[0].length + 60));
      }
      if (!R.copro && (m = /type d'habitat\s*:?\s*(.{0,30})/.exec(G)) && /collectif|individuel/.test(m[1]) && !(/collectif/.test(m[1]) && /individuel/.test(m[1]))) put('copro', /collectif/.test(m[1]), m.index, m.index + m[0].length);
      if (!R.copro && !/type d'habitat\s*:?\s*immeuble collectif\s*-\s*immeuble individuel/.test(G)) {
        if ((m = /maison individuelle/.exec(G))) put('copro', false, m.index, m.index + m[0].length);
        else if ((m = /immeuble collectif|reglement de copropriete|syndic de (?:la )?copropriete|en copropriete/.exec(G))) put('copro', true, m.index, m.index + m[0].length);
      }
      // « soumis au loyer de référence majoré : OUI NON » (les deux restent écrits) : on ne sait pas.
      const enc = comMode ? null : /(?:loyer de reference majore|soumis a l'encadrement(?: des loyers)?).{0,120}?:\s*(oui|non)\b(?!\s*[-/]?\s*(?:oui|non)\b)/.exec(G);
      if (enc && !/:\s*(?:oui|non)\s*[-/]?\s*(?:oui|non)\b/.test(G.slice(enc.index, enc.index + enc[0].length - 3))) put('encadre', enc[1] === 'oui', enc.index, enc.index + enc[0].length);
      else if (!comMode && (m = /complement de loyer\s*:?\s*\d/.exec(G))) put('encadre', true, m.index, m.index + m[0].length);
    }

    /* ---------- Surface habitable, pièces, appartement ou maison : pour comparer le loyer à ceux de la commune ---------- */
    if (!comMode) {
      let m;
      const surf = x => { const v = parseFloat(x.replace(',', '.')); return v >= 8 && v <= 1000 ? Math.round(v * 100) / 100 : null; };
      const M2 = '\\s*(?:m ?[2²*]|metres? carres)'; // « m* » : m² mal lu sur un scan
      if ((m = new RegExp(`(?:surface|superficie)(?: habitable| (?:dite |au sens de la )?loi boutin|\\s*\\((?:loi )?boutin\\))(?:\\s*\\([^)]{0,140}\\))?[^\\d²]{0,25}?(\\d{1,3}(?:[,.]\\d{1,2})?)${M2}`).exec(G)) && surf(m[1])) put('surface', surf(m[1]), m.index, m.index + m[0].length);
      else if ((m = new RegExp(`\\b(?:appartement|logement|maison|studio)\\b[^.]{0,120}?\\b(?:surface|superficie)(?: totale| privative| loi carrez)?(?: d'environ| de| :)\\s*(?:environ )?(\\d{1,3}(?:[,.]\\d{1,2})?)${M2}`).exec(G)) && surf(m[1])) {
        const a = m.index + m[0].search(/surface|superficie/); put('surface', surf(m[1]), a, m.index + m[0].length, { note: 'surface du logement, sans la mention « habitable »' });
      }
      // « un studio meublé de 19 m² », « appartement meublé de 4 pièces, 78 m² » (pas le jardin ni le terrain)
      else if ((m = new RegExp(`\\b(?:appartement|logement|maison|studio|pavillon)\\b([^.;]{0,60}?)(?:\\bde |\\bd'environ |, |\\()\\s*(?:environ )?(\\d{1,3}(?:[,.]\\d{1,2})?)${M2}`).exec(G)) && surf(m[2]) && !/jardin|terrain|parcelle|terrasse|\\bcave|parking|garage|balcon|\\bcour\\b|immeuble|residence/.test(m[1]))
        put('surface', surf(m[2]), m.index, m.index + m[0].length, { note: 'surface du logement, sans la mention « habitable »' });
      if ((m = /nombre de pieces principales\s*:?\s*(\d{1,2})\b/.exec(G)) && +m[1] >= 1) put('pieces', Math.min(6, +m[1]), m.index, m.index + m[0].length);
      else if ((m = /\b(?:appartement|logement|maison)\s+(?:de type\s+|type\s+)?[tf]([1-7])\b|\btype\s+[tf]([1-7])\b/.exec(G))) put('pieces', Math.min(6, +(m[1] || m[2])), m.index, m.index + m[0].length);
      else if ((m = /\b([1-7])\s+pieces?(?: principales)?\b(?!\s+(?:justificati|d'identite|jointe|annexe|a fournir|necessaire))/.exec(G))) put('pieces', Math.min(6, +m[1]), m.index, m.index + m[0].length);
      else if ((m = /\b(deux|trois|quatre|cinq|six|sept)\s+(?:\(\d\)\s+)?pieces(?: principales)?\b(?!\s+(?:justificati|d'identite|jointe|annexe|a fournir|necessaire))|\bd'(une)\s+(?:\(1\)\s+)?piece\b(?!\s+(?:justificati|d'identite|jointe|annexe|a fournir|necessaire))|\b(une)\s+piece principale\b/.exec(G))) put('pieces', Math.min(6, NB[m[1] || m[2] || m[3]]), m.index, m.index + m[0].length);
      else if ((m = /\bstudio\b/.exec(G))) put('pieces', 1, m.index, m.index + m[0].length);
      const ap = /\bappartement\b|\bstudio\b/.exec(G), ma = /\bmaison (?:individuelle|de ville|mitoyenne|jumelee|independante|d'habitation)\b|\bune maison\b|(?:logement|bien|designation|type)\s*:\s*(?:une )?maison\b|\bpavillon\b/.exec(G);
      const th = /type d'habitat\s*:?\s*(?:immeuble\s+)?(collectif|individuel)\b(?!\s*-\s*(?:immeuble\s+)?(?:collectif|individuel))/.exec(G);
      if (th && !(ap && ma)) put('bien', th[1] === 'collectif' ? 'appartement' : 'maison', th.index, th.index + th[0].length);
      else if (ap && !ma) put('bien', 'appartement', ap.index, ap.index + ap[0].length);
      else if (ma && !ap) put('bien', 'maison', ma.index, ma.index + ma[0].length);
    }

    /* ---------- Nom court du logement (déduit) ---------- */
    if (R.adresse) {
      const a = R.adresse.v, fa = fold(a);
      const sm = /(?:^|[\s,])((?:rue|avenue|boulevard|bd|allee|chemin|impasse|place|route|quai|cours|square|residence|lieu-dit|lotissement|hameau|voie|passage|promenade|faubourg|sentier|cite|clos|domaine|villa)\b[^,\d\n]{2,45})/.exec(fa);
      let street = sm ? a.substr(sm.index + sm[0].indexOf(sm[1]), sm[1].length).trim() : '';
      if (street && street === street.toUpperCase()) street = street.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (z, p, c) => p + c.toUpperCase()).replace(/\b(De|Du|Des|La|Le|Les|D|L)\b(?=[\s'])/g, w => w.toLowerCase());
      const cm = CITY.exec(a), city = cm ? cm[2].trim() : '';
      const pm = /nombre de pieces(?: principales)?\s*:?\s*(\d{1,2})\b|\b(?:appartement|logement)\s+(?:de type\s+)?[tf]([1-7])\b|\btype\s+[tf]([1-7])\b|\b([1-7])\s+pieces?\b/.exec(G);
      const n = pm ? +(pm[1] || pm[2] || pm[3] || pm[4]) : 0;
      const pre = comMode ? 'Local ' : /\bstudio\b/.test(G) && n <= 1 ? 'Studio ' : n >= 1 && n <= 9 ? `T${n} ` : /maison individuelle|\bune maison\b/.test(G) ? 'Maison ' : '';
      const nom = street ? pre + street : city ? (pre || 'Logement ') + 'à ' + city : '';
      const act = comMode && R.activite ? R.activite.v.split(/,| et | ou /)[0].trim() : '';
      if (nom && act && act.length <= 24) { R.nom = { v: (act + ' ' + (street || 'à ' + city)).replace(/\s+/g, ' ').slice(0, 60), page: R.adresse.page, ex: R.adresse.ex, how: 'deduit', note: 'proposé d’après l’activité et l’adresse : modifiez-le à votre goût' }; }
      else
      if (nom) R.nom = { v: (nom[0].toUpperCase() + nom.slice(1)).replace(/\s+/g, ' ').slice(0, 60), page: R.adresse.page, ex: R.adresse.ex, how: 'deduit', note: 'proposé d’après l’adresse : modifiez-le à votre goût' };
    }

    /* ---------- Contrôles ---------- */
    if (!comMode && !R.type && R.duree && !R.duree.how) {
      const v = R.duree.v === 12 || R.duree.v === 9 ? 'meuble' : 'vide';
      R.type = { v, page: R.duree.page, ex: R.duree.ex, how: 'deduit', note: `déduit de la durée du bail (${R.duree.v === 72 ? '6 ans' : R.duree.v === 36 ? '3 ans' : R.duree.v === 9 ? '9 mois' : '1 an'}) : vérifiez` };
    }
    if (!comMode && !R.duree && R.type && !dureeAutre) {
      const v = R.type.v === 'meuble' ? 12 : R.bailleurType && R.bailleurType.v === 'societe' ? 72 : 36;
      R.duree = { v, page: R.type.page, ex: R.type.ex, how: 'deduit', note: 'durée habituelle pour ce type de bail : la durée n’a pas été trouvée dans le bail' };
    }
    if (R.loyer && R.loyer.depuis) {
      const d = R.loyer.depuis, dit = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');
      R.loyer.note = (R.loyer.note ? R.loyer.note + ' ; ' : '') + (d > T0 ? `nouveau loyer prévu à compter du ${dit} : avant cette date, c’est l’ancien loyer qui s’applique` : `nouveau loyer depuis le ${dit}${(T0 - d) / 864e5 > 395 ? ` : s’il a été ${comMode ? 'indexé' : 'révisé'} depuis, indiquez le loyer actuel` : ''}`);
      delete R.loyer.depuis;
    } else if (R.loyer && R.debut) {
      const d = new Date(R.debut.v + 'T00:00:00');
      if ((T0 - d) / 864e5 > 395) R.loyer.note = (R.loyer.note ? R.loyer.note + ' ; ' : '') + `loyer à la signature, en ${d.getFullYear()} : s’il a été ${comMode ? 'indexé' : 'révisé'} depuis, indiquez le loyer actuel`;
    }
    if (!comMode && R.depot && R.loyer && R.depot.v > R.loyer.v * 2.05 && R.depot.v > 0) W.push(`Le dépôt de garantie lu (${fr(R.depot.v)} €) dépasse deux mois de loyer : vérifiez le montant.`);
    if (R.charges && R.loyer && R.charges.v === R.loyer.v) delete R.charges;

    return { kind, com: comMode, fields: R, warn: W, letters, pages: pages.length, annexes };
  }

  // Numéro de la première page d'annexe (0 s'il n'y en a pas) : sert à ne pas lire les annexes scannées.
  const api = { lire, annexes: pagesIn => annexeDes(sansEntetes((pagesIn || []).map(clean))), version: 1 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LectureBail = api;
})(typeof window !== 'undefined' ? window : this);

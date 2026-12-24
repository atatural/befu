// Yazılan kelimenin anlamlarını Vikisözlük'ten bulur, yanlış yazımda öneri getirir. Testler: tests/sozluk.test.js
var Sozluk = (function () {
  const EN = 'https://en.wiktionary.org/w/api.php', TR = 'https://tr.wiktionary.org/w/api.php', SPELL = 'https://api.datamuse.com/words';
  const MAX = 8;
  const KIND = { noun: 'isim', verb: 'fiil', adjective: 'sıfat', adverb: 'zarf', preposition: 'edat', conjunction: 'bağlaç', pronoun: 'zamir', interjection: 'ünlem', phrase: 'kalıp', determiner: 'belirteç', 'prepositional phrase': 'kalıp', 'proper noun': 'özel isim', numeral: 'sayı',
    ad: 'isim', eylem: 'fiil', 'ön ad': 'sıfat', sıfat: 'sıfat', belirteç: 'zarf', zarf: 'zarf', ilgeç: 'edat', bağlaç: 'bağlaç', adıl: 'zamir', ünlem: 'ünlem' };

  function section(text, name) {
    const from = text.search(new RegExp('^==\\s*' + name + '\\s*==\\s*$', 'm'));
    if (from < 0) return '';
    const rest = text.slice(from).replace(/^.*\n?/, ''), to = rest.search(/^==[^=]/m);
    return to < 0 ? rest : rest.slice(0, to);
  }
  const kindOf = line => { const m = line.match(/^={3,5}\s*([^=]+?)\s*(?:\d+)?\s*={3,5}\s*$/); return m ? KIND[m[1].toLocaleLowerCase('tr')] || KIND[m[1].toLowerCase()] || '' : null; };
  // Biçim işaretlerini atar, okunacak yazıyı bırakır.
  function plain(s) {
    s = s.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|<!--[\s\S]*?-->|<[^>]+>/g, '').replace(/\{\{(?:l|link|m|mention|ll)\|\w+\|([^{}|]*)(?:\|[^{}]*)?\}\}/g, '$1');
    for (let i = 0; i < 4; i++) s = s.replace(/\{\{[^{}]*\}\}/g, '');
    return s.replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const clean = s => plain(s).replace(/\([^)]*\)/g, ' ').replace(/^[\s,;:.]+|[\s,;:.]+$/g, '').replace(/\s+/g, ' ');
  const short = s => s && s.length <= 40 && s.split(' ').length <= 4;

  // İngilizce sayfanın çeviri kutularındaki Türkçe karşılıklar
  function boxes(text) {
    const out = []; let kind = '', gloss = null;
    for (const line of text.split('\n')) {
      const k = kindOf(line);
      if (k !== null) { if (k) kind = k; continue; }
      const top = line.match(/^\{\{(checktrans-top|trans-top(?:-\w+)?)((?:\|[^{}]*)?)\}\}/);
      if (top) { gloss = top[1] === 'checktrans-top' ? null : plain(top[2].split('|').filter(x => x && !/^\w+=/.test(x))[0] || ''); continue; }
      if (/^\{\{trans-bottom/.test(line)) { gloss = null; continue; }
      if (gloss === null || !/^\*+:?\s*Turkish:/.test(line)) continue;
      let nth = 0;
      for (const m of line.matchAll(/\{\{tt?\+?\|tr\|([^{}|]+)/g)) out.push({ text: clean(m[1]), hint: gloss, kind, nth: nth++ });
    }
    // Önce her anlamın ilk karşılığı gelir, eş anlamlılar sonra.
    return out.sort((a, b) => a.nth - b.nth).map(({ nth, ...x }) => x);
  }
  // Tanım satırları. split: "a, b; c" biçimindeki karşılıkları ayırır.
  function defs(text) {
    const out = []; let kind = '';
    for (const line of text.split('\n')) {
      const k = kindOf(line);
      if (k !== null) { if (k) kind = k; continue; }
      const m = line.match(/^#\s*([^#:*].*)$/);
      if (!m) continue;
      for (const part of plain(m[1]).replace(/\([^)]*\)/g, ' ').split(/[,;/]/)) out.push({ text: clean(part), hint: '', kind });
    }
    return out;
  }
  function equivalents(text) {
    const out = []; let kind = '', gloss = '';
    for (const line of text.split('\n')) {
      const k = kindOf(line);
      if (k !== null) { if (k) kind = k; continue; }
      const top = line.match(/^\{\{Üst((?:\|[^{}]*)?)\}\}/i);
      if (top) { gloss = plain(top[1].split('|').filter(x => x && !/=/.test(x))[0] || ''); continue; }
      if (!/^\*+:?\s*İngilizce\s*:/.test(line)) continue;
      for (const m of line.matchAll(/\{\{(?:ç|çeviri|t)\+?\|en\|([^{}|]+)/g)) out.push({ text: clean(m[1]), hint: gloss, kind });
    }
    return out;
  }
  function unique(list, self) {
    const seen = new Set([Engine.normEn(self)]), out = [];
    for (const x of list) {
      const key = Engine.normEn(x.text);
      if (!short(x.text) || seen.has(key)) continue;
      seen.add(key); out.push(x);
    }
    return out;
  }

  // Başka bir kelimeye gönderen sayfa: went → go, recieve → receive
  function points(text) {
    const wrong = text.match(/\{\{(?:misspelling of|missp|misspelling|misspelling form of|misconstruction of|eye dialect of)\|en\|([^{}|]+)/);
    if (wrong) return { wrong: clean(wrong[1]) };
    const base = text.match(/^#+\s.*?\{\{(?:plural of|infl of|inflection of|en-[\w -]* of|[\w -]*participle of|[\w -]*past[\w -]* of|comparative of|superlative of|alternative (?:form|spelling) of|alt form|alt sp|altform|alt spelling|standard spelling of|(?:British|American) (?:spelling|form) of|contraction of)\|(?:en\|)?([^{}|=]+)/m);
    return base ? { base: clean(base[1]).replace(/#.*/, '') } : {};
  }

  function read(q, en, sub, tr) {
    const E1 = section(en, 'English'), T1 = section(en, 'Turkish'), E2 = section(tr, 'İngilizce'), T2 = section(tr, 'Türkçe');
    const p = points(E1);
    const right = unique([...boxes(E1), ...boxes(sub), ...defs(E2)], q);
    return {
      english: !!E1 && !p.wrong, turkish: !!(T1 || T2), wrong: p.wrong || '', base: p.base || '',
      toTr: p.wrong ? [] : right.slice(0, MAX), toEn: unique([...defs(T1), ...equivalents(T2)], q).slice(0, MAX)
    };
  }

  /* Ağ */
  const memo = new Map();
  async function get(url, params, signal) {
    const r = await fetch(url + '?' + new URLSearchParams(params), { signal });
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }
  const wiki = (url, params, signal) => get(url, { format: 'json', formatversion: 2, origin: '*', ...params }, signal);
  async function pages(url, titles, signal) {
    const d = await wiki(url, { action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: titles.join('|') }, signal);
    if (!d.query) throw new Error('wiki');
    const m = {}; for (const p of d.query.pages || []) m[p.title] = p.revisions ? p.revisions[0].slots.main.content : '';
    return m;
  }
  const lowEn = s => s.toLowerCase(), lowTr = s => s.toLocaleLowerCase('tr');
  const tidy = q => q.replace(/[|#<>[\]{}_]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);

  async function word(q, signal) {
    const a = lowEn(q), b = lowTr(q), t = [...new Set([a, a + '/translations', b])];
    const [en, tr] = await Promise.all([pages(EN, t, signal), pages(TR, [...new Set([a, b])], signal)]);
    const r = read(a, en[a] || '', en[a + '/translations'] || '', tr[a] || '');
    if (b !== a) { const o = read(b, en[b] || '', '', tr[b] || ''); r.toEn = o.toEn; r.turkish = o.turkish; }
    return r;
  }
  async function lookup(raw, signal) {
    const q = tidy(raw), bare = q.replace(/^to (?=.)/i, '');
    if (!q) return null;
    const key = lowTr(bare);
    if (memo.has(key)) return memo.get(key);
    const r = await word(bare, signal);
    let out = { q: bare, en: lowEn(bare), via: '', ...r };
    // "went" yazana "go"nun anlamları gösterilir.
    if (r.english && !r.toTr.length && r.base && lowEn(r.base) !== lowEn(bare)) {
      const o = await word(r.base, signal);
      if (o.toTr.length) out = { ...out, toTr: o.toTr, en: r.base, via: bare };
    }
    out.tips = r.wrong ? [r.wrong] : r.english || r.turkish ? [] : await tips(bare, signal);
    memo.set(key, out);
    return out;
  }

  // Harf farkı: ekleme, silme, değiştirme ve komşu harflerin yer değiştirmesi
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  async function tips(q, signal) {
    const often = new Map(), quiet = p => p.catch(e => { if (e.name === 'AbortError') throw e; return []; });
    const near = url => quiet(wiki(url, { action: 'opensearch', search: lowTr(q), profile: 'fuzzy', limit: 8 }, signal).then(d => d[1] || []));
    const [spell, a, b] = await Promise.all([quiet(get(SPELL, { sp: lowEn(q), max: 8, md: 'f' }, signal).then(l => l.map(x => { often.set(x.word, +((x.tags || []).find(t => /^f:/.test(t)) || 'f:0').slice(2)); return x.word; }))), near(EN), near(TR)]);
    const all = [...new Set([...spell, ...a, ...b])].filter(x => lowTr(x) !== lowTr(q) && (x === lowTr(x) || x === lowEn(x)) && !/[:/]/.test(x)).slice(0, 24);
    if (!all.length) return [];
    // Öneriler gerçekten sözlükte duran İngilizce ya da Türkçe kelimeler olmalı.
    const d = await quiet(wiki(EN, { action: 'query', prop: 'categories', clcategories: 'Category:English lemmas|Category:Turkish lemmas|Category:English misspellings|Category:English obsolete forms', cllimit: 'max', titles: all.join('|') }, signal).then(x => x.query.pages));
    const ok = new Set(d.filter(p => p.categories && !p.categories.some(c => /misspellings|obsolete/.test(c.title))).map(p => p.title));
    const n = Engine.norm(q), far = Math.max(1, Math.floor(n.length / 4));
    // Eşit uzaklıkta sık kullanılan önce gelir; sıklığı bilinmeyenler (Türkçe) ortada kalır.
    const rank = x => distance(n, Engine.norm(x)) * 1000 - Math.min(900, often.has(x) ? often.get(x) : 5);
    return all.filter(x => ok.has(x) && distance(n, Engine.norm(x)) <= far).sort((x, y) => rank(x) - rank(y)).slice(0, 4);
  }

  return { lookup, read, distance, points };
})();

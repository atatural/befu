// Derslerin kuralları. Ekrandan bağımsızdır; içerik: dersler.js, testler: tests/ders.test.js
var Lesson = (function () {
  const GAPS = [1, 3, 7, 21];                       // ders bittikten sonra tekrar aralıkları (gün)
  const PARTS = { t: 4, w: 5, l: 2, old: 3 };       // derste: tanı, kur, duy, eski derslerden
  const PASS = { lesson: 11, weak: 5, review: 4, unit: 12 };
  const SIZE = { lesson: 14, weak: 6, review: 5, unit: 15 };
  const part = q => q.type === 't' ? 't' : q.type === 'l' || q.type === 'e' ? 'l' : 'w';

  const get = id => LESSONS.find(l => l.id === id);
  const unit = id => UNITS.find(u => u.id === id);
  const ask = id => { const l = get(id.split('-')[0]); return l && l.asks[+id.split('-')[1]]; };
  const record = (state, id) => state.lessons.find(x => x.id === id);
  const isDue = (r, today) => r.due > 0 && r.due <= today;
  // known: sınavda çıkan dil bilgisi seviyesi. Bilinen seviyenin dersleri atlanır, ama kişi onlara kendisi başladıysa sıra bozulmaz.
  // Bütün seviyeleri bilen kişi en üst seviyeden başlar. Üst dersler bitince atlananlar gelir.
  function next(state, known) {
    const open = l => !record(state, l.id), top = UNITS[UNITS.length - 1].level;
    const easy = UNITS.filter(u => known && u.level <= known && u.level < top);
    const begun = easy.some(u => !record(state, u.id) && u.lessons.some(id => record(state, id)));
    const skip = new Set(begun ? [] : easy.flatMap(u => u.lessons));
    return LESSONS.find(l => open(l) && !skip.has(l.id)) || LESSONS.find(open) || null;
  }
  const due = (state, today) => state.lessons.filter(r => get(r.id) && isDue(r, today)).sort((a, b) => a.due - b.due);

  // canHear yoksa dinleme sorularının yerini öteki türler alır. Türler sırayla paylaşılır, biri tekeline almaz.
  function take(lesson, kind, n, used, canHear, rnd) {
    const pool = Engine.shuffle(lesson.asks.filter(q => !used.has(q.id) && (kind ? part(q) === kind : true) && (canHear || part(q) !== 'l')), rnd);
    const seen = {}, turn = new Map(pool.map(q => [q, seen[q.type] = (seen[q.type] || 0) + 1]));
    const out = pool.sort((a, b) => turn.get(a) - turn.get(b)).slice(0, n);
    out.forEach(q => used.add(q.id));
    return out;
  }
  const ORDER = 'tgbcle';
  const eased = list => list.slice().sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));

  // mode: lesson, weak (kalınca zayıf bölümler), review, unit
  function start(state, mode, id, today, canHear, rnd, weak) {
    const used = new Set(); let list = [];
    if (mode === 'unit') {
      const u = unit(id), each = Math.ceil(SIZE.unit / u.lessons.length);
      for (const l of u.lessons) list.push(...take(get(l), '', each, used, canHear, rnd));
      list = Engine.shuffle(list, rnd).slice(0, SIZE.unit);
    } else {
      const l = get(id);
      if (mode === 'lesson') {
        list = [...take(l, 't', PARTS.t, used, canHear, rnd), ...eased(take(l, 'w', PARTS.w, used, canHear, rnd)), ...eased(take(l, 'l', PARTS.l, used, canHear, rnd))];
        const before = LESSONS.slice(0, LESSONS.indexOf(l)).filter(x => record(state, x.id));
        for (const x of Engine.shuffle(before, rnd).slice(0, PARTS.old)) list.push(...take(x, '', 1, used, canHear, rnd));
      } else if (mode === 'weak') {
        const kinds = weak && weak.length ? weak : ['t', 'w'];
        for (let i = 0; list.length < SIZE.weak && i < SIZE.weak * 2; i++) list.push(...take(l, kinds[i % kinds.length], 1, used, canHear, rnd));
      }
      list.push(...take(l, '', SIZE[mode] - list.length, used, canHear, rnd));
      if (mode !== 'lesson') list = eased(list);
    }
    return { mode, id, day: today, items: list.map(q => q.id), at: 0, right: 0, wrong: [], again: 0, step: mode === 'lesson' ? 0 : 3 };
  }

  const total = run => SIZE[run.mode];
  // Yanlış yapılan soru sonda bir kez daha gelir; ikinci geliş puana sayılmaz.
  function answer(run, ok) {
    const id = run.items[run.at], counted = run.at < total(run);
    if (counted) { if (ok) run.right++; else { run.wrong.push(id); run.items.push(id); } }
    run.at++;
    return counted;
  }
  const passed = run => run.right >= PASS[run.mode];
  const weakParts = run => [...new Set(run.wrong.filter(id => id.split('-')[0] === run.id).map(id => part(ask(id))))];

  // Dinleyemeyen kişi için kalan dinleme soruları aynı dersten başka sorularla değişir.
  function mute(run, rnd) {
    const used = new Set(run.items);
    run.items = run.items.map((id, i) => {
      if (i < run.at || part(ask(id)) !== 'l') return id;
      const l = get(id.split('-')[0]);
      return (take(l, '', 1, used, false, rnd)[0] || l.asks.find(q => part(q) !== 'l')).id;
    });
  }

  // Sonucu kayda işler. Geçilmeyen derste kayıt değişmez.
  function finish(state, run, today) {
    const ok = passed(run);
    const put = (id, stage) => {
      const r = record(state, id), v = { id, done: r && r.done || today, stage, due: stage < GAPS.length ? today + GAPS[stage] : 0 };
      if (r) Object.assign(r, v); else state.lessons.push(v);
    };
    if (run.mode === 'review') {
      const r = record(state, run.id);
      if (r) put(run.id, ok ? Math.min(GAPS.length, r.stage + 1) : Math.max(0, Math.min(r.stage, GAPS.length) - 1));
    } else if (ok && run.mode === 'unit') {
      // Bilinen dersler bir gün sonra değil, üç gün sonra yoklanır.
      for (const id of unit(run.id).lessons) if (!record(state, id)) put(id, 1);
      if (!record(state, run.id)) state.lessons.push({ id: run.id, done: today, stage: GAPS.length, due: 0 });
    } else if (ok && !record(state, run.id)) put(run.id, 0);
    return ok;
  }

  // Kısaltmalar açılır ki "I'm" ile "I am" aynı sayılsın.
  function plain(s) {
    return Engine.norm(s).replace(/\b(can't|cannot)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would')
      .replace(/\b(he|she|it|that|this|what|where|who|there)'s\b/g, '$1 is').replace(/^'(m|s)\b/, (m, x) => x === 'm' ? 'am' : 'is')
      .replace(/\b(he|she|it) is (got|been|seen|eaten|taken|tried|lived|worked|known|never|ever|just|already)\b/g, '$1 has $2').replace(/\s+/g, ' ').trim();
  }
  // 'right' | 'close' | 'wrong'. close: dersin konusu olmayan küçük bir yazım hatası.
  function check(q, typed) {
    const t = plain(typed), goals = q.accept.map(plain);
    if (goals.includes(t)) return 'right';
    const a = t.split(' ');
    for (const g of goals) {
      const b = g.split(' '); if (a.length !== b.length) continue;
      const off = b.map((x, i) => i).filter(i => a[i] !== b[i]);
      if (off.length !== 1) continue;
      const x = a[off[0]], y = b[off[0]];
      // Sondaki harfler çoğul ve -s eki olabilir, orada hata affedilmez.
      if (y.length >= 5 && x.slice(-2) === y.slice(-2) && Engine.distance(x, y) === 1) return 'close';
    }
    return 'wrong';
  }

  const words = s => s.replace(/[.!?,]/g, '').split(' ');
  function tiles(q, rnd) {
    const list = words(q.accept[0]).concat(q.extra || []);
    return Engine.shuffle(list, rnd);
  }
  const built = (q, got) => q.accept.some(a => words(a).join(' ').toLowerCase() === got.join(' ').toLowerCase());
  // Sorunun bütün hâli: sonuçta gösterilir ve okunur.
  function full(q) {
    // Durumu anlatan ilk cümle değil, boşluğun olduğu cümle okunur.
    const own = q.q && q.q.includes('___') && q.q.match(/[^.?!]+[.?!]*/g).find(s => s.includes('___')).trim();
    if (q.type === 'g') return own.replace(/___/, q.accept[0]).replace(/ \([a-z]+\)/, '');
    if (q.type === 't') return own ? own.replace(/ ?___/, m => (q.right[0] === "'" ? '' : m[0] === ' ' ? ' ' : '') + q.right).replace(/ \([^)]*\)/, '') : q.right;
    return q.right || q.accept[0];
  }

  function clean(r) {
    if (r && /^h[0-9a-z]{1,8}$/.test(r.id)) return typeof r.said === 'string' && typeof r.better === 'string' && r.better ? { id: r.id, done: Number.isInteger(r.done) && r.done >= 0 ? r.done : 0, stage: 0, due: 0, said: r.said.slice(0, 300), better: r.better.slice(0, 200), why: typeof r.why === 'string' ? r.why.slice(0, 400) : '', ...(typeof r.topic === 'string' && /^[a-z]{2,10}$/.test(r.topic) ? { topic: r.topic } : {}), ...(r.made === true ? { made: true, also: (Array.isArray(r.also) ? r.also : []).filter(x => typeof x === 'string' && x).slice(0, 4).map(x => x.slice(0, 200)) } : {}) } : null;
    if (r && /^(e[a-z]{2,10}|w[0-9a-z]{1,8})$/.test(r.id)) return Gap.clean(r);
    if (r && /^c[0-9a-z]{6,12}$/.test(r.id)) return Sohbet.cleanLog(r);
    if (r && r.id === 'b1') return Profil.clean(r);
    if (r && /^j[0-9a-z]{1,8}$/.test(r.id)) return Echo.clean(r);
    if (!r || typeof r.id !== 'string' || !/^([aurdkiyl]\d+|ma\d+-\d+|p[vgrls])$/.test(r.id)) return null;
    const n = v => Number.isInteger(v) && v >= 0 ? v : 0;
    if (r.id[0] === 'p') return Number.isFinite(r.score) ? { id: r.id, done: n(r.done), stage: GAPS.length, due: 0, score: Math.max(0, Math.min(10, r.score)) } : null;
    return { id: r.id, done: n(r.done), stage: Math.min(GAPS.length, n(r.stage)), due: n(r.due) };
  }

  return { GAPS, PASS, SIZE, part, get, unit, ask, record, next, due, isDue, start, total, answer, passed, weakParts, mute, finish, plain, check, tiles, built, full, words, clean };
})();

// Konuşma testi ve 0-10 puanlar. Ekrandan bağımsızdır; testler: tests/konusma.test.js
// Satır: Türkçesi|örnek cevap|aranan yapı|cümlenin başı (isteğe bağlı)
// Aranan yapı: " & " hepsi geçmeli, " / " herhangi biri yeter. Kısaltmalar açık yazılır: did not go.
// Sorunun kimliği seviyesi ve sırasıdır: yeni soru yalnızca seviyenin sonuna eklenir.
var SPEAKS = {
  A1: `
Ben öğrenciyim.|I am a student.|i am & student
Kahveyi severim.|I like coffee.|i like & coffee / i love & coffee
O doktor değil. (kadın)|She is not a doctor.|she is not & doctor
Nerelisin?|Where are you from?|where are you from
İki kedim var.|I have two cats.|i have & cats / i have got & cats / i have & cat
Yüzebilir misin?|Can you swim?|can you swim`,
  A2: `
Dün işe gitmedim.|I didn't go to work yesterday.|did not go
Yarın annemi arayacağım.|I will call my mother tomorrow.|will call / am going to call / will phone / will ring / am going to phone / am going to ring
Bu ev bizimkinden daha büyük.|This house is bigger than ours.|bigger than / larger than
Hiç Londra'ya gittin mi?|Have you ever been to London?|have you ever been / have you been / have you ever gone / did you ever go
Erken kalkmak zorunda değilsin.|You don't have to get up early.|do not have to / do not need to
Yemek yaparken müzik dinlerim.|I listen to music while I am cooking.|listen to & cooking / listen to & cook`,
  B1: `
Üç yıldır burada yaşıyorum.|I have lived here for three years.|have lived & for / have been living & for
Yağmur yağarsa evde kalacağız.|If it rains, we will stay at home.|if it rains & will stay / if it rains & are going to stay
Bana yorgun olduğunu söyledi. (erkek)|He told me that he was tired.|told me & was tired / said & was tired
Bu köprü geçen yıl yapıldı.|This bridge was built last year.|was built / was made / was constructed
Eskiden sigara içerdim.|I used to smoke.|used to smoke
Yan evde yaşayan kadın öğretmen.|The woman who lives next door is a teacher.|who lives & teacher / that lives & teacher / living & teacher`,
  B2: `
Daha çok param olsaydı bu arabayı alırdım.|If I had more money, I would buy this car.|if i had & would buy
Toplantıyı unutmuş olabilir. (kadın)|She may have forgotten the meeting.|may have forgotten / might have forgotten / could have forgotten
Keşke ona söylemeseydim.|I wish I hadn't told him.|wish i had not told / wish i had not said|I wish
Arabamı dün tamir ettirdim.|I had my car repaired yesterday.|had my car repaired / had my car fixed / got my car repaired / got my car fixed|I had
Erken kalkmaya alışkın değilim.|I am not used to getting up early.|not used to getting up / not used to waking up|I am not
Ne kadar erken başlarsak o kadar iyi.|The earlier we start, the better.|the earlier & the better / the sooner & the better|The`,
  C1: `
Beni uyarsaydın bu hatayı yapmazdım.|If you had warned me, I wouldn't have made this mistake.|had warned & would not have made / had warned & would not have done
Bu kadar yemek yapmana gerek yoktu.|You needn't have cooked so much food.|need not have / did not need to / did not have to
Ne yaparsan yap, kapıyı açma.|Whatever you do, don't open the door.|whatever you do & not open / no matter what you do & not open
Dün gece neredeyse hiç uyumadım.|I hardly slept last night.|hardly slept / barely slept / hardly got any sleep / hardly sleep / barely sleep|I hardly
Geç kalması beni şaşırtmadı. (erkek)|The fact that he was late didn't surprise me.|the fact that & not surprise|The fact
Şikâyet etmenin anlamı yok.|There is no point in complaining.|no point in complaining / no point complaining / no use complaining|There is`,
  C2: `
Ne kadar yorgun olsa da çalışmaya devam etti. (erkek)|Tired as he was, he kept working.|tired as he was & kept / tired as he was & continued / tired as he was & carried on / tired as he was & went on|Tired
Böyle bir şeyi hiç görmedim.|Never have I seen such a thing.|never have i seen|Never
Bırak koşmayı, yürüyemiyorum bile.|I can't even walk, let alone run.|let alone|I can't even
Bu kitap okunmaya değer.|This book is worth reading.|worth reading|This book is
Onunla tanışmış olmayı çok isterdim. (erkek)|I would love to have met him.|love to have met / like to have met / loved to have met / liked to have met|I would
Bunun olacağını hiç bilmiyordum.|Little did I know that this would happen.|little did i know|Little`
};
for (const l in SPEAKS) SPEAKS[l] = SPEAKS[l].trim().split('\n').map((line, i) => {
  const [tr, en, keys, lead] = line.split('|');
  return { id: 's' + l.toLowerCase() + i, tr, en, keys: keys.split(' / ').map(k => k.split(' & ')), lead: lead || '' };
});

var Talk = (function () {
  const TOTAL = 10, EARLY_STOP = 4, LEVEL_MAX = 3;
  const LIMIT = 40;                      // saniye: bundan sonra soru kapanır
  // Bu süreden (saniye) sonra başlanan doğru cevap bir seviye aşağıdan sayılır. Yazarken süre daha uzundur.
  const slowAfter = (level, typed) => (typed ? 25 : 8) + level * 2;

  function start(day) { return { day, answers: [], at: null, typed: false }; }
  const score = run => (run.answers.length ? Exam.estimate(run.answers, 1.5) : 1);
  function next(run, past, rnd) {
    if (run.at) return find(run.at);
    const a = run.answers; if (a.length >= TOTAL || (a.length >= EARLY_STOP && a.every(x => !x.ok && !x.half))) return null;
    const last = {}; past.forEach((e, i) => e.seen.forEach(id => { last[id] = i + 1; }));
    const s = score(run), used = new Set(a.map(x => x.id));
    for (const [, level] of Exam.LEVELS.map((l, i) => [Math.abs(i - s), i]).sort((x, y) => x[0] - y[0])) {
      if (a.filter(x => x.asked === level).length >= LEVEL_MAX) continue;
      const q = Engine.shuffle(SPEAKS[Exam.LEVELS[level]].filter(x => !used.has(x.id)), rnd).sort((x, y) => (last[x.id] || 0) - (last[y.id] || 0))[0];
      if (q) { run.at = q.id; return find(q.id); }
    }
    return null;
  }
  function find(id) { for (const l of Exam.LEVELS) { const q = SPEAKS[l].find(x => x.id === id); if (q) return { ...q, level: Exam.LEVELS.indexOf(l) }; } return null; }

  // Konuşurken kısalan sözler açık yazılır: gonna → going to
  const SHORT = { gonna: 'going to', wanna: 'want to', gotta: 'have to', gimme: 'give me', lemme: 'let me', dunno: "don't know", cuz: 'because', cos: 'because', "'cause": 'because', yeah: 'yes' };
  const open = s => String(s).replace(/[’‘]/g, "'").replace(/'ve gotta\b/gi, ' gotta').replace(/\b(have|has) gotta\b/gi, '$1 to').replace(/(^|[^\w'])(gonna|wanna|gotta|gimme|lemme|dunno|cuz|cos|'cause|yeah)(?![\w'])/gi, (x, a, w) => a + SHORT[w.toLowerCase()]);
  const plain = s => Lesson.plain(open(s)), bag = s => plain(s).split(' ').filter(Boolean);
  // Örnek cümledeki kelimelerin ne kadarı söylendi (0-1); söylenmeyenler ayrıca döner.
  function match(goal, said) {
    const left = bag(said), miss = [], want = bag(goal);
    for (const w of want) { const i = left.indexOf(w); if (i < 0) miss.push(w); else left.splice(i, 1); }
    return { part: want.length ? (want.length - miss.length) / want.length : 0, miss };
  }
  // heard: ses tanımanın verdiği olası yazımlar. Aranan yapı geçmeli, cümlenin yarısı da tutmalı.
  function judge(q, heard) {
    return heard.some(h => { const t = ` ${plain(h)} `; return q.keys.some(k => k.every(x => t.includes(` ${x} `))) && match(q.en, h).part >= .5; });
  }
  // Neredeyse doğru: kelimelerin en az onda yedisi yerinde ve olumluyu olumsuza çevirmemiş.
  const NEAR = .7, nots = s => bag(s).filter(w => w === 'not' || w === 'never').length;
  const almost = (goal, said) => match(goal, said).part >= NEAR && nots(goal) === nots(said);
  function answer(run, heard, secs) {
    const q = find(run.at), ok = judge(q, heard), slow = ok && secs > slowAfter(q.level, run.typed);
    const best = heard.map(h => ({ h, ...match(q.en, h) })).sort((a, b) => b.part - a.part)[0], half = !ok && !!best && almost(q.en, best.h);
    run.answers.push({ id: q.id, asked: q.level, level: q.level - (slow ? 1 : 0), ok, half, miss: half ? best.miss : [], free: true, slow, said: (half ? best.h : heard[0]) || '' }); run.at = null;
    return ok;
  }
  function result(run, id) { return { id, day: run.day, scores: { s: Math.round(Exam.estimate(run.answers, 1.5) * 100) / 100 }, seen: run.answers.map(a => a.id) }; }
  // Ses tanımanın parça parça verdiği sonuçları tek cümlede toplar: en olası metin başta, öteki tahminler sonra.
  function heard(results) {
    const rows = [...results].map(x => [...x].map(a => a.transcript.trim())).filter(x => x[0]), n = Math.max(0, ...rows.map(x => x.length));
    return [...new Set(Array.from({ length: n }, (_, i) => rows.map(x => x[i] || x[0]).join(' ')))];
  }

  return { TOTAL, LIMIT, slowAfter, heard, start, next, find, match, almost, open, judge, answer, result };
})();

// 0-10 puanlar: her beceri ders kayıtlarının yanında pX kimliğiyle durur ({ id, done: son gün, score }).
var Form = (function () {
  const SKILLS = [['pv', 'Kelime'], ['pg', 'Dil bilgisi'], ['pr', 'Okuma'], ['pl', 'Dinleme'], ['ps', 'Konuşma']];
  const REST = 2, DROP = .5;             // iki gün ara serbest, sonra her gün yarım puan düşer
  const round = x => Math.round(x * 10) / 10;
  const record = (state, id) => state.lessons.find(x => x.id === id);
  function now(state, id, today) {
    const r = record(state, id); if (!r) return null;
    return round(Math.max(0, r.score - Math.max(0, today - r.done - REST) * DROP));
  }
  // result 0-10. Yeni sonuç, bugünkü puanla ağırlıklı ortalanır.
  function add(state, id, result, today) {
    const old = now(state, id, today), v = Math.max(0, Math.min(10, result)), score = old === null ? round(v) : round(old * .6 + v * .4), r = record(state, id);
    if (r) { r.score = score; r.done = today; } else state.lessons.push({ id, done: today, stage: 4, due: 0, score });
    return { old, score };
  }
  // Günün planı: kelimeler, kişinin bir eksiği, bir ders, okuma ya da dinlemenin zayıf olanı, konuşma. due: sırası gelen kelime, answered: bugün çözülen soru.
  function plan(state, today, { due, answered, talked, gap, worked }) {
    const did = id => (record(state, id) || {}).done === today, score = id => { const s = now(state, id, today); return s === null ? 5 : s; }, out = [];
    if (due || answered) out.push({ id: 'pv', done: !due || (answered >= 5 && did('pv')) });
    if (gap || worked) out.push({ id: 'gap', done: !!worked });
    out.push({ id: 'pg', done: did('pg') });
    const d = score('pr') - score('pl');
    out.push({ id: did('pr') ? 'pr' : did('pl') ? 'pl' : d < 0 || (!d && today % 2) ? 'pr' : 'pl', done: did('pr') || did('pl') });
    out.push({ id: 'ps', done: did('ps') || !!talked });
    return out;
  }
  return { SKILLS, now, add, plan };
})();

// Günün konuşması: derslerdeki Türkçe cümleler şıksız söylenir. Yanlış cümle hem o gün sonda hem sonraki günlerde yeniden gelir.
// Yanlış cümle state.lessons içinde 'm' + soru kimliğiyle durur ve hesapla eşitlenir. seen (son sorulanlar) yalnızca bu cihazdadır.
var Drill = (function () {
  const SIZE = 8, OLD = 4, SEEN = 200;   // OLD: bir günde en fazla bu kadar eski yanlış gelir
  const fits = q => !!q && (q.type === 'c' || q.type === 'b') && !!q.tr;
  // q: yapay zekânın yazdığı yeni soru; kaçırılırsa kaydedilir ki yeniden sorulabilsin
  function mark(state, id, ok, today, q) {
    if (isFix(id)) { if (ok) forget(state, [id]); else { const l = state.lessons.find(x => x.id === id); if (l) l.done = today; else if (q && q.made) { state.lessons.push(Lesson.clean({ id, done: today, said: q.tr, better: q.accept[0], also: q.accept.slice(1), why: q.why, topic: q.topic, made: true })); trim(state); } } return; }
    state.lessons = state.lessons.filter(l => l.id !== 'm' + id);
    if (!ok) state.lessons.push({ id: 'm' + id, done: today, stage: 0, due: 0 });
  }
  // Yapay zekânın düzelttiği cümleler: { id: 'h' + özet, said: kişinin sözü, better: doğrusu, why }. Kısa ve tek cümle olanlar alınır.
  const FIXES = 40;
  const isFix = id => id[0] === 'h';
  const fixId = en => { let h = 5381; for (const c of Lesson.plain(en)) h = (h * 33 + c.codePointAt(0)) >>> 0; return 'h' + h.toString(36); };
  function trim(state) {
    const all = state.lessons.filter(l => isFix(l.id)).sort((a, b) => a.done - b.done), old = all.slice(0, Math.max(0, all.length - FIXES)).map(l => l.id);
    state.lessons = state.lessons.filter(l => !old.includes(l.id));
  }
  function keepFixes(state, list, today) {
    const ids = [];
    for (const f of list) {
      const n = f.better.trim().split(/\s+/).length;
      if (n < 2 || n > 14 || /[.!?]\s+\S/.test(f.better) || Lesson.plain(f.said) === Lesson.plain(f.better)) continue;
      const l = Lesson.clean({ id: fixId(f.better), done: today, said: f.said, better: f.better, why: f.why, topic: f.topic });
      state.lessons = state.lessons.filter(x => x.id !== l.id); state.lessons.push(l); ids.push(l.id);
    }
    trim(state); return ids;
  }
  const forget = (state, ids) => { state.lessons = state.lessons.filter(l => !(isFix(l.id) && ids.includes(l.id))); };
  // made: yapay zekânın eksiğe özel yazdığı cümle, said Türkçesidir. fix: kişinin kendi hatalı cümlesi.
  const fixAsk = l => l.made ? { id: l.id, made: true, tr: l.said, accept: [l.better, ...(l.also || [])], why: l.why, topic: l.topic } : { id: l.id, fix: true, tr: l.said, accept: [l.better], why: l.why };
  // Sunucudan gelen alıştırma cümleleri; biçimi uymayan atılır
  function made(r, topic) {
    const line = (x, n) => typeof x === 'string' && x.trim() && x.length <= n && !/[.!?]\s+\S/.test(x) ? x.trim() : '', out = [];
    for (const a of r && Array.isArray(r.asks) ? r.asks : []) {
      const en = line(a && a.en, 120), tr = typeof (a && a.tr) === 'string' ? a.tr.trim().slice(0, 200) : '', n = en.split(/\s+/).length;
      if (!en || !tr || n < 3 || n > 14 || Lesson.plain(en) === Lesson.plain(tr)) continue;
      const q = fixAsk({ id: fixId(en), made: true, said: tr, better: en, also: (Array.isArray(a.also) ? a.also : []).map(x => line(x, 120)).filter(Boolean).slice(0, 4), why: typeof a.why === 'string' ? a.why.trim().slice(0, 400) : '', topic });
      if (!out.some(x => x.id === q.id)) out.push(q);
    }
    return out;
  }
  const missed = state => state.lessons.filter(l => isFix(l.id) || (l.id[0] === 'm' && fits(Lesson.ask(l.id.slice(1))))).sort((a, b) => a.done - b.done).map(l => isFix(l.id) ? l.id : l.id.slice(1));
  const ask = (run, id) => run.fixes[id] || Lesson.ask(id);
  const memo = (m, state) => ({ miss: missed(state), seen: m && Array.isArray(m.seen) ? m.seen.filter(x => typeof x === 'string').slice(-SEEN) : [] });
  // Biten derslerin cümleleri; henüz az ders bittiyse kişinin seviyesindeki dersler.
  function pool(state, level) {
    const of = list => list.flatMap(l => l.asks.filter(fits).map(q => q.id)), done = of(LESSONS.filter(l => Lesson.record(state, l.id)));
    return done.length >= SIZE * 2 ? done : [...new Set([...done, ...of(UNITS.filter(u => u.level === (level || 'A1')).slice(0, 2).flatMap(u => u.lessons.map(Lesson.get)))])];
  }
  // Bekleyen yanlışlar konulara ayrılır: ders cümleleri dersine, yapay zekânın düzelttikleri konusuna göre. topic(said, better) → [konu, ders]
  function groups(state, topic) {
    const by = {};
    for (const id of missed(state)) {
      const l = isFix(id) && state.lessons.find(x => x.id === id), [key, lesson] = l ? topic(l.said, l.better, l) : [id.split('-')[0], id.split('-')[0]];
      const g = by[key] = by[key] || { key, fix: !!l, lesson, ids: [] }; g.ids.push(id); if (!g.lesson) g.lesson = lesson;
    }
    return Object.values(by).sort((a, b) => b.ids.length - a.ids.length);
  }
  // only verilirse yalnızca o cümleler sorulur
  // extra: made ile gelen yeni cümleler, only'nin yanında sorulur
  function start(state, m, level, rnd, only, extra = []) {
    // Eski yanlışların yarısı yapay zekânın düzelttiklerine ayrılır, ders cümleleri çoksa da sıra gelsin
    const mine = m.miss.filter(isFix).slice(0, OLD / 2), old = [...mine, ...m.miss.filter(id => !mine.includes(id))].slice(0, OLD), last = id => m.seen.lastIndexOf(id);
    const rest = Engine.shuffle(pool(state, level).filter(id => !m.miss.includes(id)), rnd).sort((a, b) => last(a) - last(b));
    // Aynı dersten art arda çok cümle gelmesin
    const by = {}, fresh = rest.filter(id => { const l = id.split('-')[0]; by[l] = (by[l] || 0) + 1; return by[l] <= 2; });
    const items = only ? [...new Set([...only, ...extra.map(q => q.id)])].slice(0, SIZE) : [...old, ...[...fresh, ...rest.filter(id => !fresh.includes(id))].slice(0, SIZE - old.length)];
    const fixes = {}; for (const l of state.lessons) if (items.includes(l.id) && isFix(l.id)) fixes[l.id] = fixAsk(l);
    for (const q of extra) if (items.includes(q.id) && !fixes[q.id]) fixes[q.id] = q;
    return { items: Engine.shuffle(items, rnd), size: items.length, at: 0, right: 0, half: 0, fixes };
  }
  const NUMS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  // Ses tanıma sayıları rakamla yazar: 7 → seven
  const spell = s => Talk.open(s).replace(/\b(\d{1,2})\b/g, (x, n) => NUMS[+n] || x);
  const bag = s => Lesson.plain(spell(s)).split(' ').filter(Boolean), minus = (a, b) => { const left = [...b]; return a.filter(w => { const i = left.indexOf(w); if (i < 0) return true; left.splice(i, 1); return false; }); };
  // Düzeltilen cümlede önemli olan düzeltilen yerdir: yeni kelimeler söylenmeli, eskiler söylenmemeli, geri kalanda tek kelime farklı olabilir.
  function fixed(q, h) {
    const goal = bag(q.accept[0]), was = bag(q.tr), now = bag(h), fresh = minus(goal, was), stale = minus(was, goal), miss = minus(goal, now), extra = minus(now, goal);
    return goal.length > 4 && fresh.length > 0 && miss.length < 2 && extra.length < 2 && !miss.some(w => fresh.includes(w) || w === 'not') && !extra.some(w => stale.includes(w) || w === 'not' || w === 'never');
  }
  const right = (q, heard) => heard.some(h => Lesson.check({ accept: q.accept.map(spell) }, spell(h)) !== 'wrong' || (!!q.fix && fixed(q, h)));
  // Söylenene en yakın kabul edilen cevap ve eksik kelimeleri
  const near = (q, heard) => q.accept.flatMap(a => heard.map(h => ({ goal: a, said: h, ...Talk.match(spell(a), spell(h)) }))).sort((a, b) => b.part - a.part)[0] || { goal: q.accept[0], said: '', part: 0, miss: [] };
  function answer(run, m, ok, half) {
    const id = run.items[run.at], first = run.at < run.size;
    if (first) { m.seen.push(id); if (m.seen.length > SEEN) m.seen.shift(); m.miss = m.miss.filter(x => x !== id); if (ok) run.right++; else { if (half) run.half++; m.miss.push(id); run.items.push(id); } }
    run.at++;
  }
  return { SIZE, made, groups, keepFixes, forget, ask, memo, mark, pool, start, right, near, answer };
})();

// Çalıştırmak için: tests/run.sh
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js');
let failed = 0, passed = 0;
function ok(name, cond, info) { if (cond) passed++; else { failed++; print('HATA  ' + name + (info === undefined ? '' : '  ' + JSON.stringify(info))); } }
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const low = s => s.toLowerCase();

// İçerik
ok('üniteler dersleri kapsar', UNITS.flatMap(u => u.lessons).join() === LESSONS.map(l => l.id).join());
ok('ünite seviyeleri', UNITS.every(u => Engine.LEVELS.includes(u.level)));
// Doğru cevaplarda geçen kelime o ana dek derslerde görülmüş ya da words.js'te dersin seviyesinde olmalı. Düzenli ekler sayılır.
const ready = new Map(); for (const w of WORDS) low(w.en).split(' ').forEach(t => ready.set(t, Math.min(ready.has(t) ? ready.get(t) : 9, Engine.LEVELS.indexOf(w.level))));
const bases = t => [t, t.replace(/s$/, ''), t.replace(/ies$/, 'y'), ...[/ing$/, /ed$/, /er$/, /est$/].filter(e => e.test(t)).flatMap(e => { const b = t.replace(e, ''); return [b, b + 'e', b.replace(/i$/, 'y'), b.replace(/(.)\1$/, '$1')]; })];
const met = new Set(), NAMES = 'ali elif tom anna emma mary mert zeynep izmir'.split(' ');
const toks = s => Lesson.plain(s).replace(/'s\b/g, '').replace(/[()/]/g, ' ').split(' ').filter(Boolean);
for (const l of LESSONS) {
  const lv = Engine.LEVELS.indexOf(UNITS.find(u => u.lessons.includes(l.id)).level), knows = t => /^\d+$/.test(t) || NAMES.includes(t) || bases(t).some(b => met.has(b) || ready.get(b) <= lv);
  const n = {}; l.asks.forEach(q => n[Lesson.part(q)] = (n[Lesson.part(q)] || 0) + 1);
  ok(l.id + ' soru dağılımı', n.t >= 7 && n.w >= 9 && n.l >= 4, n);
  for (const w of l.words) { ok(`${l.id} kelime listede: ${w}`, WORDS.some(x => x.en === w)); toks(w).forEach(t => met.add(t)); }
  for (const s of [...l.talk, ...l.samples]) { ok('çeviri var', s.en && s.tr, s); toks(s.en).forEach(t => met.add(t)); }
  l.rule.forEach(r => (r.match(/\*[^*]+\*/g) || []).forEach(x => toks(x.replace(/[*…]/g, '')).forEach(t => t.split(',').forEach(y => met.add(y)))));
  for (const t of l.traps) ok('tuzak tam', t.bad && t.good && t.why, t);
  const used = new Set();
  for (const q of l.asks) {
    used.add(q.note); ok(q.id + ' açıklaması var', !!l.notes[q.note], q.note);
    if (q.opts) ok(q.id + ' üç farklı şık', q.opts.length === 3 && new Set(q.opts.map(o => Lesson.plain(o))).size === 3 && q.opts.every(o => o && o === o.trim()), q.opts);
    if (q.type === 'g') ok(q.id + ' tek boşluk', q.q.split('___').length === 2 && q.tr, q);
    if (q.accept) for (const a of q.accept) ok(q.id + ' kendi cevabını kabul eder', Lesson.check(q, a) === 'right', a);
    if (q.type === 'b') {
      ok(q.id + ' fazladan kelime cümlede yok', !Lesson.words(q.accept[0]).map(low).includes(low(q.extra)), q.extra);
      for (const a of q.accept) ok(q.id + ' karolarla kurulur', Lesson.words(a).map(low).sort().join() === Lesson.words(q.accept[0]).map(low).sort().join(), a);
      ok(q.id + ' karo sırası', Lesson.built(q, Lesson.words(q.accept[0])) && Lesson.tiles(q, rnd).length === Lesson.words(q.accept[0]).length + 1);
    }
    const f = Lesson.full(q);
    if (/[çğışöü]/i.test(f)) continue;
    const odd = toks(f).filter(t => !knows(t));
    ok(q.id + ' öğretilmemiş kelime', !odd.length, [f, odd]);
  }
  ok(l.id + ' açıklamaların hepsi kullanılıyor', Object.keys(l.notes).every(k => used.has(k)), Object.keys(l.notes).filter(k => !used.has(k)));
}
ok('tam cümle', Lesson.full(Lesson.ask('a2-6')) === "I'm not hungry.", Lesson.full(Lesson.ask('a2-6')));

// Cevap denetimi
const q = (en, ...more) => ({ accept: [en, ...more] });
for (const [a, b, want] of [["I am a student.", "i'm a student", 'right'], ["I am a student.", "I’m a student.", 'right'], ["She doesn't like tea.", 'she does not like tea', 'right'],
  ['She works in a bank.', 'she work in a bank', 'wrong'], ['two apples', 'two apple', 'wrong'], ['I am a student.', 'I am a studnet', 'wrong'], ['I am a teacher.', 'I am a teecher', 'close'], ['I am a teacher.', 'i a teacher', 'wrong'],
  ['teaches', 'teachs', 'wrong'], ['studies', 'studys', 'wrong'], ["This is Elif's bag.", 'this is Elif bag', 'wrong'], ['He has got a dog.', "He's got a dog", 'right'], ['is', "'s", 'right'],
  ["I'd like a coffee.", 'i would like a coffee', 'right'], ["There is a park.", "there's a park", 'right'], ['I went to school.', 'I goed to school', 'wrong'], ['The cat is on the table.', 'The cat is in the table', 'wrong']])
  ok(`${b} → ${want}`, Lesson.check(q(a), b) === want, Lesson.check(q(a), b));

// Dersin akışı
const D = 1000, S = () => Engine.empty();
function solve(run, right) { let i = 0; while (run.at < run.items.length) { Lesson.answer(run, i++ < right); if (i > 60) throw Error('bitmiyor'); } return run; }
for (let k = 0; k < 60; k++) for (const hear of [true, false]) {
  const s = S(); LESSONS.slice(0, k % LESSONS.length).forEach(l => s.lessons.push({ id: l.id, done: D, stage: 0, due: D + 1 }));
  for (const [mode, id] of [['lesson', LESSONS[k % LESSONS.length].id], ['weak', 'a4'], ['review', 'a7'], ['unit', UNITS[k % UNITS.length].id]]) {
    const r = Lesson.start(s, mode, id, D, hear, rnd, ['l']);
    if (r.items.length !== Lesson.SIZE[mode] || new Set(r.items).size !== r.items.length || (!hear && r.items.some(x => Lesson.part(Lesson.ask(x)) === 'l'))) ok('soru seçimi ' + mode, false, r);
    if (hear) { Lesson.mute(r, rnd); if (r.items.some(x => Lesson.part(Lesson.ask(x)) === 'l') || new Set(r.items).size !== r.items.length) ok('sessize alma ' + mode, false, r.items); }
  }
}
{ const s = S(); s.lessons.push({ id: 'a1', done: 1, stage: 0, due: 0 }, { id: 'a2', done: 1, stage: 0, due: 0 }, { id: 'a3', done: 1, stage: 0, due: 0 });
  const r = Lesson.start(s, 'lesson', 'a4', D, true, rnd); ok('eski derslerden üç soru', r.items.filter(x => !x.startsWith('a4-')).length === 3, r.items); }
{ const s = S(); let r = solve(Lesson.start(s, 'lesson', 'a1', D, true, rnd), 10);
  ok('10 doğru yetmez', !Lesson.finish(s, r, D) && !s.lessons.length); ok('yanlışlar bir kez daha sorulur', r.items.length === 18 && r.right === 10, r.items.length);
  ok('zayıf bölüm bulunur', Lesson.weakParts(r).length > 0);
  r = solve(Lesson.start(s, 'weak', 'a1', D, true, rnd, Lesson.weakParts(r)), 5); ok('zayıf bölümle geçer', Lesson.finish(s, r, D) && s.lessons[0].due === D + 1, s.lessons);
  ok('sıradaki ders', Lesson.next(s).id === 'a2');
  const dues = []; let d = D; for (let i = 0; i < 4; i++) { d = s.lessons[0].due; ok('tekrar günü geldi', Lesson.due(s, d).length === 1 && !Lesson.due(s, d - 1).length); Lesson.finish(s, solve(Lesson.start(s, 'review', 'a1', d, true, rnd), 5), d); dues.push(s.lessons[0].due - d); }
  ok('aralıklar 3, 7, 21, sonra biter', dues.join() === [3, 7, 21, -d].join(), dues);
  s.lessons[0].stage = 2; Lesson.finish(s, solve(Lesson.start(s, 'review', 'a1', D, true, rnd), 3), D); ok('bilemeyince önceki aralık', s.lessons[0].stage === 1 && s.lessons[0].due === D + 3, s.lessons[0]);
  Lesson.finish(s, solve(Lesson.start(s, 'lesson', 'a1', D, true, rnd), 14), D); ok('dersi yeniden çözmek tekrarı bozmaz', s.lessons[0].stage === 1); }
{ const s = S(); ok('11 yetmez', !Lesson.finish(s, solve(Lesson.start(s, 'unit', 'u1', D, true, rnd), 11), D) && !s.lessons.length);
  Lesson.finish(s, solve(Lesson.start(s, 'unit', 'u1', D, true, rnd), 12), D); ok('ünite atlanır', s.lessons.length === 6 && Lesson.next(s).id === 'a6', s.lessons);
  ok('yedekten döner', JSON.stringify(Engine.restore(JSON.parse(JSON.stringify(s))).lessons) === JSON.stringify(s.lessons)); }
{ const A1 = UNITS.filter(u => u.level === 'A1').flatMap(u => u.lessons), A2 = UNITS.filter(u => u.level === 'A2').flatMap(u => u.lessons);
  const at = (known, ids) => { const s = S(); ids.forEach(id => s.lessons.push({ id, done: 1, stage: 0, due: 0 })); return (Lesson.next(s, known) || {}).id; };
  ok('seviyesi bilinmeyen baştan başlar', at('', []) === 'a1' && at(undefined, ['a1']) === 'a2'); ok('A1 bilen A2 dersinden başlar', at('A1', []) === A2[0] && at('A1', [A2[0]]) === A2[1]);
  ok('kendisi başladıysa sıra bozulmaz', at('A1', ['a1']) === 'a2'); const rest = LESSONS.map(l => l.id).filter(id => !A1.includes(id));
  ok('üst dersler bitince atlananlar gelir', at('A1', rest) === 'a1'); ok('hepsi bitince ders kalmaz', at('A1', [...A1, ...rest]) === undefined); }
ok('bozuk kayıt', Lesson.clean({ id: '<b>' }) === null && Lesson.clean(null) === null);
print(`ders: ${passed} geçti, ${failed} hata`); if (failed) quit(1);

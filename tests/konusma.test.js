// Konuşma testi ve 0-10 puanlar
load('engine.js'); load('words.js'); load('sorular.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sync.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const all = Exam.LEVELS.flatMap(l => SPEAKS[l]);

eq('her seviyede altı cümle', Exam.LEVELS.map(l => SPEAKS[l].length), [6, 6, 6, 6, 6, 6]);
for (const q of all) {
  eq(q.id + ' örnek cevap kabul edilir', Talk.judge(q, [q.en]), true);
  // Ses tanıma noktalama ve büyük harf vermez
  eq(q.id + ' noktalamasız', Talk.judge(q, [q.en.toLowerCase().replace(/[.,?]/g, '')]), true);
  eq(q.id + ' aranan yapı sade yazılmış', q.keys.flat().filter(k => Lesson.plain(k) !== k), []);
  eq(q.id + ' baş örnekle uyuşur', q.en.startsWith(q.lead), true);
  eq(q.id + ' boş, alakasız ya da yalnız baş kabul edilmez', [Talk.judge(q, []), Talk.judge(q, ['']), Talk.judge(q, ['hello how are you today']), Talk.judge(q, [q.lead])], [false, false, false, false]);
  eq(q.id + ' başka sorunun cevabı kabul edilmez', all.filter(x => x !== q && Talk.judge(q, [x.en])).map(x => x.id), []);
}
const by = en => all.find(q => q.en === en), ok = (en, ...h) => Talk.judge(by(en), h);
eq('yanlış yapı', [ok("I didn't go to work yesterday.", 'I did not went to work yesterday'), ok('This bridge was built last year.', 'this bridge built last year'), ok('She is not a doctor.', 'she not doctor'), ok('If it rains, we will stay at home.', 'if it will rain we will stay at home')], [false, false, false, false]);
eq('başka doğrular', [ok('I will call my mother tomorrow.', "tomorrow I'll call my mom"), ok('I have two cats.', 'I have 2 cats'), ok('I have lived here for three years.', "I've been living here for 3 years"), ok('She is not a doctor.', "she isn't a doctor"), ok('Can you swim?', 'can use women', 'can you swim')], [true, true, true, true, true]);

// Benzetim: seviyesi belli kişi, seviyesine yakın çıkmalı
const run1 = (can, secs) => { const run = Talk.start(1); let q, n = 0; while ((q = Talk.next(run, [], Math.random)) && n++ < 50) Talk.answer(run, [q.level <= can ? q.en : 'no idea'], secs); return [run, Talk.result(run, 'x').scores.s]; };
Exam.LEVELS.forEach((l, i) => eq('benzetim ' + l, Array.from({ length: 20 }, () => Exam.levelOf(run1(i, 3)[1])).filter(x => x !== l).length, 0));
eq('hiç bilmeyen', [Exam.levelOf(run1(-1, 3)[1]), run1(-1, 3)[0].answers.length], ['Başlangıç', 4]);
eq('yavaş cevap daha düşük', run1(3, 35)[1] < run1(3, 3)[1], true);
eq('en çok on soru', run1(5, 3)[0].answers.length, 10);
{ const run = Talk.start(1), q = Talk.next(run, [], Math.random); eq('yarım kalan soru aynı gelir', Talk.next(JSON.parse(JSON.stringify(run)), [], Math.random).id, q.id); }
{ const r = { id: 'x1', day: 3, scores: { s: 2 }, seen: ['sa10'] }; eq('kayıt temizlenir', Exam.clean(r), r); }
eq('okunuş payı', [Talk.match('I like tea.', 'i like tea').part, Talk.match('I like tea.', 'I like').miss], [1, ['tea']]);

// Şıklı sınavda yavaş doğru cevap
{ const mk = () => ({ answers: [], pending: [{ skill: 'g', level: 3, id: 'x', right: 'a' }] }), a = mk(), b = mk(), c = mk(); Exam.answer(a, 'a', 5); Exam.answer(b, 'a', 90); Exam.answer(c, 'z', 90);
  eq('uzun düşünülen cevap', [a.answers[0].level, b.answers[0].level, c.answers[0].level], [3, 2, 3]); }

// Puanlar
{ const s = Engine.empty();
  eq('kayıt yokken görev yok', [Form.now(s, 'pv', 10), Form.tasks(s, 10)], [null, []]);
  eq('ilk puan', Form.add(s, 'pr', 10, 10), { old: null, score: 10 });
  eq('iki gün ara serbest, sonra düşer', [11, 12, 13, 14, 100].map(d => Form.now(s, 'pr', d)), [10, 10, 9.5, 9, 0]);
  Form.add(s, 'pl', 4, 14); eq('görev en düşük olan', Form.tasks(s, 15)[0].id, 'pl'); eq('bugün çalışılan atlanır', Form.tasks(s, 14).map(t => t.id), ['pv', 'pg', 'ps', 'pr']);
  const up = Form.add(s, 'pl', 10, 15); eq('iyi sonuç yükseltir', [up.old, up.score], [4, 6.4]);
  eq('yedek', Engine.restore(JSON.parse(JSON.stringify(s))).lessons, s.lessons);
  eq('ders sırasını bozmaz', [Lesson.next(s, '').id, Lesson.due(s, 9999)], ['a1', []]);
  const o = Engine.empty(), box = Sync.blank(); Sync.merge(box, o, [{ kind: 'lesson', id: 'pr', data: s.lessons[0], updated: 10, deleted: false, synced_at: 'x' }], 20);
  eq('eşitleme', o.lessons, [s.lessons[0]]);
  eq('bozuk puan', [Lesson.clean({ id: 'pr' }), Lesson.clean({ id: 'pz', score: 3 }), Lesson.clean({ id: 'pv', done: 1, score: 99 }).score], [null, null, 10]); }

print('konuşma: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

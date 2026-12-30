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
  eq('kayıt yokken puan yok', Form.now(s, 'pv', 10), null);
  eq('ilk puan', Form.add(s, 'pr', 10, 10), { old: null, score: 10 });
  eq('iki gün ara serbest, sonra düşer', [11, 12, 13, 14, 100].map(d => Form.now(s, 'pr', d)), [10, 10, 9.5, 9, 0]);
  Form.add(s, 'pl', 4, 14);
  const up = Form.add(s, 'pl', 10, 15); eq('iyi sonuç yükseltir', [up.old, up.score], [4, 6.4]);
  eq('yedek', Engine.restore(JSON.parse(JSON.stringify(s))).lessons, s.lessons);
  eq('ders sırasını bozmaz', [Lesson.next(s, '').id, Lesson.due(s, 9999)], ['a1', []]);
  const o = Engine.empty(), box = Sync.blank(); Sync.merge(box, o, [{ kind: 'lesson', id: 'pr', data: s.lessons[0], updated: 10, deleted: false, synced_at: 'x' }], 20);
  eq('eşitleme', o.lessons, [s.lessons[0]]);
  eq('bozuk puan', [Lesson.clean({ id: 'pr' }), Lesson.clean({ id: 'pz', score: 3 }), Lesson.clean({ id: 'pv', done: 1, score: 99 }).score], [null, null, 10]); }

// Yarısı doğru cümle yarım puan alır; konuşma kısaltmaları doğru sayılır
{ const of = (en, h) => { const run = Talk.start(1); run.at = by(en).id; Talk.answer(run, [h], 3); const a = run.answers[0]; return a.ok ? 'doğru' : a.half ? 'yarım: ' + a.miss.join(' ') : 'yanlış'; };
  eq('kısaltma', [of('I will call my mother tomorrow.', "I'm gonna call my mother tomorrow"), of('I will call my mother tomorrow.', "I’m gonna phone my mother tomorrow"), Talk.open("I've gotta go 'cause I dunno, cosmos")], ['doğru', 'doğru', "I have to go because I don't know, cosmos"]);
  eq('yarım puan', [of('I listen to music while I am cooking.', "I'm listening music while I'm cooking"), of('If it rains, we will stay at home.', 'We will stay at home if we rains'), of('I used to smoke.', 'I used to smoking')], ['yarım: listen to', 'yarım: it', 'yarım: smoke']);
  eq('yarım puan almaz', [of('The woman who lives next door is a teacher.', 'She is a teacher which is a living or near apartment'), of('The earlier we start, the better.', ''), of("I didn't go to work yesterday.", 'I go to work yesterday'), of("She is not a doctor.", 'She is a doctor')], Array(4).fill('yanlış'));
  const est = (...m) => Exam.estimate(m.map((x, i) => ({ level: i % 3, ok: x === 1, half: x === .5, free: true })), 1.5);
  eq('yarım, yanlışla doğru arasında', [est(1, 1, 0) < est(1, 1, .5), est(1, 1, .5) < est(1, 1, 1)], [true, true]); }

// Parça parça gelen ses sonuçları
{ const a = (...t) => t.map(transcript => ({ transcript }));
  eq('ses sonucu', [Talk.heard([]), Talk.heard([a('')]), Talk.heard([a('this house', 'this mouse'), a(' is bigger ')]), Talk.heard([a('hi', 'hi', 'high')])], [[], [], ['this house is bigger', 'this mouse is bigger'], ['hi', 'high']]); }

// Günün konuşması
{ const s = Engine.empty(), m = Drill.memo(null, s), all = LESSONS.flatMap(l => l.asks).filter(q => q.type === 'c' || q.type === 'b');
  eq('bütün cümleler kendi cevabıyla geçer', all.filter(q => q.accept.some(a => !Drill.right(q, [a.toLowerCase().replace(/[.,?!]/g, '')]))).map(q => q.id), []);
  eq('boş ve alakasız geçmez', all.filter(q => Drill.right(q, []) || Drill.right(q, ['']) || Drill.right(q, ['blah blah'])).map(q => q.id), []);
  eq('rakam', [Drill.right({ accept: ['They will have finished by seven.'] }, ['they will have finished by 7']), Drill.right({ accept: ['I have two cats.'] }, ['I have 3 cats'])], [true, false]);
  eq('dil bilgisi hatası geçmez', Drill.right({ accept: ["I didn't go."] }, ['I did not went']), false);
  let run = Drill.start(s, m, '', Math.random);
  eq('yeni kişiye A1 cümleleri', [run.items.length, new Set(run.items).size, run.items.every(id => UNITS.slice(0, 2).some(u => u.lessons.includes(id.split('-')[0])))], [8, 8, true]);
  eq('dersten en çok iki cümle', Math.max(...Object.values(run.items.reduce((o, id) => { const l = id.split('-')[0]; o[l] = (o[l] || 0) + 1; return o; }, {}))) <= 2, true);
  eq('seviye', Drill.start(s, m, 'C2', Math.random).items.every(id => +id.slice(1).split('-')[0] > 95), true);
  const bad = run.items[0]; Drill.answer(run, m, false); eq('yanlış sona eklenir', [run.items.length, run.items[8], m.miss], [9, bad, [bad]]);
  for (let i = 1; i < 8; i++) Drill.answer(run, m, true); Drill.answer(run, m, true);
  eq('ikinci geliş puana sayılmaz, listeden silmez', [run.right, run.at, m.miss], [7, 9, [bad]]);
  const again = Drill.start(s, m, '', Math.random); eq('eski yanlış yeniden gelir', [again.items.includes(bad), again.items.filter(id => run.items.includes(id))], [true, [bad]]);
  again.items = [bad]; again.size = 1; Drill.answer(again, m, true); eq('doğru söylenince listeden çıkar', m.miss, []);
  { const x = Engine.empty(); x.lessons.push({ id: 'ma999-1', done: 1 }, { id: 'ma1-14', done: 2 }); Drill.mark(x, 'a1-15', false, 1);
    eq('bozuk kayıt', Drill.memo({ seen: 3 }, x), { miss: ['a1-15', 'a1-14'], seen: [] }); Drill.mark(x, 'a1-15', false, 3); eq('yeniden kaçan sona geçer, çoğalmaz', Drill.memo(null, x).miss, ['a1-14', 'a1-15']);
    eq('kayıt biçimi', [!!Lesson.clean({ id: 'ma1-14' }), Lesson.clean({ id: 'm1' }), Lesson.clean({ id: 'ma1-x' })], [true, null, null]); }
  for (const l of LESSONS.slice(40, 50)) s.lessons.push({ id: l.id, done: 1, stage: 0, due: 2 });
  eq('biten derslerden seçer', Drill.start(s, m, '', Math.random).items.every(id => +id.slice(1).split('-')[0] > 40 && +id.slice(1).split('-')[0] < 51), true); }

{ // Yapay zekânın düzelttiği cümleler tekrara girer
  const s = Engine.empty(), F = (said, better) => ({ said, better, why: 'n' }), a = F('I work here since five years', 'I have worked here for five years.');
  const ids = Drill.keepFixes(s, [a, F('x', 'Yes.'), F('a b', 'One is here. Two is there.'), F('I am ok', "I'm OK."), F('long', Array(20).fill('word').join(' '))], 5);
  eq('yalnız kısa tek cümle', [ids.length, s.lessons.map(l => l.better)], [1, [a.better]]);
  Drill.keepFixes(s, [a], 6); eq('aynı cümle çoğalmaz', [s.lessons.length, s.lessons[0].done], [1, 6]);
  eq('kayıttan geri gelir', Lesson.clean(JSON.parse(JSON.stringify(s.lessons[0]))), s.lessons[0]);
  eq('bozuk düzeltme', [Lesson.clean({ id: 'h1' }), Lesson.clean({ id: 'h"><b', said: 'a', better: 'b' })], [null, null]);
  const m = Drill.memo(null, s), run = Drill.start(s, m, '', Math.random), q = Drill.ask(run, ids[0]);
  eq('turda sorulur', [m.miss, run.items.includes(ids[0]), run.size, q.fix, q.tr], [ids, true, 8, true, a.said]);
  eq('düzeltilen yer önemli', ['I have worked here for five years', "I've worked here for 5 years", 'I have worked there for five years', 'I work here since five years', 'I have worked here since five years', 'I have not worked here for five years', 'I worked here for five years'].map(h => Drill.right(q, [h])), [true, true, true, false, false, false, false]);
  { const x = Engine.empty(); for (let i = 10; i < 16; i++) Drill.mark(x, 'a1-' + i, false, 1); const f = Drill.keepFixes(x, [a], 9); eq('düzeltmeye sıra gelir', Drill.start(x, Drill.memo(null, x), '', Math.random).items.includes(f[0]), true); }
  Drill.mark(s, ids[0], false, 9); eq('yanlışta kalır', s.lessons[0].done, 9); Drill.mark(s, ids[0], true, 9); eq('doğruda çıkar', s.lessons.length, 0);
  eq('silinse de tur sürer', !!Drill.ask(run, ids[0]), true);
  Drill.keepFixes(s, Array.from({ length: 50 }, (_, i) => F('no', 'This is sentence number ' + i)), 1); eq('en çok 40', s.lessons.length, 40);
}
{ const s = Engine.empty(), P = (o, t = 10) => Form.plan(s, t, { due: 0, answered: 0, ...o }).map(p => p.id + (p.done ? '+' : ''));
  eq('plan boş', P({}), ['pg', 'pl', 'ps']); eq('gün aşırı değişir', P({}, 11), ['pg', 'pr', 'ps']);
  eq('kelime sırada', P({ due: 4 })[0], 'pv'); eq('kelime bitti', P({ answered: 3 })[0], 'pv+');
  Form.add(s, 'pv', 8, 10); eq('bir tur yeter', [P({ due: 4, answered: 8 })[0], P({ due: 4, answered: 0 })[0], P({ due: 4, answered: 8 }, 11)[0]], ['pv+', 'pv', 'pv']);
  Form.add(s, 'pr', 3, 9); eq('zayıf olan gelir', P({})[1], 'pr'); Form.add(s, 'pl', 9, 10); eq('biri yeter', P({})[1], 'pl+');
  Form.add(s, 'pg', 9, 10); eq('hepsi tamam', P({ talked: true }), ['pg+', 'pl+', 'ps+']); eq('ertesi gün yeniden', P({}, 11), ['pg', 'pr', 'ps']); }
{ const s = Engine.empty(), ids = Drill.keepFixes(s, [{ said: 'I live at Ankara', better: 'I live in Ankara', why: 'x' }, { said: 'I am at home on Monday', better: 'I am at home every Monday', why: 'x' }], 3), q = LESSONS[0].asks.filter(q => (q.type === 'c' || q.type === 'b') && q.tr).slice(0, 2).map(q => q.id);
  q.forEach(id => Drill.mark(s, id, false, 4)); const g = Drill.groups(s, () => ['edat', 'a13']);
  eq('hata konuları', g.map(x => [x.key, x.fix, x.lesson, x.ids.length]), [['edat', true, 'a13', 2], ['a1', false, 'a1', 2]]);
  const r = Drill.start(s, Drill.memo(null, s), '', Math.random, ids); eq('yalnızca seçilenler', [r.size, [...r.items].sort()], [2, [...ids].sort()]); eq('hata yokken', Drill.groups(Engine.empty(), () => []), []); }
print('konuşma: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

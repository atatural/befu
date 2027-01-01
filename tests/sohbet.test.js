// Yapay zekâ ile sohbet: konular ve konuşma kuralları
load('engine.js'); load('sorular.js'); load('sinav.js'); load('words.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sohbet.js'); load('eksik.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
eq('kimlikler tek', new Set(CHATS.map(c => c.id)).size, CHATS.length);
for (const c of CHATS) eq(c.id, [Engine.LEVELS.includes(c.level), !!(c.title && c.about && c.first && c.tr && c.hint)], [true, true]);
const c = Sohbet.start('kafe', 'A1');
eq('boş söz', Sohbet.say(c, '  '), false);
eq('ilk söz', [Sohbet.say(c, ' Hello '), c.list], [true, [{ me: true, text: 'Hello' }]]);
eq('cevapsız ikinci söz', Sohbet.say(c, 'Again'), false);
eq('bozuk cevap', [Sohbet.heard(c, null), Sohbet.heard(c, {}), Sohbet.heard(c, { reply: 5 }), c.list.length], [false, false, false, 1]);
eq('cevap', [Sohbet.heard(c, { reply: 'Hi', tr: 'Selam', hint: 'Tea' }), Sohbet.enough(c)], [true, false]);
eq('gövdede çeviri gitmez', Sohbet.body(c), { topic: 'kafe', level: 'A1', end: false, messages: [{ me: true, text: 'Hello' }, { me: false, text: 'Hi' }] });
c.busy = true; eq('beklerken', Sohbet.say(c, 'x'), false); c.busy = false;
while (!Sohbet.full(c)) { Sohbet.say(c, 'a'.repeat(900)); Sohbet.heard(c, { reply: 'ok' }); }
eq('hak biter', [Sohbet.mine(c), Sohbet.say(c, 'more'), c.list[2].text.length, Sohbet.enough(c)], [12, false, 500, true]);
eq('özet', Sohbet.report({ good: 'İyi', next: 'Şunu çalış', fixes: [{ said: 'I go', better: 'I went', why: 'Geçmiş' }, { said: 'ok', better: 'ok', why: '' }, null] }), { good: 'İyi', next: 'Şunu çalış', fixes: [{ said: 'I go', better: 'I went', why: 'Geçmiş' }] });
eq('bozuk özet', [Sohbet.report(null), Sohbet.report({ fixes: [] })], [null, null]);
eq('hata sözleri', [Sohbet.why('limit') !== Sohbet.why('x'), Sohbet.why('toString').startsWith && Sohbet.why('zzz')], [true, 'Şu an cevap gelmedi, birazdan yeniden dene.']);
eq('kendi konusu', [Sohbet.opening('  Zam \n iste ', 'B2'), Sohbet.opened('Zam iste', {}), Sohbet.scene('a'.repeat(300)).length], [{ topic: 'kendi', level: 'B2', scene: 'Zam iste', messages: [] }, null, 200]);
{ const t = Sohbet.opened('Zam iste', { reply: 'Come in.', tr: 'Gel.', hint: 'Hi.' }), k = Sohbet.start(t.id, 'B2'); Sohbet.say(k, 'Hi'); eq('kendi konusu gövdesi', Sohbet.body(k, false, t), { topic: 'kendi', level: 'B2', end: false, scene: 'Zam iste', open: 'Come in.', messages: [{ me: true, text: 'Hi' }] }); }
for (const [t, w, want] of [['I woke up late', 'wake up', true], ['She was carrying a bag', 'carry', true], ['we stopped there', 'stop', true], ['I am making tea', 'make', true], ['He’s in front of the bank', 'in front of', true], ['two police stations', 'police station', true], ['I have a carpet', 'car', false], ['wake me up', 'wake up', false], ['the parties', 'party', true]]) eq('geçiyor mu: ' + w, Sohbet.uses(t, w), want);
{ const W = (en, o) => ({ en, status: 'active', pos: 'n', missDay: 0, ...o }), L = [W('later'), W('due', { d: 1 }), W('miss', { missDay: 9 }), W('brb', { pos: 'abbr' }), W('known', { status: 'learned' }), W('a/b'), W('late two'), W('late three')], g = Sohbet.pick(L, 9, w => !!w.d, () => .5);
eq('kelime seçimi', [g.slice(0, 2), g.length, Sohbet.pick([], 9, () => true, Math.random)], [['miss', 'due'], 4, []]);
const k = Sohbet.start('kafe', 'A1', ['cup', 'milk']); Sohbet.say(k, 'Two cups please'); eq('kullanılan kelime', [Sohbet.said(k), Sohbet.body(k).words], [['cup'], ['cup', 'milk']]); }
for (const [a, b, want] of [['I bought car yesterday', 'I bought a car yesterday', 'tarif a36'], ['I live at Ankara', 'I live in Ankara', 'edat a91'], ['She go to work', 'She goes to work', 'fiil a7'], ['Yesterday I go home', 'Yesterday I went home', 'fiil a18'], ['I am here since two years', 'I have been here for two years', 'fiil a31'],
  ['I am agree with you', 'I agree with you', 'fiil '], ['I have two cat', 'I have two cats', 'cogul a4'], ['Where you are going?', 'Where are you going?', 'sira '], ['I want coffee', "I'd like a coffee", 'kelime '], ['Did you went there?', 'Did you go there?', 'fiil '], ['I work now', 'I am working now', 'fiil a14'], ['I made a mistake about homework', 'I did a mistake about homework', 'kelime ']])
  eq('konu: ' + a, Sohbet.topic(a, b).join(' '), want);
const p = Sohbet.start(PLACE.id, 'B1'); while (!Sohbet.full(p)) { Sohbet.say(p, 'a'); Sohbet.heard(p, { level: 'B1', reply: 'ok' }); if (Sohbet.mine(p) === 5) eq('seviye için az', Sohbet.enough(p), false); }
eq('seviye sohbeti biter', [Sohbet.mine(p), Sohbet.enough(p)], [10, true]);
const V = (a, b, d, e) => ({ enough: true, vocabulary: a, grammar: b, fluency: d, interaction: e, good: 'İyi', fixes: [], next: '' });
for (const l of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) { const v = Sohbet.verdict(V(l, l, l, l)); eq('puan ' + l, [Exam.levelOf(v.score), Exam.levelOf(v.parts.grammar)], [l, l]); eq('kayıt ' + l, Exam.clean({ id: 'a1', day: 1, scores: { s: v.score }, seen: [] }).scores.s, v.score); }
eq('puan karışık', [Exam.levelOf(Sohbet.verdict(V('A0', 'A0', 'A0', 'A0')).score), Exam.levelOf(Sohbet.verdict(V('C1', 'B2', 'B2', 'C1')).score), Exam.levelOf(Sohbet.verdict(V('C1', 'B2', 'B2', 'B2')).score)], ['Başlangıç', 'B2', 'B2']);
eq('bozuk karar', [Sohbet.verdict({ ...V('B1', 'B1', 'B1', 'B1'), grammar: 'D9' }), Sohbet.verdict(null)], [null, null]);
{ const st = Engine.empty(), B = { enough: true, vocabulary: 'B2', grammar: 'B1', fluency: 'B2', interaction: 'C1' }, raw = { good: 'İyi', next: '', fixes: [{ said: 'a', better: 'b', why: '' }], ...B };
  const chat = (n, w) => { const c = Sohbet.start('kafe', 'A1'); for (let i = 0; i < n; i++) { Sohbet.say(c, Array(w).fill('word').join(' ')); Sohbet.heard(c, { reply: 'ok' }); } return c; };
  eq('kısa sohbette seviye yok', [Sohbet.report({ ...raw, enough: false }).parts, Sohbet.report({ ...raw, grammar: 'X' }).parts], [undefined, undefined]);
  const T = 1798670000000, l = Sohbet.log(st, chat(4, 10), Sohbet.report(raw), 'Kafe', 100, T); eq('gelişim kaydı', [l.n, l.w, l.slips, Math.round(l.parts.interaction * 100)], [4, 40, 1, 484]); eq('ilk sohbet', [Sohbet.trend(st).len, Sohbet.trend(st).slip, Sohbet.trend(st).before], [[10, null], null, null]);
  eq('kayıttan geri gelir', Lesson.clean(JSON.parse(JSON.stringify(l))), l); eq('bozuk kayıt', Lesson.clean({ id: 'c123456', parts: { vocabulary: 'x' }, n: -1 }), { id: 'c123456', done: 0, stage: 0, due: 0, title: '', n: 1, w: 0, slips: 0, parts: null, good: '' });
  Sohbet.log(st, chat(5, 20), Sohbet.report(raw), 'Otel', 101, T + 1); const x = Sohbet.trend(st); eq('gelişim farkı', [x.now.title, x.len, x.slip, x.before.title], ['Otel', [20, 10], [1, 2.5], 'Kafe']);
  for (let i = 2; i < 50; i++) Sohbet.log(st, chat(2, 3), Sohbet.report(raw), 'x', 102, T + i); eq('en çok kırk kayıt', [Sohbet.past(st).length, Sohbet.past(st)[39].id], [40, 'c' + (T + 49).toString(36)]);
  const c = chat(12, 1); eq('sohbet modu uzun sürer', [Sohbet.full(c), (c.long = true, Sohbet.full(c)), Sohbet.turns(c)], [true, false, 30]); }
{ const st = Engine.empty(), raw = { good: 'İyi', next: '', fixes: [] }, T = 1798670000000, put = (all, saw, i) => { const c = Sohbet.start('kafe', 'B1'); Sohbet.say(c, 'Hi there'); c.ears = new Set(Array(all).keys()); if (saw) c.peeks = new Set(Array(saw).keys()); return Sohbet.log(st, c, Sohbet.report(raw), 'Kafe', 100 + i, T + i); };
  eq('az söz dinlenince kayıt yok', [put(2, 1, 0).ear, Sohbet.trend(st).ear, Sohbet.hard(st)], [undefined, null, false]);
  const l = put(6, 2, 1); eq('dinleme kaydı', [l.ear, Lesson.clean(JSON.parse(JSON.stringify(l))).ear, Sohbet.trend(st).ear], [[6, 4], [6, 4], [[6, 4], [0, 0]]]);
  eq('bozuk dinleme kaydı', [[3, 4], [2, 1], ['5', 1], [5], 'x', [200, 1]].map(ear => Lesson.clean({ ...l, ear }).ear), Array(6).fill(undefined));
  eq('kolay geldiyse düzey aynı', Sohbet.ease(st, 'B1'), 'B1');
  put(6, 6, 2); put(6, 5, 3); eq('yazıyı sık açınca bir düzey iner', [Sohbet.hard(st), Sohbet.ease(st, 'B1'), Sohbet.ease(st, 'A1')], [true, 'A2', 'A1']); eq('dinleme farkı', Sohbet.trend(st).ear, [[6, 1], [12, 4]]);
  put(6, 0, 4); put(6, 0, 5); eq('açmayınca geri çıkar', Sohbet.ease(st, 'B1'), 'B1'); }
{ const st = Engine.empty(), B = { good: 'İyi', next: '', fixes: [] }, c = Sohbet.start('serbest', 'B1'); Sohbet.say(c, 'Hi there'); const note = (r, d, i) => Sohbet.log(st, c, Sohbet.report({ ...B, recall: r }), 'Serbest', d, 1798670000000 + i);
  note('Kedi aldı.', 10, 0); note('', 11, 1); note('Sunum yapacaktı.', 12, 2); note('Tatile gidecekti.', 13, 3); const l = note('x'.repeat(300), 14, 4);
  eq('notlar', Sohbet.recall(st, 15).map(x => [x.ago, x.text.slice(0, 5), x.text.length]), [[1, 'xxxxx', 200], [2, 'Tatil', 17], [3, 'Sunum', 16]]); eq('not kayıttan geri gelir', Lesson.clean(JSON.parse(JSON.stringify(l))), l);
  Sohbet.forget(st, l.id); eq('not silinir', [Sohbet.notes(st).length, Sohbet.past(st).length, 'recall' in l], [3, 5, false]);
  const n = Sohbet.recall(st, 15), t = Sohbet.greeted(Sohbet.get('serbest'), { reply: 'Hey!', tr: 'Selam!', hint: 'Hi.' }, n); eq('selam', [t.id, t.first, Sohbet.greeted(t, null, n), Sohbet.again('B1', n).messages], ['serbest', 'Hey!', null, []]);
  eq('selam gövdesi', [Sohbet.body(c, false, t).open, Sohbet.body(c, false, t).recall.length, 'open' in Sohbet.body(c, false, Sohbet.get('serbest'))], ['Hey!', 3, false]); }
{ const st = Engine.empty(), C = (id, v, w = 90) => st.lessons.push({ id, done: 1, stage: 0, due: 0, title: '', n: 5, w, slips: 0, parts: v === null ? null : { vocabulary: v, grammar: v, fluency: v, interaction: v }, good: '' });
  eq('gösterdiği seviye yok', Sohbet.shown(st), ''); C('c1000001', 4.84); eq('gösterdiği seviye tek sohbet', Sohbet.shown(st), 'C1'); C('c1000002', 2.84); C('c1000003', 2.84); C('c1000004', 2.84); C('c1000005', null); C('c1000006', 5.84, 10); eq('son üç yeterli sohbet', Sohbet.shown(st), 'B1');
  C('c1000007', -.16); C('c1000008', -.16); C('c1000009', -.16); eq('en az A1', Sohbet.shown(st), 'A1'); }
{ const st = Engine.empty(), L = i => ({ text: `This is line number ${i}.`, tr: `Bu ${i}. söz.` }), R = () => .3;
  eq('kısa ve çevirisiz söz alınmaz', Echo.keep(st, [{ text: 'Oh no!', tr: 'Ah!' }, { text: 'What did you do then?', tr: '' }, L(1)], 10), 1);
  const l = st.lessons[0]; eq('kulak kaydı geri gelir', Lesson.clean(JSON.parse(JSON.stringify(l))), l); eq('bozuk kulak kaydı', Lesson.clean({ id: 'jabc', text: 'x' }), null);
  eq('yarın gelir', [Echo.due(st, 10).length, Echo.due(st, 11).length], [0, 1]);
  const q = Echo.start(st, 11, R)[0]; eq('üç farklı şık', [new Set(q.opts).size, q.opts.includes(l.tr)], [3, true]);
  Echo.answer(st, l.id, true, 11); eq('doğru üç gün sonraya gider', [l.stage, l.due], [1, 14]); Echo.answer(st, l.id, false, 14); eq('yanlış başa döner', [l.stage, l.due], [0, 15]);
  for (const d of [15, 18, 25]) Echo.answer(st, l.id, true, d); eq('üç doğruda listeden çıkar', st.lessons.length, 0);
  for (let i = 0; i < 25; i++) Echo.keep(st, [L(i)], 30); Echo.keep(st, [L(24)], 31); eq('en çok yirmi söz', [st.lessons.length, Echo.start(st, 40, R).length, Lesson.due(st, 40).length], [20, 4, 0]); }
print(`sohbet: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

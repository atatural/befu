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
print(`sohbet: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

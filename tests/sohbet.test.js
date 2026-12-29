// Yapay zekâ ile sohbet: konular ve konuşma kuralları
load('engine.js'); load('sohbet.js');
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
print(`sohbet: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

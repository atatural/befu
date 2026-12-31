// Kişinin eksikleri, üç adımlı çalışma ve kelime önerileri
load('engine.js'); load('sorular.js'); load('sinav.js'); load('words.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sohbet.js'); load('eksik.js'); load('sync.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const F = (said, better, topic) => ({ said, better, why: 'n', ...(topic ? { topic } : {}) });
for (const k in GAPS) { eq('konu ' + k, [/^[a-z]{2,10}$/.test(k), GAPS[k].length, GAPS[k][2].every(x => !!Lesson.get(x.split(' ').pop()))], [true, 3, true]); const l = GAPS[k][2].map(x => x.split(' ')).filter(x => x[1]).map(x => x[0]); eq('sıra ' + k, l, [...l].sort()); }
eq('seviyeye uygun ders', [Gap.lesson('cond', 'A1'), Gap.lesson('cond', 'B2'), Gap.lesson('cond', 'C2'), Gap.lesson('order', 'C2'), Gap.lesson('choice', 'A2'), Gap.lesson('past', '')], ['a33', 'a64', 'a79', '', '', 'a18']);
eq('konu yoksa cümleden', [F('I live at Ankara', 'I live in Ankara'), F('She go to work', 'She goes to work'), F('Yesterday I go home', 'Yesterday I went home'), F('a', 'b', 'cond'), F('I bought car', 'I bought a car', 'toString')].map(Gap.topic), ['prep', 'present', 'past', 'cond', 'article']);
const s = Engine.empty(), P1 = F('Yesterday I go home', 'Yesterday I went home.', 'past'), P2 = F('I see him yesterday', 'I saw him yesterday.', 'past'), E1 = F('I live at Ankara', 'I live in Ankara.', 'prep');
Drill.keepFixes(s, [P1, P2, E1], 100); eq('konu kaydedilir', s.lessons.map(l => l.topic), ['past', 'past', 'prep']);
eq('görülenler', [Gap.note(s, [P1, P2, E1], 100), Gap.open(s, 100).map(g => [g.key, g.n, g.steps])], [['past', 'prep'], [['past', 2, 0], ['prep', 1, 0]]]);
eq('odak', Gap.focus(s, 100), ['past', 'prep']);
eq('adımlar', [Gap.steps(s, 'past', 'B1'), Gap.next(s, 'past', 'B1')], [[1, 2, 4], 1]);
const a = Gap.asks(s, 'past', 'B1'); eq('alıştırma: önce kendi cümlesi', [a.length, a.slice(0, 2).every(x => x[0] === 'h'), a.slice(2).every(x => x.startsWith('a18-'))], [8, true, true]);
{ const r = Drill.start(s, Drill.memo(null, s), 'B1', Math.random, a); eq('alıştırma açılır', [r.size, r.items.every(i => !!Drill.ask(r, i))], [8, true]); }
Gap.lessonDone(s, 'a18', 101, 'B1'); eq('ders adımı', Gap.next(s, 'past', 'B1'), 2); eq('bugün çalışıldı', [Gap.worked(s, 101), Gap.worked(s, 102)], [true, false]);
Gap.did(s, 'past', Gap.DRILL, 101, 'B1'); eq('alıştırma adımı', Gap.next(s, 'past', 'B1'), 4);
eq('sohbette yanlış kullanırsa sayılmaz', Gap.used(s, ['past'], ['past'], 102, 'B1'), []);
eq('sohbet adımı kapatır', [Gap.used(s, ['past', 'cond', 'constructor', 5], [], 102, 'B1'), Gap.open(s, 102).map(g => g.key), Gap.closed(s).map(g => g.key)], [['past'], ['prep'], ['past']]);
Gap.note(s, [P1], 110); eq('yeniden açılır', Gap.open(s, 110).map(g => [g.key, g.n, g.steps]), [['past', 3, 0], ['prep', 1, 0]]);
Gap.did(s, 'past', Gap.LESSON, 110, 'B1'); Gap.did(s, 'past', Gap.DRILL, 110, 'B1'); Gap.note(s, [P1], 111); eq('yeni biten ders yinelenmez', Gap.next(s, 'past', 'B1'), 2);
{ const x = Engine.empty(); Drill.keepFixes(x, [F('He walk home the slowly', 'He slowly walks home.', 'order')], 5); Gap.note(x, [F('q', 'w', 'order')], 5); eq('derssiz konu', [Gap.steps(x, 'order', 'C1'), Gap.did(x, 'order', 2, 6, 'C1'), Gap.did(x, 'order', 4, 6, 'C1')], [[2, 4], false, true]); }
{ const x = Engine.empty(); Gap.note(x, [E1, E1, E1], 10); Gap.note(x, [P1, P1], 60); eq('eski hata geriye düşer', Gap.focus(x, 60), ['past', 'prep']); }
{ const x = Engine.empty(); x.lessons = Drill.keepFixes(x, [E1, P1], 7) && x.lessons.map(({ topic, ...l }) => l); eq('eski kayıttan başlar', [Gap.seed(x), Gap.seed(x), Gap.open(x, 8).map(g => g.key).sort()], [true, false, ['past', 'prep']]); eq('boşsa başlamaz', Gap.seed(Engine.empty()), false); }
const W = (en, o) => ({ en, tr: 'bitkin', ex: 'I am exhausted.', why: 'very tired dedin', ...o });
s.known.push('Coffee'); Engine.add(s, { en: 'spill', tr: 'dökmek' }, new Date());
eq('kelime önerisi', Gap.suggest(s, [W('exhausted'), W('Exhausted'), W('coffee'), W('spill'), W('x"y'), W('blame', { why: '' }), null, W('run out of')], 120).map(w => w.en), ['exhausted', 'run out of']);
eq('yeniden önermez', Gap.suggest(s, [W('exhausted')], 121), []);
s.lessons.find(l => l.en === 'exhausted').no = true; eq('istenmeyen görünmez', [Gap.words(s).map(w => w.en), Gap.suggest(s, [W('exhausted')], 122)], [['run out of'], []]);
Engine.add(s, { en: 'run out of', tr: 'bitmek' }, new Date()); eq('eklenen görünmez', Gap.words(s), []);
for (const l of s.lessons.filter(l => 'ewh'.includes(l.id[0]))) eq('kayıttan geri gelir ' + l.id, Lesson.clean(JSON.parse(JSON.stringify(l))), l);
eq('bozuk kayıt', [Lesson.clean({ id: 'epast', steps: 'x', n: -1 }), Lesson.clean({ id: 'w1' }), Lesson.clean({ id: 'e<b>' })], [{ id: 'epast', done: 0, stage: 0, due: 0, n: 1, seen: 0, steps: 0 }, null, null]);
{ const t = Engine.restore(JSON.parse(JSON.stringify(s))); eq('yedekten döner', t.lessons.length, s.lessons.length);
  const x = Engine.empty(), box = Sync.blank(), rows = s.lessons.map(l => ({ kind: 'lesson', id: l.id, data: l, updated: 5, deleted: false, synced_at: '2026-01-01' })); Sync.merge(box, x, rows, 9); eq('öteki cihaza geçer', x.lessons.length, s.lessons.length); }
eq('özet alanları', Sohbet.report({ good: 'İyi', next: '', fixes: [{ said: 'a', better: 'b', why: '', topic: 'past' }, { said: 'c', better: 'd', why: '', topic: 'yok' }], words: [1, 2, 3, 4, 5], used: ['prep'] }), { good: 'İyi', next: '', fixes: [{ said: 'a', better: 'b', why: '', topic: 'past' }, { said: 'c', better: 'd', why: '' }], words: [1, 2, 3, 4], used: ['prep'] });
{ const c = Sohbet.start('kafe', 'A1', [], ['past']); Sohbet.say(c, 'Hi'); eq('odak gövdede', Sohbet.body(c).focus, ['past']); }
{ const st = Engine.empty(), raw = { asks: [{ en: 'We met on Monday.', tr: 'Pazartesi buluştuk.', also: ['On Monday we met.', 5], why: 'on' }, { en: 'We met on Monday.', tr: 'yine' }, { en: 'Hi. Go now.', tr: 'x' }, { en: 'She is at home.', tr: '' }, null, { en: 'Is he good at chess?', tr: 'Satrançta iyi mi?' }] }, qs = Drill.made(raw, 'prep');
  eq('yazılan cümleler', qs.map(q => [q.tr, q.accept, q.topic]), [['Pazartesi buluştuk.', ['We met on Monday.', 'On Monday we met.'], 'prep'], ['Satrançta iyi mi?', ['Is he good at chess?'], 'prep']]);
  eq('bozuk yanıt', [Drill.made(null, 'prep'), Drill.made({ asks: 'x' }, 'prep')], [[], []]);
  Drill.keepFixes(st, [{ said: 'I am in home', better: 'I am at home', why: 'w', topic: 'prep' }], 100);
  const run = Drill.start(st, Drill.memo(null, st), 'A2', () => .5, Gap.mine(st, 'prep').map(l => l.id), qs); eq('karışık tur', [run.size, run.items.every(id => Drill.ask(run, id))], [3, true]);
  eq('öteki doğru cevap', Drill.right(qs[0], ['on monday we met']), true);
  Drill.mark(st, qs[0].id, false, 101, qs[0]); Drill.mark(st, qs[1].id, true, 101, qs[1]); const l = Lesson.record(st, qs[0].id) || st.lessons.find(x => x.id === qs[0].id);
  eq('kaçırılan kaydolur', [st.lessons.length, l.made, l.also], [2, true, ['On Monday we met.']]); eq('kayıttan geri gelir', Lesson.clean(JSON.parse(JSON.stringify(l))), l);
  eq('istekte yalnızca kendi hataları', Gap.wish(st, 'prep', 'A2', ['spill']), { drill: 'prep', level: 'A2', said: [{ said: 'I am in home', better: 'I am at home' }], words: ['spill'] });
  const again = Drill.start(st, Drill.memo(null, st), 'A2', () => .5, [l.id]); eq('sonra yeniden sorulur', [Drill.ask(again, l.id).tr, Drill.ask(again, l.id).made], ['Pazartesi buluştuk.', true]);
  Drill.mark(st, l.id, true, 102, qs[0]); eq('bilince silinir', st.lessons.length, 1);
  delete st.lessons[0].topic; eq('eski kayıt bir kez sayılır', [Gap.seed(st), Gap.open(st, 102).length], [true, 1]); st.lessons = st.lessons.filter(x => x.id[0] !== 'e'); eq('kaldırılan geri gelmez', Gap.seed(st), false); }
{ const st = Engine.empty(); eq('hatasız ders yok', Gap.courses(st, 100, [], 'A2'), []);
  const c = Gap.courses(st, 100, ['a2-1', 'a7-1', 'a7-2'], 'A2'); eq('kaçırılan cümleler ders olur', c.map(x => [x.key, x.lesson, x.n]), [['a7', 'a7', 2], ['a2', 'a2', 1]]);
  const bad = [{ said: 'I every day drink coffee.', better: 'I drink coffee every day.', why: 'Sıra', topic: 'order' }]; Drill.keepFixes(st, bad, 100); Gap.note(st, bad, 100);
  const d = Gap.courses(st, 100, ['a7-1'], 'A2'); eq('konuşma hatası önce', d.map(x => x.key), ['order', 'a7']); eq('kendi cümlesi', d[0].ids.length, 1); eq('dersi olmayanın kuralı var', Gap.rule(d[0]).traps.length, 2); eq('dersi olanın kuralı', Gap.rule(d[1]), Lesson.get('a7'));
  eq('en çok', Gap.courses(st, 100, ['a7-1', 'a2-1', 'a4-1'], 'A2', 2).length, 2);
  Gap.did(st, 'order', Gap.DRILL, 100, 'A2'); eq('bitince ana ekrandan kalkar', Gap.courses(st, 100, [], 'A2').map(x => x.key), []);
  for (const k of Object.keys(GAPS)) for (const l of Engine.LEVELS) { const r = Gap.rule({ key: k, lesson: Gap.lesson(k, l) }); if (!r && Gap.lesson(k, l) === '') print('kuralsız: ' + k + ' ' + l); } }
print(`eksik: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

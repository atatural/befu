// Çalıştırmak için: tests/run.sh
load('engine.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('words.js');
let failed = 0, passed = 0;
function eq(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) passed++; else { failed++; print('HATA  ' + name + '\n  gelen: ' + g + '\n  beklenen: ' + w); }
}
const now = new Date(2026, 11, 24, 23, 30), D = Engine.dayOf(now), rnd = Math.random;
const fresh = (n = 1) => { const s = Engine.empty(); WORDS.filter(w => w.level !== 'A1').slice(0, n).forEach(w => Engine.add(s, w, now)); return s; };

// Gün hesabı yerel takvime göre
eq('gece yarısı yeni gün', Engine.dayOf(new Date(2026, 11, 25, 0, 5)) - D, 1);

// 7 doğru, günde 2 → 4. gün öğrenilir
{ const s = fresh(), w = s.words[0]; const path = [];
  for (let d = 0; d < 4; d++) for (let i = 0; i < 3; i++) { const r = Engine.answer(s, w, true, D + d); path.push(r ? r.to : null); }
  eq('günde en fazla 2 adım', path, [1, 2, null, 3, 4, null, 5, 6, null, 7, null, null]);
  eq('öğrenildi', [w.status, w.due], ['learned', D + 3 + 7]);
  eq('geçmiş', s.history[D + 3], { right: 1, wrong: 0, learned: 1 }); }

// Yanlış: 2 adım geri, sıfırın altına inmez
for (const [a, b] of [[6, 4], [5, 3], [2, 0], [1, 0], [0, 0]]) {
  const s = fresh(), w = s.words[0]; w.streak = a;
  eq('yanlış ' + a, Engine.answer(s, w, false, D).to, b); eq('yanlış günü', w.missDay, D); }

// Tekrarlar 7, 30, 90 gün; sonra biter. Yanlışta 5'ten devam
{ const s = fresh(), w = s.words[0]; w.streak = 6; Engine.answer(s, w, true, D);
  eq('erken tekrar yok', Engine.answer(s, w, true, D + 6), null);
  Engine.answer(s, w, true, D + 7); eq('ikinci tekrar', w.due, D + 37);
  Engine.answer(s, w, true, D + 37); eq('üçüncü tekrar', w.due, D + 127);
  Engine.answer(s, w, true, D + 127); eq('kalıcı', [w.status, w.due, Engine.isDue(w, D + 999)], ['learned', 0, false]); }
{ const s = fresh(), w = s.words[0]; w.streak = 6; Engine.answer(s, w, true, D); Engine.answer(s, w, false, D + 7);
  eq('unutulan geri döner', [w.status, w.streak], ['active', 5]); }

// Aktif sınırı ve sıradan yenisinin gelmesi
{ const s = fresh(14), n = st => s.words.filter(w => w.status === st).length;
  eq('12 aktif', [n('active'), n('queue')], [12, 2]);
  s.words[0].streak = 6; Engine.answer(s, s.words[0], true, D);
  eq('yerine yenisi', [n('active'), n('queue'), n('learned')], [12, 1, 1]); }

// Ekleme
{ const s = fresh();
  eq('aynı kelime', Engine.add(s, { en: ' To Borrow ', tr: 'x' }, now).error, 'duplicate');
  eq('boş', Engine.add(s, { en: 'cat', tr: ' ' }, now).error, 'empty'); }

// Test sırası: tanıtım kendi sorusundan önce, her kelime bir kez puanlı
{ const s = fresh(12), q = Engine.session(s, D, rnd);
  eq('24 öğe', q.length, 24);
  eq('tanıtım önce', s.words.every(w => q.findIndex(x => x.id === w.id && x.intro) < q.findIndex(x => x.id === w.id && x.scored)), true); }

// Soru türleri
{ const w = fresh().words[0];
  eq('türler', [0, 1, 2, 3, 4, 5, 6].map(n => { w.streak = n; return Engine.kind(w, true); }),
    ['en-tr', 'tr-en', 'cloze', 'listen', 'spell', 'dictate', 'write']);
  eq('ses yoksa', [3, 5].map(n => { w.streak = n; return Engine.kind(w, false); }), ['en-tr', 'write']);
  const odd = { en: 'c++', tr: 'x', ex: '' };
  eq('uymayan türler', ['cloze', 'spell', 'build', 'write'].map(t => Engine.usable(odd, t, true)), ['en-tr', 'tr-en', 'en-tr', 'write']); }

// Harflerden ve kelimelerden kurma
eq('harfler', [Engine.letters({ en: 'to give up' }), Engine.letters({ en: 'go' }), Engine.letters({ en: 'ağ ev' })], [['g', 'i', 'v', 'e', 'u', 'p'], null, null]);
eq('cümle', Engine.sentence({ ex: "Don't forget the door!" }), ["Don't", 'forget', 'the', 'door']);
for (let i = 0; i < 200; i++) if (Engine.scramble(['a', 'a', 'b'], rnd).join('') === 'aab') eq('karışık hâli aynı', 1, 0);
eq('hep aynı zar', Engine.scramble(['a', 'b', 'c'], () => .999).join(''), 'bca');

// Kurulan test
{ const ws = WORDS.slice(0, 40), ex = Engine.exam(ws, 'mix', 20, false, rnd);
  eq('soru sayısı', [ex.length, new Set(ex.map(x => x.word.en)).size], [20, 20]);
  eq('ses yokken dinleme yok', ex.some(x => x.kind === 'listen' || x.kind === 'dictate'), false);
  eq('tek tür', Engine.exam(ws, 'write', 5, true, rnd).every(x => x.kind === 'write'), true);
  eq('az kelime', Engine.exam(ws.slice(0, 3), 'mix', 20, true, rnd).length, 3);
  const s = fresh(4); [[9, 1], [1, 3], [0, 0], [2, 2]].forEach(([r, w], i) => Object.assign(s.words[i], { right: r, wrong: w }));
  eq('zorlananlar', Engine.hardest(s, 2).map(w => s.words.indexOf(w)), [1, 3]); }
{ const mine = [{ en: 'happy', tr: 'mutlu' }, { en: 'glad', tr: 'mutlu, memnun' }], p = Engine.pairs(mine, WORDS, 6, rnd);
  eq('eşleştirme', [p.length, p.filter(w => mine.includes(w)).length], [6, 1]);
  eq('karışan anlam yok', p.some((a, i) => p.some((b, j) => i < j && Engine.sameMeaning(a, b))), false); }

eq('her seviyede yeterli kelime', Engine.LEVELS.every(l => WORDS.filter(w => w.level === l).length >= 30), true);

// Yazılan cevabın denetimi
{ const W = en => WORDS.find(w => w.en === en), c = (en, t) => Engine.check(W(en), t, WORDS);
  eq('doğru', c('achieve', ' Achieve. '), 'right');
  eq('to ile', c('achieve', 'to achieve'), 'right');
  eq('Türkçe klavye', Engine.check({ en: 'invite', tr: 'x' }, 'İNVITE', []), 'right');
  eq('harf yer değiştirme', c('achieve', 'acheive'), 'close');
  eq('eş anlamlı', c('overcome', 'manage'), 'synonym');
  eq('başka gerçek kelime', c('lend', 'spend'), 'wrong');
  eq('yanlış', c('achieve', 'banana'), 'wrong'); eq('boş cevap', c('achieve', ''), 'wrong'); }

// Hazır liste: biçim, tekrar, boşluklu cümle, şıklar
eq('liste yinelemesiz', new Set(WORDS.map(w => Engine.normEn(w.en))).size, WORDS.length);
for (const w of WORDS) {
  if (!w.en || !w.tr || !w.ex || !['n', 'v', 'adj', 'adv', 'prep', 'ph', 'abbr'].includes(w.pos) || (w.pos === 'abbr') !== !!(w.full && w.say)) eq('biçim ' + w.en, false, true);
  if (!Engine.cloze(w)) eq('cümlede yok: ' + w.en, false, true);
  for (const f of ['en', 'tr']) { const o = Engine.options(w, WORDS, f, rnd);
    if (o.length !== 4 || new Set(o).size !== 4 || !o.includes(w[f])) eq('şıklar ' + w.en, o, '4 farklı'); } }
eq('paketler', [PACKS.length, PACKS.every(p => p.words.length >= 30 && p.words.every(w => Engine.LEVELS.includes(w.level)))], [5, true]);
{ const btw = WORDS.find(w => w.en === 'btw');
  eq('kısaltma dinletilmez', ['listen', 'dictate'].map(t => Engine.usable(btw, t, true)), ['en-tr', 'write']);
  eq('kısaltma okunuşu', ['btw', 'lol', 'pls'].map(e => WORDS.find(w => w.en === e).say), ['B T W', 'lol', 'please']); }
eq('özel karakterli kelime', Engine.cloze({ en: 'c++ (x)', ex: 'I use c++ (x) daily.' }), 'I use _____ daily.');

// Düzeltilen anlamlar, kelimeyi önceden ekleyenlere de ulaşır
{ const s = Engine.empty(), put = (en, tr, ex) => Engine.add(s, { en, tr, ex }, new Date());
  put('aisle', 'koridor', 'My own sentence.'); put('get', 'benim anlamım', ''); put('all', 'hepsi, tek', 'All I want is some sleep.');
  s.words[0].streak = 3; s.words[0].note = 'notum'; Engine.renew(s, WORDS, OLD_WORDS);
  const all = WORDS.find(w => w.en === 'all'), [a, b, c] = s.words;
  eq('eski anlam yenilenir', [a.tr, a.ex, a.streak, a.note], [WORDS.find(w => w.en === 'aisle').tr, 'My own sentence.', 3, 'notum']);
  eq('kişinin anlamı kalır', b.tr, 'benim anlamım'); eq('cümle de yenilenir', [c.tr, c.ex], [all.tr, all.ex]);
  const once = JSON.stringify(s); eq('ikinci kez değişmez', JSON.stringify(Engine.renew(s, WORDS, OLD_WORDS)), once);
  eq('eski satırlar', OLD_WORDS.filter(o => { const w = WORDS.find(x => x.en === o.en); return !w || !(o.tr || o.ex) || w.tr === o.tr || w.ex === o.ex; }).map(o => o.en), []); }

// Günlük seri
{ const s = Engine.empty(), h = { right: 1, wrong: 0, learned: 0 };
  s.history[D - 1] = h; s.history[D - 2] = h; eq('bugün henüz yok', Engine.dayStreak(s, D), 2);
  s.history[D] = h; eq('bugün dahil', Engine.dayStreak(s, D), 3); eq('kopan seri', Engine.dayStreak(s, D + 2), 0); }

// Amerikan ve İngiliz yazımı, parantezli anlamlar
{ const w = (en, tr) => ({ en, tr }), c = (a, t) => Engine.check(a, t, WORDS);
  eq('iki yazım', [c(w('colour', 'renk'), 'color'), c(w('organise', 'düzenlemek'), 'organize'), c(w('realize', 'fark etmek'), 'realise'), c(w('colour', 'renk'), 'colur')], ['right', 'right', 'right', 'close']);
  eq('parantezli anlam', [Engine.sameMeaning(w('a', 'dil'), w('b', 'dil (organ)')), Engine.sameMeaning(w('a', 'yüz (sayı)'), w('b', 'yüz (surat)')), Engine.sameMeaning(w('a', 'öğrenci'), w('b', 'öğrenci (okulda)'))], [true, false, true]);
  const lang = WORDS.find(x => x.en === 'language'); let clash = 0;
  for (let i = 0; i < 300; i++) if (Engine.options(lang, WORDS, 'en', Math.random).includes('tongue')) clash++;
  eq('dil sorulunca tongue şık olmaz', clash, 0); }

// Yedek
{ const s = fresh(3); s.words[0].streak = 4;
  eq('yedek gidiş dönüş', Engine.restore(JSON.parse(JSON.stringify(s))), s);
  eq('bozuk yedek', [Engine.restore(null), Engine.restore({}), Engine.restore([])], [null, null, null]);
  const bad = Engine.restore({ words: [{ id: '"><img>', en: 'a b', tr: 'c', streak: 99, status: 'x' }, null, { en: 5 }] });
  eq('kirli yedek', [bad.words.length, /^[a-z0-9]+$/.test(bad.words[0].id), bad.words[0].streak], [1, true, 6]); }

print(passed + ' geçti, ' + failed + ' hata, ' + WORDS.length + ' hazır kelime');
if (failed) throw new Error('test başarısız');

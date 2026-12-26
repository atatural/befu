// Okuma parçalarının biçimi, kelimeleri ve kaydı
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('okuma.js'); load('sync.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const READY = new Map(WORDS.map(w => [Engine.normEn(w.en), w]));

eq('her ünitenin metni var', READINGS.map(r => r.id), UNITS.map(u => 'r' + u.id.slice(1)));
READINGS.forEach((r, n) => {
  const all = r.paras.flat(), text = all.map(s => s.en).join(' ').toLowerCase(), level = Engine.LEVELS.indexOf(UNITS[n].level);
  eq(r.id + ' cümleler tam', all.filter(s => !s.en || !s.tr || /\|/.test(s.tr)).length, 0);
  eq(r.id + ' paragraf', r.paras.length > 1 && r.paras.every(p => p.length > 0), true);
  eq(r.id + ' üç soru, üç farklı şık', r.asks.map(a => [!!a.q, a.opts.length, new Set(a.opts).size]), [[true, 3, 3], [true, 3, 3], [true, 3, 3]]);
  eq(r.id + ' beş kelime', new Set(r.words).size, 5);
  eq(r.id + ' kelime listede ve seviyesinde', r.words.filter(w => { const x = READY.get(Engine.normEn(w)); return !x || Engine.LEVELS.indexOf(x.level) > level; }), []);
  // Çekimli hâli de geçebilir: apologise → apologising
  eq(r.id + ' kelime metinde geçiyor', r.words.filter(w => !text.includes(w.replace(/(e|y)$/, ''))), []);
});

// Biten metin yedekte ve eşitlemede kaybolmaz, tekrar ve ders sırasını bozmaz
{ const s = Engine.empty(); s.lessons.push({ id: 'r1', done: 5, stage: Lesson.GAPS.length, due: 0 });
  eq('yedek', Engine.restore(JSON.parse(JSON.stringify(s))).lessons, s.lessons);
  eq('tekrara girmez', Lesson.due(s, 99999), []); eq('ders sırası', Lesson.next(s, '').id, 'a1');
  const o = Engine.empty(), box = Sync.blank();
  Sync.merge(box, o, [{ kind: 'lesson', id: 'r1', data: s.lessons[0], updated: 10, deleted: false, synced_at: 'x' }], 20);
  eq('eşitleme', o.lessons, s.lessons); }

print('okuma: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

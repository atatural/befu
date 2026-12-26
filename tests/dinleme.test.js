// Dinleme ve konuşma diyaloglarının biçimi ve kaydı
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('dinleme.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }

eq('her ünitenin konuşması var', LISTENINGS.map(d => d.id), UNITS.map(u => 'd' + u.id.slice(1)));
for (const d of LISTENINGS) {
  const all = d.paras.flat(), who = all.map(l => l.who);
  eq(d.id + ' başlık', !!d.title, true);
  eq(d.id + ' satırlar tam', all.filter(l => !l.who || !l.en || !l.tr || /\|/.test(l.tr)), []);
  eq(d.id + ' iki kişi', new Set(who).size, 2);
  eq(d.id + ' sırayla konuşuyorlar', who.every((w, i) => !i || w !== who[i - 1]), true);
  eq(d.id + ' konuşma sırası en az üç kez gelir', who.filter(w => w === who[1]).length >= 3, true);
  eq(d.id + ' üç soru, üç farklı şık', d.asks.map(a => [!!a.q, a.opts.length, new Set(a.opts).size]), [[true, 3, 3], [true, 3, 3], [true, 3, 3]]);
}

// Biten dinleme ve konuşma yedekte kaybolmaz, tekrar ve ders sırasını bozmaz
{ const s = Engine.empty(); for (const id of ['d1', 'k1']) s.lessons.push({ id, done: 5, stage: Lesson.GAPS.length, due: 0 });
  eq('yedek', Engine.restore(JSON.parse(JSON.stringify(s))).lessons, s.lessons);
  eq('tekrara girmez', Lesson.due(s, 99999), []); eq('ders sırası', Lesson.next(s, '').id, 'a1'); }

print('dinleme: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

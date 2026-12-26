// IELTS tarzı alıştırmaların biçimi ve cevap denetimi
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('ielts.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const all = [...IELTS.read, ...IELTS.listen, ...IELTS.speak];

eq('kimlikler tek ve geçerli', [new Set(all.map(x => x.id)).size, all.filter(x => !/^i\d+$/.test(x.id))], [all.length, []]);
eq('kayıt yedekte kalır', Lesson.clean({ id: 'i1', done: 5, stage: 4, due: 0 }), { id: 'i1', done: 5, stage: 4, due: 0 });
for (const r of IELTS.read) {
  eq(r.id + ' beş ifade', r.asks.length, 5);
  eq(r.id + ' cevaplar', r.asks.filter(a => !/^[TFN]$/.test(a[1]) || !a[0] || !a[2]), []);
  eq(r.id + ' her cevap türü en az bir kez', new Set(r.asks.map(a => a[1])).size, 3);
  // Açıklamada tırnak içinde verilen İngilizce parça metinde geçmeli
  const text = r.paras.join(' ').toLowerCase();
  eq(r.id + ' alıntılar metinde', r.asks.flatMap(a => a[2].match(/"[^"]+"/g) || []).filter(q => !text.includes(q.slice(1, -1).toLowerCase().replace(/\.$/, ''))), []);
}
for (const l of IELTS.listen) {
  eq(l.id + ' beş boşluk', l.gaps.length, 5);
  eq(l.id + ' iki kişi sırayla', l.lines.every(([w], i) => w === 'AB'[i % 2]), true);
  for (const g of l.gaps) {
    eq(l.id + ' ' + g[0] + ' kabul', g[2].filter(a => !Ielts.fits(g, a) || !Ielts.fits(g, a.toUpperCase() + ' ')), []);
    eq(l.id + ' ' + g[0] + ' boş ve yanlış', [Ielts.fits(g, ''), Ielts.fits(g, 'a'), Ielts.fits(g, 'zebra')], [false, false, false]);
  }
}
for (const s of IELTS.speak) { eq(s.id + ' kart tam', [s.points.length, s.more.length, !!s.card, !!s.last], [3, 2, true, true]); const n = s.sample.split(' ').length; eq(s.id + ' örnek boyu ' + n, n > 80 && n < 150, true); }

print('ielts: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

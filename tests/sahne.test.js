// Ders sonundaki kısa sahnelerin biçimi
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('sahne.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }

eq('her dersin sahnesi var', Object.keys(SCENES), LESSONS.map(l => l.id));
for (const id in SCENES) {
  const s = SCENES[id];
  eq(id + ' alanlar tam', s.lines.every(l => l.en && l.tr) && !!s.right && !!s.wrong && s.right !== s.wrong, true);
  eq(id + ' replikler noktalı', s.lines.every(l => /[.!?]$/.test(l.en) && /[.!?]$/.test(l.tr)), true);
  eq(id + ' İngilizcede Türkçe harf yok', s.lines.some(l => /[çğışöüİ]/.test(l.en)), false);
  eq(id + ' şıklarda nokta yok', /[.|]$/.test(s.right + '#' + s.wrong), false);
}
// Ders öncesi deneme ilk örnek cümleyi kullanır
for (const l of LESSONS) eq(l.id + ' ilk örnek denenebilir', Lesson.check({ accept: [l.samples[0].en] }, l.samples[0].en), 'right');

print('sahne: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

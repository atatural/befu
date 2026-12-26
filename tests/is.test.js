// İş İngilizcesi konularının biçimi
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('okuma.js'); load('dinleme.js'); load('is.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const all = [...WORK.map(w => w.set), ...WORK.map(w => w.talk).filter(Boolean), ...WORK_MAILS];

eq('kimlikler ünitelerinkiyle çakışmaz', [new Set([...all, ...READINGS, ...LISTENINGS].map(x => x.id)).size, all.filter(x => !Lesson.clean({ id: x.id }))], [all.length + READINGS.length + LISTENINGS.length, []]);
for (const x of all) {
  const lines = x.paras.flat();
  eq(x.id + ' satırlar tam', lines.filter(l => !l.en || !l.tr || /[çğışöüİ]/.test(l.en) || /\|/.test(l.tr)), []);
  eq(x.id + ' sorular', x.asks.filter(a => !a.q || a.opts.length !== 3 || new Set(a.opts).size !== 3 || a.opts.some(o => !o)), []);
  eq(x.id + ' soru sayısı', x.asks.length, x.phrases ? 5 : 3);
}
for (const w of WORK) eq(w.title + ' sekiz kalıp', w.set.paras.length, 8);
for (const t of WORK.map(w => w.talk).filter(Boolean)) {
  const who = t.paras.flat().map(l => l.who);
  eq(t.id + ' iki kişi sırayla', [new Set(who).size, who.every((w, i) => !i || w !== who[i - 1]), who.filter(w => w === who[1]).length >= 3], [2, true, true]);
}
for (const m of WORK_MAILS) { eq(m.id + ' kelimeler listede', m.words.filter(w => !WORDS.some(x => x.en === w)), []); const t = m.paras.flat().map(l => l.en.toLowerCase()).join(' '); eq(m.id + ' kelimeler metinde', m.words.filter(w => !t.includes(w)), []); }

print('iş: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

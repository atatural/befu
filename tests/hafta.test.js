// Haftalık özet
load('engine.js'); load('sorular.js'); load('sinav.js'); load('words.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sohbet.js'); load('eksik.js'); load('hafta.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const MON = Math.floor(Date.UTC(2026, 11, 28) / 864e5); // pazartesi
eq('pazartesi', [0, 1, 6, 7, -1].map(i => Week.start(MON + i) - MON), [0, 0, 0, 7, -7]);
const st = Engine.empty(), H = (d, right, wrong, learned = 0) => { st.history[d] = { right, wrong, learned }; }, L = (id, done, o = {}) => st.lessons.push({ id, done, stage: 0, due: 0, ...o });
eq('boş', [Week.lines(st, MON), Week.fresh(st, MON), Week.now(st, MON).days], [[], false, []]);
H(MON - 7, 15, 5, 2); H(MON - 1, 12, 0); H(MON, 9, 1); H(MON - 8, 10, 10);
L('a5', MON - 4); L('cabcdef1', MON - 3, { n: 4, w: 60, slips: 1 }); L('h12', MON - 5, { said: 'a', better: 'b' }); L('pv', MON - 5, { score: 5 }); L('w12', MON - 2);
L('epast', MON - 6, { n: 1, seen: MON - 9, steps: Gap.ALL }); L('eprep', MON - 5, { n: 1, seen: MON - 9, steps: 0 });
const w = Week.past(st, MON + 2);
eq('geçen hafta', [w.days.map(d => d - MON), w.asked, w.right, w.learned, w.chats, w.said, w.closed], [[-7, -6, -5, -4, -3, -1], 32, 27, 2, 1, 60, ['past']]);
eq('bu hafta', [Week.now(st, MON + 2).days, Week.now(st, MON + 2).asked], [[MON], 10]);
eq('cümleler', Week.lines(st, MON), ['Önceki haftadan 5 gün daha fazla çalıştın.', 'Doğru cevapların %50 iken %84 oldu.', '2 kelimeyi öğrenilmişler arasına taşıdın.', 'Yapay zekâ sohbetlerinde 60 kelimelik konuştun.', `Kapattığın eksikler: ${Gap.name('past')}.`]);
st.lessons.find(l => l.id === 'cabcdef1').ear = [10, 7]; eq('dinleme cümlesi', Week.lines(st, MON)[4], "Jack'in sözlerinin %70 kadarını yazısına bakmadan dinledin.");
L('cabcdef0', MON - 10, { n: 4, w: 0, slips: 0, ear: [10, 5] }); eq('dinleme önceki haftayla', Week.lines(st, MON)[4], "Jack'in sözlerinin %70 kadarını yazısına bakmadan dinledin, önceki hafta %50 idi.");
eq('özet ilk üç gün', [0, 2, 3, 6].map(i => Week.fresh(st, MON + i)), [true, true, false, false]);
eq('çalışmadan geçen hafta', [Week.lines(st, MON + 14), Week.fresh(st, MON + 14)], [[], false]);
print(`hafta: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

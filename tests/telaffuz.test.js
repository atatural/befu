// Telaffuz seslerinin biçimi ve söylenenin değerlendirilmesi
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('okuma.js'); load('dinleme.js'); load('konusma.js'); load('telaffuz.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
for (const s of SOUNDS) {
  eq(s.id + ' kayıt kimliği geçerli', Lesson.clean({ id: s.id, done: 3, stage: 4, due: 0 }).id, s.id);
  eq(s.id + ' çiftler tam', [s.pairs.length >= 3, s.pairs.filter(p => p.length !== 2 || p.some(w => !/^[a-z]+$/.test(w.en) || !w.tr) || p[0].en === p[1].en)], [true, []]);
  eq(s.id + ' üç cümle', s.lines.length, 3);
  for (let i = 0; i < 3; i++) { const l = s.lines[i]; eq(s.id + ' cümle ' + i, [!!l.tr, Telaffuz.judge(s, { kind: 's', line: i }, [l.en.toLowerCase().replace(/[.,]/g, '')]).miss], [true, []]); }
  s.pairs.forEach((p, i) => { for (const k of [0, 1]) {
    eq(p[k].en + ' doğru duyulur', Telaffuz.judge(s, { kind: 'w', pair: i, side: k }, [Telaffuz.carrier(p[k].en)]).ok, true);
    const r = Telaffuz.judge(s, { kind: 'w', pair: i, side: k }, [Telaffuz.carrier(p[1 - k].en), Telaffuz.carrier(p[k].en)]); eq(p[k].en + ' yerine öteki', [r.ok, r.other], [false, true]);
  } });
  for (let t = 0; t < 20; t++) { const r = Telaffuz.start(s.id, Math.random, true, true), h = r.items.filter(x => x.kind === 'h'); eq(s.id + ' akış', [r.items.length, h.length, new Set(h.map(x => x.pair + '-' + x.side)).size, new Set(r.items.filter(x => x.kind === 'w').map(x => x.side)).size], [11, 6, 6, 2]); }
}
const S = SOUNDS[0];
eq('3 yazılınca three', Telaffuz.judge(S, { kind: 'w', pair: 5, side: 0 }, ['please say 3 again']).ok, true);
eq('anlaşılmayan', Telaffuz.judge(S, { kind: 'w', pair: 0, side: 0 }, ['please say it again']), { ok: false, other: false, miss: ['think'], said: 'please say it again' });
eq('ses yokken', [Telaffuz.start('l1', Math.random, false, true).items.length, Telaffuz.start('l1', Math.random, true, false).items.length, Telaffuz.start('l1', Math.random, false, false).items.length], [5, 8, 0]);
eq('geçme sınırı', [Telaffuz.passed({ right: 7, asked: 10 }), Telaffuz.passed({ right: 6, asked: 10 }), Telaffuz.passed({ right: 0, asked: 0 })], [true, false, false]);
eq('sıradaki ses', [Telaffuz.next(Engine.empty()).id, Telaffuz.next({ lessons: SOUNDS.map(s => ({ id: s.id })) })], ['l1', null]);
print(`telaffuz: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

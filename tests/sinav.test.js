// Çalıştırmak için: tests/run.sh
load('engine.js'); load('words.js'); load('sorular.js'); load('sinav.js');
let failed = 0, passed = 0;
function ok(name, cond, info) { if (cond) passed++; else { failed++; print('HATA  ' + name + (info === undefined ? '' : '  ' + JSON.stringify(info))); } }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const READY = WORDS.filter(w => Exam.LEVELS.includes(w.level) && w.pos !== 'abbr');

// Sorular
const want = { g: [12, 1], l: [8, 1], r: [4, 2] }, all = [];
for (const s in want) for (const l of Exam.LEVELS) {
  const list = QUESTIONS[s][l]; ok(`${s} ${l} sayısı`, list.length === want[s][0], list.length);
  for (const x of list) { all.push(x); ok(x.id + ' soru sayısı', x.asks.length === want[s][1]);
    for (const a of x.asks) { ok(x.id + ' dört farklı şık', a.opts.length === 4 && new Set(a.opts.map(o => o.toLowerCase())).size === 4 && a.opts.every(o => o && o === o.trim()), a);
      if (s === 'g') ok(x.id + ' tek boşluk', a.q.split('___').length === 2, a.q); } }
}
ok('numaralar tekrarsız', new Set(all.map(x => x.id)).size === all.length);

function take(theta, past, hear) {
  const run = Exam.start(100, hear !== false); let n = 0, q;
  while ((q = Exam.next(run, past || [], READY, rnd))) {
    if (++n > 60) throw Error('bitmiyor');
    if (q.opts.length !== 4 || q.opts.filter(o => o === q.right).length !== 1) throw Error('şık ' + JSON.stringify(q));
    const k = 1 / (1 + Math.exp(-2 * (theta - q.level)));
    Exam.answer(run, rnd() < k ? q.right : q.opts[Math.floor(rnd() * 4)]);
  }
  return run;
}
// Benzetim: gerçek düzeyi bilinen kişiler sınava girer.
const names = ['Başlangıç', ...Exam.LEVELS];
[-1, .85, 1.85, 2.85, 3.85, 4.85, 6].forEach((theta, i) => {
  let same = 0, near = 0, skillNear = 0, skills = 0; const N = 150;
  for (let t = 0; t < N; t++) {
    const s = Exam.result(take(theta), 'a').scores, d = Math.abs(names.indexOf(Exam.levelOf(Exam.overall(s))) - i);
    if (!d) same++; if (d <= 1) near++;
    for (const k in s) { skills++; if (Math.abs(names.indexOf(Exam.levelOf(s[k])) - i) <= 1) skillNear++; }
  }
  print(`  ${names[i]}: genel seviye %${Math.round(100 * same / N)} aynı, beceriler %${Math.round(100 * skillNear / skills)} en çok bir seviye farkla`);
  ok(names[i] + ' genel seviye', same / N >= .7 && near === N, [same, near]);
  ok(names[i] + ' beceriler', skillNear / skills >= .9, skillNear / skills);
});

const full = take(2);
ok('kırk soru', full.answers.length === Exam.TOTAL, full.answers.length);
ok('hiç bilmeyen erken biter', (() => { const r = Exam.start(1, true); let q; while ((q = Exam.next(r, [], READY, rnd))) Exam.answer(r, null); return r.answers.length <= 24 && Exam.levelOf(Exam.overall(Exam.result(r, 'a').scores)) === 'Başlangıç'; })());
ok('hepsini bilen C2', (() => { const r = Exam.start(1, true); let q; while ((q = Exam.next(r, [], READY, rnd))) Exam.answer(r, q.right); return Object.values(Exam.result(r, 'a').scores).every(s => Exam.levelOf(s) === 'C2'); })());
ok('sessizde dinleme yok', !('l' in Exam.result(take(2, [], false), 'a').scores));
const first = Exam.result(full, 'a1'), second = Exam.result(take(2, [first]), 'a2');
ok('ikinci sınavda aynı soru yok', !second.seen.some(id => first.seen.includes(id)), second.seen.filter(id => first.seen.includes(id)));
const half = Exam.start(1, true); const q1 = Exam.next(half, [], READY, rnd);
ok('yarıda kalan aynı soruyla sürer', JSON.stringify(Exam.next(JSON.parse(JSON.stringify(half)), [], READY, rnd)) === JSON.stringify(q1));
ok('atlanan bölüm farkı bozmaz', Exam.change({ v: 2, g: 2 }, { v: 1, g: 2, l: -1 }) === .5);
ok('kayıt doğrulanır', JSON.stringify(Exam.clean(JSON.parse(JSON.stringify(first)))) === JSON.stringify(first));
ok('bozuk kayıt atılır', [null, {}, { id: 'a', day: 1 }, { id: 'a', day: 1, scores: {} }, { id: '<b>', day: 1, scores: { v: 1 } }, { id: 'a', day: -1, scores: { v: 1 } }].every(x => Exam.clean(x) === null));

print(`sınav: ${passed} geçti, ${failed} hata`);
if (failed) quit(1);

// Kullanım: node araclar/ders-kontrol.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..'), ctx = vm.createContext({ console });
for (const f of ['engine.js', 'words.js', 'dersler.js', 'ders.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
const { Engine, WORDS, LESSONS, UNITS, Lesson } = ctx;
const bad = [], fail = (...a) => bad.push(a.join(' '));

// Kelimeler
const seen = new Map();
for (const w of WORDS) {
  const k = Engine.normEn(w.en);
  if (seen.has(k)) fail('çift kelime', w.en); seen.set(k, w);
  if (!w.en || !w.pos || !w.tr || !w.ex) fail('eksik alan', w.en);
  if (!Engine.cloze(w)) fail('örnekte kelime yok', w.en);
}
// Üniteler
const inUnits = UNITS.flatMap(u => u.lessons);
if (inUnits.join() !== LESSONS.map(l => l.id).join()) fail('ünite sırası ders sırasıyla aynı değil');

for (const l of LESSONS) {
  const F = (...a) => fail(l.id, ...a), n = { t: 0, w: 0, l: 0 }, used = new Set();
  if (l.talk.some(x => !x.who || !x.en || !x.tr)) F('konuşma eksik');
  if (!l.rule.length || !l.samples.length || !l.traps.length) F('bölüm eksik');
  if (l.samples.some(x => !x.tr) || l.traps.some(x => !x.why)) F('örnek/tuzak eksik');
  for (const s of [...l.rule, ...Object.values(l.notes)]) if ((s.match(/\*/g) || []).length % 2) F('yıldız tek kalmış:', s);
  for (const w of l.words) if (!seen.has(Engine.normEn(w))) F('words.js içinde yok:', w);
  const texts = new Set();
  for (const q of l.asks) {
    n[Lesson.part(q)]++; used.add(q.note);
    if (!l.notes[q.note]) F(q.id, 'not harfi yok:', q.note);
    const full = Lesson.full(q);
    if (!full || /___|undefined|\(/.test(full)) F(q.id, 'tam cümle bozuk:', full);
    const key = q.type + '|' + (q.q || q.tr || '') + '|' + (q.right || q.accept[0]); if (texts.has(key)) F(q.id, 'tekrar eden soru'); texts.add(key);
    if (q.opts && (q.opts.length !== 3 || q.opts.some(o => !o) || new Set(q.opts.map(Lesson.plain)).size !== 3)) F(q.id, 'seçenekler', q.opts);
    if (q.type === 'g' && !q.q.includes('___')) F(q.id, 'boşluk yok');
    if (q.type === 'b') {
      if (!q.extra || Lesson.words(q.accept[0]).map(x => x.toLowerCase()).includes(q.extra.toLowerCase())) F(q.id, 'fazladan kelime', q.extra);
      const bag = a => Lesson.words(a).map(x => x.toLowerCase()).sort().join(' ');
      for (const a of q.accept) { if (bag(a) !== bag(q.accept[0])) F(q.id, 'başka taşlarla kurulan cevap:', a); if (!Lesson.built(q, Lesson.words(a))) F(q.id, 'built'); }
    }
    if ('gce'.includes(q.type)) for (const a of q.accept) if (Lesson.check(q, a) !== 'right') F(q.id, 'kendi cevabını kabul etmiyor', a);
  }
  for (const k of Object.keys(l.notes)) if (!used.has(k)) F('kullanılmayan not', k);
  console.log(l.id, l.title, '| soru', l.asks.length, JSON.stringify(n));
}
// Akış: her ders, tekrar, zayıf ve ünite testi, sesli ve sessiz
let runs = 0;
for (let i = 0; i < 60; i++) for (const hear of [true, false]) {
  const st = Engine.empty();
  for (const l of LESSONS) for (const [mode, weak] of [['lesson'], ['review'], ['weak', ['t']], ['weak', ['w', 'l']]]) {
    const r = Lesson.start(st, mode, l.id, 100, hear, Math.random, weak); runs++;
    if (r.items.length !== Lesson.SIZE[mode] || new Set(r.items).size !== r.items.length || !r.items.every(Lesson.ask)) fail(l.id, mode, 'soru sayısı', r.items.length);
    if (!hear && r.items.some(x => 'le'.includes(Lesson.ask(x).type))) fail(l.id, mode, 'sessizde dinleme');
    if (mode === 'lesson') { while (r.at < r.items.length) Lesson.answer(r, true); if (!Lesson.finish(st, r, 100)) fail(l.id, 'geçilmedi'); }
  }
  for (const u of UNITS) { const r = Lesson.start(st, 'unit', u.id, 100, hear, Math.random); runs++; if (r.items.length !== 15) fail(u.id, 'ünite', r.items.length); }
}
// Kısaltmalar
const ask = (id, right) => Lesson.get(id).asks.find(q => q.accept && q.accept.includes(right));
const T = (id, right, typed, want) => { const got = Lesson.check(ask(id, right), typed); if (got !== want) fail('kısaltma', typed, got); };
T('a11', "She can't swim.", 'she cannot swim', 'right'); T('a11', "She can't swim.", 'She can not swim.', 'right'); T('a11', "She can't swim.", 'She can swim', 'wrong');
T('a11', "can't", 'cannot', 'right'); T('a12', 'There is a cat in the garden.', "There's a cat in the garden", 'right');
T('a14', 'We are waiting.', "we're waiting", 'right'); T('a14', 'We are waiting.', 'we waiting', 'wrong'); T('a13', 'I am at home.', "I'm home", 'right');
T('a22', "I'd like a tea, please.", 'I would like a tea please', 'right'); T('a22', "I'd like a tea, please.", 'I like a tea please', 'wrong');
T('a27', 'I have never been to Canada.', "I've never been to Canada", 'right'); T('a28', "I won't be late.", 'I will not be late', 'right');
// Sıradaki ders seviyeye göre
const N = (known, done, want) => { const st = Engine.empty(); for (const id of done) st.lessons.push({ id, done: 1, stage: 0, due: 0 }); const got = (Lesson.next(st, known) || {}).id; if (got !== want) fail('sıradaki', known, done.slice(0, 6), got, want); };
const of = lv => UNITS.filter(u => u.level === lv).flatMap(u => u.lessons), a2 = of('A2'), b1 = of('B1'), b2 = of('B2'), c1 = of('C1'), c2 = of('C2');
N('', [], 'a1'); N(undefined, ['a1'], 'a2'); N('A1', [], a2[0]); N('A2', [], b1[0]); N('B1', [], b2[0]); N('B2', [], c1[0]); N('C1', [], c2[0]); N('C2', [], c2[0]); N('A1', [a2[0]], a2[1]); N('A1', ['a1', 'a2'], 'a3');
N('A1', ['u1', ...UNITS[0].lessons], a2[0]); N('A1', a2, b1[0]); N('A1', [...a2, ...b1, ...b2, ...c1, ...c2], 'a1'); N('A1', LESSONS.map(l => l.id), undefined);
for (const u of UNITS) if (!['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(u.level)) fail(u.id, 'seviyesi yok');
console.log('kelime', WORDS.length, '| akış', runs, '| hata', bad.length); bad.slice(0, 40).forEach(b => console.log(' -', b));
process.exit(bad.length ? 1 : 0);

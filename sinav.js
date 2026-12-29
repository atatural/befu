// Seviye sınavının kuralları. Ekrandan bağımsızdır; testler: tests/sinav.test.js
var Exam = (function () {
  const SKILLS = [['v', 'Kelime'], ['g', 'Dil bilgisi'], ['r', 'Okuma'], ['l', 'Dinleme']];
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const PER_SKILL = 10, TOTAL = PER_SKILL * SKILLS.length;
  const LEVEL_MAX = 4;     // bir bölümde aynı seviyeden en fazla soru
  const EVERY = 28;        // sınavlar arasında önerilen gün
  const EARLY_STOP = 5;    // baştan bu kadarı yanlışsa bölüm uzatılmaz
  const GRID = Array.from({ length: 81 }, (_, i) => -1.5 + i / 10);

  // Bilgi puanı: 0 = A1 sorularının yarısını bilen, 5 = C2 sorularının yarısını bilen kişi.
  const knows = (score, level) => 1 / (1 + Math.exp(-2 * (score - level)));
  // Dört şıkta tahminle tutturma payı hesaba katılır. Şıksız cevapta (free) bu pay çok küçüktür.
  function estimate(answers, center) {
    let sum = 0, top = 0;
    for (const s of GRID) {
      let p = Math.exp(-((s - center) ** 2) / (2 * 2.4 ** 2));
      for (const a of answers) { const k = knows(s, a.level); const g = a.free ? .03 : .25; const yes = g + (1 - g) * k, no = (1 - g) * (1 - k); p *= a.ok ? yes : a.half ? Math.sqrt(yes * no) : no; } // half: neredeyse doğru cümle
      sum += p; top += p * s;
    }
    return top / sum;
  }
  // Bir seviye, sorularının yaklaşık üçte ikisi bilinince tamam sayılır.
  const levelOf = score => { const i = Math.max(0, Math.min(LEVELS.length, Math.floor(score - .35) + 1)); return i ? LEVELS[i - 1] : 'Başlangıç'; };
  const overall = scores => { const v = Object.values(scores); return v.reduce((a, b) => a + b, 0) / v.length; };

  // İki sınav arasındaki fark, yalnızca ikisinde de ölçülen becerilerle.
  function change(now, before) {
    const both = Object.keys(now).filter(k => k in before);
    return both.length ? both.reduce((s, k) => s + now[k] - before[k], 0) / both.length : 0;
  }

  function start(day, canHear) { return { day, canHear, answers: [], pending: [], done: false }; }

  const of = (run, skill) => run.answers.filter(a => a.skill === skill);
  function centre(run) {
    const done = SKILLS.map(([k]) => of(run, k)).filter(a => a.length);
    return done.length ? done.reduce((s, a) => s + estimate(a, 1.5), 0) / done.length : 1.5;
  }
  const over = (run, skill) => { const a = of(run, skill); return a.length >= PER_SKILL || (a.length >= EARLY_STOP && a.every(x => !x.ok)) || (skill === 'l' && !run.canHear); };

  // Daha önce sorulmamış olan, yoksa en eskiden sorulmuş olan seçilir.
  function freshest(list, run, past, rnd) {
    const last = {};
    past.forEach((e, i) => e.seen.forEach(id => { last[id] = i + 1; }));
    const used = new Set(run.answers.map(a => a.id));
    return Engine.shuffle(list.filter(x => !used.has(x.id)), rnd).sort((a, b) => (last[a.id] || 0) - (last[b.id] || 0))[0];
  }

  // Sıradaki soru; sınav bittiyse null. Soru run.pending içinde bekler, yarıda kalınca aynısı gelir.
  function next(run, past, words, rnd) {
    if (run.pending.length) return run.pending[0];
    const skill = (SKILLS.find(([k]) => !over(run, k)) || [])[0];
    if (!skill) { run.done = true; return null; }
    const mine = of(run, skill), score = mine.length ? estimate(mine, 1.5) : centre(run);
    const pool = l => skill === 'v' ? words.filter(w => w.level === l).map(w => ({ id: 'v' + w.en, w })) : QUESTIONS[skill][l];
    const order = LEVELS.map((l, i) => [Math.abs(i - score), i]).sort((a, b) => a[0] - b[0]);
    for (const [, level] of order) {
      if (mine.filter(a => a.level === level).length >= LEVEL_MAX) continue;
      const pick = freshest(pool(LEVELS[level]), run, past, rnd);
      if (!pick) continue;
      const base = { skill, level, id: pick.id };
      if (skill === 'v') {
        const gap = mine.length % 2 ? Engine.cloze(pick.w) : null, field = gap ? 'en' : 'tr';
        run.pending = [{ ...base, text: '', q: gap || pick.w.en, word: pick.w.en, gap: !!gap, mean: gap ? pick.w.tr : '', right: pick.w[field], opts: Engine.options(pick.w, words, field, rnd) }];
      } else run.pending = pick.asks.map(a => ({ ...base, text: pick.text, q: a.q, right: a.opts[0], opts: Engine.shuffle(a.opts, rnd) }));
      return run.pending[0];
    }
    run.done = true; return null;
  }

  // Kelime ve dil bilgisinde bu süreden (saniye) uzun düşünülen doğru cevap bir seviye aşağıdan sayılır.
  const SLOW = { v: 20, g: 40 };
  function answer(run, choice, secs) {
    const q = run.pending.shift(), ok = choice === q.right;
    run.answers.push({ skill: q.skill, level: q.level - (ok && secs > SLOW[q.skill] ? 1 : 0), id: q.id, ok, ...(ok ? {} : { q: q.q, text: q.text, right: q.right, word: q.word }) });
    return ok;
  }
  // Dinleyemeyen kişi için bölüm ölçülmeden kapanır.
  function mute(run) { run.canHear = false; run.pending = []; run.answers = run.answers.filter(a => a.skill !== 'l'); }

  function result(run, id) {
    const scores = {};
    for (const [k] of SKILLS) { const a = of(run, k); if (a.length) scores[k] = Math.round(estimate(a, 1.5) * 100) / 100; }
    return { id, day: run.day, scores, seen: [...new Set(run.answers.map(a => a.id))] };
  }

  // Dışarıdan gelen sınav kaydını doğrular; kullanılamazsa null.
  function clean(r) {
    if (!r || typeof r.id !== 'string' || !/^[a-z0-9]+$/.test(r.id) || !Number.isInteger(r.day) || r.day < 0 || !r.scores) return null;
    const scores = {};
    for (const k of [...SKILLS.map(s => s[0]), 's']) if (Number.isFinite(r.scores[k])) scores[k] = Math.max(-1.5, Math.min(6.5, r.scores[k]));
    if (!Object.keys(scores).length) return null;
    return { id: r.id, day: r.day, scores, seen: (Array.isArray(r.seen) ? r.seen : []).filter(x => typeof x === 'string').slice(0, TOTAL) };
  }
  const sorted = list => list.slice().sort((a, b) => a.day - b.day || (a.id < b.id ? -1 : 1));

  return { SKILLS, LEVELS, TOTAL, PER_SKILL, EVERY, estimate, levelOf, overall, change, start, next, answer, mute, result, clean, sorted };
})();

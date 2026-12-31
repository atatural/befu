// Kişinin eksikleri ve ona özel çalışma. Yapay zekâ her düzeltmeye bir konu verir, konular burada birikir.
// Eksik kaydı state.lessons içinde 'e' + konu kimliğiyle durur: { n: kaç kez görüldü, seen: son görüldüğü gün, steps: biten adımlar, done: son adımın günü }.
// Kelime önerisi 'w' + özet kimliğiyle durur: { en, tr, ex, why, no: istenmedi }. Konu kimlikleri sunucudaki GAPS ile aynıdır.
var GAPS = {
  be: ['am, is, are', 'Cümlede am, is, are unutmak ya da yanlış yerde kullanmak', ['a2']],
  present: ['Geniş zaman', 'He goes, do you like, she doesn’t know', ['a7']],
  cont: ['Şimdiki zaman', 'I am working now', ['a14']],
  past: ['Geçmiş zaman', 'I went, did you see, I was walking', ['a18']],
  perfect: ['have done', 'Hâlâ süren ya da sonucu kalan işler', ['a31', 'B1 a41']],
  future: ['Gelecek zaman', 'I will, I am going to', ['a20', 'A2 a28', 'B2 a61']],
  cond: ['if cümleleri', 'If it rains, if I had', ['a33', 'B1 a44', 'B2 a64', 'C1 a79']],
  modal: ['can, should, must', 'Yapabilmek, gerekmek, olabilmek', ['a11', 'A2 a29', 'B1 a43', 'B2 a56']],
  passive: ['Edilgen cümle', 'It was built, it is being repaired', ['a42', 'B2 a57']],
  article: ['a, an, the', 'Bir şeyden ilk kez ya da yeniden söz etmek', ['a36']],
  prep: ['Edatlar', 'in, on, at, to, for…', ['a13', 'B2 a91']],
  plural: ['Tekil ve çoğul', 'two cats, many people, much time', ['a4', 'A2 a15']],
  pron: ['Zamirler', 'he, him, his; it, them', ['a21']],
  question: ['Soru kurmak', 'Where are you going, do you know where it is', ['a19', 'B2 a71']],
  order: ['Kelime sırası', 'Kelimeleri cümlede doğru yere koymak', []],
  choice: ['Kelime seçimi', 'Türkçeden birebir çevirmek yerine doğru kelimeyi bulmak', ['B2 a92']],
  verbform: ['to ve -ing', 'want to go, enjoy swimming', ['a35', 'B2 a58']],
  compare: ['Karşılaştırma', 'cheaper than, the best', ['a23', 'A2 a30', 'B2 a67']],
  relative: ['who, which, that', 'The woman who lives next door', ['a40', 'B2 a60']],
  report: ['Söyleneni aktarmak', 'He said he was tired', ['a45']],
  link: ['Bağlaçlar', 'because, although, so, however', ['a37', 'B1 a48', 'B2 a72', 'C1 a83']]
};
// Dersi olmayan (ya da kişinin seviyesinde dersi olmayan) konuların kısa kuralı. Biçimi ders kurallarıyla aynıdır, *yıldız* İngilizce örnektir.
var GAP_RULES = {
  order: { rule: ['İngilizcede cümlenin sırası neredeyse sabittir: kim, ne yapıyor, neyi, nerede, ne zaman. Türkçede fiil sona gelir, İngilizcede kişinin hemen ardından gelir.', '*always*, *usually*, *often* gibi sıklık kelimeleri fiilden önce, *am*, *is*, *are* kelimelerinden sonra durur.', '*very much* ve *well* fiille nesnenin arasına girmez, sona gelir.'],
    samples: [{ en: 'I drink coffee at home in the morning.', tr: 'Sabahları evde kahve içerim.' }, { en: 'She is always late.', tr: 'O hep geç kalır.' }, { en: 'I like this song very much.', tr: 'Bu şarkıyı çok seviyorum.' }],
    traps: [{ bad: 'I every day coffee drink.', good: 'I drink coffee every day.', why: 'Fiil kişinin ardından gelir, zaman sona gider.' }, { bad: 'I like very much this song.', good: 'I like this song very much.', why: 'Fiilin hemen ardından sevilen şey söylenir.' }] },
  choice: { rule: ['Türkçedeki bir kelimenin İngilizcede her zaman tek karşılığı yoktur. Kelimeyi yanındakiyle birlikte öğren: *make a mistake*, *do homework*, *take a photo*.', 'Cümleyi kelime kelime çevirmek yerine, İngilizcede o durumda ne denir diye düşün.'],
    samples: [{ en: 'Can you turn on the light?', tr: 'Işığı açar mısın?' }, { en: 'I took a lot of photos.', tr: 'Çok fotoğraf çektim.' }, { en: "I'm twenty-five years old.", tr: 'Yirmi beş yaşındayım.' }],
    traps: [{ bad: 'Can you open the light?', good: 'Can you turn on the light?', why: 'Işık ve cihazlar *open* ile değil, *turn on* ile açılır.' }, { bad: 'I did a mistake.', good: 'I made a mistake.', why: 'Hata yapmak için *make* kullanılır.' }] }
};
var Gap = (function () {
  const LESSON = 1, DRILL = 2, TALK = 4, ALL = 7, FRESH = 14, FOCUS = 2, WORDS_MAX = 60, SHOWN = 12;
  const has = k => Object.prototype.hasOwnProperty.call(GAPS, k), id = k => 'e' + k;
  const get = (state, k) => state.lessons.find(x => x.id === id(k));
  const lessonIds = k => GAPS[k][2].map(x => x.split(' ').pop());
  // Kişinin seviyesini aşmayan en ileri ders
  function lesson(k, level) {
    const fit = GAPS[k][2].map(x => x.split(' ')).filter(x => x.length < 2 || x[0] <= (level || 'A1'));
    return fit.length ? fit.pop().pop() : '';
  }
  // Konusu yazılmamış eski düzeltmeler cümle farkından ayrılır
  const OLD = { cogul: 'plural', tarif: 'article', edat: 'prep', sira: 'order', kelime: 'choice' };
  const VERB = { a14: 'cont', a16: 'past', a18: 'past', a19: 'past', a26: 'past', a47: 'past', a28: 'future', a31: 'perfect', a35: 'verbform' };
  function topic(f) {
    if (has(f.topic)) return f.topic;
    const [k, l] = Sohbet.topic(f.said, f.better); return k === 'fiil' ? VERB[l] || 'present' : OLD[k];
  }
  // Konuşmada görülen hatalar. Yeniden görülen eksik baştan açılır; son günlerde bitirilen ders yinelenmez.
  function note(state, fixes, today) {
    const keys = [...new Set(fixes.map(topic))];
    for (const k of keys) {
      const n = fixes.filter(f => topic(f) === k).length, r = get(state, k);
      if (r) { r.n += n; r.seen = today; r.steps = r.steps === ALL || today - r.done > 7 ? 0 : r.steps & LESSON; }
      else state.lessons.push({ id: id(k), done: 0, stage: 0, due: 0, n, seen: today, steps: 0 });
    }
    return keys;
  }
  // Eksik takibinden önce kaydedilmiş düzeltmeler bir kez sayılır
  function seed(state) {
    if (state.lessons.some(l => l.id[0] === 'e')) return false;
    const old = state.lessons.filter(l => l.id[0] === 'h' && !l.topic && !l.made); if (!old.length) return false;
    for (const l of old.sort((a, b) => a.done - b.done)) { note(state, [l], l.done); l.topic = topic(l); }
    return true;
  }
  // Çok görülen ve yakında görülen başa gelir
  const weight = (r, today) => r.n * Math.pow(.5, Math.max(0, today - r.seen) / FRESH);
  const all = state => state.lessons.filter(l => l.id[0] === 'e' && has(l.id.slice(1)));
  const open = (state, today) => all(state).filter(r => r.steps !== ALL).sort((a, b) => weight(b, today) - weight(a, today) || b.seen - a.seen).map(r => ({ key: r.id.slice(1), ...r }));
  const closed = state => all(state).filter(r => r.steps === ALL).map(r => ({ key: r.id.slice(1), ...r }));
  // Konunun adımları: ders, cümle alıştırması, sohbette kullanma. Dersi ya da cümlesi olmayan adım çıkmaz.
  const steps = (state, k, level) => [lesson(k, level) && LESSON, asks(state, k, level).length && DRILL, TALK].filter(Boolean);
  function next(state, k, level) { const r = get(state, k); return steps(state, k, level).find(s => !(r.steps & s)) || TALK; }
  function did(state, k, step, today, level) {
    const r = get(state, k); if (!r) return false;
    r.steps |= step; r.done = today;
    if (steps(state, k, level).every(s => r.steps & s)) r.steps = ALL;
    return r.steps === ALL;
  }
  const lessonDone = (state, lessonId, today, level) => open(state, today).filter(g => lessonIds(g.key).includes(lessonId)).forEach(g => did(state, g.key, LESSON, today, level));
  // Önce kişinin kendi hatalı cümleleri, sonra o konunun dersinden cümleler
  const mine = (state, k) => state.lessons.filter(l => l.id[0] === 'h' && topic(l) === k).sort((a, b) => b.done - a.done);
  // Yapay zekâya yeni cümle yazdırma isteği: konu, seviye ve kişinin o konudaki son hataları
  const wish = (state, k, level, words) => ({ drill: k, level: level || 'A1', said: mine(state, k).filter(l => !l.made).slice(0, 4).map(l => ({ said: l.said.slice(0, 200), better: l.better })), words });
  function asks(state, k, level) {
    const own = mine(state, k).map(l => l.id).slice(0, 4), l = lesson(k, level);
    return [...own, ...(l ? Lesson.get(l).asks.filter(q => (q.type === 'c' || q.type === 'b') && q.tr).map(q => q.id) : [])].slice(0, Drill.SIZE);
  }
  /* Hatalardan dersler: kişinin hatalı cümlesi, kuralı ve alıştırması. Önce konuşma ve yazmadaki eksikler, sonra derslerde kaçırılan cümleler gelir. miss: Drill.memo().miss */
  function courses(state, today, miss, level, most = 3) {
    const out = open(state, today).filter(g => next(state, g.key, level) !== TALK || !(g.steps & (LESSON | DRILL))).map(g => ({ key: g.key, lesson: lesson(g.key, level), name: GAPS[g.key][0], n: g.n, ids: mine(state, g.key).filter(l => !l.made).slice(0, 4).map(l => l.id) }));
    const by = {}; for (const id of miss) { const m = /^(a\d+)-\d+$/.exec(id); if (m) (by[m[1]] = by[m[1]] || []).push(id); }
    for (const [id, ids] of Object.entries(by).sort((a, b) => b[1].length - a[1].length)) if (Lesson.get(id) && !out.some(c => c.lesson === id)) out.push({ key: id, lesson: id, name: Lesson.get(id).title, n: ids.length, ids: ids.slice(0, 8) });
    return out.slice(0, most);
  }
  const rule = c => c.lesson ? Lesson.get(c.lesson) : GAP_RULES[c.key] || null;
  // Sohbette yapay zekânın fırsat yaratacağı konular
  const focus = (state, today) => open(state, today).slice(0, FOCUS).map(g => g.key);
  // Konuşmada doğru kullandığı konular sohbet adımını bitirir
  function used(state, keys, slips, today, level) {
    const ok = (Array.isArray(keys) ? keys : []).filter(k => has(k) && !slips.includes(k) && get(state, k) && get(state, k).steps !== ALL);
    ok.forEach(k => did(state, k, TALK, today, level)); return ok;
  }
  // Bugün bir eksik üzerinde çalışıldı mı?
  const worked = (state, today) => all(state).some(r => r.done === today);

  /* Kelime önerileri */
  const text = (x, n) => typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, n) : '';
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
  function suggest(state, list, today) {
    const out = [];
    for (const w of Array.isArray(list) ? list : []) {
      const en = text(w && w.en, 40), tr = text(w && w.tr, 80), why = text(w && w.why, 300), key = Engine.normEn(en);
      if (!key || !tr || !why || !/^[A-Za-z][A-Za-z' -]*$/.test(en) || Engine.find(state, en) || state.known.some(k => Engine.normEn(k) === key)) continue;
      const wid = 'w' + hash(key); if (state.lessons.some(l => l.id === wid)) continue;
      const r = { id: wid, done: today, stage: 0, due: 0, en, tr, ex: text(w.ex, 200), why, no: false };
      state.lessons.push(r); out.push(r);
    }
    const old = state.lessons.filter(l => l.id[0] === 'w').sort((a, b) => a.done - b.done), cut = old.slice(0, Math.max(0, old.length - WORDS_MAX));
    state.lessons = state.lessons.filter(l => !cut.includes(l));
    return out;
  }
  const words = state => state.lessons.filter(l => l.id[0] === 'w' && !l.no && !Engine.find(state, l.en)).sort((a, b) => b.done - a.done).slice(0, SHOWN);
  function clean(r) {
    const n = v => Number.isInteger(v) && v >= 0 ? v : 0, base = { id: r.id, done: n(r.done), stage: 0, due: 0 };
    if (r.id[0] === 'e') return { ...base, n: Math.max(1, n(r.n)), seen: n(r.seen), steps: n(r.steps) & ALL };
    const en = text(r.en, 40), tr = text(r.tr, 80); return en && tr ? { ...base, en, tr, ex: text(r.ex, 200), why: text(r.why, 300), no: r.no === true } : null;
  }
  return { courses, rule, LESSON, DRILL, TALK, ALL, has, lesson, topic, note, seed, open, closed, steps, next, did, lessonDone, asks, mine, wish, focus, used, worked, suggest, words, clean, name: k => GAPS[k][0], about: k => GAPS[k][1] };
})();

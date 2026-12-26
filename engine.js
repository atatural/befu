// Öğrenme kuralları. Ekrandan bağımsızdır; testler: tests/engine.test.js
var Engine = (function () {
  const GOAL = 7;              // öğrenildi sayılması için gereken adım
  const DROP = 2;              // yanlışta kaç adım geri düşer
  const PER_DAY = 2;           // bir kelime günde en fazla kaç kez puanlanır
  const ACTIVE_MAX = 12;       // aynı anda çalışılan kelime sayısı
  const REVIEWS = [7, 30, 90]; // öğrenilenlerin tekrar aralıkları (gün)
  const REVIEW_MAX = 10;       // bir testte en fazla kaç tekrar sorusu

  // Günler sayı olarak tutulur: yerel takvim gününün 1970'ten beri sırası.
  function dayOf(date) {
    return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
  }

  function empty() {
    return { version: 1, words: [], notes: [], known: [], history: {}, exams: [], lessons: [] };
  }

  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[İIı]/g, 'i').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’‘`]/g, "'").replace(/[-–—]/g, ' ')
      .replace(/[.,!?;:"“”()]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function normEn(s) { return norm(s).replace(/^(to|a|an|the) (?=.)/, ''); }

  function find(state, en) {
    const key = normEn(en);
    return state.words.find(w => normEn(w.en) === key);
  }

  function add(state, input, now) {
    const en = String(input.en || '').trim(), tr = String(input.tr || '').trim();
    if (!normEn(en) || !tr) return { error: 'empty' };
    if (find(state, en)) return { error: 'duplicate' };
    const word = {
      id: now.getTime().toString(36) + Math.random().toString(36).slice(2, 8),
      en, tr, ex: String(input.ex || '').trim(), note: '', pos: input.pos || '', level: input.level || '',
      status: 'queue', streak: 0, day: 0, today: 0,
      right: 0, wrong: 0, missDay: 0, stage: 0, due: 0, learnedDay: 0
    };
    state.words.push(word);
    fill(state);
    return { word };
  }

  // Boş yer varsa sıradaki kelimeleri çalışılanlara alır.
  function fill(state) {
    let free = ACTIVE_MAX - state.words.filter(w => w.status === 'active').length;
    for (const w of state.words) {
      if (free <= 0) break;
      if (w.status === 'queue') { w.status = 'active'; free--; }
    }
  }

  function isDue(w, today) {
    if (w.status === 'active') return w.day !== today || w.today < PER_DAY;
    return w.status === 'learned' && w.due > 0 && w.due <= today;
  }

  // Puanlanan cevap. Serbest tekrarlar buraya gelmez.
  function answer(state, w, ok, today) {
    if (!isDue(w, today)) return null;
    const from = w.streak, was = w.status;
    if (w.day !== today) { w.day = today; w.today = 0; }
    w.today++;
    const h = state.history[today] || (state.history[today] = { right: 0, wrong: 0, learned: 0 });
    if (ok) { w.right++; h.right++; } else { w.wrong++; h.wrong++; w.missDay = today; }

    if (was === 'learned') {
      if (ok) {
        w.stage++;
        w.due = w.stage < REVIEWS.length ? today + REVIEWS[w.stage] : 0;
      } else {
        w.status = 'active'; w.streak = GOAL - DROP; w.stage = 0; w.due = 0; w.learnedDay = 0;
      }
    } else if (ok) {
      w.streak = Math.min(GOAL, w.streak + 1);
      if (w.streak === GOAL) {
        w.status = 'learned'; w.learnedDay = today; w.stage = 0; w.due = today + REVIEWS[0];
        h.learned++;
        fill(state);
      }
    } else {
      w.streak = Math.max(0, w.streak - DROP);
    }
    return { from, to: w.streak, learned: was === 'active' && w.status === 'learned', review: was === 'learned' };
  }

  function shuffle(list, rnd) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Yeni kelimeler önce tanıtılır, sonra sorulur; dörderli kümeler hâlinde.
  function session(state, today, rnd) {
    const active = state.words.filter(w => w.status === 'active' && isDue(w, today));
    const reviews = state.words.filter(w => w.status === 'learned' && isDue(w, today))
      .sort((a, b) => a.due - b.due).slice(0, REVIEW_MAX);
    const all = shuffle(active.concat(reviews), rnd), out = [];
    for (let i = 0; i < all.length; i += 4) {
      const part = all.slice(i, i + 4);
      for (const w of part) if (w.right + w.wrong === 0) out.push({ id: w.id, intro: true });
      for (const w of shuffle(part, rnd)) out.push({ id: w.id, scored: true });
    }
    return out;
  }

  const bare = w => w.en.trim().replace(/^to /i, '');
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  // Örnek cümlede kelimenin yerini boşlukla değiştirir; bulamazsa null.
  function cloze(w) {
    if (!w.ex) return null;
    const base = bare(w);
    const re = new RegExp('(^|[^A-Za-z])' + escRe(base) + '(?=$|[^A-Za-z])', 'gi');
    const out = w.ex.replace(re, '$1_____');
    return out === w.ex ? null : out;
  }

  function kind(w, canHear) {
    if (w.status === 'learned') return 'write';
    return usable(w, ['en-tr', 'tr-en', 'cloze', 'listen', 'spell', 'dictate', 'write'][Math.min(6, w.streak)], canHear);
  }

  // İstenen tür bu kelimeye uymuyorsa (ses yok, örnek cümle yok) en yakın türe geçer.
  // Kısaltma dinletilmez: harf harf okunur ya da açılımı gibi duyulur.
  function usable(w, type, canHear) {
    if (w.pos === 'abbr') canHear = false;
    if (type === 'listen' && !canHear) return 'en-tr';
    if (type === 'dictate' && !canHear) return 'write';
    if (type === 'cloze' && !cloze(w)) return 'en-tr';
    if (type === 'spell' && !letters(w)) return 'tr-en';
    if (type === 'build' && !sentence(w)) return cloze(w) ? 'cloze' : 'en-tr';
    return type;
  }

  // Harflerden kurma: kelimenin harfleri; uygun değilse null.
  function letters(w) {
    const en = bare(w).toLowerCase(), l = en.replace(/ /g, '').split('');
    return /^[a-z]+( [a-z]+){0,3}$/.test(en) && l.length >= 3 && l.length <= 14 && new Set(l).size > 1 ? l : null;
  }
  // Cümle kurma: örnek cümlenin kelimeleri, sondaki noktalama olmadan.
  function sentence(w) {
    const t = String(w.ex || '').trim().replace(/[.!?]+$/, '').split(/\s+/);
    return t.length >= 4 && t.length <= 10 && new Set(t).size > 1 ? t : null;
  }
  // Doğru sırayla aynı çıkmayana kadar karıştırır.
  function scramble(list, rnd) {
    const right = list.join(' ');
    for (let i = 0; i < 30; i++) { const s = shuffle(list, rnd); if (s.join(' ') !== right) return s; }
    return list.slice(1).concat(list[0]);
  }

  const MIX = ['en-tr', 'tr-en', 'cloze', 'listen', 'spell', 'dictate', 'write', 'build'];
  // Kişinin kurduğu test. Adımları değiştirmez.
  function exam(words, type, n, canHear, rnd) {
    return shuffle(words, rnd).slice(0, n).map(w => {
      const fit = MIX.filter(t => usable(w, t, canHear) === t);
      return { word: w, kind: type === 'mix' ? fit[Math.floor(rnd() * fit.length)] : usable(w, type, canHear) };
    });
  }
  const hardest = (state, n) => state.words.filter(w => w.wrong > 0)
    .sort((a, b) => b.wrong / (b.right + b.wrong) - a.wrong / (a.right + a.wrong) || b.wrong - a.wrong).slice(0, n);

  // Eşleştirme: anlamları birbirine karışmayan n kelime.
  function pairs(first, rest, n, rnd) {
    const out = [];
    for (const w of shuffle(first, rnd).concat(shuffle(rest, rnd))) {
      if (out.length === n) break;
      if (!out.some(o => normEn(o.en) === normEn(w.en) || sameMeaning(o, w))) out.push(w);
    }
    return out;
  }

  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  function sameMeaning(a, b) {
    const m = trParts(a.tr);
    return trParts(b.tr).some(x => m.some(y => x.all === y.all || (x.all === x.base) !== (y.all === y.base) && x.base === y.base));
  }
  // "dil" ile "dil (organ)" karışabilir, "yüz (sayı)" ile "yüz (surat)" karışmaz.
  const trParts = tr => String(tr).split(/[,;\/](?![^(]*\))/).map(x => ({ all: norm(x), base: norm(x.replace(/\([^)]*\)/g, ' ')) || norm(x) })).filter(x => x.all);

  // Amerikan ve İngiliz yazımı aynı kelime sayılır.
  const SPELL = {};
  for (const p of ('color colour|favorite favourite|neighbor neighbour|behavior behaviour|favor favour|endeavor endeavour|honor honour|humor humour|flavor flavour|gray grey|center centre|theater theatre|' +
    'program programme|practice practise|jewelry jewellery|traveler traveller|traveling travelling|canceled cancelled|pajamas pyjamas|fulfill fulfil|skillful skilful|' +
    'recognize recognise|realize realise|organize organise|apologize apologise|emphasize emphasise|criticize criticise|scrutinize scrutinise|jeopardize jeopardise|galvanize galvanise|analyze analyse').split('|')) { const [us, uk] = p.split(' '); SPELL[uk] = us; }
  const spelled = s => normEn(s).split(' ').map(x => (Object.prototype.hasOwnProperty.call(SPELL, x) ? SPELL[x] : x)).join(' ');

  // Doğru cevap + anlamı çakışmayan üç çeldirici.
  function options(w, pool, field, rnd) {
    const score = c => (w.pos && c.pos === w.pos ? 2 : 0) + (w.level && c.level === w.level ? 1 : 0);
    const ranked = shuffle(pool, rnd).sort((a, b) => score(b) - score(a));
    const picked = [], seen = [norm(w[field])];
    for (const c of ranked) {
      if (picked.length === 3) break;
      if (normEn(c.en) === normEn(w.en) || sameMeaning(c, w)) continue;
      if (seen.includes(norm(c[field]))) continue;
      seen.push(norm(c[field]));
      picked.push(c[field]);
    }
    return shuffle(picked.concat(w[field]), rnd);
  }

  // Harf ekleme, silme, değiştirme ve yan yana iki harfin yer değişmesi 1 sayılır.
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }

  // 'right' | 'synonym' | 'close' | 'wrong'
  function check(w, typed, pool) {
    const t = normEn(typed), e = normEn(w.en);
    if (t === e || spelled(typed) === spelled(w.en)) return 'right';
    const other = pool.find(c => normEn(c.en) === t);
    if (other) return sameMeaning(other, w) ? 'synonym' : 'wrong';
    return e.length >= 4 && distance(t, e) === 1 ? 'close' : 'wrong';
  }

  function dayStreak(state, today) {
    const did = d => { const h = state.history[d]; return !!h && h.right + h.wrong > 0; };
    let d = did(today) ? today : today - 1, n = 0;
    while (did(d)) { n++; d--; }
    return n;
  }

  const num = v => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
  const str = v => (typeof v === 'string' ? v : '');
  const okId = v => /^[a-z0-9]+$/.test(str(v));

  // Dışarıdan gelen tek kaydı doğrular; kullanılamazsa null.
  function cleanWord(r) {
    if (!r || !okId(r.id) || !normEn(str(r.en)) || !str(r.tr).trim()) return null;
    const w = { id: r.id, en: r.en, tr: r.tr, ex: str(r.ex), note: str(r.note), pos: str(r.pos), level: str(r.level),
      status: ['queue', 'active', 'learned'].includes(r.status) ? r.status : 'queue' };
    for (const k of ['streak', 'day', 'today', 'right', 'wrong', 'missDay', 'stage', 'due', 'learnedDay']) w[k] = num(r[k]);
    w.streak = w.status === 'learned' ? GOAL : Math.min(GOAL - 1, w.streak);
    return w;
  }
  function cleanNote(r) {
    if (!r || !okId(r.id)) return null;
    return { id: r.id, title: str(r.title), text: str(r.text), at: num(r.at) };
  }

  // Listede duran kelimenin bizden gelen eski metnini yeniler; ilerlemeye ve kişinin yazdığına dokunmaz.
  function renew(state, list, old) {
    const now = new Map(list.map(w => [normEn(w.en), w])), mine = new Map(state.words.map(w => [normEn(w.en), w]));
    for (const o of old) {
      const w = mine.get(normEn(o.en)), n = now.get(normEn(o.en));
      if (!w || !n) continue;
      if (o.tr && w.tr === o.tr) w.tr = n.tr;
      if (o.ex && w.ex === o.ex) w.ex = n.ex;
    }
    return state;
  }

  // Yedekten gelen veriyi doğrular; bozuksa null döner.
  function restore(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.words)) return null;
    const state = empty(), ids = new Set();
    const fresh = r => {
      const id = okId(r.id) && !ids.has(r.id) ? r.id : 'r' + ids.size + Math.random().toString(36).slice(2, 8);
      ids.add(id); return { ...r, id };
    };
    for (const r of raw.words) {
      const w = r && cleanWord(fresh(r));
      if (w && !find(state, w.en)) state.words.push(w);
    }
    for (const r of Array.isArray(raw.notes) ? raw.notes : []) {
      const n = r && cleanNote(fresh(r)); if (n) state.notes.push(n);
    }
    if (Array.isArray(raw.known)) state.known = raw.known.filter(k => typeof k === 'string');
    for (const [d, h] of Object.entries(raw.history || {})) {
      if (/^\d+$/.test(d) && h) state.history[d] = { right: num(h.right), wrong: num(h.wrong), learned: num(h.learned) };
    }
    for (const r of Array.isArray(raw.exams) ? raw.exams : []) {
      const e = Exam.clean(r); if (e && !state.exams.some(x => x.id === e.id)) state.exams.push(e);
    }
    for (const r of Array.isArray(raw.lessons) ? raw.lessons : []) {
      const l = Lesson.clean(r); if (l && !state.lessons.some(x => x.id === l.id)) state.lessons.push(l);
    }
    fill(state);
    return state;
  }

  return { renew, GOAL, DROP, PER_DAY, ACTIVE_MAX, REVIEWS, dayOf, empty, norm, normEn, find, add, fill, isDue, answer,
    shuffle, session, cloze, kind, options, sameMeaning, distance, check, dayStreak, restore,
    usable, letters, sentence, scramble, exam, hardest, pairs, bare, LEVELS, cleanWord, cleanNote };
})();

// Cihazdaki veriyle hesaptaki veriyi birleştirir. Ağ işi yapmaz; testler: tests/sync.test.js
var Sync = (function () {
  // v: tanınan kayıt türleri artınca yükselir; eski kutu her şeyi baştan çeker, yeni türler atlanmış olmaz.
  const V = 10, blank = () => ({ v: V, cursor: '', meta: {}, dirty: {} });

  function clean(raw) {
    const b = blank();
    if (!raw || typeof raw !== 'object') return b;
    if (raw.v === V && typeof raw.cursor === 'string') b.cursor = raw.cursor;
    if (raw.meta) Object.assign(b.meta, raw.meta);
    if (raw.dirty) Object.assign(b.dirty, raw.dirty);
    return b;
  }

  function items(state) {
    const m = {};
    for (const w of state.words) m['word:' + w.id] = w;
    for (const n of state.notes) m['note:' + n.id] = n;
    for (const d in state.history) m['day:' + d] = state.history[d];
    for (const k of state.known) m['known:' + k] = {};
    for (const e of state.exams) m['exam:' + e.id] = e;
    for (const l of state.lessons) m['lesson:' + l.id] = l;
    return m;
  }
  function snapshot(state) {
    const m = items(state);
    for (const k in m) m[k] = JSON.stringify(m[k]);
    return m;
  }

  // Son görüntüyle karşılaştırıp değişenleri gönderilecekler arasına yazar.
  function track(box, before, state, now) {
    const after = snapshot(state);
    const mark = k => { box.meta[k] = Math.max(now, (box.meta[k] || 0) + 1); box.dirty[k] = 1; };
    for (const k in after) if (after[k] !== before[k]) mark(k);
    for (const k in before) if (!(k in after)) mark(k);
    return after;
  }

  function outgoing(box, state) {
    const m = items(state);
    return Object.keys(box.dirty).map(k => {
      const i = k.indexOf(':');
      return { kind: k.slice(0, i), id: k.slice(i + 1), data: m[k] || {}, updated: box.meta[k], deleted: !(k in m) };
    });
  }
  // Gönderim sürerken yeniden değişen kayıt bekleyenlerde kalır.
  function sent(box, rows) {
    for (const r of rows) { const k = r.kind + ':' + r.id; if (box.meta[k] === r.updated) delete box.dirty[k]; }
  }

  const FIELDS = ['right', 'wrong', 'learned'];
  function maxDay(a, b) {
    const o = {};
    for (const f of FIELDS) o[f] = Math.max((a && a[f]) || 0, (b && b[f]) || 0);
    return o;
  }
  const progress = w => (w.status === 'learned' ? 1e6 : 0) + (w.right + w.wrong) * 10 + w.streak;

  function put(list, item) {
    const i = list.findIndex(x => x.id === item.id);
    if (i < 0) list.push(item); else list[i] = item;
  }

  function merge(box, state, rows, now) {
    for (const r of rows) {
      const k = r.kind + ':' + r.id, mine = box.meta[k] || 0;
      if (r.synced_at > box.cursor) box.cursor = r.synced_at;
      if (r.kind === 'day') {
        if (!/^\d+$/.test(r.id)) continue;
        const day = maxDay(state.history[r.id], r.data);
        state.history[r.id] = day;
        if (FIELDS.some(f => day[f] !== r.data[f])) { box.dirty[k] = 1; box.meta[k] = Math.max(now, r.updated + 1, mine); }
        else { delete box.dirty[k]; box.meta[k] = Math.max(r.updated, mine); }
        continue;
      }
      if (r.updated < mine || (r.updated === mine && box.dirty[k])) continue;
      if (r.kind === 'word') {
        const w = r.deleted ? null : Engine.cleanWord({ ...r.data, id: r.id });
        if (r.deleted) state.words = state.words.filter(x => x.id !== r.id); else if (w) put(state.words, w); else continue;
      } else if (r.kind === 'note') {
        const n = r.deleted ? null : Engine.cleanNote({ ...r.data, id: r.id });
        if (r.deleted) state.notes = state.notes.filter(x => x.id !== r.id); else if (n) put(state.notes, n); else continue;
      } else if (r.kind === 'exam') {
        const e = r.deleted ? null : Exam.clean({ ...r.data, id: r.id });
        if (r.deleted) state.exams = state.exams.filter(x => x.id !== r.id); else if (e) put(state.exams, e); else continue;
      } else if (r.kind === 'lesson') {
        const l = r.deleted ? null : Lesson.clean({ ...r.data, id: r.id });
        if (r.deleted) state.lessons = state.lessons.filter(x => x.id !== r.id); else if (l) put(state.lessons, l); else continue;
      } else if (r.kind === 'known') {
        state.known = state.known.filter(x => x !== r.id);
        if (!r.deleted) state.known.push(r.id);
      } else continue;
      box.meta[k] = r.updated; delete box.dirty[k];
    }
    // Aynı kelime iki cihazda ayrı ayrı eklendiyse ilerlemesi çok olan kalır.
    const best = new Map(), drop = new Set();
    for (const w of state.words) {
      const key = Engine.normEn(w.en), o = best.get(key);
      if (!o) { best.set(key, w); continue; }
      const win = progress(w) > progress(o) || (progress(w) === progress(o) && w.id < o.id) ? w : o, lose = win === w ? o : w;
      best.set(key, win); drop.add(lose.id);
    }
    for (const id of drop) { const k = 'word:' + id; box.dirty[k] = 1; box.meta[k] = Math.max(now, (box.meta[k] || 0) + 1); }
    if (drop.size) state.words = state.words.filter(w => !drop.has(w.id));
  }

  // Girişten önce bu cihazda biriken veriyi hesaba katar.
  function join(state, guest) {
    for (const w of guest.words) {
      const o = Engine.find(state, w.en);
      if (!o) state.words.push(w); else if (progress(w) > progress(o)) Object.assign(o, w, { id: o.id });
    }
    for (const n of guest.notes) if (!state.notes.some(x => x.id === n.id)) state.notes.push(n);
    for (const k of guest.known) if (!state.known.includes(k)) state.known.push(k);
    for (const e of guest.exams) if (!state.exams.some(x => x.id === e.id)) state.exams.push(e);
    for (const l of guest.lessons) {
      const o = state.lessons.find(x => x.id === l.id);
      if (!o) state.lessons.push(l); else if (l.stage > o.stage || (l.id[0] === 'p' && l.done > o.done)) Object.assign(o, l);
    }
    for (const d in guest.history) state.history[d] = maxDay(state.history[d], guest.history[d]);
  }

  return { blank, clean, snapshot, track, outgoing, sent, merge, join };
})();

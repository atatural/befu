{
const KEY = 'yedi.v1', E = Engine;
const $ = s => document.querySelector(s);
const view = $('#view'), full = $('#full'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const today = () => E.dayOf(new Date());
const byId = id => state.words.find(w => w.id === id);

let state = load(), tab = 'home', addMode = 'scan', scanLevel = 'B1', listMode = 'active', query = '';
let quiz = null, lastScan = null, toastTimer = 0;

function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) { return E.empty(); }
  if (!raw) return E.empty();
  try { const s = E.restore(JSON.parse(raw)); if (s) return s; } catch (e) {}
  // Okunamayan veri silinmez, kenara alınır.
  try { localStorage.setItem(KEY + '.bozuk', raw); } catch (e) {}
  return E.empty();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { toast('Kaydedilemedi: tarayıcı depolamaya izin vermiyor'); }
}
function toast(text) {
  const t = $('#toast'); t.textContent = text; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* Ses */
const synth = window.speechSynthesis;
let voice = null;
function pickVoice() {
  const v = synth ? synth.getVoices().filter(x => /^en/i.test(x.lang)) : [];
  voice = v.find(x => /en.US/i.test(x.lang) && x.default) || v.find(x => /Samantha/.test(x.name)) || v.find(x => /en.US/i.test(x.lang)) || v[0] || null;
}
if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); }
function say(text) {
  if (!synth) return;
  if (!voice) pickVoice();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice ? voice.lang : 'en-US'; if (voice) u.voice = voice; u.rate = .9;
  synth.speak(u);
}

/* Parçalar */
const steps = (w, big) => `<div class="steps ${big ? 'big' : ''} ${w.status === 'learned' ? 'done' : ''}" role="img" aria-label="${w.streak}/${E.GOAL} adım">${
  Array.from({ length: E.GOAL }, (_, i) => `<i class="${i < w.streak ? 'on' : ''}"></i>`).join('')}</div>`;
const count = s => state.words.filter(w => w.status === s).length;
const missed = () => state.words.filter(w => w.missDay === today());

/* Ekranlar */
function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.toggleAttribute('aria-current', b.dataset.tab === tab));
  view.innerHTML = { home, add, list, stats }[tab]();
}

function home() {
  const due = state.words.filter(w => E.isDue(w, today())).length, miss = missed().length;
  const at = Array.from({ length: E.GOAL + 1 }, (_, i) =>
    i === E.GOAL ? count('learned') : state.words.filter(w => w.status === 'active' && w.streak === i).length);
  const none = !state.words.length;
  const title = none ? 'Yedi adımda bir kelime' : due ? `Bugün ${due} kelime seni bekliyor` : 'Bugünlük tamam';
  return `<header class="top home"><h1>${title}</h1>
    <p>${none ? 'Bilmediğin kelimeleri ekle. Doğru bildikçe merdiveni çıkar, yedinci adımda öğrenilmiş olur.'
      : due ? 'Doğru cevap bir adım çıkarır, yanlış cevap iki adım indirir.'
      : 'Kelimeler akılda kalsın diye adımlar günlere yayılıyor. Yarın devam.'}</p>
    <div class="stairs">${at.map((n, i) => `<div style="--h:${i}">${n ? `<b aria-label="${i}. adımda ${n} kelime">${n}</b>` : ''}${i}</div>`).join('')}</div></header>
  <div class="body">${none
    ? `<button class="btn" data-act="go-add" data-mode="scan">Hazır listeden seç</button><button class="btn quiet" data-act="go-add" data-mode="own">Kendi kelimemi yaz</button>`
    : `${due ? '<button class="btn" data-act="start">Teste başla</button>' : '<button class="btn" data-act="go-add" data-mode="scan">Yeni kelime ekle</button>'}
       ${miss ? `<button class="btn quiet" data-act="start-missed">Bugünkü yanlışlarım (${miss})</button>` : ''}
       ${!due ? '<button class="btn quiet" data-act="start-free">Serbest tekrar</button>' : ''}
       <p class="soft small">${count('active')} kelime çalışılıyor${count('queue') ? `, ${count('queue')} kelime sırada bekliyor` : ''}.</p>`}
  </div>`;
}

const scanNext = () => WORDS.find(w => w.level === scanLevel && !state.known.includes(w.en) && !E.find(state, w.en));
function add() {
  const seg = `<div class="seg">${[['scan', 'Hazır liste'], ['own', 'Elle yaz'], ['bulk', 'Toplu']].map(([k, t]) =>
    `<button data-act="add-mode" data-mode="${k}" aria-pressed="${addMode === k}">${t}</button>`).join('')}</div>`;
  let body;
  if (addMode === 'scan') {
    const w = scanNext(), all = WORDS.filter(x => x.level === scanLevel);
    const left = all.filter(x => !state.known.includes(x.en) && !E.find(state, x.en)).length;
    body = `<div class="seg" aria-label="Seviye">${['A2', 'B1', 'B2', 'C1'].map(l => `<button data-act="level" data-level="${l}" aria-pressed="${l === scanLevel}">${l}</button>`).join('')}</div>
      ${w ? `<div class="card"><div class="word">${esc(w.en)}</div><p>${esc(w.ex)}</p><button data-act="say" data-text="${esc(w.en)}">Dinle</button></div>
        <div class="pair"><button class="btn quiet" data-act="know">Biliyorum</button><button class="btn" data-act="dont-know">Bilmiyorum, ekle</button></div>
        <p class="soft small">Bu seviyede ${left} kelime kaldı.</p>`
      : '<p>Bu seviyedeki kelimelerin hepsine baktın. Başka bir seviye seç ya da kendi kelimelerini yaz.</p>'}
      ${lastScan ? '<button class="link" data-act="undo">Son seçimi geri al</button>' : ''}`;
  } else if (addMode === 'own') {
    body = `<form id="own"><label>İngilizce kelime<input id="en" name="en" lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" required maxlength="80"></label>
      <label>Türkçe anlamı<input id="tr" name="tr" autocomplete="off" required maxlength="120"></label>
      <label>Örnek cümle (istersen)<input id="ex" name="ex" lang="en" autocomplete="off" maxlength="240"></label>
      <button class="btn">Kelimeyi ekle</button></form>
      <p class="soft small">Kelime hazır listede varsa anlamı ve cümlesi kendiliğinden dolar.</p>`;
  } else {
    body = `<form id="bulk"><label>Her satıra bir kelime: kelime = anlam<textarea id="lines" name="lines" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="stubborn = inatçı&#10;to whisper = fısıldamak"></textarea></label>
      <button class="btn">Hepsini ekle</button></form>`;
  }
  return `<header class="top"><h1>Kelime ekle</h1></header><div class="body">${seg}${body}</div>`;
}

function rows() {
  const q = E.norm(query);
  const found = state.words.filter(w => w.status === listMode && (!q || E.norm(w.en).includes(q) || E.norm(w.tr).includes(q)));
  if (listMode === 'active') found.sort((a, b) => b.streak - a.streak);
  if (listMode === 'learned') found.sort((a, b) => b.learnedDay - a.learnedDay);
  if (!found.length) return `<p class="soft">${q ? 'Aramana uyan kelime yok.' : { active: 'Çalıştığın kelime yok. Ekle bölümünden başlayabilirsin.', queue: `Sırada bekleyen yok. ${E.ACTIVE_MAX} kelimeden fazlasını eklersen burada bekler.`, learned: 'Henüz yok. Yedinci adıma çıkan kelimeler buraya gelir.' }[listMode]}</p>`;
  return `<ul class="rows">${found.map(w => `<li><button data-act="edit" data-id="${w.id}"><span><strong>${esc(w.en)}</strong>${esc(w.tr)}</span>${listMode === 'queue' ? '' : steps(w)}</button></li>`).join('')}</ul>`;
}
function list() {
  return `<header class="top"><h1>Kelimelerim</h1></header><div class="body">
    <div class="seg">${[['active', 'Çalışıyorum'], ['queue', 'Sırada'], ['learned', 'Öğrendim']].map(([k, t]) =>
      `<button data-act="list-mode" data-mode="${k}" aria-pressed="${listMode === k}">${t} ${count(k)}</button>`).join('')}</div>
    <input id="search" type="search" placeholder="Kelime ara" aria-label="Kelime ara" value="${esc(query)}" autocomplete="off">
    <div id="rows">${rows()}</div></div>`;
}

function stats() {
  const t = today(), days = Array.from({ length: 14 }, (_, i) => t - 13 + i);
  const n = d => { const h = state.history[d]; return h ? h.right + h.wrong : 0; }, max = Math.max(1, ...days.map(n));
  const total = Object.values(state.history).reduce((a, h) => [a[0] + h.right, a[1] + h.right + h.wrong], [0, 0]);
  const hard = state.words.filter(w => w.wrong > 0 && w.status !== 'learned').sort((a, b) => b.wrong - a.wrong).slice(0, 5);
  return `<header class="top"><h1>İlerleme</h1><div class="nums" style="margin-top:20px">
      <div><b>${count('learned')}</b>öğrenilen</div><div><b>${E.dayStreak(state, t)}</b>gün üst üste</div><div><b>${total[1] ? '%' + Math.round(100 * total[0] / total[1]) : '–'}</b>doğru cevap</div></div></header>
    <div class="body"><h2 style="margin-top:4px">Son 14 günde cevapladığın sorular</h2>
    <div class="days">${days.map(d => `<div>${n(d) || ''}<i style="height:${n(d) / max * 70}%"></i>${new Date(d * 864e5).getUTCDate()}</div>`).join('')}</div>
    ${hard.length ? `<h2>En çok zorlayanlar</h2><ul class="rows">${hard.map(w => `<li><button data-act="edit" data-id="${w.id}"><span><strong>${esc(w.en)}</strong>${esc(w.tr)}</span><small>${w.wrong} yanlış</small></button></li>`).join('')}</ul>` : ''}
    <h2>Yedek</h2><p class="soft small">Kelimelerin yalnızca bu cihazda durur. Arada bir yedek almak iyi olur.</p>
    <div class="pair"><button class="btn quiet" data-act="export">Yedek al</button><button class="btn quiet" data-act="import">Yedekten yükle</button></div>
    <input id="file" type="file" accept=".json,application/json" hidden></div>`;
}

/* Test */
function begin(items) {
  if (!items.length) return;
  quiz = { items, at: 0, right: 0, wrong: 0, learned: [], q: null };
  full.hidden = false; document.body.style.overflow = 'hidden';
  show();
}
function close() {
  if (synth) synth.cancel();
  quiz = null; full.hidden = true; full.innerHTML = ''; document.body.style.overflow = '';
  render();
}
function frame(inner) {
  const p = Math.round(100 * quiz.at / quiz.items.length);
  full.innerHTML = `<div class="qwrap"><div class="bar"><button data-act="close">Kapat</button><div role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="İlerleme"><i style="width:${p}%"></i></div></div>${inner}</div>`;
  full.scrollTop = 0;
}
const card = (hint, word, extra = '') => `<div class="card"><p>${hint}</p>${word ? `<div class="word ${word.length > 18 ? 'long' : ''}">${esc(word)}</div>` : ''}${extra}</div>`;
const hear = w => `<button data-act="say" data-text="${esc(w.en)}">Dinle</button>`;

function show() {
  let item = quiz.items[quiz.at];
  while (item && !byId(item.id)) item = quiz.items[++quiz.at];
  if (!item) return finish();
  const w = byId(item.id);
  if (item.intro) {
    frame(`${card('Yeni kelime', w.en, `<p>${esc(w.tr)}</p>${hear(w)}`)}${w.ex ? `<p>${esc(w.ex)}</p>` : ''}<div class="end"><button class="btn" data-act="next">Anladım</button></div>`);
    return say(w.en);
  }
  const type = item.mute ? 'en-tr' : E.kind(w, !!voice);
  const q = quiz.q = { w, item, type, done: false, tried: false, answer: type === 'en-tr' || type === 'listen' ? w.tr : w.en };
  if (type === 'write') {
    const gap = E.cloze(w);
    frame(`${card('İngilizcesini yaz', w.tr, gap ? `<p>${esc(gap)}</p>` : `<p>${esc(w.en[0])} ile başlıyor</p>`)}
      <form id="typed"><input id="answer" aria-label="Cevabın" lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
      <p id="hint" role="status" hidden></p>
      <div id="act"><button class="btn">Kontrol et</button><button type="button" class="btn quiet" data-act="give-up">Bilmiyorum</button></div></form><div id="out"></div>`);
    return $('#answer').focus();
  }
  const pool = WORDS.concat(state.words), field = q.answer === w.tr ? 'tr' : 'en';
  q.opts = E.options(w, pool, field, Math.random);
  const top = { 'en-tr': () => card('Anlamı hangisi?', w.en, voice ? hear(w) : ''), 'tr-en': () => card('İngilizcesi hangisi?', w.tr),
    cloze: () => card('Boşluğa hangisi gelir?', E.cloze(w)), listen: () => card('Dinle, anlamını bul', '', hear(w)) }[type]();
  frame(`${top}<div class="opts">${q.opts.map((o, i) => `<button data-act="pick" data-i="${i}">${esc(o)}</button>`).join('')}</div>
    ${type === 'listen' ? '<button class="link" data-act="mute">Şu an dinleyemiyorum</button>' : ''}<div id="out"></div>`);
  if (type === 'listen') say(w.en);
}

function settle(ok) {
  const q = quiz.q; if (!q || q.done) return;
  q.done = true;
  const w = q.w, r = q.item.scored ? E.answer(state, w, ok, today()) : null;
  save();
  if (r) { ok ? quiz.right++ : quiz.wrong++; if (r.learned) quiz.learned.push(w.en); }
  if (!ok) quiz.items.push({ id: w.id });
  const note = !r ? 'Pekiştirme sorusu, adımını değiştirmez.'
    : r.learned ? 'Yedinci adım: bu kelimeyi öğrendin!'
    : r.review ? (ok ? 'Hâlâ aklında.' : `Tekrar çalışılacaklara döndü, ${r.to}. adımdan devam.`)
    : r.from === r.to ? 'Merdivenin başında, birazdan yine sorulacak.' : `${r.from}. adımdan ${r.to}. adıma ${ok ? 'çıktı' : 'indi'}.`;
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}" role="status"><strong>${ok ? 'Doğru' : 'Yanlış'}: ${esc(w.en)}</strong><p>${esc(w.tr)}</p>${w.ex ? `<p class="small">${esc(w.ex)}</p>` : ''}${steps(w, true)}<p class="small">${note}</p></div>
    <button class="btn" data-act="next">Devam</button>`;
  say(w.en);
  const b = $('#out .btn'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
}

function finish() {
  quiz.at = quiz.items.length;
  const n = quiz.right + quiz.wrong, more = state.words.some(w => E.isDue(w, today()));
  frame(`${card(n ? 'Test bitti' : 'Tekrar bitti', n ? `${quiz.right} / ${n} doğru` : 'Eline sağlık')}
    ${quiz.learned.length ? `<h2>Öğrendiklerin</h2><p>${quiz.learned.map(esc).join(', ')}</p>` : ''}
    <p>${more ? 'Bugün bu kelimeler için bir tur daha hakkın var. Biraz ara verip dönersen daha kalıcı olur.' : 'Bugünkü adımlar tamamlandı.'}</p>
    <div class="end"><button class="btn" data-act="close">Bitir</button></div>`);
}

function pick(i) {
  const q = quiz.q; if (q.done) return;
  const ok = q.opts[i] === q.answer;
  full.querySelectorAll('.opts button').forEach((b, k) => { b.disabled = true; if (q.opts[k] === q.answer) b.className = 'ok'; else if (k === i) b.className = 'bad'; });
  const m = full.querySelector('[data-act=mute]'); if (m) m.remove();
  settle(ok);
}
function submitTyped() {
  const q = quiz.q; if (q.done) return;
  const input = $('#answer'), hint = $('#hint');
  if (!input.value.trim()) return input.focus();
  const res = E.check(q.w, input.value, WORDS.concat(state.words));
  if (res === 'synonym' || (res === 'close' && !q.tried)) {
    if (res === 'close') q.tried = true;
    hint.hidden = false;
    hint.textContent = res === 'close' ? 'Az kaldı, bir harf hatası var. Bir kez daha dene.' : `Bu da aynı anlama geliyor ama aranan kelime "${q.w.en[0]}" ile başlıyor.`;
    return input.focus();
  }
  endTyped(res === 'right');
}
function endTyped(ok) { $('#answer').disabled = true; $('#act').remove(); $('#hint').hidden = true; settle(ok); }

/* Düzenleme */
function edit(w) {
  dlg.innerHTML = `<h2>${esc(w.en)}</h2><form id="edit" data-id="${w.id}">
    <label>İngilizce kelime<input id="e-en" name="en" lang="en" autocapitalize="none" autocorrect="off" required maxlength="80" value="${esc(w.en)}"></label>
    <label>Türkçe anlamı<input id="e-tr" name="tr" required maxlength="120" value="${esc(w.tr)}"></label>
    <label>Örnek cümle<input id="e-ex" name="ex" lang="en" maxlength="240" value="${esc(w.ex)}"></label>
    <p class="soft small">${w.right} doğru, ${w.wrong} yanlış</p>
    <div><button class="btn">Kaydet</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button>
    <button type="button" class="link" data-act="delete" data-id="${w.id}">Kelimeyi sil</button></div></form>`;
  dlg.showModal();
}

async function exportData() {
  const name = 'yedi-yedek.json', file = new File([JSON.stringify(state)], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function importData(file) {
  let s = null; try { s = E.restore(JSON.parse(await file.text())); } catch (e) {}
  if (!s) return toast('Bu dosya bir Yedi yedeği değil');
  dlg.innerHTML = `<h2>Yedek yüklensin mi?</h2><p>Yedekte ${s.words.length} kelime var. Bu cihazdaki ${state.words.length} kelimenin ve ilerlemenin yerine geçecek.</p><button class="btn" id="do-import">Yükle</button><button class="btn quiet" data-act="dlg-close">Vazgeç</button>`;
  $('#do-import').onclick = () => { state = s; lastScan = null; save(); dlg.close(); render(); toast('Yedek yüklendi'); };
  dlg.showModal();
}

/* Olaylar */
const acts = {
  tab: b => { tab = b.dataset.tab; render(); scrollTo(0, 0); },
  'go-add': b => { tab = 'add'; addMode = b.dataset.mode; render(); scrollTo(0, 0); },
  'add-mode': b => { addMode = b.dataset.mode; render(); },
  level: b => { scanLevel = b.dataset.level; render(); },
  'list-mode': b => { listMode = b.dataset.mode; render(); },
  say: b => say(b.dataset.text),
  know: () => { const w = scanNext(); if (!w) return; state.known.push(w.en); lastScan = { known: w.en }; save(); render(); },
  'dont-know': () => { const w = scanNext(); if (!w) return; const r = E.add(state, w, new Date()); lastScan = { id: r.word.id }; save(); render(); toast(`${w.en}: ${w.tr}`); },
  undo: () => {
    if (lastScan.known) state.known = state.known.filter(k => k !== lastScan.known);
    else state.words = state.words.filter(w => w.id !== lastScan.id);
    lastScan = null; save(); render();
  },
  start: () => begin(E.session(state, today(), Math.random)),
  'start-missed': () => begin(E.shuffle(missed(), Math.random).map(w => ({ id: w.id }))),
  'start-free': () => begin(E.shuffle(state.words.filter(w => w.status !== 'queue'), Math.random).slice(0, 15).map(w => ({ id: w.id }))),
  pick: b => pick(+b.dataset.i),
  mute: () => { quiz.items[quiz.at].mute = true; show(); },
  next: () => { quiz.at++; show(); },
  'give-up': () => { if (!quiz.q.done) endTyped(false); },
  close,
  edit: b => edit(byId(b.dataset.id)),
  'dlg-close': () => dlg.close(),
  delete: b => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Emin misin? Silmek için tekrar dokun'; return; }
    state.words = state.words.filter(w => w.id !== b.dataset.id); lastScan = null;
    E.fill(state); save(); dlg.close(); render(); toast('Kelime silindi');
  },
  export: exportData,
  import: () => $('#file').click()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](b); });

document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (f.id === 'typed') return submitTyped();
  if (f.id === 'own') {
    const base = WORDS.find(w => E.normEn(w.en) === E.normEn(d.en)) || {};
    const r = E.add(state, { ...d, pos: base.pos, level: base.level }, new Date());
    if (r.error) return toast(r.error === 'duplicate' ? 'Bu kelime zaten listende' : 'Kelimeyi ve anlamını yaz');
    save(); f.reset(); $('#en').focus(); toast(`${r.word.en} eklendi`);
  }
  if (f.id === 'bulk') {
    const bad = []; let n = 0, dup = 0;
    for (const line of d.lines.split('\n').map(s => s.trim()).filter(Boolean)) {
      const m = line.match(/^(.+?)\s*(?:=|\t|:|\s[-–]\s)\s*(.+)$/);
      const r = m ? E.add(state, { en: m[1], tr: m[2] }, new Date()) : { error: 'empty' };
      if (r.word) n++; else if (r.error === 'duplicate') dup++; else bad.push(line);
    }
    save(); $('#lines').value = bad.join('\n');
    toast([`${n} kelime eklendi`, dup && `${dup} tanesi zaten vardı`, bad.length && `${bad.length} satır anlaşılamadı`].filter(Boolean).join(', '));
  }
  if (f.id === 'edit') {
    const w = byId(f.dataset.id), same = E.find(state, d.en);
    if (!E.normEn(d.en) || !d.tr.trim()) return toast('Kelime ve anlam boş olamaz');
    if (same && same !== w) return toast('Bu kelime zaten listende');
    Object.assign(w, { en: d.en.trim(), tr: d.tr.trim(), ex: d.ex.trim() });
    save(); dlg.close(); render();
  }
});
document.addEventListener('input', e => { if (e.target.id === 'search') { query = e.target.value; $('#rows').innerHTML = rows(); } });
document.addEventListener('change', e => {
  if (e.target.id === 'en') {
    const w = WORDS.find(x => E.normEn(x.en) === E.normEn(e.target.value));
    if (w) { if (!$('#tr').value) $('#tr').value = w.tr; if (!$('#ex').value) $('#ex').value = w.ex; }
  }
  if (e.target.id === 'file' && e.target.files[0]) { importData(e.target.files[0]); e.target.value = ''; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && quiz) close(); });
// Uygulama arka plandan dönünce gün değişmiş olabilir.
document.addEventListener('visibilitychange', () => { if (!document.hidden && !quiz && !dlg.open && tab === 'home') render(); });

render();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}

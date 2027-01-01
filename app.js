{
// Kayıt adları eski addan kaldı; değişirse cihazdaki kelimeler bulunamaz.
const GUEST = 'yedi.v1', E = Engine;
const $ = s => document.querySelector(s);
const view = $('#view'), full = $('#full'), dlg = $('#dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const today = () => E.dayOf(new Date());
const icon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
// Befu'nun maskotu, merdiven çıkan dağ keçisi. Yüzü duruma göre değişir: selam, sevinc, dusun, destek.
const EYE = (x, y, dx = 0, dy = 0) => `<g class="goz"><ellipse cx="${x}" cy="${y}" rx="5.6" ry="7" fill="#2a1238"/><circle cx="${x + 1.8 + dx}" cy="${y - 2.6 + dy}" r="2.1" fill="#fff"/><circle cx="${x - 1.8 + dx}" cy="${y + 2.6 + dy}" r="1" fill="#fff"/></g>`;
const LINE = 'fill="none" stroke="#2a1238" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
const FACES = {
  selam: EYE(46, 61) + EYE(74, 61) + `<path d="M60 84v3M53 87.5q3.5 4 7 0 3.5 4 7 0" ${LINE}/>`,
  sevinc: `<path d="M40 63q6-9 12 0M68 63q6-9 12 0" ${LINE.replace('2.6', '3.4')}/><path d="M51.5 86.5h17c0 7-4 10.5-8.5 10.5s-8.5-3.5-8.5-10.5z" fill="#2a1238"/><path d="M55 94.5c2-3 8-3 10 0-1.300 1.700-3 2.5-5 2.5s-3.700-.8-5-2.5z" fill="#ff6f91"/>`,
  dusun: EYE(46, 61, 1, -1) + EYE(74, 61, 1, -1) + `<path d="M40 50.5q5-2 10 0M69 47q6-4 11 .5M56 89q5-2 9 .5" ${LINE}/>`,
  destek: EYE(46, 62) + EYE(74, 62) + `<path d="M39 52.5q5-4 10-4M81 52.5q-5-4-10-4M60 84v2.5M54 87q6 5 12 0" ${LINE}/>`
};
const HORN = '<path d="M55 42C55 25 45 11 27 8c-6-1-9 4-5 7.5C33 20 39 30 40 46z" fill="#ffcb1f"/><path d="M55 42C55 25 45 11 27 8c13 6 21 18 22 35z" fill="#eeb000"/><path d="M28 17.5l5-6M35 24l7-6M39 32.5l10-5" fill="none" stroke="#c98a00" stroke-width="2" stroke-linecap="round"/>';
const EAR = '<path d="M39 51C29 43 15 44 8 53c6 10 21 13 32 7z" fill="#f1dcc3"/><path d="M36 54c-7-4-15-4-21-.5 6 4.5 14 5.5 21 2.5z" fill="#f08ba6"/>';
const both = part => `${part}<g transform="matrix(-1 0 0 1 120 0)">${part}</g>`;
const goat = mood => `<svg class="goat" data-ruh="${mood}" viewBox="0 0 120 120" aria-hidden="true"><circle class="zemin" cx="60" cy="67" r="50" fill="#6b4687"/>
  <path d="M25 102.700a50 50 0 0 0 70 0C90 95 77 91 60 91s-30 4-35 11.700z" fill="#cf1b56"/>
  <g class="bas">${both(`<g class="kul">${EAR}</g>`)}${both(HORN)}
  <path d="M60 33c17 0 26 11 25 25-.7 10-5 15-6.5 25C77 94 70 101 60 101s-17-7-18.5-18C40 73 35.700 68 35 58c-1-14 8-25 25-25z" fill="#fff6ea"/>
  <path d="M52 99c1 9 4 13.5 9 17 4-4 7-9 7-17z" fill="#f1dcc3"/>
  <ellipse cx="60" cy="86" rx="16" ry="13.5" fill="#f8e3cb"/>
  <path d="M46 36c1 8 6 10 9 6 1 8 8 9 10 1 4 4 9 1 9-7-4-5-9-6-14-6s-10 1-14 6z" fill="#e6c7a1"/>
  <circle cx="41" cy="73" r="4.5" fill="#f9b3c0"/><circle cx="79" cy="73" r="4.5" fill="#f9b3c0"/>
  <path d="M54 77.5c2-1.700 10-1.700 12 0 1 2.5-3 6.5-6 6.5s-7-4-6-6.5z" fill="#2a1238"/>${FACES[mood]}</g></svg>`;
const byId = id => state.words.find(w => w.id === id);
// Görüntü alınmadan önce çağrılır: yenilenen metin "değişti" sayılıp başka cihazdaki ilerlemeyi ezmesin.
const renew = s => E.renew(s, WORDS, OLD_WORDS);

// Hesap açıkken veri o hesaba ait ayrı bir kutuda durur.
const store = () => Api.user() ? 'yedi.u.' + Api.user().id : GUEST;
let box = Sync.blank(), snap = {}, me = readMe(), syncState = '', syncing = null, syncTimer = 0, authMode = 'up', asGuest = false, entering = false, google = keep('befu.google-acik') === '1', noteQuery = '', openNote = null;
let state = load();
let tab = 'home', addMode = 'scan', scanLevel = keep('befu.seviye') || 'A1', scanPack = keep('befu.paket') || '', listMode = 'active', query = '';
let quiz = null, allPicks = false, toastTimer = 0;

function keep(key, value) { try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) {} return null; }
function setLevel(l) { scanLevel = l; keep('befu.seviye', l); setPack(''); }
function setPack(p) { scanPack = p; keep('befu.paket', p); }
function load() {
  let raw = null;
  box = Sync.blank(); snap = {};
  try { raw = localStorage.getItem(store()); } catch (e) { return E.empty(); }
  if (!raw) return E.empty();
  try {
    const d = JSON.parse(raw), s = E.restore(d);
    // Eksik takibinden önceki düzeltmeler görüntü alındıktan sonra sayılır ki hesaba da gitsin.
    if (s) { renew(s); box = Sync.clean(d.sync); snap = Sync.snapshot(s); Gap.seed(s); return s; }
  } catch (e) {}
  // Okunamayan veri silinmez, kenara alınır.
  try { localStorage.setItem(store() + '.bozuk', raw); } catch (e) {}
  return E.empty();
}
function readMe() { try { return JSON.parse(localStorage.getItem('yedi.profil')) || null; } catch (e) { return null; } }
function keepMe(p) { me = p; try { p ? localStorage.setItem('yedi.profil', JSON.stringify(p)) : localStorage.removeItem('yedi.profil'); } catch (e) {} }
function save() {
  if (Api.user()) { snap = Sync.track(box, snap, state, Date.now()); syncSoon(); }
  write();
}
function write() {
  try { localStorage.setItem(store(), JSON.stringify(Api.user() ? { ...state, sync: box } : state)); }
  catch (e) { toast('Kaydedilemedi: tarayıcı depolamaya izin vermiyor'); }
}
function toast(text, up) {
  const t = $('#toast'); t.textContent = text; t.classList.toggle('up', !!up); t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* Ses */
const synth = window.speechSynthesis;
let voice = null;
function pickVoice() {
  const v = voices(); voice = v.find(x => x.voiceURI === keep('befu.ses')) || v[0] || null;
}
// En doğal ses başa gelir. Şaka sesleri ve eski robotik sesler ancak başka ses yoksa kullanılır.
const ROBOT = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|eSpeak/i;
function voices() {
  const rank = x => { const n = x.name + ' ' + x.voiceURI; return (/premium/i.test(n) ? 50 : /enhanced|natural|neural/i.test(n) ? 40 : 0) + (/en.US/i.test(x.lang) ? 10 : /en.GB/i.test(x.lang) ? 5 : 0) + (x.default ? 4 : 0) + (/Samantha/.test(n) ? 3 : 0) - (ROBOT.test(x.name) ? 100 : 0); };
  return (synth ? synth.getVoices() : []).filter(x => /^en/i.test(x.lang)).map((x, i) => [rank(x), i, x]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
}
if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice); }
// Yapay zekânın sesi: seçilmediyse cihazdaki en iyi erkek ses, yoksa eldeki ses kalınlaştırılır.
const MALE = /\b(Aaron|Alex|Andrew|Arthur|Brandon|Brian|Christopher|Connor|Daniel|David|Davis|Eric|Evan|George|Gordon|Guy|James|Jamie|Jason|Lee|Liam|Luke|Mark|Mitchell|Nathan|Oliver|Prabhat|Rishi|Roger|Ryan|Steffan|Thomas|Tom|Tony|William)\b|(^|[^e])male/i;
const isMale = x => MALE.test(x.name + ' ' + x.voiceURI), mates = () => { const v = voices().filter(x => !ROBOT.test(x.name)); return [...v.filter(isMale), ...v.filter(x => !isMale(x))]; };
function mate() { const v = mates(), x = v.find(y => y.voiceURI === keep('befu.yzses')); return x || (v[0] && isMale(v[0]) ? v[0] : null); }
const sayAi = (text, rate, o = {}) => { const m = mate(); say(text, rate, m ? { ...o, as: m } : { ...o, pitch: .7 }); };
function say(text, rate, { pitch = 1, more, end, as } = {}) {
  if (!synth) return;
  if (!voice) pickVoice();
  if (!more) synth.cancel();
  const ready = READY.get(E.normEn(text));
  const u = new SpeechSynthesisUtterance(ready && ready.say || text);
  const v = as || voice; u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = rate || .9; u.pitch = pitch; if (end) u.onend = end;
  synth.speak(u);
}

/* Parçalar */
const steps = (w, big) => `<div class="steps ${big ? 'big' : ''} ${w.status === 'learned' ? 'done' : ''}" role="img" aria-label="${w.streak}/${E.GOAL} adım">${
  Array.from({ length: E.GOAL }, (_, i) => `<i class="${i < w.streak ? 'on' : ''}"></i>`).join('')}</div>`;
const count = s => state.words.filter(w => w.status === s).length;
const missed = () => state.words.filter(w => w.missDay === today());

/* Ekranlar */
// Bölüm başlıklarının çizimleri
const ART = {
  yol: '<path d="M8 92 52 26l22 30 16-22 42 58z" fill="#ffffff2e"/><path d="M52 26 38 47l9 5 7-6 8 5 5-4z" fill="#fff"/><path d="M90 34 79 49l8 4 6-4 7 3z" fill="#fff"/><path d="M62 92c-6-12 22-14 12-25-6-7 4-10 2-16" fill="none" stroke="#ffcb1f" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/><g class="d"><path d="M53 27V4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M54 4h22l-6 7 6 7H54z" fill="#ffcb1f"/></g><circle class="e" cx="116" cy="16" r="9" fill="#ffcb1f"/>',
  harf: [['a', 10, 30, -10, '#ffcb1f', 'A'], ['b', 50, 8, 6, '#fff', 'b'], ['c', 88, 36, 12, '#8fd8ff', 'C']].map(([c, x, y, r, f, t]) => `<g class="${c}"><g transform="rotate(${r} ${x + 19} ${y + 19})"><rect x="${x}" y="${y + 4}" width="38" height="40" rx="11" fill="#00000030"/><rect x="${x}" y="${y}" width="38" height="40" rx="11" fill="${f}"/><text x="${x + 19}" y="${y + 29}" text-anchor="middle" font-size="25" font-weight="800" fill="#24112f">${t}</text></g></g>`).join(''),
  balon: '<g class="a"><path d="M14 12h62a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H42L26 70V56H14A10 10 0 0 1 4 46V22a10 10 0 0 1 10-10z" fill="#fff"/><g fill="#ee7d22"><circle cx="28" cy="34" r="5"/><circle cx="45" cy="34" r="5"/><circle cx="62" cy="34" r="5"/></g></g><g class="b"><path d="M84 44h38a10 10 0 0 1 10 10v16a10 10 0 0 1-10 10h-4v12l-14-12H84a10 10 0 0 1-10-10V54a10 10 0 0 1 10-10z" fill="#ffcb1f"/><path d="M88 58h30M88 67h20" stroke="#24112f" stroke-width="4" stroke-linecap="round"/></g>',
  hedef: '<g class="e"><circle cx="70" cy="50" r="38" fill="#fff"/><circle cx="70" cy="50" r="28" fill="#ff5a7d"/><circle cx="70" cy="50" r="18" fill="#fff"/><circle cx="70" cy="50" r="9" fill="#ff5a7d"/></g><g class="a"><path d="M70 50 112 14" stroke="#ffcb1f" stroke-width="5" stroke-linecap="round"/><path d="m108 17 2-13 14-4-3 11 11 3-12 8z" fill="#ffcb1f"/></g><path class="b" d="m16 20 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffcb1f"/>',
  kupa: '<g class="a"><path d="M50 20H34c0 18 8 25 20 26M90 20h16c0 18-8 25-20 26" fill="none" stroke="#eeb000" stroke-width="6"/><path d="M46 10h48v22c0 18-10 28-24 28S46 50 46 32z" fill="#ffcb1f"/><path d="M54 14h8v20c0 8 2 13 5 18-9-3-13-11-13-20z" fill="#ffe89a"/><path d="M66 58h8v14h-8z" fill="#eeb000"/><rect x="50" y="71" width="40" height="14" rx="5" fill="#fff"/></g><path class="b" d="m18 44 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"/><path class="c" d="m120 46 2.500 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z" fill="#ffcb1f"/>'
};
for (const k in ART) ART[k] = `<svg class="cizim" viewBox="0 0 140 96" aria-hidden="true">${ART[k]}</svg>`;
const SECTION = { add: 'list', words: 'list', notes: 'profile' };
function render() {
  const g = gate(); $('#tabs').hidden = !!g; if (g) delete document.body.dataset.tab; else document.body.dataset.tab = tab; document.body.dataset.kapak = Profil.get(state).cover;
  if (g) { view.innerHTML = g; return badge(); }
  document.querySelectorAll('#tabs button').forEach(b => b.toggleAttribute('aria-current', b.dataset.tab === (SECTION[tab] || tab)));
  view.innerHTML = { home, lessons, work, tests, add, words, list, notes, profile }[tab]();
  const top = view.querySelector('.top:not(.ev,.home)'); if (top) top.insertAdjacentHTML('beforeend', ART[{ lessons: 'yol', work: 'balon', tests: 'hedef', profile: 'kupa', notes: 'kupa' }[tab] || 'harf']);
  badge();
}

function home() {
  const due = state.words.filter(w => E.isDue(w, today())).length, miss = missed().length;
  const at = Array.from({ length: E.GOAL + 1 }, (_, i) =>
    i === E.GOAL ? count('learned') : state.words.filter(w => w.status === 'active' && w.streak === i).length);
  const none = !state.words.length, ask = none && !state.exams.length && !begun() && !readLesson() && !keep('befu.sinav-sonra'), half = readRun(),
    going = none && !ask && (readLesson() || begun() || state.exams.length > 0);
  const plan = none && !going ? [] : dayPlan(due), left = plan.filter(p => !p.done), did = plan.length - left.length, over = plan.length > 0 && !left.length;
  const title = ask ? 'Nereden başlayalım?' : none && !going ? 'Yedi adımda bir kelime' : over ? 'Bugünlük tamam' : did ? `${did} bitti, ${left.length} kaldı` : 'Bugünkü planın hazır';
  const stairs = `<div class="stairs">${goat(over ? 'sevinc' : 'selam')}${at.map((n, i) => `<div style="--h:${i}">${n ? `<b aria-label="${i}. adımda ${n} kelime">${n}</b>` : ''}${i}</div>`).join('')}</div>`;
  const head = plan.length ? `<header class="top ev"><div class="selam"><h1>${hello()}</h1><button data-act="tab" data-tab="profile" aria-label="Profil">${avatar()}</button></div>${weekStrip()}
    <section class="ana"><div><h2>${title}</h2><p>${over ? 'Planının tamamını yaptın. Yarın yeni plan hazır olur.' : `${['', 'Bir', 'İki', 'Üç', 'Dört', 'Beş'][plan.length]} kısa çalışma. Bölerek de yapabilirsin.`}</p>${planGo(plan)}</div>${SCENE}<button class="keci" data-act="keci" aria-label="Maskottan İngilizce bir söz dinle">${goat(over ? 'sevinc' : 'selam')}</button></section></header>` : '';
  return `${head || `<header class="top home"><h1>${title}</h1>
    <p>${ask ? 'Biraz biliyorsan seviyeni bul, hiç bilmiyorsan ilk derse geç.' : 'Bilmediğin kelimeleri ekle. Doğru bildikçe merdiveni çıkar, yedinci adımda öğrenilmiş olur.'}</p>
    ${stairs}</header>`}
  <div class="body">${plan.length ? areas('Nereden devam edelim?') : ''}${none && (ask || !going) && courseList(1).length ? courseBox() : ''}${ask
    ? `<div class="cols eq"><div>${area('hot', 'grafik', 'Biraz biliyorum', 'Seviyeni bulalım, birini seç', items([askChat() && ['seviye', 'sohbet', 'hot', 'Sohbet ederek', 'Jack ile konuş, 5 dakika'], ['talk', 'mikrofon', 'mor', 'Cümle söyleyerek', 'Türkçesini gör, İngilizcesini söyle, 3-5 dakika'], ['level-full', 'test', 'mavi', half ? 'Sınava devam et' : 'Şıklı sınavla', half ? 'Yarım kaldı' : 'Konuşmadan, 15-20 dakika']]))}</div>
      <div>${area('ok', 'unite', 'Sıfırdan başlıyorum', 'İlk ders selamlaşma ve kendini tanıtma', `<button class="btn" data-act="ders" data-id="${LESSONS[0].id}">İlk derse başla</button>`)}<button class="link" data-act="level-later">Bunu sonra seçeceğim</button></div></div>`
    : none && !going
    ? `<button class="btn" data-act="go-add" data-mode="scan">Hazır listeden kelime seç</button><button class="btn quiet" data-act="go-add" data-mode="own">Kendi kelimemi yaz</button>`
    : `<div class="cols"><div>${planBox(plan)}${courseBox()}</div>
       <div>${area('', 'alev', 'Durumun', 'Bugün ve şimdiye kadar', `<div class="nums mine"><div><b>${E.dayStreak(state, today())}</b>gün üst üste</div><div><b>${count('learned')}</b>öğrenilen</div><div><b>${answered()}</b>soru bugün</div></div>${goalBar()}`)}${waits(half)}<div id="panel">${panel()}</div></div></div>`}${plan.length ? '' : areas(ask ? 'Ya da önce etrafa bak' : "Befu'da neler var?")}
  </div>`;
}

// Profilde seçilen günlük hedef
function goalBar() { const g = Profil.get(state).goal, n = answered(); return g ? `<div class="gunhedef"><div role="progressbar" aria-label="Günlük hedef" aria-valuemin="0" aria-valuemax="${g}" aria-valuenow="${Math.min(n, g)}"><i style="width:${Math.min(100, 100 * n / g)}%"></i></div><p>${n >= g ? `Günlük hedefin tamam: ${g} soru` : `Günlük hedefin: ${n} / ${g} soru`}</p></div>` : ''; }
// Her bölümün tek bir işi ve rengi var. Kartlar ana ekranda nerede ne olduğunu gösterir, aynı renk bölümün başlığında da durur.
function areas(title) {
  const next = Lesson.next(state, grammarLevel()), due = state.words.filter(w => E.isDue(w, today())).length, n = signedIn() ? waiting() + unreadTotal() : 0;
  return `<h2>${title}</h2><div class="alanlar">${[['lessons', 'unite', 'Dersler', 'Kuralları sırayla öğren', next ? `Sırada ${lessonNo(next)}. ders` : 'Hepsi tamam'], ['list', 'calis', 'Kelimeler', 'Kelime ekle ve ezberle', due ? `${due} kelime bekliyor` : `${count('learned')} öğrenildi`],
    ['work', 'sohbet', 'Pratik', 'Konuş, dinle, oku, yaz', chatLive() ? 'Jack ile konuş' : 'Günün konuşması'], ['tests', 'test', 'Testler', 'Seviyeni ve bildiğini ölç', state.exams.length ? `Seviyen ${myLevel()}` : 'Seviyeni bul'],
    ['profile', 'profile', 'Profil', 'Gelişimin, notların, arkadaşların', n ? `${n} yeni` : '']].map(([t, i, name, about, now]) => `<button class="alan-${t}" data-act="tab" data-tab="${t}"><i>${icon(i)}</i><span><strong>${name}</strong>${about}</span>${now ? `<small>${now}</small>` : ''}</button>`).join('')}</div>`;
}
// Birbirinden ayrı duran kutu: adı, ne işe yaradığı ve içindekiler
const area = (tone, sign, title, about, inner) => `<section class="alan"><header><i class="tile ${tone}">${icon(sign)}</i><div><h2>${title}</h2>${about ? `<p>${about}</p>` : ''}</div></header>${inner}</section>`;
function waits(half) {
  const list = [Week.fresh(state, today()) && keep(store() + '.hafta') !== String(Week.start(today())) && ['haftam', 'grafik', 'ok', 'Geçen haftanın özeti', `${Week.past(state, today()).days.length} gün çalıştın`],
    echoCan() && Echo.due(state, today()).length && ['kulak', 'ses', 'mavi', 'Kulak çalışması', `Jack'in ${Echo.due(state, today()).length} sözünü yeniden dinle`],
    (half || examDue()) && ['level', 'grafik', 'mor', half ? 'Sınava devam et' : state.exams.length ? 'Seviyeni yeniden ölç' : 'Seviyeni ölç', half ? 'Yarım kaldı' : state.exams.length ? 'Son testinin üzerinden epey geçti' : 'Dersler ve sohbet seviyene göre açılsın']].filter(Boolean);
  return list.length ? area('sun', 'hedef', 'Seni bekleyenler', '', items(list)) : '';
}
// Pratik: konuşma, dinleme ve okuma, yazma, iş İngilizcesi ve hataların her biri kendi kutusunda
function work() {
  const open = Gap.open(state, today()).length, f = faultCount(), s = Telaffuz.next(state), ear = echoCan() ? Echo.due(state, today()).length : 0, level = nowLevel(), units = [...UNITS.filter(u => u.level === level), ...UNITS];
  const fresh = k => units.map(u => extras(u)[k]).find(x => !Lesson.record(state, x.id)), unit = (k, tone) => { const x = fresh(k); return x && [x.act, x.sign, tone, esc(x.name), x.about, { id: x.id }]; };
  return `<header class="top"><h1>Pratik</h1><p>Öğrendiğini kullan: konuş, dinle, oku, yaz.</p></header><div class="body"><div class="cols eq"><div>
    ${area('hot', 'mikrofon', 'Konuş', 'Sesli söyle, anında karşılığını gör', `${chatLive() ? '<button class="btn" data-act="yz">Jack ile konuş</button>' : ''}${items([['gunluk', 'mikrofon', 'mor', 'Günün konuşması', `${Drill.SIZE} cümleyi İngilizce söyle, 3 dakika`], ['telaffuz', 'ses', 'hot', 'Telaffuz', s ? `Sıradaki ses: ${s.title}` : 'Karışan sesler'], unit(2, 'ok')])}`)}
    ${area('ok', 'kalem', 'Yaz', 'Kısa metin yaz, hatalarını gör', items([['yazma', 'kalem', 'ok', 'Yazma görevleri', 'Seviyene uygun bir konu seç']]))}</div><div>
    ${area('mavi', 'ses', 'Dinle ve oku', 'Seviyene göre kısa parçalar', items([unit(1, 'mavi'), unit(0, 'sun'), ear && ['kulak', 'ses', 'mor', 'Kulak çalışması', `Jack'in anlamadığın ${ear} sözü`]]))}
    ${area('sun', 'uyari', 'Hatalarını düzelt', 'Yaptığın hatalardan sana özel çalışma', items([(chatLive() || open) && ['eksikler', 'hedef', 'sun', 'Eksiklerim', open ? `${open} konu açık` : 'Hangi konuda takıldığını gör'], ['hatalar', 'uyari', 'mavi', 'Hatalarım', f ? `${f} cümle bekliyor` : 'Bekleyen cümle yok']]))}
    ${area('mor', 'canta', 'İş İngilizcesi', 'Toplantı, telefon, e-posta', items([['is', 'canta', 'mor', 'Konuları gör', 'Hazır kalıplar, konuşmalar ve e-postalar']]))}</div></div></div>`;
}

// Ana ekranın üstü: selam, haftanın günleri ve sarı kartın manzarası
const hello = () => { const n = me && (me.display_name || me.username); return n ? `Merhaba, ${esc(n[0].toLocaleUpperCase('tr') + n.split(' ')[0].slice(1))}` : 'Merhaba'; };
// Maskota dokununca günlük bir söz söyler
const CHEERS = [["You've got this!", 'Yaparsın!'], ['Keep it up!', 'Böyle devam!'], ['So far, so good.', 'Şimdilik her şey yolunda.'], ['Take your time.', 'Acele etme.'], ['Piece of cake!', 'Çocuk oyuncağı!'], ["Let's get started.", 'Hadi başlayalım.'], ['Better late than never.', 'Geç olsun güç olmasın.'], ['No pain, no gain.', 'Emek olmadan yemek olmaz.'], ["Don't give up!", 'Vazgeçme!'], ['Practice makes perfect.', 'Çalışan başarır.']];
let cheerAt = today() % CHEERS.length;
function cheer(b) {
  const [en, tr] = CHEERS[cheerAt++ % CHEERS.length], old = view.querySelector('.balon'); if (old) old.remove();
  b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); b.insertAdjacentHTML('afterend', `<div class="balon" role="status"><strong lang="en">${esc(en)}</strong>${esc(tr)}</div>`); say(en, .9);
}
function weekStrip() {
  const from = Week.start(today()), names = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], long = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  return `<ol class="gunler">${names.map((n, i) => { const d = from + i, h = state.history[d], on = !!h && h.right + h.wrong > 0, now = d === today(); return `<li class="${on ? 'on' : ''}${now ? ' now' : ''}"${now ? ' aria-current="date"' : ''}><span aria-hidden="true">${n}</span><b aria-label="${long[i]}${on ? ', çalıştın' : ''}">${on && !now ? icon('tamam') : new Date(d * 864e5).getUTCDate()}</b></li>`; }).join('')}</ol>`;
}
const SCENE = `<svg class="manzara" viewBox="0 0 400 130" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><g class="gunes"><circle cx="322" cy="54" r="36" fill="#ffb23e80"/><circle cx="322" cy="54" r="26" fill="#ff9d2e"/></g><g class="kuslar" fill="none" stroke="#8a5a00" stroke-width="2" stroke-linecap="round"><path d="M0 34q5-6 9 0 5-6 9 0M24 24q4-5 7 0 4-5 7 0"/></g><g class="bulut" fill="#fff3c4"><rect x="214" y="30" width="52" height="12" rx="6"/><rect x="228" y="21" width="26" height="14" rx="7"/></g><g class="bulut" fill="#fff3c4"><rect x="350" y="26" width="42" height="11" rx="5.5"/></g><path d="M0 100q70-40 150-14t140-12 110 8v60H0z" fill="#8cc68a"/><g fill="#23684a"><path class="agac" d="M286 104l11-38 11 38z"/><path class="agac" d="M306 106l9-29 9 29z"/><path class="agac" d="M30 108l10-34 10 34z"/><path class="agac" d="M368 100l10-34 10 34z"/></g><path d="M0 116q90-30 190-8t210-16v46H0z" fill="#3f9468"/><g fill="#ffe27a"><circle cx="60" cy="116" r="2.500"/><circle cx="250" cy="116" r="2.500"/><circle cx="346" cy="112" r="2.500"/></g></svg>`;

// Puan kaydı ders sayılmaz.
const begun = () => state.lessons.some(l => !'pmhewcjb'.includes(l.id[0]));
const points = x => String(x).replace('.', ',');
// Çalışma bitince puanı bir kez işler ve sonucu yazar.
function bump(id, result) {
  if (quiz.bump === undefined) { const b = Form.add(state, id, result, today()); save(); quiz.bump = `<p class="small">${Form.SKILLS.find(s => s[0] === id)[1]} puanın: <b>${points(b.score)}</b>${b.old === null ? '' : b.score > b.old ? `, ${points(b.old)} iken yükseldi` : b.score < b.old ? `, ${points(b.old)} iken düştü` : ''}</p>`; }
  return quiz.bump;
}
// Bugünkü plan: her satır tek dokunuşla başlar, bitince işaretlenir. Yapay zekâyla konuşulan gün yalnızca bu cihazda durur.
const dayPlan = due => Form.plan(state, today(), { due, answered: answered(), talked: keep(store() + '.sohbet') === String(today()), gap: Gap.open(state, today()).length > 0, worked: Gap.worked(state, today()) }).map(p => ({ ...p, ...planFor(p, due) })).filter(p => p.act);
function planFor({ id, done }, due) {
  if (id === 'gap') { const g = Gap.open(state, today())[0]; if (!g) return { act: 'eksikler', name: 'Eksiklerim', about: '' }; const s = Gap.next(state, g.key, grammarLevel()); return s === Gap.TALK ? { act: 'eksik-adim', arg: g.key, name: Gap.name(g.key), about: `Sana özel: ${STEP[s][0].toLocaleLowerCase('tr')}` } : { act: 'hata-ders', arg: g.key, name: Gap.name(g.key), about: 'Kendi hatandan kısa ders' }; }
  if (id === 'pv') return due ? { act: 'start', name: done ? 'Kelimelerde bir tur daha' : 'Kelimelerini çöz', about: `${due} kelimenin sırası geldi` } : { act: 'exam-open', name: 'Kelimelerini çöz', about: 'Sırası gelen kelime kalmadı' };
  if (id === 'pg') {
    const half = readLesson(), d = Lesson.due(state, today())[0], n = Lesson.next(state, grammarLevel());
    return half ? { act: 'ders-resume', name: runName(half), about: 'Yarım kaldı, devam et' } : d ? { act: 'ders-review', arg: d.id, name: Lesson.get(d.id).title, about: 'Ders tekrarı, 5 soru' }
      : n ? { act: 'ders', arg: n.id, name: `${lessonNo(n)}. ders: ${n.title}`, about: '8-10 dakika' } : { act: 'yazma', name: 'Yazma', about: 'Kısa metin yaz, hatalarını gör' };
  }
  if (id === 'ps') return chatLive() && today() % 2 ? { act: 'yz', name: 'Yapay zekâ ile konuş', about: 'Bir konu seç, 5 dakika' } : { act: 'gunluk', name: 'Günün konuşması', about: `${Drill.SIZE} cümle, ${canTalk ? 'sesli' : 'yazarak'}, 3 dakika` };
  const act = id === 'pr' ? 'oku' : 'dinle', level = grammarLevel() || 'A1', list = UNITS.filter(u => u.level === level).map(u => extras(u).find(x => x.act === act)), open = extraNext();
  const x = open && open.act === act ? open : list.find(x => !Lesson.record(state, x.id)) || list[today() % list.length];
  return { act, arg: x.id, name: x.name, about: x.about };
}
const planAt = p => `data-act="${p.act}" data-id="${esc(p.arg || '')}"`;
const PLAN_ICON = { pv: ['calis', 'sun'], gap: ['hedef', 'hot'], pg: ['unite', 'mor'], pr: ['notes', 'mavi'], pl: ['ses', 'mavi'], ps: ['mikrofon', 'ok'] };
// Başlıktaki bölmeli ilerleme ve sıradaki işin düğmesi
function planGo(plan) {
  const next = plan.find(p => !p.done), did = plan.filter(p => p.done).length;
  return `<div class="bolme" role="img" aria-label="${plan.length} çalışmadan ${did} tanesi bitti">${plan.map((p, i) => `<i${i < did ? ' class="on"' : ''}></i>`).join('')}</div>${next ? `<button class="btn" ${planAt(next)}>${did ? 'Devam et' : 'Başla'}: ${esc(next.name)}</button>` : ''}`;
}
function planBox(plan) {
  const next = plan.find(p => !p.done), at = planAt;
  return area('hot', 'tamam', 'Bugünkü planın', 'Sırayla yap ya da istediğinden başla', `<ol class="rows ders plan">${plan.map((p, i) => `<li><button ${at(p)}><i class="tile ${PLAN_ICON[p.id][1]}">${icon(PLAN_ICON[p.id][0])}</i><span><strong>${p.done ? `${p.id === 'gap' ? 'Eksiklerin' : Form.SKILLS.find(s => s[0] === p.id)[1]}, bugün tamam` : esc(p.name)}</strong>${p.done ? `İstersen: ${esc(p.name)}` : esc(p.about)}</span><b class="tik${p.done ? ' on' : p === next ? ' now' : ''}" aria-hidden="true">${p.done ? icon('tamam') : i + 1}</b></button></li>`).join('')}</ol>`);
}
// Liste satırı: renkli ikon, ad, kısa açıklama. o.id: açılacak şey, o.end: sağdaki kısa bilgi
const item = ([act, sign, tone, name, about, o = {}]) => `<li><button data-act="${act}"${o.id ? ` data-id="${esc(o.id)}"` : ''}><i class="tile ${tone}">${icon(sign)}</i><span><strong>${name}</strong>${about}</span>${o.end ? `<small>${o.end}</small>` : ''}${icon('ileri')}</button></li>`;
const items = list => `<ul class="rows go">${list.filter(Boolean).map(item).join('')}</ul>`;
function scoreCard() {
  if (!Form.SKILLS.some(([id]) => Lesson.record(state, id))) return '';
  return `<h2>Puanların</h2><ul class="points">${Form.SKILLS.map(([id, name]) => { const s = Form.now(state, id, today()); return `<li><b>${s === null ? '–' : points(s)}</b>${name}</li>`; }).join('')}</ul>
    <p class="soft small">10 üzerinden. Bir beceriyi iki günden uzun bırakırsan her gün yarım puan düşer.</p>`;
}
const answered = () => { const h = state.history[today()]; return h ? h.right + h.wrong : 0; };
function lastNote() {
  const n = state.notes.slice().sort((a, b) => b.at - a.at)[0];
  return n ? `<h2>Son notun</h2><ul class="rows"><li><button data-act="note-open" data-id="${n.id}"><span><strong>${esc(n.title || 'Başlıksız')}</strong><em>${esc(n.text.slice(0, 90))}</em></span><small>${when(n.at)}</small></button></li></ul>` : '';
}
// Bugün ekranında yalnızca arkadaşlardan bekleyen bir şey varsa görünür. Arkadaşların listesi Profil'dedir.
function panel() {
  if (!signedIn() || !circle) return '';
  const asks = circle.filter(p => p.state === 'in').length, news = [asks && `${asks} arkadaşlık isteği`, inbox.length && `${inbox.length} kelime listesi`, myTurn().length && `${myTurn().length} düello`, duels.some(d => d.fresh) && 'düello sonucu'].filter(Boolean).join(', ');
  return news ? `<button class="btn quiet" data-act="go-friends">${news} seni bekliyor</button>` : '';
}

// Hazır listede yapılan seçimler, en yenisi üstte. Sıra bu cihazda tutulur; kaydı olmayan eski seçimler sona eklenir.
const PICKS_SHOWN = 10, READY = new Map(WORDS.map(w => [E.normEn(w.en), w])), putAside = new Map();
// Kısaltmanın açılımı: btw → by the way
const fullOf = w => (READY.get(E.normEn(w.en)) || {}).full || '';
const fullTail = w => fullOf(w) ? ` (${fullOf(w)})` : '';
const fullLine = w => fullOf(w) ? `<p class="small">Açılımı: <span lang="en">${esc(fullOf(w))}</span></p>` : '';
const picksKey = () => store() + '.secim';
function pickLog() { try { const l = JSON.parse(keep(picksKey())); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
function logPick(en) { keep(picksKey(), JSON.stringify([en, ...pickLog().filter(x => x !== en)].slice(0, WORDS.length))); }
function picks() {
  const seen = new Set(), out = [];
  for (const en of [...pickLog(), ...state.words.map(w => w.en).reverse(), ...[...state.known].reverse()]) {
    const key = E.normEn(en), base = READY.get(key);
    if (!base || seen.has(key)) continue;
    seen.add(key);
    const w = E.find(state, en);
    if (w ? w.status !== 'learned' : state.known.includes(base.en)) out.push({ en: base.en, tr: w ? w.tr : base.tr, known: !w });
  }
  return out;
}
function pickRows() {
  const all = picks();
  if (!all.length) return '';
  const choice = (p, known, name, text) => `<button data-act="pick-set" data-en="${esc(p.en)}" data-known="${known ? 1 : ''}" aria-pressed="${p.known === known}" aria-label="${esc(p.en)}: ${text}" title="${text}">${icon(name)}</button>`;
  return `<h2>Son seçtiklerin</h2><p class="soft small">Fikrin değişirse ${icon('tamam')} biliyorum, ${icon('calis')} bilmiyorum.</p>
    <ul class="picks">${(allPicks ? all : all.slice(0, PICKS_SHOWN)).map(p => `<li><span><strong>${esc(p.en)}</strong>${esc(p.tr + fullTail(p))}</span><div>${choice(p, true, 'tamam', 'Biliyorum')}${choice(p, false, 'calis', 'Bilmiyorum')}</div></li>`).join('')}</ul>
    ${!allPicks && all.length > PICKS_SHOWN ? `<button class="btn quiet" data-act="picks-all">Hepsini göster (${all.length})</button>` : ''}`;
}
function setPick(b) {
  const en = b.dataset.en, w = E.find(state, en);
  if (b.dataset.known) {
    if (!w) return;
    // İlerlemesi ya da notu olan kelime yanlış dokunuşla gitmesin.
    if ((w.right + w.wrong || w.note) && !b.dataset.sure) { b.dataset.sure = 1; return toast(`${en} ${w.streak}. adımda. Çalışmayı bırakmak için tekrar dokun`); }
    putAside.set(store() + en, w);
    state.words = state.words.filter(x => x !== w); E.fill(state);
    if (!state.known.includes(en)) state.known.push(en);
  } else {
    if (w) return;
    state.known = state.known.filter(k => k !== en);
    const old = putAside.get(store() + en);
    if (old) { old.status = 'queue'; state.words.push(old); E.fill(state); } else E.add(state, READY.get(E.normEn(en)), new Date());
  }
  save(); $('#picks').innerHTML = pickRows();
  const again = [...document.querySelectorAll('#picks [aria-pressed=true]')].find(x => x.dataset.en === en); if (again) again.focus({ preventScroll: true });
}

/* Elle yazılan kelimenin anlamları. look: ekrandaki sonuç, want: son sorulan kelime */
let look = null, want = '', lookTimer = 0, lookStop = null;
const lookBox = html => { const b = $('#look'); if (b) b.innerHTML = html; };
const sameWord = (a, b) => a.trim().toLocaleLowerCase('tr') === b.trim().toLocaleLowerCase('tr');
// Hazır listedeki kelimenin özenle yazılmış anlamı ve cümlesi internetsiz de gelir.
function withReady(q, r) {
  const w = READY.get(E.normEn(r && r.toTr.length ? r.en : q));
  if (!w) return r;
  const mine = w.tr.split(',').map(t => ({ text: t.trim(), hint: '', kind: '' })), have = new Set(mine.map(x => E.norm(x.text)));
  const base = r || { q, en: w.en, via: '', english: true, turkish: false, wrong: '', toEn: [], tips: [], toTr: [] };
  return { ...base, english: true, tips: [], toTr: [...mine.map(m => base.toTr.find(x => E.norm(x.text) === E.norm(m.text)) || m), ...base.toTr.filter(x => !have.has(E.norm(x.text)))] };
}
async function findWord(q, signal) {
  let r = null;
  try { r = await Sozluk.lookup(q, signal); } catch (e) { if (e.name === 'AbortError' || !READY.has(E.normEn(q))) throw e; }
  return withReady(q, r);
}
function lookSoon(now) {
  clearTimeout(lookTimer);
  const q = $('#en').value.trim();
  if (sameWord(q, want) && (look || lookStop)) return;
  if (lookStop) lookStop.abort();
  // Kendiliğinden doldurduğumuz anlam yeni kelimede kalmasın.
  if (look && $('#tr').value === look.auto) $('#tr').value = '';
  if (look && look.ex && $('#ex').value === look.ex) $('#ex').value = '';
  look = null; lookStop = null; want = '';
  if (E.norm(q).length < 2) return lookBox('');
  lookTimer = setTimeout(() => lookNow(q), now ? 0 : 700);
}
async function lookNow(q) {
  clearTimeout(lookTimer);
  const stop = lookStop = new AbortController(), slow = setTimeout(() => stop.abort(), 12000);
  want = q; lookBox('<p class="soft small">Anlamlarına bakıyorum…</p>');
  let r = null, failed = false;
  try { r = await findWord(q, stop.signal); } catch (e) { failed = true; }
  clearTimeout(slow);
  if (lookStop !== stop || !$('#own')) return;
  lookStop = null;
  look = { q, r, failed, side: r && !r.toTr.length && r.toEn.length || /[çğışöü]/i.test(q) && r && r.toEn.length ? 'en' : 'tr', picked: '', auto: '', ex: '', all: false };
  if (r) pickMeaning(first(), true);
  paintLook();
}
const options = () => look.side === 'en' ? look.r.toEn : look.r.toTr;
const first = () => (options()[0] || {}).text || '';
const parts = () => $('#tr').value.split(',').map(x => x.trim()).filter(Boolean);
function pickMeaning(text, auto) {
  const tr = $('#tr');
  if (look.side === 'en') {
    look.picked = text;
    if (!tr.value.trim() || tr.value === look.auto) tr.value = look.auto = look.q.toLocaleLowerCase('tr');
  } else if (auto) { if (!tr.value.trim()) tr.value = look.auto = text; }
  else {
    // Bizim seçtiğimiz ilk anlam, kullanıcı başkasını seçince yerini ona bırakır.
    if (look.auto && tr.value === look.auto && E.norm(text) !== E.norm(look.auto)) tr.value = '';
    const now = parts(), at = now.findIndex(x => E.norm(x) === E.norm(text));
    at < 0 ? now.push(text) : now.splice(at, 1);
    tr.value = now.join(', '); look.auto = '';
  }
  const w = READY.get(E.normEn(look.side === 'en' ? look.picked : look.r.en)), ex = $('#ex');
  if (w && (!ex.value || ex.value === look.ex)) ex.value = look.ex = w.ex; else if (!w && look.ex && ex.value === look.ex) ex.value = look.ex = '';
}
function paintLook() {
  const btn = $('#own .btn'), r = look && look.r;
  btn.textContent = 'Kelimeyi ekle';
  if (!look) return;
  if (look.failed) return lookBox('<p class="soft small">Şu an sözlüğe bakamadım. Anlamını kendin yazıp ekleyebilirsin.</p>');
  const list = options(), tips = r.tips.length ? `<div class="chips">${r.tips.map(t => `<button type="button" data-act="look-tip" data-q="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : '';
  if (!list.length) return lookBox(tips
    ? `<p class="warn"><strong>“${esc(look.q)}” yanlış yazılmış olabilir.</strong> Bunu mu demek istedin?</p>${tips}`
    : r.english || r.turkish ? '<p class="soft small">Kelimeyi buldum ama karşılığı sözlükte yok. Anlamını sen yaz.</p>'
    : /\s/.test(look.q) ? '<p class="soft small">Sözlük kalıpları ve cümleleri her zaman bulamaz. Anlamını sen yazarsan ekleyebilirsin.</p>'
    : `<p class="warn"><strong>“${esc(look.q)}” sözlükte yok.</strong> Yazımını bir daha kontrol et.</p>`);
  const toEn = look.side === 'en', now = parts().map(E.norm), target = toEn ? look.picked : r.en, on = x => toEn ? x.text === look.picked : now.includes(E.norm(x.text));
  btn.textContent = `“${target}” kelimesini ekle`;
  lookBox(`${E.find(state, target) ? `<p class="warn"><strong>“${esc(target)}” zaten listende.</strong></p>` : ''}
    ${!toEn && r.via ? `<p class="soft small">“${esc(r.via)}”, “${esc(r.en)}” kelimesinin bir hâli. “${esc(r.en)}” olarak eklenecek.</p>` : ''}
    <strong>${toEn ? 'İngilizcesi hangisi?' : 'Anlamını seç, birden fazla olabilir'}</strong>
    <ul class="means">${(look.all ? list : list.slice(0, 4)).map(x => `<li><button type="button" data-act="look-pick" data-text="${esc(x.text)}" aria-pressed="${on(x)}">${icon('tamam')}<span><b>${esc(x.text)}</b>${x.kind || x.hint ? `<small>${esc([x.kind, x.hint].filter(Boolean).join(', '))}</small>` : ''}</span></button></li>`).join('')}</ul>
    ${!look.all && list.length > 4 ? `<button type="button" class="link" data-act="look-all">${list.length - 4} anlam daha</button>` : ''}
    ${r.toEn.length && r.toTr.length ? `<button type="button" class="link" data-act="look-side">${toEn ? `İngilizce “${esc(r.en)}” demek istedim` : `Türkçe “${esc(look.q)}” demek istedim`}</button>` : ''}
    <p class="soft small">Anlamlar: Vikisözlük</p>`);
}
const lookActs = {
  'look-pick': b => { pickMeaning(b.dataset.text); const t = b.dataset.text; paintLook(); const n = [...document.querySelectorAll('#look [data-act=look-pick]')].find(x => x.dataset.text === t); if (n) n.focus({ preventScroll: true }); },
  'look-all': () => { look.all = true; paintLook(); },
  'look-tip': b => { $('#en').value = b.dataset.q; lookSoon(true); },
  'look-side': () => { if (look.auto === $('#tr').value) $('#tr').value = ''; look.auto = ''; look.all = false; look.side = look.side === 'en' ? 'tr' : 'en'; pickMeaning(first(), true); paintLook(); }
};
async function addOwn(d, f) {
  const q = d.en.trim();
  if (!sameWord(q, want) || lookStop) { if (lookStop) lookStop.abort(); await lookNow(q); if (!f.isConnected || !look) return; }
  const r = look.r, tr = $('#tr').value.trim(), unsure = r && !options().length && !r.english && !r.turkish;
  if (unsure && !look.sure && !(tr && /\s/.test(q))) { look.sure = true; $('#look').scrollIntoView({ block: 'center' }); return toast(tr ? 'Yazımından eminsen tekrar dokun' : 'Bu kelimeyi bulamadım, yazımını kontrol et'); }
  if (!tr) { $('#tr').focus(); return toast('Anlamını bulamadım, sen yazar mısın?'); }
  const en = !r ? q : look.side === 'en' ? look.picked || q : r.toTr.length ? r.en : q, base = READY.get(E.normEn(en)) || {};
  const a = E.add(state, { en, tr, ex: $('#ex').value, pos: base.pos, level: base.level }, new Date());
  if (a.error) return toast(a.error === 'duplicate' ? `“${en}” zaten listende` : 'Kelimeyi ve anlamını yaz');
  logPick(en); save(); f.reset(); look = null; want = ''; $('#own .btn').textContent = 'Kelimeyi ekle'; lookBox(''); $('#en').focus(); toast(`${a.word.en}: ${a.word.tr}`, true);
}
const BULK_MAX = 40;
async function addBulk(d) {
  const lines = d.lines.split('\n').map(s => s.trim()).filter(Boolean), bad = [], rest = [];
  let n = 0, dup = 0, asked = 0, off = false;
  const jobs = lines.map((line, i) => ({ line, i, m: line.match(/^(.+?)\s*(?:=|\t|:|\s[-–]\s)\s*(.+)$/) }));
  const queue = jobs.filter(j => !j.m && (++asked <= BULK_MAX || (rest.push(j), false)));
  if (queue.length) toast('Anlamlarına bakıyorum…');
  // Sözlüğü yormamak için aynı anda üç kelime sorulur.
  await Promise.all([1, 2, 3].map(async () => {
    while (queue.length) {
      const j = queue.shift();
      try {
        const r = await findWord(j.line);
        if (r.toTr.length && !(/[çğışöü]/i.test(j.line) && r.toEn.length)) j.word = { en: r.en, tr: r.toTr.slice(0, 2).map(x => x.text).join(', ') };
        else if (r.toEn.length) j.word = { en: r.toEn[0].text, tr: j.line.toLocaleLowerCase('tr') };
      } catch (e) { off = true; }
    }
  }));
  for (const j of jobs) {
    const w = j.m ? { en: j.m[1], tr: j.m[2] } : j.word, base = w && READY.get(E.normEn(w.en)) || {};
    const r = w ? E.add(state, { ex: base.ex, pos: base.pos, level: base.level, ...w }, new Date()) : { error: 'empty' };
    if (r.word) { n++; logPick(r.word.en); } else if (r.error === 'duplicate') dup++; else bad.push(j.line);
  }
  save(); if ($('#lines')) $('#lines').value = bad.join('\n');
  toast([`${n} kelime eklendi`, dup && `${dup} tanesi zaten vardı`, bad.length && (off ? `${bad.length} kelimeye bakamadım, bağlantını kontrol et` : rest.length ? `kalan ${bad.length} satır için tekrar bas` : `${bad.length} tanesini bulamadım`)].filter(Boolean).join(', '));
}

// Paket kelimeleri yalnızca kendi paketinde çıkar, seviye listesinde değil.
const levelWords = l => WORDS.filter(w => w.level === l && !w.pack);
const scanWords = () => { const p = PACKS.find(x => x.name === scanPack); return p ? p.words : levelWords(scanLevel); };
const unseen = w => !state.known.includes(w.en) && !E.find(state, w.en);
const scanNext = () => scanWords().find(unseen);
function add() {
  const seg = `<div class="seg">${[['scan', 'Hazır liste'], ['own', 'Elle yaz'], ['bulk', 'Toplu']].map(([k, t]) =>
    `<button data-act="add-mode" data-mode="${k}" aria-pressed="${addMode === k}">${t}</button>`).join('')}</div>`;
  let body;
  if (addMode === 'scan') {
    const w = scanNext(), pack = PACKS.some(x => x.name === scanPack);
    const left = scanWords().filter(unseen).length;
    body = `<div class="seg" aria-label="Seviye">${E.LEVELS.map(l => `<button data-act="scan-level" data-level="${l}" aria-pressed="${!pack && l === scanLevel}">${l}</button>`).join('')}</div>
      <div class="chips packs" aria-label="Konu paketleri">${PACKS.map(p => `<button data-act="pack" data-pack="${esc(p.name)}" aria-pressed="${p.name === scanPack}">${esc(p.name)}</button>`).join('')}</div>
      ${w ? `<div class="card"><div class="word">${esc(w.en)}</div><p>${esc(w.ex)}</p><button data-act="say" data-text="${esc(w.en)}">${icon("ses")}Dinle</button></div>
        <div class="pair"><button class="btn quiet" data-act="know">${icon("tamam")}Biliyorum</button><button class="btn" data-act="dont-know">${icon("calis")}Bilmiyorum</button></div>
        <p class="soft small">${pack ? 'Bu pakette' : 'Bu seviyede'} ${left} kelime kaldı.</p>`
      : `<p>${pack ? 'Bu paketteki' : 'Bu seviyedeki'} kelimelerin hepsine baktın. Başka bir seviye ya da paket seç, istersen kendi kelimelerini yaz.</p>`}
      <div id="picks">${pickRows()}</div>`;
  } else if (addMode === 'own') {
    look = null;
    body = `<form id="own"><label>Kelime (İngilizce ya da Türkçe)<input id="en" name="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" required maxlength="80"></label>
      <div id="look" aria-live="polite"><p class="soft small">Yaz, anlamlarını senin için bulayım.</p></div>
      <label>Türkçe anlamı<input id="tr" name="tr" autocomplete="off" placeholder="Boş bırakırsan ben doldururum" maxlength="120"></label>
      <label>Örnek cümle (istersen)<input id="ex" name="ex" lang="en" autocomplete="off" maxlength="240"></label>
      <button class="btn">Kelimeyi ekle</button></form>`;
  } else {
    body = `<form id="bulk"><label>Her satıra bir kelime yaz<textarea id="lines" name="lines" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="stubborn&#10;reliable&#10;whisper = fısıldamak"></textarea></label><p class="soft small">Anlamını yazmadıklarını sözlükten bulurum. Kendin yazmak istersen: kelime = anlam</p>
      <button class="btn">Hepsini ekle</button></form>`;
  }
  return `${wordHead('add')}<div class="body">${seg}${body}</div>`;
}

function rows() {
  const q = E.norm(query);
  const found = state.words.filter(w => w.status === listMode && (!q || E.norm(w.en).includes(q) || E.norm(w.tr).includes(q)));
  if (listMode === 'active') found.sort((a, b) => b.streak - a.streak);
  if (listMode === 'learned') found.sort((a, b) => b.learnedDay - a.learnedDay);
  if (!found.length) return `<p class="soft">${q ? 'Aramana uyan kelime yok.' : { active: 'Çalıştığın kelime yok. Yukarıdaki Ekle bölümünden başlayabilirsin.', queue: `Sırada bekleyen yok. ${E.ACTIVE_MAX} kelimeden fazlasını eklersen burada bekler.`, learned: 'Henüz yok. Yedinci adıma çıkan kelimeler buraya gelir.' }[listMode]}</p>`;
  return `<ul class="rows">${found.map(w => `<li><button data-act="edit" data-id="${w.id}"><span><strong>${esc(w.en)}</strong>${esc(w.tr)}</span>${listMode === 'queue' ? '' : steps(w)}</button></li>`).join('')}</ul>`;
}
// Kelimeler üç bölümdür: listem, yapay zekânın önerileri, ekleme
function wordHead(now) {
  const n = Gap.words(state).length;
  return `<header class="top"><h1>Kelimeler</h1><p>${count('active')} çalışılıyor, ${count('learned')} öğrenildi</p><div class="sub">${[['list', 'list', 'Listem'], ['words', 'ampul', 'Öneriler' + (n ? ` ${n}` : '')], ['add', 'add', 'Ekle']].map(([k, i, t]) => `<button data-act="tab" data-tab="${k}" aria-pressed="${now === k}">${icon(i)}${t}</button>`).join('')}</div></header>`;
}
const ladder = () => `<div class="stairs">${Array.from({ length: E.GOAL + 1 }, (_, i) => { const n = i === E.GOAL ? count('learned') : state.words.filter(w => w.status === 'active' && w.streak === i).length; return `<div style="--h:${i}">${n ? `<b aria-label="${i}. adımda ${n} kelime">${n}</b>` : ''}${i}</div>`; }).join('')}</div>`;
function list() {
  const due = state.words.filter(w => E.isDue(w, today())).length;
  return `${wordHead('list')}<div class="body">${due ? `<button class="btn" data-act="start" style="margin-bottom:16px">Sırası gelen ${due} kelimeyi çöz</button>` : ''}
    <div class="seg">${[['active', 'Çalışıyorum'], ['queue', 'Sırada'], ['learned', 'Öğrendim']].map(([k, t]) =>
      `<button data-act="list-mode" data-mode="${k}" aria-pressed="${listMode === k}">${t} ${count(k)}</button>`).join('')}</div>
    <input id="search" type="search" placeholder="Kelime ara" aria-label="Kelime ara" value="${esc(query)}" autocomplete="off"${state.words.length ? '' : ' hidden'}>
    ${state.words.length ? '' : '<button class="btn" data-act="go-add" data-mode="scan">Hazır listeden kelime seç</button><button class="btn quiet" data-act="go-add" data-mode="own">Kendi kelimemi yaz</button>'}
    <div id="rows">${rows()}</div>${state.words.length ? area('mor', 'grafik', 'Kelime merdivenin', 'Doğru bir basamak çıkarır, yanlış iki basamak indirir. Yedinci basamakta öğrenilmiş olur.', `<div class="merdiven">${ladder()}</div>`) : ''}</div>`;
}
const tipRows = list => `<ul class="tips">${list.map(w => `<li><button class="hear" data-act="say" data-text="${esc(w.en)}" aria-label="${esc(w.en)} dinle">${icon('ses')}</button><div><strong lang="en">${esc(w.en)}</strong> <span>${esc(w.tr)}</span><p><b>Neden?</b> ${esc(w.why)}</p>${w.ex ? `<p class="ex" lang="en">${esc(w.ex)}</p>` : ''}<div class="pair"><button class="btn quiet" data-act="oneri-gec" data-id="${w.id}">İstemiyorum</button><button class="btn" data-act="oneri-ekle" data-id="${w.id}">Listeme ekle</button></div></div></li>`).join('')}</ul>`;
function words() {
  const list = Gap.words(state);
  return `${wordHead('words')}<div class="body">${list.length ? `<p>Konuşurken ve yazarken eksikliğini çektiğin kelimeler. Her birinin altında nedeni yazıyor.</p>${tipRows(list)}<p class="soft small">Önerileri yapay zekâ yazar, yanılabilir.</p>`
    : `<div class="card">${goat('dusun')}<div class="word long">Şimdilik önerim yok</div><p>Yapay zekâyla konuş ya da ona bir metin okut. Dolaylı anlattığın, Türkçe söylediğin ya da hep aynı kelimeyle geçtiğin yerler için kelime önerir, nedenini de yazar.</p></div>${chatLive() ? '<button class="btn" data-act="yz">Yapay zekâ ile konuş</button>' : ''}<button class="btn quiet" data-act="go-add" data-mode="scan">Hazır listeden seç</button>`}</div>`;
}
function tipDone(b, add) {
  const w = state.lessons.find(l => l.id === b.dataset.id), li = b.closest('li'); if (!w) return;
  if (add) { E.add(state, { ...(READY.get(E.normEn(w.en)) || {}), en: w.en, tr: w.tr, ex: w.ex }, new Date()); state.known = state.known.filter(k => E.normEn(k) !== E.normEn(w.en)); state.lessons = state.lessons.filter(l => l !== w); } else w.no = true;
  save(); toast(add ? `${w.en} listene eklendi` : 'Bir daha önermem', !full.hidden);
  if (full.hidden) return render();
  li.innerHTML = `<div><strong lang="en">${esc(w.en)}</strong> <span>${add ? 'Listene eklendi' : 'Bir daha önermem'}</span></div>`;
}

function statsBody() {
  const t = today(), days = Array.from({ length: 14 }, (_, i) => t - 13 + i);
  const n = d => { const h = state.history[d]; return h ? h.right + h.wrong : 0; }, max = Math.max(1, ...days.map(n));
  const total = Object.values(state.history).reduce((a, h) => [a[0] + h.right, a[1] + h.right + h.wrong], [0, 0]);
  const hard = state.words.filter(w => w.wrong > 0 && w.status !== 'learned').sort((a, b) => b.wrong - a.wrong).slice(0, 5);
  return { nums: `<div class="nums">
      <div><b>${count('learned')}</b>öğrenilen</div><div><b>${E.dayStreak(state, t)}</b>gün üst üste</div><div><b>${total[1] ? '%' + Math.round(100 * total[0] / total[1]) : '–'}</b>doğru cevap</div></div>`,
    body: `${items([['haftam', 'grafik', 'mor', 'Haftam', `Bu hafta ${Week.now(state, t).days.length} gün çalıştın`], ['notlar', 'notes', 'sun', 'Notlar', state.notes.length ? `${state.notes.length} not` : 'Kural, cümle, aklında kalsın istediğin her şey'], hasGrowth() ? ['growth', 'grafik', 'ok', 'Gelişimim', state.exams.length ? `Genel seviyen ${myLevel()}` : 'Sohbetlerin ve eksiklerin'] : ['level', 'grafik', 'ok', 'Seviyeni ölç', 'Sohbetle, konuşarak ya da şıklı sınavla']])}${scoreCard()}<h2>Son 14 günde cevapladığın sorular</h2>
    <div class="days">${days.map(d => `<div>${n(d) || ''}<i style="height:${n(d) / max * 70}%"></i>${new Date(d * 864e5).getUTCDate()}</div>`).join('')}</div>
    ${hard.length ? `<h2>En çok zorlayanlar</h2><ul class="rows">${hard.map(w => `<li><button data-act="edit" data-id="${w.id}"><span><strong>${esc(w.en)}</strong>${esc(w.tr)}</span><small>${w.wrong} yanlış</small></button></li>`).join('')}</ul>` : ''}
    <h2>Yedek</h2><p class="soft small">${Api.user() ? 'Kelimelerin hesabında duruyor. İstersen ayrıca dosya olarak da saklayabilirsin.' : 'Kelimelerin yalnızca bu cihazda durur. Arada bir yedek almak iyi olur.'}</p>
    <div class="pair"><button class="btn quiet" data-act="export">Yedek al</button><button class="btn quiet" data-act="import">Yedekten yükle</button></div>
    <input id="file" type="file" accept=".json,application/json" hidden>` };
}

/* Haftam */
function weekShow() {
  const t = today(), s = Week.start(t), now = Week.now(state, t), old = Week.past(state, t), lines = Week.lines(state, t), gap = Gap.open(state, t)[0];
  keep(store() + '.hafta', String(s)); openFull('view'); quiz.at = quiz.items.length;
  const next = [gap && ['eksikler', 'hedef', 'sun', esc(Gap.name(gap.key)), 'En çok takıldığın konu, kısa bir çalışma', { id: gap.key }], chatLive() && !now.chats && ['yz', 'sohbet', 'hot', 'Yapay zekâ ile konuş', 'Bu hafta henüz sohbet etmedin'], ['gunluk', 'mikrofon', 'mor', 'Günün konuşması', `${Drill.SIZE} cümle, 3 dakika`]].filter(Boolean).slice(0, 2);
  frame(`<h1 class="ask">Haftam</h1><h2>Bu hafta</h2><ol class="hafta">${['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map((n, i) => { const on = now.days.includes(s + i); return `<li class="${on ? 'on' : s + i === t ? 'now' : ''}"><i>${on ? icon('tamam') : ''}</i>${n}<span class="vh">${on ? ', çalıştın' : s + i > t ? ', gelmedi' : s + i === t ? ', bugün' : ', çalışmadın'}</span></li>`; }).join('')}</ol>
    <p>${now.asked || now.chats ? `Şimdiye kadar ${[now.asked && `${now.asked} soru`, now.chats && `${now.chats} sohbet`].filter(Boolean).join(' ve ')}.` : now.days.length ? 'Haftaya başladın.' : 'Bu hafta henüz çalışmadın. Beş dakika yeter.'}</p>
    <h2>Geçen hafta</h2>${old.days.length ? `<div class="nums"><div><b>${old.days.length}</b>gün</div><div><b>${old.asked}</b>soru</div><div><b>${old.chats}</b>sohbet</div></div><ul class="plainlist">${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : '<p class="soft">Geçen hafta kayıtlı çalışman yok. Bu haftanın özeti pazartesi burada olur.</p>'}
    <h2>Bu hafta için önerim</h2>${items(next)}<div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}

/* Test */
function begin(items, more) {
  if (!items.length) return;
  quiz = { items, at: 0, right: 0, wrong: 0, learned: [], missed: [], q: null, ...more };
  full.hidden = false; document.body.style.overflow = 'hidden';
  show();
}
function close() {
  dropTake(); dropTail(); Ses.stop(); if (synth) synth.cancel();
  if (quiz && quiz.mode === 'yz' && quiz.c && !quiz.over && !quiz.c.busy && !Sohbet.placing(quiz.c) && Sohbet.enough(quiz.c)) aiQuiet(quiz.c, quiz.t);
  quiz = null; full.hidden = true; full.innerHTML = ''; document.body.style.overflow = '';
  render(); syncNow();
}
function frame(inner) {
  const p = Math.round(100 * quiz.at / quiz.items.length), was = full.querySelector('.bar i'); full.dataset.mode = quiz.mode || ''; full.toggleAttribute('data-acik', !!was);
  full.innerHTML = `<div class="qwrap"><div class="bar"><button data-act="close" aria-label="Kapat">${icon('kapat')}</button><div role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="İlerleme"><i style="width:${p}%;--once:${was ? was.style.width : 0}"></i></div></div>${inner}</div>`;
  full.scrollTop = 0;
}
const card = (hint, word, extra = '') => `<div class="card"><p>${hint}</p>${word ? `<div class="word ${word.length > 18 ? 'long' : ''}">${esc(word)}</div>` : ''}${extra}</div>`;
const hear = w => `<button data-act="say" data-text="${esc(w.en)}">${icon("ses")}Dinle</button>`;

const MUTE = '<button type="button" class="link" data-act="mute">Şu an dinleyemiyorum</button>';

/* Harflerden ya da kelimelerden kurma */
function showTiles(q) {
  const spell = q.type === 'spell';
  q.goal = spell ? E.letters(q.w) : E.sentence(q.w); q.tiles = E.scramble(q.goal, Math.random); q.put = [];
  frame(`${spell ? card('Harflerden İngilizcesini kur', q.w.tr) : card('Cümleyi sırala', '', `<p><strong>${esc(q.w.en)}</strong>: ${esc(q.w.tr)}</p>`)}
    <div id="built" class="${spell ? 'spell' : ''}" role="status"></div><div id="tiles" class="${spell ? 'spell' : ''}">${q.tiles.map((t, i) => `<button data-act="tile" data-i="${i}">${esc(t)}</button>`).join('')}</div>
    <p id="hint" role="status" hidden></p>
    <div id="act"><div class="pair"><button class="btn quiet" data-act="tile-back">Geri al</button><button class="btn" data-act="tiles-check">Kontrol et</button></div><button class="btn quiet" data-act="give-up" style="margin-top:10px">Bilmiyorum</button></div><div id="out"></div>`);
  paintTiles();
}
function paintTiles() {
  const q = quiz.q, got = q.put.map(i => q.tiles[i]);
  if (q.type === 'spell') {
    let k = 0;
    $('#built').innerHTML = E.bare(q.w).split(' ').map(p => `<span>${p.split('').map(() => `<i>${esc(got[k++] || '')}</i>`).join('')}</span>`).join('');
    $('#built').setAttribute('aria-label', got.join('') || 'Henüz harf yok');
  } else $('#built').textContent = got.join(' ') || 'Kelimelere sırayla dokun';
  full.querySelectorAll('#tiles button').forEach((b, i) => { b.disabled = q.done || q.put.includes(i); });
  const c = full.querySelector('[data-act=tiles-check]'); if (c) { c.disabled = got.length < q.tiles.length; full.querySelector('[data-act=tile-back]').disabled = !got.length; }
}
function checkTiles() {
  const q = quiz.q, got = q.put.map(i => q.tiles[i]); if (q.done || got.length < q.goal.length) return;
  const ok = got.join(' ') === q.goal.join(' ');
  if (!ok && q.type === 'build' && !q.tried) {
    q.tried = true; const n = got.findIndex((t, i) => t !== q.goal[i]);
    q.put = q.put.slice(0, n); $('#hint').hidden = false;
    $('#hint').textContent = n ? `İlk ${n} kelime yerinde. Gerisini bir kez daha dene.` : 'Baştan sıralaman gerekiyor. Bir kez daha dene.';
    return paintTiles();
  }
  endTiles(ok);
}
function endTiles(ok) { $('#act').remove(); $('#hint').hidden = true; settle(ok); paintTiles(); }

/* Kendi testini kur */
const KINDS = [['mix', 'Karışık'], ['en-tr', 'Anlamını seç'], ['tr-en', 'İngilizcesini seç'], ['cloze', 'Boşluk doldur'], ['listen', 'Dinle, anlamını seç'], ['spell', 'Harflerden kur'], ['build', 'Cümleyi sırala'], ['write', 'İngilizcesini yaz'], ['dictate', 'Duyduğunu yaz']];
const sources = () => [['all', 'Bütün kelimelerim', state.words], ['active', 'Çalıştıklarım', state.words.filter(w => w.status === 'active')], ['learned', 'Öğrendiklerim', state.words.filter(w => w.status === 'learned')],
  ['hard', 'En çok zorlandıklarım', E.hardest(state, 20)], ...E.LEVELS.map(l => [l, `Hazır liste ${l}`, levelWords(l).map(w => E.find(state, w.en) || w)]), ...PACKS.map(p => ['p:' + p.name, `${p.name} paketi`, p.words.map(w => E.find(state, w.en) || w)])].filter(x => x[2].length);
let examSet = { source: 'all', kind: 'mix', n: '10' };
function openExam() {
  const pick = (name, list) => `<select name="${name}">${list.map(([k, t]) => `<option value="${k}" ${examSet[name] === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
  dlg.innerHTML = `<h2>Kendi testini kur</h2><form id="exam"><label>Hangi kelimeler${pick('source', sources().map(([k, t, l]) => [k, `${t} (${l.length})`]))}</label>
    <label>Soru türü${pick('kind', voice ? KINDS : KINDS.filter(k => k[0] !== 'listen' && k[0] !== 'dictate'))}</label><label>En fazla kaç soru${pick('n', [['10', '10'], ['20', '20'], ['30', '30']])}</label>
    <div><button class="btn">Başla</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button></div></form>`;
  dlg.showModal();
}
function startExam(d) {
  examSet = d; const src = sources().find(x => x[0] === d.source);
  dlg.close(); begin(E.exam(src[2], d.kind, +d.n, !!voice, Math.random), { mode: 'exam' });
}
// Yanlış çıkanlar: listede olmayanlar tek dokunuşla eklenir.
const missedBlock = () => {
  const extra = quiz.missed.filter(w => !E.find(state, w.en)).length;
  return `${quiz.missed.length ? `<h2>Bilemediklerin</h2><ul class="rows plain">${quiz.missed.map(w => `<li><strong>${esc(w.en)}</strong>${esc(w.tr)}</li>`).join('')}</ul>` : ''}
    ${extra ? `<button class="btn" data-act="add-missed">${extra} kelimeyi listeme ekle</button>` : ''}`;
};
function finishExam() {
  frame(`${card('Test bitti', `${quiz.right} / ${quiz.right + quiz.wrong} doğru`, quiz.missed.length ? '' : '<p>Hepsini bildin.</p>')}${quiz.right + quiz.wrong >= 5 ? bump('pv', 10 * quiz.right / (quiz.right + quiz.wrong)) : ''}${missedBlock()}
    <div class="end">${quiz.missed.length ? '<button class="btn quiet" data-act="exam-again">Yanlışlarımı yeniden çöz</button>' : ''}<button class="btn ${quiz.missed.length ? 'quiet' : ''}" data-act="close">Bitir</button></div>`);
}

/* Seviye sınavı */
const runKey = () => store() + '.sinav';
// Konuşma testinin kaydında yalnızca s puanı vardır, şıklı sınavla ayrı tutulur.
const isTalk = e => 's' in e.scores, anyExams = () => Exam.sorted(state.exams);
const exams = () => anyExams().filter(e => !isTalk(e)), lastExam = () => exams().pop(), talks = () => anyExams().filter(isTalk), lastTalk = () => talks().pop();
const myLevel = () => Exam.levelOf(Exam.overall({ ...(lastExam() || {}).scores, ...(lastTalk() || {}).scores }));
const readyWords = WORDS.filter(w => E.LEVELS.includes(w.level) && w.pos !== 'abbr'); // kısaltma seviye göstermez
function readRun() { try { const r = JSON.parse(keep(runKey())); return r && Array.isArray(r.answers) && Array.isArray(r.pending) && !r.done && today() - r.day < 7 ? r : null; } catch (e) { return null; } }
function dropRun() { try { localStorage.removeItem(runKey()); } catch (e) {} }
const examDue = () => { const e = anyExams().pop(); return !e || today() - e.day >= Exam.EVERY; };
const longDay = d => new Date(d * 864e5).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const skillName = k => Exam.SKILLS.find(s => s[0] === k)[1];
function openFull(mode, more) { quiz = { mode, items: Array(Exam.TOTAL), at: 0, missed: [], ...more }; full.hidden = false; document.body.style.overflow = 'hidden'; }

// Seviye üç yolla ölçülür. Sohbet kapalıysa ya da sınav yarım kaldıysa doğrudan şıklı sınav açılır.
function levelChoose() {
  if (!askChat() || readRun()) return levelIntro();
  openFull('level');
  frame(`${goat('selam')}<h1 class="ask">Seviyeni nasıl ölçelim?</h1><ul class="rows">
    <li><button data-act="seviye"><span><strong>Sohbet ederek</strong>Yapay zekâyla doğaçlama konuş, 5 dakika</span></button></li>
    <li><button data-act="talk"><span><strong>Cümle kurarak</strong>Türkçe cümleyi İngilizce söyle, 3-5 dakika</span></button></li>
    <li><button data-act="level-full"><span><strong>Şıklı sınavla</strong>Kelime, dil bilgisi, okuma ve dinleme, 15-20 dakika</span></button></li></ul>
    <p class="soft small">Sohbet, konuşurken neler yapabildiğini gösterir. Okuma ve dinlemeni de ölçmek istersen şıklı sınava da gir.</p>
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function levelIntro() {
  const run = readRun();
  openFull('level');
  frame(`<h1 class="ask">${run ? 'Sınavın yarım kaldı' : 'Seviye sınavı'}</h1>
    <p>${run ? `${run.answers.length} soru çözmüştün. Kaldığın yerden devam edebilirsin.` : 'Yaklaşık 40 soru, 15-20 dakika. Kelime, dil bilgisi, okuma ve dinleme ayrı ayrı ölçülür.'}</p>
    <ul class="plainlist"><li>Sorular cevaplarına göre zorlaşır ya da kolaylaşır. Bilmediğin soru çıkması normal.</li><li>Tahmin etme, bilmiyorsan "Bilmiyorum" de. Sonuç daha doğru çıkar.</li><li>Çok uzun düşünülen doğru cevap daha az sayılır.</li><li>Son bölüm dinleme. Sesi açık tut ya da kulaklık tak.</li><li>Yarıda bırakabilirsin, 7 gün içinde kaldığın yerden sürer.</li></ul>
    <div class="end"><button class="btn" data-act="level-go">${run ? 'Devam et' : 'Sınava başla'}</button>${run ? '<button class="btn quiet" data-act="level-fresh">Baştan başla</button>' : ''}</div>`);
}
function levelStart(fresh) { if (fresh) dropRun(); quiz.run = readRun() || Exam.start(today(), !!voice); levelShow(); }
function levelShow() {
  const run = quiz.run, q = Exam.next(run, exams(), readyWords, Math.random);
  if (synth) synth.cancel();
  if (!q) return levelEnd();
  keep(runKey(), JSON.stringify(run)); quiz.at = run.answers.length; quiz.plays = 0; quiz.q = q; q.shown = Date.now();
  const order = Exam.SKILLS.findIndex(s => s[0] === q.skill) + 1, en = q.skill === 'g' || q.gap || (q.level > 1 && q.skill !== 'v');
  const word = q.skill === 'v' && !q.gap;
  frame(`<p class="soft small part">Bölüm ${order}/4: ${skillName(q.skill)}</p>
    ${q.skill === 'r' ? `<p class="passage" lang="en">${esc(q.text)}</p>` : q.skill === 'l' ? `<div class="card short"><button data-act="level-play">${icon('ses')}Dinle</button><p id="plays" role="status">İki kez dinleyebilirsin</p></div>` : ''}
    ${word ? card('Anlamı hangisi?', q.q) : `<h1 class="ask" ${en ? 'lang="en"' : ''}>${esc(q.q.replace(/_{3,}/g, '____'))}</h1>${q.mean ? `<p class="soft">Aranan anlam: ${esc(q.mean)}</p>` : ''}`}
    <div class="opts">${q.opts.map((o, i) => `<button data-act="level-pick" data-i="${i}">${esc(o)}</button>`).join('')}</div>
    <button class="btn quiet" data-act="level-pick" data-i="-1" style="margin-top:14px">Bilmiyorum</button>${q.skill === 'l' ? '<button class="link" data-act="level-mute">Şu an dinleyemiyorum, bu bölümü geç</button>' : ''}`);
}
function levelPlay(b) {
  if (quiz.plays >= 2) return;
  quiz.plays++; say(quiz.q.text, [.75, .8, .9, .95, 1, 1][quiz.q.level]);
  $('#plays').textContent = quiz.plays === 2 ? 'Son dinleyişin' : 'Bir kez daha dinleyebilirsin'; if (quiz.plays === 2) b.disabled = true;
}
function levelPick(i) {
  // Ekran değişirken yanlışlıkla gelen ikinci dokunuş sayılmaz.
  if (Date.now() - quiz.q.shown < 250) return;
  Exam.answer(quiz.run, quiz.q.opts[i], (Date.now() - quiz.q.shown) / 1000); levelShow();
}
function levelEnd() {
  const run = quiz.run, before = lastExam(), e = Exam.result(run, Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  if (!Object.keys(e.scores).length) { dropRun(); return close(); }
  e.day = today(); state.exams.push(e); save(); dropRun();
  if (e.scores.v !== undefined) { const l = Exam.levelOf(e.scores.v); setLevel(E.LEVELS.includes(l) ? l : 'A1'); }
  const wrong = run.answers.filter(a => !a.ok);
  quiz.missed = wrong.filter(a => a.word).map(a => READY.get(E.normEn(a.word))).filter(Boolean);
  quiz.at = quiz.items.length;
  const fresh = quiz.missed.filter(w => !E.find(state, w.en)).length;
  frame(`${card('Genel seviyen', Exam.levelOf(Exam.overall(e.scores)), before ? `<p>Önceki sınavda ${Exam.levelOf(Exam.overall(before.scores))}</p>` : '')}
    ${skillBars(e, before)}
    <p class="soft small">Bu, Befu'nun tahminidir. Resmî bir sınav sonucu yerine geçmez. Bir sonraki sınav için önerilen gün: ${longDay(e.day + Exam.EVERY)}.</p>
    ${wrong.length ? `<details><summary>Yanlışlarına bak (${wrong.length})</summary><ul class="rows plain">${wrong.map(a => `<li><small>${skillName(a.skill)}</small>${a.text ? `<p class="small">${esc(a.text)}</p>` : ''}<strong>${esc(a.q.replace(/_{3,}/g, '____'))}</strong>Doğrusu: ${esc(a.right)}</li>`).join('')}</ul></details>` : ''}
    <div class="end">${fresh ? `<button class="btn" data-act="add-missed">Bilemediğin ${fresh} kelimeyi listeme ekle</button>` : ''}<button class="btn quiet" data-act="growth">Gelişimim</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* Gelişimim */
// Çubuk C2'de dolar; ince çizgi önceki sınavın yeridir.
const reach = s => Math.max(3, Math.min(100, 100 * (s + .65) / 6));
function skillBars(e, before, skills = Exam.SKILLS) {
  return `<ul class="skills">${skills.map(([k, name]) => { const s = e.scores[k], o = before && before.scores[k];
    return `<li><span>${name}</span><b>${s === undefined ? 'Ölçülmedi' : Exam.levelOf(s)}</b><div aria-hidden="true">${s === undefined ? '' : `<i style="width:${reach(s)}%"></i>`}${o === undefined || o === null || !before ? '' : `<em style="left:${reach(o)}%"></em>`}</div></li>`; }).join('')}</ul>`;
}
function chatGrowth() {
  const all = Sohbet.past(state); if (!all.length) return ''; const open = Gap.open(state, today()), shut = Gap.closed(state).length, last = all.slice(-6).reverse();
  return `<h2>Sohbetlerindeki gelişimin</h2>${chatTrend()}${items([['eksikler', 'hedef', 'sun', 'Eksiklerim', `${open.length} konu açık, ${shut} konu kapandı`]])}
    <h2>Son sohbetlerin</h2><ul class="rows plain">${last.map(l => `<li><small>${longDay(l.done)}, ${l.n} cevap</small><strong>${esc(l.title)}</strong>${esc(l.good)}</li>`).join('')}</ul>`;
}
const hasGrowth = () => state.exams.length > 0 || Sohbet.past(state).length > 0;
// Yanlış ya da başkasının çözdüğü test silinebilir. Seviye kalan son teste göre yeniden bulunur.
function examList() {
  const all = anyExams().reverse(); if (!all.length) return '';
  return `<h2>Testlerin</h2><p class="soft small">Seviyen son testine göre belirlenir. Başkasının çözdüğü ya da yanlış çıkan testi sil.</p><ul class="rows plain">${all.slice(0, 10).map(x => `<li><small>${longDay(x.day)}</small><strong>${isTalk(x) ? `Konuşma, ${Exam.levelOf(x.scores.s)}` : `Seviye sınavı, ${Exam.levelOf(Exam.overall(x.scores))}`}</strong><button class="link" data-act="test-sil" data-id="${esc(x.id)}">Sil</button></li>`).join('')}</ul>`;
}
function examDrop(b) {
  if (!sure(b, 'Silinsin mi? Geri alınamaz, yeniden dokun')) return;
  const id = b.dataset.id, at = parseInt(id.slice(0, 8), 36); state.exams = state.exams.filter(x => x.id !== id);
  // Sohbetle ölçülen seviyenin gelişim kaydı aynı anda yazılır, birlikte silinir.
  state.lessons = state.lessons.filter(l => !(l.id[0] === 'c' && l.title === 'Seviye sohbeti' && Math.abs(parseInt(l.id.slice(1), 36) - at) < 3000));
  setLevel(grammarLevel() || 'A1'); save(); toast(state.exams.length ? `Test silindi, seviyen ${myLevel()}` : 'Test silindi, seviyeni yeniden ölçebilirsin'); if (hasGrowth()) growth(); else levelIntro();
}
function growth() {
  const all = exams(), e = all[all.length - 1], before = all[all.length - 2];
  openFull('view'); quiz.at = quiz.items.length;
  const said = talks(), talk = said[said.length - 1], talkPart = talk ? `<h2>Konuşman, ${longDay(talk.day)}</h2>${skillBars(talk, said[said.length - 2], [['s', 'Konuşma']])}` : '';
  const chats = chatGrowth(); if (!e && !talk) return chats ? frame(`<h1 class="ask">Gelişimim</h1>${chats}<div class="end"><button class="btn quiet" data-act="level">Seviyeni ölç</button><button class="btn quiet" data-act="close">Kapat</button></div>`) : levelIntro();
  if (!e) return frame(`${card('Genel seviyen', myLevel(), '<p>Son konuşmana göre</p>')}${talkPart}${chats}${examList()}
    <div class="end">${askChat() ? '<button class="btn quiet" data-act="seviye">Sohbetle yeniden ölç</button>' : ''}<button class="btn quiet" data-act="talk">Konuşma testine gir</button><button class="btn quiet" data-act="level-full">Şıklı seviye sınavına gir</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
  const up = before ? Exam.change(e.scores, before.scores) : 0, cols = all.slice(-4), left = e.day + Exam.EVERY - today();
  const text = !before ? 'Bir sonraki sınavdan sonra değişimi burada göreceksin.' : up > .25 ? `${longDay(before.day)} sınavından beri ilerledin.` : up < -.25 ? `${longDay(before.day)} sınavına göre biraz geridesin. Tek sınavda böyle oynamalar olabilir.` : `${longDay(before.day)} sınavıyla aşağı yukarı aynı yerdesin.`;
  frame(`${card('Genel seviyen', myLevel(), `<p>${text}</p>`)}${talkPart}${chats}
    <h2>Son sınavın, ${longDay(e.day)}</h2>${skillBars(e, before)}${before ? '<p class="soft small">İnce çizgi bir önceki sınavda nerede olduğunu gösterir.</p>' : ''}
    ${before ? `<h2>Sınavların yan yana</h2><table><thead><tr><th scope="col"><span class="vh">Beceri</span></th>${cols.map(x => `<th scope="col">${new Date(x.day * 864e5).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' })}</th>`).join('')}</tr></thead>
      <tbody>${[...Exam.SKILLS, ['all', 'Genel']].map(([k, name]) => `<tr><th scope="row">${name}</th>${cols.map(x => { const s = k === 'all' ? Exam.overall(x.scores) : x.scores[k]; return `<td>${s === undefined ? '–' : Exam.levelOf(s).replace('Başlangıç', 'Baş.')}</td>`; }).join('')}</tr>`).join('')}</tbody></table>` : ''}
    ${examList()}<p class="soft small">${left > 0 ? `Yeni sınav için önerilen gün: ${longDay(e.day + Exam.EVERY)}. Daha erken de girebilirsin ama fark küçük olacağı için sonuç yanıltabilir.` : 'Yeni sınavın zamanı geldi.'}</p>
    <div class="end"><button class="btn ${left > 0 ? 'quiet' : ''}" data-act="level">${readRun() ? 'Sınava devam et' : 'Seviyeni yeniden ölç'}</button><button class="btn quiet" data-act="talk">${talk ? 'Konuşma testini yinele' : 'Konuşma testine gir'}</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
}

/* Eşleştirme */
const PAIRS = 6, bestTime = () => +keep('befu.eslesme') || 0;
function startMatch() {
  const mine = state.words.filter(w => w.status !== 'queue'), ws = E.pairs(mine, levelWords(scanLevel), PAIRS, Math.random);
  quiz = { mode: 'match', items: ws, at: 0, slips: 0, sel: null, from: Date.now(), missed: [] };
  full.hidden = false; document.body.style.overflow = 'hidden';
  const col = side => `<div>${E.shuffle(ws.map((w, i) => [w[side], i]), Math.random).map(([t, i]) => `<button data-act="match-tap" data-side="${side}" data-i="${i}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>`;
  frame(`<h1 class="ask">Kelimeyi anlamıyla eşle</h1><div class="opts match">${col('en')}${col('tr')}</div><p id="hint" role="status"></p>`);
}
function matchTap(b) {
  const a = quiz.sel, set = (el, on) => el.setAttribute('aria-pressed', on);
  if (!a || a.dataset.side === b.dataset.side) { if (a) set(a, false); quiz.sel = a === b ? null : b; if (quiz.sel) set(b, true); if (b.dataset.side === 'en' && quiz.sel) say(b.textContent); return; }
  set(a, false); quiz.sel = null;
  const w = quiz.items[b.dataset.side === 'en' ? b.dataset.i : a.dataset.i];
  if (a.dataset.i !== b.dataset.i) {
    quiz.slips++; if (!quiz.missed.includes(w)) quiz.missed.push(w);
    for (const x of [a, b]) { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 600); }
    $('#hint').textContent = 'Bu ikisi eşleşmiyor.'; return;
  }
  for (const x of [a, b]) { x.classList.remove('bad'); x.classList.add('ok'); x.disabled = true; }
  $('#hint').textContent = `${w.en}: ${w.tr}`; quiz.at++;
  full.querySelector('.bar i').style.width = 100 * quiz.at / quiz.items.length + '%';
  if (quiz.at === quiz.items.length) { const q = quiz, secs = Math.max(1, Math.round((Date.now() - q.from) / 1000)); setTimeout(() => { if (quiz === q) finishMatch(secs); }, 700); }
}
function finishMatch(secs) {
  const old = bestTime(), best = !quiz.slips && (!old || secs < old); if (best) keep('befu.eslesme', secs);
  frame(`${card('Hepsi eşleşti', `${secs} saniye`, `<p>${quiz.slips ? `${quiz.slips} yanlış deneme` : 'Hiç yanlış yapmadın'}${best ? ', yeni en iyi süren' : ''}</p>`)}${missedBlock()}
    <div class="end"><button class="btn" data-act="match">Yeniden oyna</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* Dersler */
const lessonKey = () => store() + '.ders';
function readLesson() {
  try { const r = JSON.parse(keep(lessonKey())); return r && Lesson.SIZE[r.mode] && Array.isArray(r.items) && r.items.every(Lesson.ask) && r.at < r.items.length && today() - r.day < 7 ? r : null; } catch (e) { return null; }
}
function dropLesson() { try { localStorage.removeItem(lessonKey()); } catch (e) {} }
const fmt = s => esc(s).replace(/\*([^*]+)\*/g, '<b lang="en">$1</b>');
const lessonNo = l => LESSONS.indexOf(l) + 1, lessonsDone = () => LESSONS.filter(l => Lesson.record(state, l.id)).length;
const runName = r => r.mode === 'unit' ? Lesson.unit(r.id).title + ' testi' : r.mode === 'review' ? Lesson.get(r.id).title + ' tekrarı' : Lesson.get(r.id).title;
// Dil bilgisi A1 ve üstü çıkan kişi baştan başlamak zorunda kalmasın.
// Son test hangisiyse ondan alınır: konuşma testi de cümle kurmayı ölçer.
const grammarLevel = () => { const e = anyExams().filter(x => isTalk(x) || x.scores.g !== undefined).pop(), l = e ? Exam.levelOf(isTalk(e) ? e.scores.s : e.scores.g) : ''; return l === 'Başlangıç' ? '' : l; };

// Üniteler: seviye seçilir, ünite dokununca açılır. unitLevel boşsa sıradaki dersin seviyesi gösterilir.
let unitLevel = '', openUnit = '';
const unitOf = id => UNITS.find(u => u.lessons.includes(id));
const nowLevel = () => { const n = Lesson.next(state, grammarLevel()); return n ? unitOf(n.id).level : UNITS[UNITS.length - 1].level; };
const levelSeg = (act, now) => `<div class="seg" role="group" aria-label="Seviye">${E.LEVELS.map(l => `<button data-act="${act}" data-level="${l}" aria-pressed="${l === now}">${l}</button>`).join('')}</div>`;
function lessons() {
  const half = readLesson(), next = Lesson.next(state, grammarLevel()), level = grammarLevel(), t = today(), show = unitLevel || nowLevel();
  const about = l => { const r = Lesson.record(state, l.id); return r ? (Lesson.isDue(r, t) ? 'Tekrar zamanı' : 'Tamam') : l === next ? 'Sıradaki' : ''; };
  const list = UNITS.filter(u => u.level === show), first = list.find(u => u.id === openUnit) || list.find(u => next && u.lessons.includes(next.id)) || list[0];
  const go = half ? ['ders-resume', 'Devam et: ' + runName(half), ''] : next && ['ders', `${lessonNo(next)}. ders: ${next.title}`, next.id];
  return `<header class="top"><h1>Dersler</h1><p>Kuralları sırayla öğren. ${lessonsDone()} / ${LESSONS.length} ders tamam.</p><div class="line"><i style="width:${100 * lessonsDone() / LESSONS.length}%"></i></div></header><div class="body">
    ${go ? `<button class="btn" data-act="${go[0]}" data-id="${go[2]}" style="margin-bottom:16px">${esc(go[1])}</button>` : ''}
    ${level && !begun() ? `<p class="warn">Son testinde seviyen ${level} çıktı. Sana ${lessonNo(next)}. dersten başlamanı öneriyorum. Bildiğin üniteleri testle geçebilirsin.</p>` : ''}
    ${levelSeg('unite-seviye', show)}
    <div class="units">${list.map(u => {
      const all = u.lessons.map(Lesson.get), did = all.filter(l => Lesson.record(state, l.id)).length, more = extras(u).filter(x => Lesson.record(state, x.id)).length, won = Lesson.record(state, u.id), part = Math.round(100 * (did + more) / (all.length + 3));
      return `<details class="unit" data-unit="${u.id}"${u === first ? ' open' : ''}><summary><i class="ring" style="--p:${part}%"><b>${part === 100 ? icon('tamam') : UNITS.indexOf(u) + 1}</b></i><span><strong>${esc(u.title)}</strong>${did} / ${all.length} ders${more ? `, ${more} / 3 çalışma` : ''}</span>${icon('ileri')}</summary>
        <ol class="rows ders">${all.map(l => { const s = about(l), d = s === 'Tamam';
        return `<li><button data-act="${s === 'Tekrar zamanı' ? 'ders-review' : 'ders'}" data-id="${l.id}"><i class="${d ? 'on' : s ? 'now' : ''}">${d ? icon('tamam') : lessonNo(l)}</i><span><strong>${esc(l.title)}</strong>${esc(l.goal)}</span><small>${d ? '<span class="vh">Tamam</span>' : s}</small></button></li>`; }).join('')}</ol>
        <h3>Okuma, dinleme, konuşma</h3>${extraRows(u)}<button class="btn quiet" data-act="ders-unit" data-id="${u.id}">${did < all.length ? 'Biliyorum, ünite testiyle geç' : won ? 'Ünite testini yeniden çöz' : 'Ünite testini çöz'}</button></details>`; }).join('')}</div>
    <p class="soft small">Dersler istediğin sırayla açılır. Bitirdiğin ders 1, 3, 7 ve 21 gün sonra beş soruyla tekrar gelir.</p></div>`;
}

/* Testler: kelime, seviye, ünite ve sınav hazırlığı ayrı ayrı */
function tests() {
  const miss = missed().length, half = readRun(), show = unitLevel || nowLevel(), any = state.words.length;
  return `<header class="top"><h1>Testler</h1><p>${state.exams.length ? `Ne kadar bildiğini ölç. Genel seviyen ${myLevel()}.` : 'Seviyeni ve ne kadar bildiğini ölç.'}</p></header><div class="body"><div class="cols eq"><div>
    ${area('hot', 'grafik', 'Seviyeni ölç', "A1'den C2'ye nerede olduğunu gör", items([askChat() && ['seviye', 'sohbet', 'hot', 'Sohbetle ölç', 'Jack ile doğaçlama konuş, 5 dakika'], ['talk', 'mikrofon', 'mor', 'Konuşma testi', 'Türkçesini gör, İngilizcesini söyle, 3-5 dakika'],
      ['level-full', 'test', 'mavi', half ? 'Sınava devam et' : 'Şıklı seviye sınavı', half ? 'Yarım kaldı' : 'Kelime, dil bilgisi, okuma, dinleme, 15-20 dakika'], hasGrowth() && ['growth', 'grafik', 'ok', 'Gelişimim', 'Önceki sonuçlarınla karşılaştır']]))}
    ${area('ok', 'calis', 'Kelime testleri', 'Eklediğin kelimelerle', any ? items([miss && ['start-missed', 'uyari', 'mavi', 'Bugünkü yanlışlarım', `${miss} kelime`],
      ['exam-open', 'ayar', 'mor', 'Kendi testini kur', 'Kelimeleri ve soru türünü sen seç'], ['match', 'esle', 'ok', 'Eşleştirme', bestTime() ? `En iyi süren ${bestTime()} saniye` : 'Altı kelimeyi anlamlarıyla eşle']])
      : items([['go-add', 'add', 'hot', 'Önce kelime ekle', 'Testler senin kelimelerinden kurulur']]))}</div><div>
    ${area('mor', 'unite', 'Ünite testleri', 'Bildiğin üniteyi testle geç', `${levelSeg('unite-seviye', show)}<ul class="rows ders">${UNITS.filter(u => u.level === show).map(u => { const won = Lesson.record(state, u.id);
      return `<li><button data-act="ders-unit" data-id="${u.id}"><i class="${won ? 'on' : ''}">${won ? icon('tamam') : UNITS.indexOf(u) + 1}</i><span><strong>${esc(u.title)}</strong>${won ? 'Geçtin, yeniden çözebilirsin' : '15 soru, geçersen dersleri tamam sayılır'}</span>${icon('ileri')}</button></li>`; }).join('')}</ul>`)}
    ${area('sun', 'kep', 'Sınav hazırlığı', 'B1 ve üstü için', items([['ielts', 'kep', 'sun', 'IELTS alıştırmaları', 'Okuma, dinleme ve konuşma']]))}</div></div></div>`;
}

function lessonOpen(mode, id, weak) { lessonRun(Lesson.start(state, mode, id, today(), !!voice, Math.random, weak)); }
function lessonRun(run) {
  quiz = { mode: 'ders', run, items: Array(Lesson.total(run) + 3), at: 0, missed: [] };
  full.hidden = false; document.body.style.overflow = 'hidden';
  if (run.mode === 'lesson' && !run.step && !run.at && !Lesson.record(state, run.id)) warmShow(); else lessonShow();
}
// Ders öncesi: dersin ilk örnek cümlesi denenir. Puana sayılmaz, yanlış denmez.
const warmLine = () => Lesson.get(quiz.run.id).samples[0];
function warmShow() {
  const l = Lesson.get(quiz.run.id);
  frame(`<p class="soft small part">${lessonNo(l)}. ders: ${esc(l.title)}</p><div class="says">${goat('dusun')}<p>Derse başlamadan bir dene. Bilmesen de olur, puana sayılmaz.</p></div>
    <p class="soft">Bunu İngilizce nasıl derdin?</p><h1 class="ask">${esc(warmLine().tr)}</h1>
    <form id="warm-form"><input id="answer" aria-label="Cevabın" lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="120" enterkeyhint="done"><button class="btn">Karşılaştır</button></form>
    <div class="end"><button class="btn quiet" data-act="ders-basla">Bilmiyorum, derse geç</button></div>`);
}
function warmDone() {
  const mine = $('#answer').value.trim(), x = warmLine(); if (!mine) return $('#answer').focus();
  const same = Lesson.check({ accept: [x.en] }, mine) === 'right';
  $('#warm-form').outerHTML = `<div class="result ok" role="status"><p>Örnek cevap</p><strong lang="en">${esc(x.en)}</strong><p>Sen: <span lang="en">${esc(mine)}</span></p><p>${same ? 'Birebir aynı. Derste biraz daha pekiştir.' : 'Farkı aklında tut, nedenini derste göreceksin.'}</p></div>`;
  $('[data-act=ders-basla]').textContent = 'Derse başla'; $('[data-act=ders-basla]').classList.remove('quiet'); say(x.en, .85);
}
// Ders sonu: iki replik dinlenir, ne olduğu iki şıktan seçilir.
function sceneBlock(id) {
  const s = SCENES[id]; quiz.scene = { ...s, opts: E.shuffle([s.right, s.wrong], Math.random), done: false };
  return `<h2>Kısa sahne</h2><div id="scene"><p class="soft">${voice ? 'İki kişiyi dinle.' : 'Konuşmayı oku.'} Hangisi doğru?</p>
    ${voice ? `<button class="btn quiet" data-act="sahne-dinle">${icon('ses')} Dinle</button><button class="link" data-act="sahne-yazi">Dinleyemiyorum, yazısını göster</button>` : ''}<div id="lines">${voice ? '' : sceneLines(false)}</div>
    <div class="opts">${quiz.scene.opts.map((o, i) => `<button data-act="sahne-sec" data-i="${i}">${esc(o)}</button>`).join('')}</div><p id="scene-out" role="status"></p></div>`;
}
const sceneLines = tr => `<ul class="rows plain">${quiz.scene.lines.map(l => `<li><strong lang="en">${esc(l.en)}</strong>${tr ? esc(l.tr) : ''}</li>`).join('')}</ul>`;
function scenePick(b) {
  const s = quiz.scene, ok = s.opts[b.dataset.i] === s.right; if (s.done) return; s.done = true;
  $('#scene').querySelectorAll('.opts button').forEach((x, i) => { x.disabled = true; if (s.opts[i] === s.right) x.className = 'ok'; else if (x === b) x.className = 'bad'; });
  $('#lines').innerHTML = sceneLines(true); const link = $('[data-act=sahne-yazi]'); if (link) link.remove();
  $('#scene-out').textContent = ok ? 'Doğru anladın.' : voice ? 'Repliklerin Türkçesine bak, sonra bir daha dinle.' : 'Repliklerin Türkçesine bak.';
}
function sayAll(lines, rate = .85) {
  if (!synth) return;
  const who = [...new Set(lines.map(l => l.who))];
  lines.forEach((l, i) => say(l.en, rate, { pitch: who.indexOf(l.who) ? 1.2 : .9, more: i > 0 }));
}
const saveRun = () => keep(lessonKey(), JSON.stringify(quiz.run));

function lessonShow() {
  const run = quiz.run, l = Lesson.get(run.id);
  if (synth) synth.cancel();
  if (run.at >= run.items.length) return lessonEnd();
  // Yalnızca açılıp bakılan ders yarım sayılmaz.
  if (run.step || run.at) saveRun();
  if (run.step < 3) {
    quiz.at = run.step;
    const go = (text, back) => `<div class="end"><button class="btn" data-act="ders-step" data-to="1">${text}</button>${back ? '<button class="btn quiet" data-act="ders-step" data-to="-1">Geri</button>' : ''}</div>`;
    if (run.step === 0) return frame(`<p class="soft small part">${lessonNo(l)}. ders</p><h1 class="ask">${esc(l.title)}</h1>
      ${voice ? `<button class="btn quiet" data-act="ders-talk">${icon('ses')} Konuşmayı dinle</button>` : ''}
      <ul class="talk">${l.talk.map((x, i) => `<li><small>${esc(x.who)}</small><button data-act="ders-line" data-i="${i}" aria-expanded="false"><span lang="en">${esc(x.en)}</span><em hidden>${esc(x.tr)}</em></button></li>`).join('')}</ul>
      <p class="soft small">Türkçesini görmek ve dinlemek için cümleye dokun.</p>${go('Kurala geç')}`);
    if (run.step === 1) return frame(`<h1 class="ask">Kural</h1>${l.rule.map(r => `<p>${fmt(r)}</p>`).join('')}
      <ul class="rows plain">${l.samples.map(x => `<li><strong lang="en">${esc(x.en)}</strong>${esc(x.tr)}</li>`).join('')}</ul>
      <h2>Buna dikkat</h2>${l.traps.map(t => `<div class="trap"><p><s lang="en">${esc(t.bad)}</s></p><p><strong lang="en">${esc(t.good)}</strong></p><p>${esc(t.why)}</p></div>`).join('')}${go('Kelimelere geç', 1)}`);
    const ws = lessonWords(l), left = ws.filter(w => !E.find(state, w.en)).length;
    return frame(`<h1 class="ask">Bu dersin kelimeleri</h1><p class="soft small">Bilmediklerini listene ekle, günlük testlerde karşına çıksınlar.</p>
      <ul class="rows words">${ws.map(w => `<li class="pal"><button class="mini" data-act="say" data-text="${esc(w.en)}" aria-label="${esc(w.en)} dinle">${icon('ses')}</button><span><strong lang="en">${esc(w.en)}</strong>${esc(w.tr)}</span>${E.find(state, w.en) ? '<small>Listende</small>' : `<button class="mini" data-act="ders-word" data-en="${esc(w.en)}">Ekle</button>`}</li>`).join('')}</ul>
      ${left > 1 ? `<button class="btn quiet" data-act="ders-words">Hepsini listeme ekle (${left})</button>` : ''}${go('Sorulara geç', 1)}`);
  }
  const id = run.items[run.at], q = Lesson.ask(id), again = run.at >= Lesson.total(run);
  quiz.at = 3 + Math.min(run.at, Lesson.total(run));
  const s = quiz.q = { q, done: false, tried: false, put: [], shown: Date.now() };
  const lead = again ? '<p class="soft small part">Az önce kaçırdığın soru</p>' : !id.startsWith(run.id + '-') && run.mode !== 'unit' ? '<p class="soft small part">Eski derslerden</p>' : '';
  const listen = `<div class="card short"><button data-act="ders-hear">${icon('ses')}Dinle</button></div>`;
  const foot = `<p id="hint" role="status" hidden></p><div id="act">ACT</div><div id="out"></div>`, dunno = '<button type="button" class="btn quiet" data-act="ders-give">Bilmiyorum</button>';
  const mute = '<button type="button" class="link" data-act="ders-mute">Şu an dinleyemiyorum</button>';
  if (q.opts) {
    s.opts = E.shuffle(q.opts, Math.random);
    const gap = q.type === 't' && q.q.includes('___');
    frame(`${lead}${q.type === 'l' ? `<h1 class="ask">Hangisini duydun?</h1>${listen}` : `<p class="soft part">${gap ? 'Boşluğa hangisi gelir?' : q.opts.some(o => /[çğışöü]/i.test(o)) ? 'Anlamı hangisi?' : 'İngilizcesi hangisi?'}</p><h1 class="ask">${esc(q.q.replace('___', '____'))}</h1>`}
      <div class="opts">${s.opts.map((o, i) => `<button data-act="ders-pick" data-i="${i}">${esc(o)}</button>`).join('')}</div>${foot.replace('ACT', q.type === 'l' ? mute : '')}`);
  } else if (q.type === 'b') {
    s.tiles = Lesson.tiles(q, Math.random);
    frame(`${lead}<p class="soft part">Kelimeleri sırala, biri fazladan</p><h1 class="ask">${esc(q.tr)}</h1><div id="built" role="status"></div>
      <div id="tiles">${s.tiles.map((t, i) => `<button data-act="ders-tile" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      ${foot.replace('ACT', `<div class="pair"><button class="btn quiet" data-act="ders-back">Geri al</button><button class="btn" data-act="ders-check">Kontrol et</button></div>${dunno.replace('btn quiet"', 'btn quiet" style="margin-top:10px"')}`)}`);
    lessonTiles();
  } else {
    const head = { g: () => `<p class="soft part">Boşluğu doldur</p><h1 class="ask" lang="en">${esc(q.q.replace('___', '____'))}</h1><p>${esc(q.tr)}</p>`,
      c: () => `<p class="soft part">İngilizcesini yaz</p><h1 class="ask">${esc(q.tr)}</h1>`, e: () => `<h1 class="ask">Duyduğunu yaz</h1>${listen}` }[q.type]();
    frame(`${lead}${head}<form id="ders-typed"><input id="answer" aria-label="Cevabın" lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
      ${foot.replace('ACT', `<button class="btn">Kontrol et</button>${dunno}${q.type === 'e' ? mute : ''}`).replace('<div id="out"></div>', '')}</form><div id="out"></div>`);
    $('#answer').focus();
  }
  if (q.type === 'l' || q.type === 'e') say(Lesson.full(q), .85);
}
const lessonWords = l => l.words.map(en => READY.get(E.normEn(en)));
function lessonAdd(list) {
  let n = 0;
  for (const w of list) if (E.add(state, w, new Date()).word) { n++; logPick(w.en); state.known = state.known.filter(k => k !== w.en); }
  save(); const y = full.scrollTop; lessonShow(); full.scrollTop = y; toast(n === 1 ? `${list[0].en} listene eklendi` : `${n} kelime listene eklendi`, true);
}
function lessonTiles() {
  const s = quiz.q, got = s.put.map(i => s.tiles[i]);
  $('#built').textContent = got.join(' ') || 'Kelimelere sırayla dokun';
  full.querySelectorAll('#tiles button').forEach((b, i) => { b.disabled = s.done || s.put.includes(i); });
  const c = full.querySelector('[data-act=ders-check]'); if (c) c.disabled = full.querySelector('[data-act=ders-back]').disabled = !got.length;
}
function lessonTyped() {
  const s = quiz.q, input = $('#answer'), hint = $('#hint'); if (s.done) return;
  if (!input.value.trim()) return input.focus();
  const r = Lesson.check(s.q, input.value);
  if (r === 'close' && !s.tried) { s.tried = true; hint.hidden = false; hint.textContent = 'Az kaldı, bir harf hatası var. Bir kez daha dene.'; return input.focus(); }
  lessonSettle(r === 'right');
}
function lessonSettle(ok) {
  const s = quiz.q, run = quiz.run; if (s.done) return;
  s.done = true;
  const q = s.q, id = run.items[run.at], text = Lesson.full(q), more = (q.accept || []).slice(1).filter(a => q.type !== 'g');
  if (Lesson.answer(run, ok)) {
    const d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 };
    d[ok ? 'right' : 'wrong']++; save();
  }
  if (run.at < run.items.length) saveRun();
  if ($('#answer')) $('#answer').disabled = true;
  $('#act').remove(); $('#hint').hidden = true; if (s.tiles) lessonTiles();
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}" role="status"><strong>${ok ? 'Doğru' : 'Doğrusu'}: <span lang="en">${esc(text)}</span></strong>${q.tr ? `<p>${esc(q.tr)}</p>` : ''}${!ok && more.length ? `<p class="small">Bu da olur: ${esc(more.join(', '))}</p>` : ''}${ok ? '' : `<p>${fmt(Lesson.get(id.split('-')[0]).notes[q.note])}</p>`}</div>
    <button class="btn" data-act="ders-next">Devam</button>`;
  if (!/[çğışöü]/i.test(text)) say(text);
  const b = $('#out .btn'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
}
function lessonPick(i) {
  const s = quiz.q; if (s.done || Date.now() - s.shown < 250) return;
  full.querySelectorAll('.opts button').forEach((b, k) => { b.disabled = true; if (s.opts[k] === s.q.right) b.className = 'ok'; else if (k === i) b.className = 'bad'; });
  lessonSettle(s.opts[i] === s.q.right);
}
function lessonEnd() {
  const run = quiz.run, first = run.mode !== 'unit' && !Lesson.record(state, run.id), ok = Lesson.finish(state, run, today()), next = Lesson.next(state, grammarLevel()), n = Lesson.total(run);
  const gaps = ok && run.mode !== 'unit' ? Gap.open(state, today()).filter(g => !(g.steps & Gap.LESSON) && GAPS[g.key][2].some(x => x.split(' ').pop() === run.id)) : []; if (gaps.length) Gap.lessonDone(state, run.id, today(), grammarLevel());
  save(); dropLesson(); quiz.at = quiz.items.length;
  const score = `${run.right} / ${n} doğru`, need = Lesson.PASS[run.mode], again = Lesson.record(state, run.id);
  const goNext = next ? `<button class="btn" data-act="ders" data-id="${next.id}">Sıradaki ders: ${esc(next.title)}</button>` : '';
  const say1 = run.mode === 'unit' ? (ok ? 'Ünite tamam. Bildiklerin üç gün sonra kısaca yoklanacak.' : `Geçmek için ${need} doğru gerekiyor. Aşağıdaki derslere bakıp yeniden deneyebilirsin.`)
    : run.mode === 'review' ? (ok ? again.due ? `Aklında kalmış. Bir sonraki tekrar: ${longDay(again.due)}.` : 'Bu ders artık oturdu, tekrar sorulmayacak.' : `Biraz unutulmuş. ${longDay(again.due)} günü yine soracağım.`)
    : !ok ? `Geçmek için ${need} doğru gerekiyor. Zorlandığın bölümden 6 soru daha çözersen ders tamam olur.` : first ? 'Ders tamam. Yarın beş soruyla tekrar gelecek.' : 'Bir kez daha tamamladın.';
  const hard = [...new Set(run.wrong.map(id => id.split('-')[0]))].map(Lesson.get), notes = [...new Set(run.wrong.map(id => Lesson.get(id.split('-')[0]).notes[Lesson.ask(id).note]))];
  frame(`${card(goat(ok ? 'sevinc' : 'destek') + (ok ? 'Bitti' : 'Az kaldı'), score, `<p>${say1}</p>`)}${bump('pg', 10 * run.right / n)}${gaps.map(g => gapLine(g.key, false)).join('')}${run.mode === 'unit' || !ok ? '' : sceneBlock(run.id)}
    ${notes.length ? `<h2>Aklında kalsın</h2><ul class="plainlist">${notes.slice(0, 5).map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}
    ${run.mode === 'unit' && !ok ? `<h2>Zorlandığın dersler</h2><ul class="rows">${hard.map(l => `<li><button data-act="ders" data-id="${l.id}"><span><strong>${esc(l.title)}</strong>${esc(l.goal)}</span></button></li>`).join('')}</ul>` : ''}
    <div class="end">${!ok && (run.mode === 'lesson' || run.mode === 'weak') ? `<button class="btn" data-act="ders-weak" data-id="${run.id}" data-weak="${Lesson.weakParts(run)}">Zorlandığım yeri çalış</button>` : run.mode === 'unit' && !ok ? '' : goNext}
      <button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* Okuma parçaları: N. ünitenin metni rN kimliğiyle durur, bitince ders kayıtlarının yanına yazılır. */
const readOf = u => READINGS.find(r => r.id === 'r' + u.id.slice(1));
const listenOf = u => LISTENINGS.find(d => d.id === 'd' + u.id.slice(1));
// Ünitenin üç çalışması: okuma (r), dinleme (d), konuşma (k). Konuşma, dinlemedeki diyaloğu kullanır.
const extras = u => { const r = readOf(u), d = listenOf(u); return [
  { act: 'oku', id: r.id, sign: 'notes', name: `Okuma: ${r.title}`, about: 'Kısa metin, 3 soru' },
  { act: 'dinle', id: d.id, sign: 'ses', name: `Dinleme: ${d.title}`, about: 'Kısa konuşma, 3 soru' },
  { act: 'konus', id: 'k' + u.id.slice(1), sign: 'mikrofon', name: `Konuşma: ${d.title}`, about: 'Aynı konuşmada sıra sende' }]; };
// Dersleri biten ünitelerde yapılmamış ilk çalışma
const extraNext = () => UNITS.filter(u => u.lessons.every(id => Lesson.record(state, id))).flatMap(extras).find(x => !Lesson.record(state, x.id));
const extraRows = u => `<ul class="rows ders">${extras(u).map(x => { const done = Lesson.record(state, x.id);
  return `<li><button data-act="${x.act}" data-id="${x.id}"><i class="${done ? 'on' : ''}">${icon(done ? 'tamam' : x.sign)}</i><span><strong>${esc(x.name)}</strong>${x.about}</span><small>${done ? '<span class="vh">Tamam</span>' : ''}</small></button></li>`; }).join('')}</ul>`;
const extraDone = id => { if (!Lesson.record(state, id)) { state.lessons.push({ id, done: today(), stage: Lesson.GAPS.length, due: 0 }); save(); } };
const readText = r => r.paras.map((p, i) => `<p class="oku">${p.map((s, k) => `${s.who ? `<b>${esc(s.who)}:</b> ` : ''}<span role="button" tabindex="0" lang="en" data-act="oku-cumle" data-at="${i}-${k}" aria-expanded="false">${esc(s.en)}</span> <em hidden>${esc(s.tr)} </em>`).join('')}</p>`).join('');
// Ünitelerin ve iş İngilizcesinin metinleri ile konuşmaları aynı ekranları kullanır.
const textOf = id => [...READINGS, ...WORK_MAILS, ...WORK.map(w => w.set)].find(x => x.id === id), talkOf = id => [...LISTENINGS, ...WORK.map(w => w.talk).filter(Boolean)].find(x => x.id === id);
const atWork = id => +id.slice(1) > 100;
function workHome() {
  dropTake(); if (synth) synth.cancel(); openFull('view', { items: Array(1) });
  const row = (act, id, sign, name, about) => { const done = Lesson.record(state, id); return `<li><button data-act="${act}" data-id="${id}"><i class="${done ? 'on' : ''}">${icon(done ? 'tamam' : sign)}</i><span><strong>${esc(name)}</strong>${about}</span><small>${done ? '<span class="vh">Tamam</span>' : ''}</small></button></li>`; };
  frame(`<h1 class="ask">İş İngilizcesi</h1><p>Önce kalıpları öğren, sonra aynı konuda dinle ve konuş.</p>
    ${WORK.map((w, i) => `<h2>${i + 1}. ${esc(w.title)}</h2><p class="soft small">${esc(w.about)}</p><ul class="rows ders">${row('oku', w.set.id, 'list', 'Kalıplar', '8 kalıp, 5 soru')}${w.talk ? row('dinle', w.talk.id, 'ses', `Dinleme: ${w.talk.title}`, 'Kısa konuşma, 3 soru') + row('konus', 'k' + w.n, 'mikrofon', `Konuşma: ${w.talk.title}`, 'Aynı konuşmada sıra sende') : WORK_MAILS.map(m => row('oku', m.id, 'notes', `Okuma: ${m.title}`, 'E-posta, 3 soru')).join('')}</ul>`).join('')}
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function readOpen(id) {
  const r = textOf(id);
  quiz = { mode: 'okuma', r, items: Array(r.asks.length + 1), at: 0, right: 0, missed: [] };
  full.hidden = false; document.body.style.overflow = 'hidden';
  if (r.phrases) return frame(`<p class="soft small part">Kalıplar</p><h1 class="ask">${esc(r.title)}</h1><p class="soft small">Dinle, sesli tekrar et. Sonra hangi durumda ne diyeceğini soracağım.</p>
    <ul class="rows words">${r.paras.flat().map(l => `<li class="pal"><button class="mini" data-act="say" data-text="${esc(l.en)}" aria-label="Dinle">${icon('ses')}</button><span><strong lang="en">${esc(l.en)}</strong>${esc(l.tr)}</span></li>`).join('')}</ul><div class="end"><button class="btn" data-act="oku-sonra">Sorulara geç</button></div>`);
  frame(`<p class="soft small part">Okuma</p><h1 class="ask">${esc(r.title)}</h1>${voice ? `<button class="btn quiet" data-act="oku-dinle">${icon('ses')} Metni dinle</button>` : ''}
    ${readText(r)}<p class="soft small">Türkçesini görmek ve dinlemek için cümleye dokun.</p><div class="end"><button class="btn" data-act="oku-sonra">Sorulara geç</button></div>`);
}
function listenOpen(id) {
  const r = talkOf(id), who = [...new Set(r.paras.flat().map(l => l.who))];
  quiz = { mode: 'dinleme', r, items: Array(r.asks.length + 1), at: 0, right: 0, missed: [] };
  full.hidden = false; document.body.style.overflow = 'hidden';
  frame(`<p class="soft small part">Dinleme</p><h1 class="ask">${esc(r.title)}</h1><p>${esc(who.join(' ve '))} konuşuyor.${voice ? ' İstediğin kadar dinle, metin sorulardan sonra açılır.' : ''}</p>
    ${voice ? listenButtons : `<p class="warn">Bu cihazda İngilizce ses bulunamadı. Konuşmayı buradan okuyabilirsin.</p>${readText(r)}`}<div class="end"><button class="btn" data-act="oku-sonra">Sorulara geç</button></div>`);
}
function readNextStep() {
  const r = quiz.r, n = quiz.at++;
  if (synth) synth.cancel();
  if (n >= r.asks.length) return readEnd();
  const a = r.asks[n]; quiz.q = { a, opts: E.shuffle(a.opts, Math.random), done: false, shown: Date.now() };
  frame(`<p class="soft small part">Soru ${n + 1} / ${r.asks.length}</p><h1 class="ask">${esc(a.q)}</h1>
    <div class="opts">${quiz.q.opts.map((o, i) => `<button data-act="oku-sec" data-i="${i}">${esc(o)}</button>`).join('')}</div><div id="out"></div>
    ${quiz.mode === 'dinleme' && voice ? listenButtons : `<details><summary>${r.phrases ? 'Kalıplara bak' : 'Metne bak'}</summary>${readText(r)}</details>`}`);
}
function readPick(i) {
  const s = quiz.q, right = s.a.opts[0], ok = s.opts[i] === right; if (s.done || Date.now() - s.shown < 250) return;
  s.done = true; if (ok) quiz.right++;
  const d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 };
  d[ok ? 'right' : 'wrong']++; save();
  full.querySelectorAll('.opts button').forEach((b, k) => { b.disabled = true; if (s.opts[k] === right) b.className = 'ok'; else if (k === i) b.className = 'bad'; });
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}" role="status"><strong>${ok ? 'Doğru' : `Doğrusu: ${esc(right)}`}</strong></div><button class="btn" data-act="oku-sonra">Devam</button>`;
  const b = $('#out .btn'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
}
function readEnd() {
  const r = quiz.r, n = r.asks.length;
  extraDone(r.id);
  quiz.at = quiz.items.length;
  const back = atWork(r.id) ? '<button class="btn quiet" data-act="is">Öteki iş konuları</button>' : '';
  if (r.phrases) { const t = talkOf('d' + r.id.slice(1)), mail = WORK_MAILS[0];
    return frame(`${card(goat(quiz.right > 3 ? 'sevinc' : 'destek') + 'Bitti', `${quiz.right} / ${n} doğru`, `<p>${quiz.right === n ? 'Hepsinde doğru kalıbı seçtin.' : 'Kalıplara bir kez daha bak, sonra yeniden dene.'}</p>`)}${bump('pv', 10 * quiz.right / n)}
      <div class="end">${t ? `<button class="btn" data-act="dinle" data-id="${t.id}">Şimdi dinle: ${esc(t.title)}</button>` : `<button class="btn" data-act="oku" data-id="${mail.id}">Şimdi oku: ${esc(mail.title)}</button>`}<button class="btn quiet" data-act="oku" data-id="${r.id}">Kalıpları yeniden çalış</button>${back}<button class="btn quiet" data-act="close">Bitir</button></div>`); }
  if (quiz.mode === 'dinleme') return frame(`${card('Bitti', `${quiz.right} / ${n} doğru`, `<p>${quiz.right === n ? 'Konuşmanın tamamını anlamışsın.' : 'Kaçırdığın yeri bulmak için metne bakarak yeniden dinle.'}</p>`)}${bump('pl', 10 * quiz.right / n)}
    <h2>Konuşmanın metni</h2><p class="soft small">Türkçesini görmek${voice ? ' ve dinlemek' : ''} için cümleye dokun.</p>${voice ? listenButtons : ''}${readText(r)}
    <div class="end"><button class="btn" data-act="konus" data-id="k${r.id.slice(1)}">Şimdi sen konuş</button>${back}<button class="btn quiet" data-act="close">Bitir</button></div>`);
  const next = Lesson.next(state, grammarLevel()), ws = r.words.map(w => READY.get(E.normEn(w)));
  frame(`${card('Bitti', `${quiz.right} / ${n} doğru`, `<p>${quiz.right === n ? 'Metnin tamamını anlamışsın.' : 'Kaçırdığın yeri görmek için metne bir daha bakabilirsin.'}</p>`)}${bump('pr', 10 * quiz.right / n)}
    <h2>Metindeki kelimeler</h2><p class="soft small">Bilmediklerini listene ekle, günlük testlerde karşına çıksınlar.</p>
    <ul class="rows words">${ws.map(w => `<li class="pal"><button class="mini" data-act="say" data-text="${esc(w.en)}" aria-label="${esc(w.en)} dinle">${icon('ses')}</button><span><strong lang="en">${esc(w.en)}</strong>${esc(w.tr)}</span>${E.find(state, w.en) ? '<small>Listende</small>' : `<button class="mini" data-act="oku-kelime" data-en="${esc(w.en)}">Ekle</button>`}</li>`).join('')}</ul>
    <div class="end">${next && !back ? `<button class="btn" data-act="ders" data-id="${next.id}">Sıradaki ders: ${esc(next.title)}</button>` : ''}<button class="btn quiet" data-act="oku" data-id="${r.id}">Metni yeniden oku</button>${back}<button class="btn quiet" data-act="close">Bitir</button></div>`);
}
const listenButtons = `<div class="pair"><button class="btn quiet" data-act="oku-dinle">${icon('ses')} Dinle</button><button class="btn quiet" data-act="oku-dinle" data-rate=".6">${icon('ses')} Yavaş</button></div>`;

/* Konuşma: diyalogda ikinci kişinin yerine geçilir. Kayıt yalnızca bellekte durur, hiçbir yere gönderilmez. */
const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
let rec = null, take = null; // rec: süren kayıt, take: son kaydın adresi ve çaları
function dropTake() {
  stopEar();
  if (rec) { const r = rec; rec = null; clearTimeout(r.timer); r.dead = true; if (r.m && r.m.state !== 'inactive') r.m.stop(); if (r.stream) r.stream.getTracks().forEach(t => t.stop()); }
  if (take) { take.player.pause(); URL.revokeObjectURL(take.url); take = null; }
}
function speakOpen(id) {
  dropTake(); if (synth) synth.cancel();
  const r = talkOf('d' + id.slice(1)), all = r.paras.flat(), me = all[1].who, turns = [];
  let before = [];
  for (const l of all) if (l.who === me) { turns.push({ before, line: l }); before = []; } else before.push(l);
  quiz = { mode: 'konusma', id, r, me, turns, marks: {}, items: Array(turns.length + 1), at: 0, missed: [] };
  full.hidden = false; document.body.style.overflow = 'hidden';
  frame(`<p class="soft small part">Konuşma</p><h1 class="ask">${esc(r.title)}</h1><p>Bu konuşmada <b>${esc(me)}</b> sensin. ${voice ? 'Karşındakini dinle' : 'Karşındakinin cümlesini oku'}, sonra kendi cümleni yüksek sesle söyle.</p>
    <p class="soft small">${canRecord() ? 'İstersen sesini kaydedip örnekle karşılaştırabilirsin. Telefonun mikrofon izni ister. Kaydın hiçbir yere gönderilmez, sıradaki cümleye geçince silinir.' + (canTalk ? ' "Söylediğimi kontrol et" ise sesini yazıya çevirmesi için tarayıcının üreticisine (Google ya da Apple gibi) gönderebilir.' : '') : 'Bu tarayıcı ses kaydı yapamıyor. Cümleleri yüksek sesle söyleyerek çalışabilirsin.'}</p>
    <div class="end"><button class="btn" data-act="konus-sonra">Başla</button></div>`);
}
function speakNext() {
  dropTake(); if (synth) synth.cancel();
  const n = quiz.at++, t = quiz.turns[n];
  if (!t) {
    const m = Object.values(quiz.marks);
    extraDone(quiz.id); quiz.at = quiz.items.length;
    return frame(`${card('Bitti', 'Konuşmayı tamamladın', '<p>Bir daha denersen cümlelere bakmadan söylemeye çalış.</p>')}${m.length === quiz.turns.length ? bump('ps', 10 * m.reduce((a, b) => a + b, 0) / m.length) : canTalk ? '<p class="soft small">Bütün cümlelerinde "Söylediğimi kontrol et" dersen konuşma puanın da işlenir.</p>' : ''}
      <div class="end"><button class="btn quiet" data-act="konus" data-id="${quiz.id}">Yeniden konuş</button>${atWork(quiz.id) ? '<button class="btn quiet" data-act="is">Öteki iş konuları</button>' : ''}<button class="btn quiet" data-act="close">Bitir</button></div>`);
  }
  const line = l => `<p class="oku"><b>${esc(l.who)}:</b> <span lang="en">${esc(l.en)}</span> <em>${esc(l.tr)}</em></p>`;
  frame(`<p class="soft small part">Cümle ${n + 1} / ${quiz.turns.length}</p>${t.before.map(line).join('')}
    <div class="card"><p>Sıra sende</p><div class="word long" lang="en">${esc(t.line.en)}</div><p>${esc(t.line.tr)}</p></div>
    ${voice ? `<button class="btn quiet" data-act="konus-ornek">${icon('ses')} Örneği dinle</button>` : ''}
    ${canTalk ? `<button class="btn quiet" data-act="konus-kontrol">${icon('mikrofon')} <span>Söylediğimi kontrol et</span></button><div id="heard" role="status"></div>` : ''}
    ${canRecord() ? `<button class="btn quiet" data-act="konus-kayit">${icon('mikrofon')} <span>Sesimi kaydet</span></button><div id="out" role="status"></div>` : ''}
    <div class="end"><button class="btn" data-act="konus-sonra">Söyledim, devam</button></div>`);
  if (t.before.length) sayAll(t.before);
}
async function speakRecord(b) {
  const label = b.querySelector('span'), out = $('#out');
  if (rec) { if (rec.m && rec.m.state !== 'inactive') rec.m.stop(); return; }
  dropTake(); if (synth) synth.cancel(); out.innerHTML = '';
  const r = rec = { dead: false }, chunks = [];
  try {
    r.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (r.dead) return r.stream.getTracks().forEach(t => t.stop());
    r.m = new MediaRecorder(r.stream);
    r.m.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    r.m.onstop = () => {
      r.stream.getTracks().forEach(t => t.stop()); clearTimeout(r.timer);
      if (r.dead) return;
      rec = null; label.textContent = 'Yeniden kaydet';
      if (!chunks.length) { out.innerHTML = '<p class="warn">Ses alınamadı, bir daha dene.</p>'; return; }
      const url = URL.createObjectURL(new Blob(chunks, { type: r.m.mimeType }));
      take = { url, player: new Audio(url) };
      out.innerHTML = `<button class="btn quiet" data-act="konus-dinle">${icon('ses')} Kaydımı dinle</button>`;
    };
    r.m.start(); label.textContent = 'Bitir'; r.timer = setTimeout(() => { if (r.m.state !== 'inactive') r.m.stop(); }, quiz.recMax || 20000);
    out.innerHTML = '<p class="soft small">Kaydediyor, şimdi konuş.</p>';
  } catch (e) {
    if (r.stream) r.stream.getTracks().forEach(t => t.stop());
    if (r.dead) return;
    rec = null; label.textContent = 'Sesimi kaydet';
    out.innerHTML = `<p class="warn">${e.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Kaydetmeden de cümleyi yüksek sesle söyleyip devam edebilirsin.' : 'Mikrofon açılamadı. Kaydetmeden de devam edebilirsin.'}</p>`;
  }
}
function speakCheck(b) {
  const label = b.querySelector('span'), out = $('#heard'), n = quiz.at - 1, line = quiz.turns[n].line;
  if (ear) return earDone();
  dropTake(); if (synth) synth.cancel();
  listenMe(b, {
    done(texts) {
      label.textContent = 'Bir daha söyle';
      const best = texts.map(t => ({ t, ...Talk.match(line.en, t) })).sort((x, y) => y.part - x.part)[0];
      quiz.marks[n] = Math.max(quiz.marks[n] || 0, best.part);
      out.innerHTML = `<div class="result ${best.part >= .8 ? 'ok' : ''}"><strong>${points(Math.round(best.part * 100) / 10)} / 10</strong><p>Duyduğum: <span lang="en">${esc(best.t)}</span></p>${best.miss.length ? `<p class="small">Duyamadıklarım: <span lang="en">${esc(best.miss.join(', '))}</span></p>` : ''}</div>`;
    },
    fail(text) { if (canTalk) label.textContent = 'Söylediğimi kontrol et'; else b.remove(); out.innerHTML = `<p class="warn">${text}</p>`; }
  });
}

/* Yazma: taslak bu cihazda durur, kişi notlarına kaydederse eşitlenir. */
const drafted = () => { try { return JSON.parse(keep(store() + '.yazi')) || {}; } catch (e) { return {}; } };
const draftKeep = (id, text) => { const d = drafted(); if (text.trim()) d[id] = text; else delete d[id]; keep(store() + '.yazi', JSON.stringify(d)); };
const lengthLine = (w, n) => `${n} kelime. ${n < w.words[0] ? `En az ${w.words[0]} kelime yaz.` : n > w.words[1] ? `Hedef en çok ${w.words[1]} kelime, kısaltmayı dene.` : 'Uzunluğu uygun.'}`;
function writeHome() {
  dropTake(); if (synth) synth.cancel(); openFull('yazma', { items: Array(2) }); const mine = drafted();
  frame(`<h1 class="ask">Yazma</h1><p>Bir görev seç ve İngilizce yaz. Befu sık yapılan hataları gösterir, sonra örnek metni açar.</p>
    ${Engine.LEVELS.filter(l => WRITES.some(w => w.level === l)).map(l => `<h2>${l}</h2><ul class="rows ders">${WRITES.filter(w => w.level === l).map(w => { const done = Lesson.record(state, w.id);
      return `<li><button data-act="yaz-ac" data-id="${w.id}"><i class="${done ? 'on' : ''}">${icon(done ? 'tamam' : 'notes')}</i><span><strong>${esc(w.title)}</strong>${w.words[0]}-${w.words[1]} kelime${!done && mine[w.id] ? ', yarım kaldı' : ''}</span><small>${done ? '<span class="vh">Tamam</span>' : ''}</small></button></li>`; }).join('')}</ul>`).join('')}
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function writeOpen(id) {
  chatLive(); const w = Writing.get(id), text = drafted()[id] || ''; openFull('yazma', { items: Array(2), w });
  frame(`<p class="soft small part">Yazma, ${w.level}</p><h1 class="ask">${esc(w.title)}</h1><p>${esc(w.ask)}</p><ul class="plainlist">${w.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <details><summary>İşine yarayacak kalıplar</summary><ul class="plainlist" lang="en">${w.use.map(u => `<li>${esc(u)}</li>`).join('')}</ul></details>
    <form id="write-form"><textarea id="yazi" lang="en" aria-label="Metnin" aria-describedby="sayac" maxlength="4000" rows="9" autocorrect="off" spellcheck="false">${esc(text)}</textarea>
      <p id="sayac" class="soft small">${lengthLine(w, Writing.count(text))}</p><div id="out" role="status"></div><button class="btn">Kontrol et</button></form>
    <button class="btn quiet" data-act="yaz-ornek" id="ornek" style="margin-top:10px" hidden>Bitirdim, örneği göster</button>
    <p class="soft small">Metnin, yapay zekâya okutmazsan bu cihazda kalır. Notlarına kaydedersen hesabına da eklenir.</p>`);
}
function writeCheck() {
  const w = quiz.w, text = $('#yazi').value; if (!text.trim()) return $('#yazi').focus();
  draftKeep(w.id, text);
  const n = Writing.count(text), list = Writing.check(text), used = Writing.used(w, text);
  $('#out').innerHTML = `<div class="result ${list.length ? '' : 'ok'}"><strong>${list.length ? `Bakman gereken ${list.length} yer var` : 'Sık yapılan hatalardan birini bulmadım'}</strong>
    ${list.map(x => `<p>${x.found.length ? `<b lang="en">${x.found.map(esc).join(', ')}</b><br>` : ''}${x.why}</p>`).join('')}<p>${lengthLine(w, n)}${used.length ? ` Kullandığın kalıplar: <span lang="en">${used.map(esc).join(', ')}</span>.` : ''}</p></div>
    <p class="soft small">Bu denetim yalnızca bilinen hataları arar, her yanlışı göremez. ${list.length ? 'Düzeltip yeniden kontrol edebilirsin.' : 'Metnini bir de sen baştan oku.'}</p>`;
  if (readOn && signedIn() && n >= 10) $('#out').insertAdjacentHTML('beforeend', '<div id="oku"></div><button type="button" class="btn quiet" data-act="yaz-oku">Yapay zekâ da okusun</button><p class="soft small">Basarsan metnin Anthropic şirketine gönderilir. Adres, telefon ve şifre gibi özel bilgiler yazma.</p>');
  $('#ornek').hidden = n < Math.ceil(w.words[0] / 2);
}
function writeSample() {
  const w = quiz.w, text = $('#yazi').value; draftKeep(w.id, text); quiz.text = text; extraDone(w.id); quiz.at = 2;
  const paras = s => s.split(/\n+/).filter(Boolean).map(p => `<p class="oku" lang="en">${esc(p)}</p>`).join('');
  frame(`<h1 class="ask">Karşılaştır</h1><h2>Senin metnin</h2>${paras(text)}<h2>Örnek metin</h2>${voice ? `<button class="btn quiet" data-act="yaz-dinle">${icon('ses')} Örneği dinle</button>` : ''}${paras(w.sample)}
    <h2>Kendine sor</h2><ul class="plainlist">${w.points.map(p => `<li>${esc(p)}: yazdın mı?</li>`).join('')}<li>Örnekten alıp kendi metninde kullanabileceğin bir cümle var mı?</li></ul><p id="hint" role="status"></p>
    <div class="end"><button class="btn" data-act="yaz-not">Metnimi notlarıma kaydet</button><button class="btn quiet" data-act="yaz-ac" data-id="${w.id}">Metnimi düzelt</button><button class="btn quiet" data-act="yazma">Öteki görevler</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
}
function writeNote(b) {
  state.notes.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), title: `Yazma: ${quiz.w.title}`, text: quiz.text, at: Date.now() }); save();
  b.remove(); $('#hint').textContent = 'Notlarına kaydedildi.';
}

/* Yapay zekâ ile sohbet: yalnızca giriş yapmış kişiye, sunucu hazırsa görünür. Konuşma saklanmaz. */
let sayOn = false; // sunucu cevabın sesini cümle cümle akıtabiliyor mu?
let voiceOn = false; // sunucu sesi yazıya, yazıyı doğal sese çevirebiliyor mu?
let drillOn = false; // eksiğe özel yeni cümle yazabiliyor mu?
let chatOn = null, readOn = false; // null: sorulmadı, false: kapalı, true: açık. readOn: yazma görevlerini de okur
let recallOn = false, placeOn = false, ownOn = false, wordsOn = false;
function chatAsk() {
  if (chatOn !== null || !CONFIG.sohbet || !signedIn()) return;
  chatOn = false; Api.chatReady().then(r => { chatOn = !!r.ready; readOn = chatOn && !!r.write; ownOn = chatOn && !!r.own; wordsOn = chatOn && !!r.words; drillOn = chatOn && !!r.drill; voiceOn = chatOn && !!r.voice && Ses.can(); sayOn = voiceOn && !!r.say; placeOn = chatOn && !!r.level; recallOn = chatOn && !!r.recall; if (chatOn && full.hidden && ['home', 'tests', 'words'].includes(tab)) render(); }, () => { chatOn = null; });
}
// Sohbetle seviye tespiti açık mı?
function askChat() { chatAsk(); return placeOn && signedIn(); }
// Yapay zekâ kullanılabilir mi?
function chatLive() { if (!CONFIG.sohbet || !signedIn()) return false; chatAsk(); return !!chatOn; }
// Yapay zekânın konuşma düzeyi: kişi elle seçmediyse son sohbetlerinde gösterdiği, sohbeti yoksa testteki seviye. Sunucu bunun bir tık üstünde konuşur ve sohbet sırasında kendini ayarlar.
const aiFixed = () => { const l = keep(store() + '.zorluk'); return E.LEVELS.includes(l) ? l : ''; }, aiAuto = () => Sohbet.ease(state, Sohbet.shown(state) || grammarLevel() || 'A1'), aiLevel = () => aiFixed() || aiAuto();
const EASE = { A1: 'çok basit, kısa cümleler', A2: 'basit cümleler', B1: 'günlük, anlaşılır', B2: 'doğal', C1: 'zengin', C2: 'ana dili gibi' };
function levelPickBox() {
  const now = aiFixed(), own = grammarLevel();
  return `<label>Ne kadar zor konuşsun?<select id="duzey"><option value="">Bana göre ayarlasın (önerilen)</option>${E.LEVELS.map(l => `<option value="${l}"${l === now ? ' selected' : ''}>${l}, ${EASE[l]}</option>`).join('')}</select></label>${now ? '' : '<p class="soft small">Konuşmana bakar ve hep bir tık üstünde konuşur: anlarsın ama yeni bir şey de öğrenirsin. Zorlanırsan kolaylaşır, rahatladıkça yükselir.</p>'}${own ? '<p class="soft small">Seviyen yanlış görünüyorsa, örneğin testi başkası çözdüyse, o testi <button class="link" data-act="growth">Gelişimim</button> ekranından sil.</p>' : ''}`;
}
// Yalnızca bu sohbette bir düzey aşağı iner.
function aiEasier() {
  const c = quiz && quiz.c, i = c ? E.LEVELS.indexOf(c.level) : 0; if (i < 1 || c.busy) return;
  c.level = E.LEVELS[i - 1]; c.easy = true; toast('Bu sohbette daha basit konuşacak'); const b = $('#full [data-act=yz-basit]'); if (b && i === 1) b.remove();
}
const easierBtn = c => Sohbet.placing(c) || c.level === 'A1' ? '' : '<button class="link" data-act="yz-basit">Daha basit konuş</button>';
function aiHome() {
  dropTake(); if (synth) synth.cancel(); openFull('yz', { items: Array(Sohbet.TURNS) });
  const row = c => `<li><button data-act="yz-ac" data-id="${c.id}"><span><strong>${esc(c.title)}</strong>${esc(c.about)}</span><small>${c.level}+</small></button></li>`;
  frame(`${goat('selam')}<h1 class="ask">Yapay zekâ ile konuş</h1><p>Cevabına göre soru sorar, sonunda hatalarını Türkçe açıklar.</p>${levelPickBox()}
    ${canTalk || voiceOn ? `<button class="btn" data-act="canli">${icon('mikrofon')} Sohbet modunu aç</button><p class="soft small">Telefonda konuşur gibi, yalnızca sesle sohbet edersin.${voiceOn ? ' Mikrofon sohbet boyunca açık kalır, sesin yazıya çevrilmek için Cloudflare\'e gönderilir ve saklanmaz.' : ''} En fazla ${Sohbet.LIVE} cevap. Bitince konuşmanı inceler, gelişimini ve eksiklerini kaydeder.</p>` : ''}<h2>Ya da bir konu seç</h2>
    <ul class="rows">${askChat() ? '<li><button data-act="seviye"><span><strong>Seviyeni ölç</strong>Jack ile doğaçlama sohbet, sonunda seviyeni söyler</span></button></li>' : ''}${ownOn ? '<li><button data-act="yz-kendim"><span><strong>Kendi konunu yaz</strong>Kendi toplantının, görüşmenin ya da telefonunun provasını yap</span></button></li>' : ''}${CHATS.map(row).join('')}</ul>${ownOn ? `<h2>Kendi konunu yaz</h2><form id="yz-kendi"><label>Neyin provasını yapmak istersin?<textarea id="sahne-yaz" class="short" maxlength="${Sohbet.SCENE}" placeholder="Örneğin: Müdürümden zam isteyeceğim, o da bütçe yok diyecek" required>${esc(keep('befu.konum') || '')}</textarea></label><p class="soft small">Türkçe yazabilirsin. Kiminle, ne hakkında konuşacağını yaz, karşındaki o kişi olsun.</p><div id="kendi-not" role="status"></div><button class="btn">Bu konuda konuş</button></form>` : ''}<div id="notlar-yz">${noteList()}</div>${voicePick()}
    <p class="soft small">Karşındaki bir insan değil, yapay zekâdır ve yanılabilir. Yazdıkların cevap için Anthropic şirketine gönderilir, Befu konuşmayı saklamaz, yalnızca düzelttiği kısa cümleleri, yazısını açtığın sözleri, eksik konularını, önerdiği kelimeleri, gelişim özetini ve serbest sohbetten bir cümlelik notu hesabına kaydeder. Sohbeti yarıda kapatsan da hatalarına bakar. Adres, telefon ve şifre gibi özel bilgiler yazma.${canTalk ? ' Sesini yazıya tarayıcın çevirir.' : ''}</p>
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function voicePick() {
  const v = mates().slice(0, 12), now = mate(); if (v.length < 2) return '';
  return `<label style="margin-top:28px">Yapay zekânın sesi<select id="ses">${v.map(x => `<option value="${esc(x.voiceURI)}"${now && x.voiceURI === now.voiceURI ? ' selected' : ''}>${esc(x.name.replace(/^Microsoft | ?Multilingual| Online \(Natural\)| - .*$/g, ''))}, ${/GB/i.test(x.lang) ? 'İngiliz' : /US/i.test(x.lang) ? 'Amerikan' : esc(x.lang)}${isMale(x) ? ', erkek' : ''}</option>`).join('')}</select></label>`;
}
function voiceSet(uri) { keep('befu.yzses', uri); sayAi("Hi there! This is how I'll sound when we talk.", 1); }
const aiWords = () => wordsOn ? Sohbet.pick(state.words, today(), w => E.isDue(w, today()), Math.random) : [];
async function aiOwn(text) {
  const s = Sohbet.scene(text), me = quiz, box = $('#kendi-not'), b = $('#yz-kendi .btn'); if (!s || me.busy) return;
  keep('befu.konum', s); me.busy = true; b.disabled = true; const live = aiSpoken(); if (live && voiceOn) flowOpen(); box.innerHTML = '<p>Sahneyi hazırlıyor…</p>';
  const level = aiLevel(), words = aiWords(), aim = Gap.focus(state, today()); let t = null, code = '';
  try { t = Sohbet.opened(s, await Api.chat(Sohbet.opening(s, level, words, aim))); } catch (e) { code = e.code; }
  me.busy = false; if (quiz !== me || full.hidden || !box.isConnected) return;
  if (!t) { Ses.stop(); b.disabled = false; box.innerHTML = `<p class="warn">${code === 'refused' ? 'Bu konuyu açamadı. Başka türlü yaz.' : Sohbet.why(code)}</p>`; return; }
  openFull('yz', { items: Array(Sohbet.TURNS), t, c: Sohbet.start(t.id, level, words, aim) }); if (live && (!voiceOn || await flowReady)) liveOn(); aiShow(); aiVoice();
}
// aim: üzerinde durulacak eksikler. Eksiklerim'den açılınca tek konudur.
// live: sesli sohbet moduyla açılır
function aiOpen(id, only, live) { const t = Sohbet.get(id); openFull('yz', { items: Array(Sohbet.TURNS), t, c: Sohbet.start(id, aiLevel(), aiWords(), only || Gap.focus(state, today())), only: only && only[0] }); if (live || aiSpoken()) { if (voiceOn) flowOpen(); liveOn(); }
  const past = recallOn && id === Sohbet.PAL && !only ? Sohbet.recall(state, today()) : [];
  // İlgi alanı seçildiyse gün aşırı oradan başlar, öteki günler önceki sohbetten sürer.
  const mine = recallOn && id === Sohbet.PAL && !only && (!past.length || today() % 2) ? Profil.opener(state) : null; if (mine) quiz.t = { ...t, ...mine }; else if (past.length) return aiGreet(past);
  aiShow(); aiVoice(); }
// Jack önceki sohbetlerden aklında kalanla selam verir. Cevap gecikirse her zamanki ilk cümleyle başlanır.
async function aiGreet(past) {
  const me = quiz, c = me.c; c.busy = true; frame(`<div class="canli">${goat('dusun')}<p id="hal" role="status">Jack seni hatırlıyor…</p></div>`);
  let t = null; try { t = Sohbet.greeted(me.t, await Promise.race([Api.chat(Sohbet.again(c.level, past)), new Promise(r => setTimeout(r, 7000))]), past); } catch (e) { }
  c.busy = false; if (quiz !== me || full.hidden) return;
  if (t) me.t = t; aiShow(); aiVoice();
}
function noteList() {
  const l = Sohbet.notes(state).slice(0, 10); if (!l.length) return '';
  return `<h2>Jack'in aklında kalanlar</h2><p class="soft small">Serbest sohbette ve sohbet modunda son üçünü hatırlar, kaldığınız yerden sorar. İstemediğini sil.</p><ul class="rows plain">${l.map(x => `<li><small>${longDay(x.done)}</small><strong>${esc(x.recall)}</strong> <button class="link" data-act="yz-not-sil" data-id="${x.id}" aria-label="Bu notu sil">Sil</button></li>`).join('')}</ul>`;
}
// Başlangıçta biraz yavaş, B1'den sonra doğal hızda konuşur.
// Akıcı sohbette söz bitince mikrofon kendiliğinden açılır. iPhone mikrofonu dokunmadan açmaya güvenilir izin vermez, orada kişi basar.
function aiVoice() {
  const c = quiz.c, n = c.list.length, next = () => { const b = $('#full [data-act=yz-mic]'), a = $('#answer'); if (quiz && quiz.c === c && c.list.length === n && n && quiz.spoke && aiFlow() && !onPhone() && !ear && !synth.speaking && !synth.pending && b && a && !a.value && document.activeElement !== a && !document.hidden) aiMic(b); };
  if (quiz.live && voiceOn) return flowSpeak();
  if (quiz.live) { liveState(synth && (voice || mate()) ? 'Konuşuyor. Sözünü kesmek için mikrofona dokun.' : 'Sıra sende'); return sayAi(aiLast().text, /^A/.test(c.level) ? .9 : 1, { end: liveNext(c, n) }); }
  sayAi(aiLast().text, /^A/.test(c.level) && !Sohbet.placing(c) ? .9 : 1, { end: next });
}
// Akıcı sohbet: söylenen cümle birkaç saniye görünür, dokunulmazsa kendiliğinden gider.
const aiFlow = () => keep('befu.akis') !== '0', FLOW = 4;
let aiTimer = 0;
const aiHold = () => { clearInterval(aiTimer); aiTimer = 0; };
function aiHeard() {
  aiHold(); const out = $('#out'), a = $('#answer'), me = quiz.c, auto = aiFlow(); let left = FLOW;
  const show = () => { out.innerHTML = `<p class="soft small">${aiTimer ? `Böyle duydum, ${left} saniye sonra gidiyor. <button class="link" data-act="yz-dur">Bekle</button>` : 'Böyle duydum. Sözün bitmediyse devam et, yanlışsa düzelt.'} <button class="link" data-act="yz-sil">Baştan söyle</button></p>`; };
  if (auto) aiTimer = setInterval(() => {
    if (!quiz || quiz.c !== me || !a.isConnected || full.hidden) return aiHold();
    if (--left > 0) { const p = out.querySelector('p'); p.firstChild.textContent = `Böyle duydum, ${left} saniye sonra gidiyor. `; return; }
    aiHold(); quiz.spoke = true; aiSay(a.value);
  }, 1000);
  quiz.spoke = true; show(); quiz.hold = () => { if (aiTimer) { aiHold(); show(); } };
}
const aiPause = () => { if (aiTimer && quiz && quiz.hold) quiz.hold(); };
function placeIntro() {
  dropTake(); if (synth) synth.cancel(); openFull('yz', { items: Array(PLACE.turns) });
  frame(`${goat('selam')}<h1 class="ask">Sohbet ederek seviyeni bul</h1><p>Jack ile havadan sudan konuş. Hazır soru yok, söylediklerine göre konuyu derinleştirir ya da kolaylaştırır.</p>
    <ul class="plainlist"><li>En fazla ${PLACE.turns} cevap, yaklaşık 5 dakika. ${canTalk ? 'Konuşabilir ya da yazabilirsin.' : ''}</li>${voiceOn || canTalk ? '<li>Jack\'in sözleri ekranda yazmaz, dinleyerek anla. Anlamazsan yazısını açabilirsin.</li>' : ''}<li>Tek kelimeyle geçme. Ne kadar anlatırsan sonuç o kadar doğru çıkar.</li><li>Çeviri kullanma, takıldığın yerde bildiğin kelimelerle anlat.</li></ul>
    <p class="soft small">Jack bir insan değil, yapay zekâdır. Söylediklerin cevap ve seviye için Anthropic şirketine gönderilir. Befu konuşmayı saklamaz, seviyeni, düzeltilen kısa cümleleri, yazısını açtığın sözleri, eksik konularını ve kelime önerilerini kaydeder. Özel bilgi verme.${voiceOn ? ' Mikrofon sohbet boyunca açık kalır, sesin yazıya çevrilmek için Cloudflare\'e gönderilir ve saklanmaz.' : canTalk ? ' Sesini yazıya tarayıcın çevirir.' : ''}</p>
    <div class="end"><button class="btn" data-act="seviye-basla">Sohbete başla</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function placeOpen() { openFull('yz', { items: Array(PLACE.turns), t: PLACE, c: Sohbet.start(PLACE.id, 'B1') }); if (voiceOn || canTalk) { if (voiceOn) flowOpen(); liveOn(); } aiShow(); aiVoice(); }
function placeEnd(r) {
  const c = quiz.c, before = lastTalk();
  if (!r.enough) return frame(`${goat('dusun')}<h1 class="ask">Seviyeni söylemem için az konuştuk</h1><p>Yanlış bir sonuç vermek istemem. ${Sohbet.full(c) ? 'Yeniden başla ve cevaplarını biraz uzat.' : 'Birkaç cevap daha ver ve biraz ayrıntı anlat.'}</p>
    <div class="end">${Sohbet.full(c) ? '<button class="btn" data-act="seviye-basla">Yeniden başla</button>' : '<button class="btn" data-act="yz-don">Sohbete dön</button>'}<button class="btn quiet" data-act="level-full">Şıklı sınava gir</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
  const l = Exam.levelOf(r.score);
  state.exams.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), day: today(), scores: { s: r.score }, seen: [] }); setLevel(E.LEVELS.includes(l) ? l : 'A1'); Sohbet.log(state, c, r, 'Seviye sohbeti', today(), Date.now()); echoKeep(c); save();
  quiz.at = quiz.items.length; const next = Lesson.next(state, grammarLevel());
  frame(`${card(goat('sevinc') + 'Konuşma seviyen', l, `<p>${esc(r.good)}</p>${before ? `<p>Önceki konuşmanda ${Exam.levelOf(before.scores.s)}</p>` : ''}`)}
    ${skillBars({ scores: r.parts }, null, Sohbet.PARTS)}${aiEars(c)}
    ${aiMissed(c)}${aiFixes(r)}<p class="soft small">Bu, yapay zekânın tahminidir ve yanılabilir. Telaffuzunu ölçmez. Kapatınca konuşmanın geri kalanı silinir.</p>
    <div class="end">${next ? `<button class="btn" data-act="ders" data-id="${next.id}">${begun() ? 'Sıradaki ders' : 'Sana uygun ilk ders'}: ${esc(next.title)}</button>` : ''}<button class="btn quiet" data-act="close">Bitir</button></div>`);
}
const aiLast = () => { const c = quiz.c; for (let i = c.list.length; i--;) if (!c.list[i].me) return c.list[i]; return { text: quiz.t.first, tr: quiz.t.tr, hint: quiz.t.hint }; };
// Çalıştığı kelimeler: kullanınca işaretlenir, dokununca anlamı görünür.
function aiChips(c) {
  if (!c.words || !c.words.length) return ''; const on = Sohbet.said(c);
  return `<p class="soft small">Çalıştığın kelimeler. Yeri gelirse kullan:</p><div class="chips say">${c.words.map(w => `<button data-act="yz-kelime" data-en="${esc(w)}"${on.includes(w) ? ' class="on"' : ''}><span lang="en">${esc(w)}</span>${on.includes(w) ? '<span class="vh">, kullandın</span>' : ''}</button>`).join('')}</div>`;
}
/* Sohbet modu: yazışma yerine büyük mikrofon. Söz bitince kendiliğinden gider, cevap sesli gelir. */
const liveOn = () => { quiz.live = quiz.c.long = true; quiz.items = Array(Sohbet.turns(quiz.c)); };
// Konu sohbetleri de sesli açılır. Yazışmayı seçen kişide yazışma kalır.
const aiSpoken = () => (voiceOn || canTalk) && keep('befu.yazisma') !== '1';
// Sesli sohbette karşıdakinin sözü yazılmaz ki kişi kulağıyla anlasın. İsterse o sözü açar, açtıkları sayılır.
function aiSaid(c, last) {
  const n = c.list.length; if (c.open !== n) (c.ears = c.ears || new Set()).add(n);
  if (c.open !== n) return `<div class="kulak"><button class="btn quiet" data-act="canli-tekrar">${icon('ses')} Tekrar dinle</button><button class="link" data-act="canli-oku">Anlamadım, yazısını göster</button></div>`;
  return `<p class="soz" lang="en">${esc(last.text)}</p><button class="link" data-act="canli-tekrar">Tekrar dinle</button>${last.tr ? `<button class="link" data-act="canli-tr" aria-expanded="false">Türkçesi</button><p id="canli-tr" class="soft" hidden>${esc(last.tr)}</p>` : ''}`;
}
function aiPeek() { const b = $('#full .kulak'), c = quiz.c; if (!b) return; c.open = c.list.length; (c.peeks = c.peeks || new Set()).add(c.open); b.outerHTML = aiSaid(c, aiLast()); }
function aiAgain() {
  const me = quiz, c = me.c, n = c.list.length; if (c.busy) return; stopEar(); Ses.hush(); if (synth) synth.cancel();
  if (!voiceOn) return sayAi(aiLast().text, .9, { end: liveNext(c, n) });
  if (!Ses.live()) return sayAi(aiLast().text, .9);
  const next = () => { if (quiz === me && me.live && c.list.length === n && !c.busy) flowListen(); };
  if (Ses.again(next)) flowSay('Konuşuyor…'); else { Ses.pause(); flowSpeak(); }
}
// Yazısı açılan sözün sesi, sohbet sonunda yeniden dinlensin diye bellekte tutulur. Kaydedilmez, kotadan yemez.
function aiClip(c) { const n = c.list.length; if (!c.peeks || !c.peeks.has(n)) return; const b = Ses.take(); if (b) (c.clips = c.clips || new Map()).set(n, b); }
const aiLine = n => n ? quiz.c.list[n - 1] : { text: quiz.t.first, tr: quiz.t.tr };
function aiMissed(c) {
  const all = [...(c.peeks || [])].sort((a, b) => a - b).slice(-8); if (!all.length) return '';
  return `<h2>Anlamadığın sözler</h2><p class="soft small">Yazısını açmak zorunda kaldıkların. Ne dediğini artık biliyorsun, bu kez yalnızca dinle. Yarından başlayarak <b>Kulak çalışması</b> olarak yeniden gelirler.</p><ul class="rows plain sozler">${all.map((n, i) => { const l = aiLine(n);
    return `<li><strong>${i + 1}. söz</strong><button class="link" data-act="soz-dinle" data-n="${n}">Dinle</button> <button class="link" data-act="soz-dinle" data-n="${n}" data-slow="1">Yavaş dinle</button> <button class="link" data-act="soz-yazi" aria-expanded="false">Yazısı</button><div hidden><span lang="en">${esc(l.text)}</span>${l.tr ? `<br><span class="soft">${esc(l.tr)}</span>` : ''}</div></li>`; }).join('')}</ul>`;
}
function missedSay(b) {
  const n = +b.dataset.n, slow = !!b.dataset.slow, clip = quiz.c.clips && quiz.c.clips.get(n), own = () => sayAi(aiLine(n).text, slow ? .65 : .9); Ses.quiet(); if (synth) synth.cancel();
  if (clip) Ses.replay(clip, slow ? .75 : 1, () => {}).catch(own); else own();
}
// Yazısı açılan sözler sonraki günlerin kulak çalışmasına eklenir
const echoKeep = c => Echo.keep(state, [...(c.peeks || [])].sort((a, b) => a - b).slice(-8).map(aiLine), today());
/* Telaffuz: önce iki kelimenin farkı duyulur, sonra sesli söylenir */
function sesHome() {
  dropTake(); if (synth) synth.cancel(); openFull('view', { items: Array(1) }); const at = Telaffuz.next(state);
  frame(`<h1 class="ask">Telaffuz</h1><p>Türkçede olmayan ya da kolay karışan sesler. Önce farkı duy, sonra söyle. Her biri 3 dakika.</p>
    <ul class="rows ders">${SOUNDS.map(s => { const d = Lesson.record(state, s.id); return `<li><button data-act="ses-ac" data-id="${s.id}"><i class="${d ? 'on' : s === at ? 'now' : ''}">${d ? icon('tamam') : s.n}</i><span><strong>${esc(s.title)}</strong><span lang="en">${esc(s.pairs.slice(1, 3).map(p => p.map(x => x.en).join(' / ')).join(', '))}</span></span><small>${d ? '<span class="vh">Tamam</span>' : ''}</small></button></li>`; }).join('')}</ul>
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function sesOpen(id) {
  const s = Telaffuz.get(id), run = Telaffuz.start(id, Math.random, !!(synth && voice), canTalk); openFull('telaffuz', { items: run.items.length ? run.items : Array(1), run });
  frame(`<div class="ses-adi"><b lang="en" aria-hidden="true">${esc(s.sign)}</b><h1 class="ask">${esc(s.title)}</h1></div><p>${esc(s.how)}</p>
    ${voice ? `<p class="soft small">Dokun, farkı dinle:</p>${s.pairs.slice(0, 3).map(p => `<div class="ikili">${p.map(sesWord).join('')}</div>`).join('')}` : '<p class="warn">Bu cihazda İngilizce ses bulunamadı, dinleme soruları atlanacak.</p>'}
    ${canTalk ? '<p class="soft small">Sesini yazıya tarayıcın çevirir ve bunun için üreticisinin (Google ya da Apple gibi) sunucusuna gönderebilir. Befu sesini saklamaz.</p>' : '<p class="soft small">Bu cihazda ses tanıma yok. Cümleleri dinleyip kendi kendine tekrar edeceksin.</p>'}
    <div class="end">${run.items.length ? '<button class="btn" data-act="ses-basla">Başla</button>' : '<button class="btn" data-act="close">Kapat</button>'}</div>`);
}
const sesWord = x => `<button data-act="say" data-text="${esc(x.en)}"><strong lang="en">${esc(x.en)}</strong><span>${esc(x.tr)}</span></button>`;
function sesShow(note) {
  const me = quiz, run = me.run, s = Telaffuz.get(run.id); stopEar(); if (synth) synth.cancel();
  const x = run.items[me.at]; if (!x) return sesEnd();
  if (x.kind !== 'h' && cut && renewMic(note)) return;
  me.q = { x, tries: 0, done: false };
  const head = `<p class="soft small part">${me.at + 1} / ${run.items.length}</p>`;
  if (x.kind === 'h') {
    frame(`${head}<div class="card"><p>Hangisini duydun?</p><button class="btn" data-act="ses-dinle">${icon('ses')} <span>Yeniden dinle</span></button></div>
      <div class="ikili" id="act">${s.pairs[x.pair].map((w, i) => `<button data-act="ses-sec" data-i="${i}"><strong lang="en">${esc(w.en)}</strong><span>${esc(w.tr)}</span></button>`).join('')}</div><div id="out" role="status"></div>`);
    return sesPlay();
  }
  const w = x.kind === 'w' ? s.pairs[x.pair][x.side] : null, l = w ? { en: Telaffuz.carrier(w.en), tr: `${w.en}: ${w.tr}` } : s.lines[x.line];
  frame(`${head}${card(canTalk ? 'Sesli söyle' : 'Dinle, sonra sesli tekrar et', l.en, `<p>${esc(l.tr)}</p>`)}<p class="soft small">${esc(s.how)}</p>${note ? `<p class="warn">${note}</p>` : ''}
    ${voice ? `<button class="btn quiet" data-act="say" data-text="${esc(l.en)}">${icon('ses')} Örneği dinle</button>` : ''}<div id="out" role="status"></div>
    <div id="act" style="margin-top:10px">${canTalk ? `<button class="btn" data-act="ses-mic">${icon('mikrofon')} <span>Konuş</span></button><button class="link" data-act="ses-sonra">Bunu geç</button>` : '<button class="btn" data-act="ses-sonra">Tekrar ettim</button>'}</div>`);
}
function sesPlay() { const x = quiz.q.x; say(Telaffuz.get(quiz.run.id).pairs[x.pair][x.side].en, .85); }
function sesMark(ok) { const run = quiz.run, d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 }; quiz.q.done = true; run.asked++; if (ok) run.right++; d[ok ? 'right' : 'wrong']++; save(); }
function sesPick(b) {
  const q = quiz.q, p = Telaffuz.get(quiz.run.id).pairs[q.x.pair]; if (q.done) return; const ok = +b.dataset.i === q.x.side; sesMark(ok);
  $('#act').innerHTML = p.map(sesWord).join('');
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}"><p>${ok ? 'Doğru duydun' : 'Çalan kelime şuydu'}</p><strong lang="en">${esc(p[q.x.side].en)}</strong>${ok ? '' : '<p>İkisine de dokunup farkı bir daha dinle.</p>'}</div><button class="btn" data-act="ses-sonra">Devam</button>`;
}
function sesMic(b) {
  if (ear) return earDone(); if (synth) synth.cancel(); const q = quiz.q, label = b.querySelector('span');
  listenMe(b, {
    done(texts) { if (quiz && quiz.q === q) { label.textContent = 'Bir daha söyle'; sesHeard(texts); } },
    fail(text) { if (!quiz || quiz.q !== q) return; if (!canTalk) return sesShow(text); label.textContent = 'Konuş'; $('#out').innerHTML = `<p class="warn">${text}</p>`; }
  });
}
// İki deneme hakkı var. Ses tanıma yanılabildiği için sonuç "böyle duyuldu" diye verilir.
function sesHeard(texts) {
  const q = quiz.q, s = Telaffuz.get(quiz.run.id), r = Telaffuz.judge(s, q.x, texts), last = r.ok || ++q.tries > 1; if (!q.done && last) sesMark(r.ok);
  const why = r.ok ? 'Anlaşılır söyledin.' : r.other ? `"${esc(s.pairs[q.x.pair][1 - q.x.side].en)}" gibi duyuldu. ${esc(s.how)}` : q.x.kind === 's' ? `Anlaşılmayan: <b lang="en">${esc(r.miss.join(', '))}</b>` : 'Kelime anlaşılmadı, biraz daha yavaş söyle.';
  $('#out').innerHTML = `<div class="result ${r.ok ? 'ok' : q.x.kind === 's' && r.miss.length === 1 ? 'half' : ''}"><p>Duyulan: <span lang="en">${esc(r.said)}</span></p><p>${why}</p></div>`;
  if (q.done) $('#act').innerHTML = `<button class="btn" data-act="ses-sonra">Devam</button>${r.ok ? '' : `<button class="btn quiet" data-act="ses-mic" style="margin-top:10px">${icon('mikrofon')} <span>Bir daha söyle</span></button>`}`;
}
function sesEnd() {
  const run = quiz.run, ok = Telaffuz.passed(run); quiz.at = quiz.items.length; quiz.q = null; if (ok) extraDone(run.id);
  const n = Telaffuz.next(state);
  frame(`${card(goat(ok ? 'sevinc' : 'destek') + (run.asked ? (ok ? 'Bu ses tamam' : 'Biraz daha çalış') : 'Bitti'), run.asked ? `${run.right} / ${run.asked}` : '', ok || !run.asked ? '' : '<p>Onda yedisini tutturunca bu ses tamamlanır.</p>')}
    <p class="soft small">Ses tanıma yanılabilir ve aksanını ölçmez, yalnızca kelimenin anlaşılıp anlaşılmadığını gösterir.</p>
    <div class="end">${ok && n ? `<button class="btn" data-act="ses-ac" data-id="${n.id}">Sıradaki: ${esc(n.title)}</button>` : `<button class="btn" data-act="ses-ac" data-id="${run.id}">Yeniden çalış</button>`}<button class="btn quiet" data-act="telaffuz">Bütün sesler</button></div>`);
}
/* Kulak çalışması: söz yazısız çalınır, anlamı sorulur */
const echoCan = () => sayOn || !!(synth && (voice || mate()));
function echoOpen() {
  const run = Echo.start(state, today(), Math.random); if (!run.length) return toast('Bugün dinlenecek söz yok');
  openFull('kulak', { items: run, run, right: 0 }); echoShow();
}
function echoShow() {
  const me = quiz, q = me.run[me.at]; Ses.quiet(); if (synth) synth.cancel(); if (!q) return echoEnd();
  q.ready = !sayOn;
  frame(`<p class="soft small part">Söz ${me.at + 1} / ${me.run.length}</p><div class="card">${goat('selam')}<p>Jack ne dedi? Önce dinle, sonra anlamını seç.</p></div>
    <div class="pair"><button class="btn" data-act="kulak-dinle"${q.ready ? '' : ' disabled'}>${icon('ses')} <span>${q.ready ? 'Dinle' : 'Hazırlanıyor…'}</span></button><button class="btn quiet" data-act="kulak-dinle" data-slow="1"${q.ready ? '' : ' disabled'}>Yavaş dinle</button></div>
    <div id="out" role="status"></div><div id="act" style="margin-top:14px"></div>`);
  if (!q.ready) echoLoad(me, q);
}
// Doğal ses önceden indirilir ki dokununca hemen çalsın. Gelmezse telefonun sesi okur.
async function echoLoad(me, q) {
  try { const u = await Ses.gather(await Api.chatSay(q.text)); if (u) q.clip = new Blob([u], { type: 'audio/wav' }); } catch (e) { }
  q.ready = true; if (quiz !== me || me.run[me.at] !== q) return;
  full.querySelectorAll('[data-act=kulak-dinle]').forEach(b => { b.disabled = false; }); full.querySelector('[data-act=kulak-dinle] span').textContent = 'Dinle';
}
function echoSay(b) {
  const me = quiz, q = me.run[me.at], slow = !!b.dataset.slow, own = () => sayAi(q.text, slow ? .65 : .9); Ses.quiet(); if (synth) synth.cancel();
  if (q.clip) Ses.replay(q.clip, slow ? .75 : 1, () => {}).catch(own); else own();
  if (!q.heard) { q.heard = true; $('#act').innerHTML = `<div class="opts">${q.opts.map((o, i) => `<button data-act="kulak-sec" data-i="${i}">${esc(o)}</button>`).join('')}</div><button class="btn quiet" data-act="kulak-sec" data-i="-1" style="margin-top:10px">Anlamadım</button>`; }
}
function echoPick(b) {
  const me = quiz, q = me.run[me.at], i = +b.dataset.i, ok = q.opts[i] === q.tr; if (q.over) return; q.over = true; if (ok) me.right++;
  Echo.answer(state, q.id, ok, today()); const d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 }; d[ok ? 'right' : 'wrong']++; save();
  const gone = !state.lessons.some(l => l.id === q.id);
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}"><p>${ok ? 'Doğru anladın' : 'Şöyle demişti'}</p><strong lang="en">${esc(q.text)}</strong><p>${esc(q.tr)}</p>${ok ? (gone ? '<p>Bu sözü artık rahat anlıyorsun, listeden çıktı.</p>' : '') : '<p>Yazıya bakarak bir kez daha dinle. Yarın yeniden gelecek.</p>'}</div>`;
  $('#act').innerHTML = `<button class="btn" data-act="kulak-sonra">Devam</button>${gone ? '' : `<button class="link" data-act="kulak-unut" data-id="${q.id}">Bu sözü bir daha sorma</button>`}`;
}
function echoEnd() {
  const me = quiz, n = me.run.length, left = Echo.due(state, today()).length; me.at = me.items.length;
  frame(`${card(goat(me.right >= n * .7 ? 'sevinc' : 'destek') + 'Bitti', `${me.right} / ${n} söz`, '<p>Anladıkların birkaç gün sonra, kaçırdıkların yarın yeniden gelir.</p>')}${n < 3 ? '' : bump('pl', 10 * me.right / n)}
    <div class="end">${left ? `<button class="btn" data-act="kulak">Kalan ${left} sözü dinle</button>` : ''}<button class="btn${left ? ' quiet' : ''}" data-act="close">Bitir</button></div>`);
}
function missedText(b) { const d = b.nextElementSibling; d.hidden = !d.hidden; b.setAttribute('aria-expanded', String(!d.hidden)); }
// Seviye sohbetinin sonunda: kaç sözü yazısına bakmadan dinledi?
function aiEars(c) { const [all, ok] = Sohbet.ears(c) || [0, 0], saw = all - ok; return !all ? '' : `<p class="note">${icon('ses')}<span>${saw ? `Jack'in ${all} sözünden ${ok} tanesini yazısına bakmadan dinledin.` : `Jack'in ${all} sözünü de yazısına hiç bakmadan dinledin.`}</span></p>`; }
const liveState = text => { const p = $('#hal'); if (p) p.textContent = text; };
const liveTurn = () => onPhone() ? 'Sıra sende, mikrofona dokun' : 'Sıra sende';
/* Kesintisiz akış: dokunmadan dinler, susunca kendisi gönderir, doğal sesle cevap verir, yeniden dinler. */
let flowReady = null, flowText = '';
const flowSay = text => { flowText = text; liveState(text); };
function flowOpen() {
  flowText = ''; stopEar();
  const me = flowReady = Ses.open({
    level: v => { const g = $('.canli .goat'); if (g) g.style.setProperty('--ses', v.toFixed(2)); },
    state: on => flowSay(on ? 'Seni duyuyorum…' : 'Dinliyorum…'), said: flowTurn, lost: () => { if (quiz && quiz.live) { flowSay('Mikrofon kapandı'); aiShow(); } }
  }).catch(e => { if (flowReady !== me) return false; Ses.stop(); if (quiz && quiz.live) { quiz.live = false; aiShow(e.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Yazarak devam edebilirsin.' : 'Mikrofon açılamadı. Yazarak devam edebilirsin.'); } return false; });
}
async function flowListen() {
  const me = quiz; if (!await flowReady || quiz !== me || !me.live || me.c.busy || full.hidden || Sohbet.full(me.c)) return;
  Ses.listen(); flowSay('Dinliyorum…');
}
async function flowSpeak() {
  const me = quiz, c = me.c, last = aiLast(), n = c.list.length; let audio = last.audio; Ses.fresh();
  if (!await flowReady || quiz !== me) return;
  const next = () => { if (quiz === me && me.live && c.list.length === n && !c.busy) flowListen(); };
  // Yazı ekrandayken ses cümle cümle gelir, ilk cümle hazır olunca konuşma başlar.
  if (sayOn && !audio) {
    flowSay(n ? 'Konuşuyor…' : 'Bağlanıyor…'); let sound = null; try { sound = await Api.chatSay(last.text); } catch (e) { if (e.code === 'voice_full') toast('Doğal sesin bugünkü hakkı doldu, telefonunun sesiyle devam ediyor'); }
    if (quiz !== me || !me.live || c.list.length !== n || !Ses.live()) { if (sound) sound.cancel().catch(() => {}); return; }
    if (sound) { flowSay('Konuşuyor…'); if (await Ses.flow(sound, next)) return; if (quiz !== me || !me.live) return; }
  }
  // Hazır ilk cümlenin sesi sunucudan istenir.
  else if (!audio && !n && me.t.id !== Sohbet.OWN && !me.t.recall) { flowSay('Bağlanıyor…'); try { audio = (await Api.chat({ speak: me.t.id })).audio; } catch (e) { } if (quiz !== me || !me.live) return; }
  delete last.audio;
  flowSay('Konuşuyor…'); if (audio && await Ses.play(audio, next)) return;
  if (synth && (voice || mate())) sayAi(last.text, 1, { end: next }); else { c.open = n; if (c.ears) c.ears.delete(n); aiShow(); next(); } // ses hiç yoksa yazı görünür
}
async function flowTurn(audio) {
  const me = quiz; if (!me || !me.live || me.c.busy) return; const c = me.c; aiClip(c); c.busy = true; aiShow();
  let r = null, code = ''; try { r = await Api.chat({ ...Sohbet.body(c, false, me.t), audio, ...(sayOn && { apart: true }) }); } catch (e) { code = e.code; }
  c.busy = false; if (quiz !== me || full.hidden) return;
  if (r && r.heard && Sohbet.say(c, r.heard) && Sohbet.heard(c, r)) { aiLast().audio = r.audio; aiShow(); if (me.live) flowSpeak(); return; }
  if (r && r.heard && c.list.length && c.list[c.list.length - 1].me) c.list.pop();
  // Ses hakkı bittiyse telefonun kendi sesiyle devam edilir.
  if (code === 'voice_full') { voiceOn = false; Ses.stop(); me.live = canTalk; return aiShow(!canTalk ? 'Sesli sohbetin bugünkü hakkı doldu, yazarak devam edebilirsin.' : 'Doğal sesin bugünkü hakkı doldu, telefonunun sesiyle devam ediyoruz.'); }
  if (['limit', 'full', 'expired', 'no_user'].includes(code)) { Ses.stop(); me.live = false; return aiShow(Sohbet.why(code)); }
  aiShow(code ? Sohbet.why(code === 'refused' || code === 'network' ? code : '') + ' Bir daha söyle.' : 'Seni anlayamadım, bir daha söyle.'); if (me.live) flowListen();
}
function flowShow(note) {
  const { t, c } = quiz, done = Sohbet.full(c), last = aiLast(), mine = [...c.list].reverse().find(m => m.me), open = Ses.live(); quiz.at = Sohbet.mine(c); if (done) Ses.pause();
  frame(`<div class="canli"><p class="soft small part">${esc(t.title)}, ${Sohbet.mine(c)} / ${Sohbet.turns(c)} cevap</p>${t.scene ? `<p class="soft small">${esc(t.scene)}</p>` : ''}${goat(c.busy ? 'dusun' : 'selam')}<p id="hal" role="status">${c.busy ? 'Düşünüyor…' : done ? 'Bu sohbet için cevap hakkın bitti.' : esc(open ? flowText || 'Bağlanıyor…' : flowText || 'Durdu')}</p>
    ${mine ? `<p class="soft small">Sen: <span lang="en">${esc(mine.text)}</span></p>` : ''}${c.busy ? '' : aiSaid(c, last)}
    <div id="out" role="status">${note ? `<p class="warn">${note}</p>` : ''}</div>${c.busy || done || !last.hint ? '' : '<button class="link" data-act="yz-ipucu">Ne diyebilirim?</button>'}${c.busy || done ? '' : easierBtn(c)}</div>
    ${c.busy ? '' : `<div class="end">${Sohbet.enough(c) ? `<button class="btn${done ? '' : ' quiet'}" data-act="yz-bitir">${Sohbet.placing(c) ? 'Bitir, seviyemi göster' : 'Bitir ve analiz et'}</button>` : ''}${done ? '' : `<button class="btn quiet" data-act="canli-dur">${open ? 'Ara ver' : 'Devam et'}</button><button class="link" data-act="canli-yazi">Yazışmaya geç</button>`}</div>`}`);
}
// iPhone dokunmadan mikrofon açmaya izin vermezse bir kez denenir, sonra kişiden dokunması istenir.
let autoBad = false;
// Yapay zekâ susunca bilgisayarda ve Android'de mikrofon kendiliğinden açılır, iPhone dokunma ister.
const liveNext = (c, n) => () => {
  if (!quiz || !quiz.live || quiz.c !== c || c.list.length !== n || c.busy || ear || full.hidden || synth.speaking || synth.pending) return;
  liveState(liveTurn()); const b = $('#full [data-act=canli-mic]'); if (b && !(onPhone() && autoBad) && !document.hidden) liveMic(b, onPhone());
};
function liveShow(note) {
  if (voiceOn) return flowShow(note);
  const { t, c } = quiz, done = Sohbet.full(c), last = aiLast(), mine = [...c.list].reverse().find(m => m.me), wait = c.list.length && c.list[c.list.length - 1].me; quiz.at = Sohbet.mine(c);
  frame(`<div class="canli"><p class="soft small part">${esc(t.title)}, ${Sohbet.mine(c)} / ${Sohbet.turns(c)} cevap</p>${t.scene ? `<p class="soft small">${esc(t.scene)}</p>` : ''}${goat(c.busy ? 'dusun' : 'selam')}<p id="hal" role="status">${c.busy ? 'Düşünüyor…' : wait || done ? '' : liveTurn()}</p>
    ${mine ? `<p class="soft small">Sen: <span lang="en">${esc(mine.text)}</span></p>` : ''}${wait ? '' : aiSaid(c, last)}
    <div id="out" role="status">${note ? `<p class="warn">${note}</p>` : ''}</div>
    ${c.busy ? '' : wait ? '<button class="btn" data-act="yz-yine">Yeniden dene</button>' : done ? '<p>Bu sohbet için cevap hakkın bitti.</p>' : `<button class="btn yuvar" data-act="canli-mic">${icon('mikrofon')} <span>Konuş</span></button>${last.hint ? '<button class="link" data-act="yz-ipucu">Ne diyebilirim?</button>' : ''}${easierBtn(c)}`}</div>
    ${c.busy ? '' : `<div class="end">${Sohbet.enough(c) ? `<button class="btn${done ? '' : ' quiet'}" data-act="yz-bitir">${Sohbet.placing(c) ? 'Bitir, seviyemi göster' : 'Bitir ve analiz et'}</button>` : ''}<button class="btn quiet" data-act="canli-yazi">Yazışmaya geç</button></div>`}`);
}
function liveMic(b, auto) {
  if (ear) return earDone();
  const me = quiz.c; if (synth) synth.cancel(); $('#out').innerHTML = ''; liveState('');
  listenMe(b, {
    pause: 2800, quick: auto === true && (() => { autoBad = true; liveState(liveTurn()); }),
    done(texts) { if (quiz && quiz.c === me && quiz.live && !full.hidden) aiSay(texts[0]); },
    fail(text) { if (!quiz || quiz.c !== me || !$('#out')) return; if (!canTalk) { quiz.live = false; return aiShow(text); } liveState(liveTurn()); $('#out').innerHTML = `<p class="warn">${text}</p>`; }
  });
}
function aiShow(note, draft = '') {
  if (quiz.live) return liveShow(note);
  const { t, c } = quiz, done = Sohbet.full(c), all = [{ me: false, text: t.first, tr: t.tr }, ...c.list], last = aiLast(); quiz.at = Sohbet.mine(c);
  const wait = c.busy || (c.list.length && c.list[c.list.length - 1].me);
  frame(`<p class="soft small part">${esc(t.title)}, ${Sohbet.mine(c)} / ${Sohbet.turns(c)} cevap</p>${t.scene ? `<p class="soft small">${esc(t.scene)}</p>` : ''}${(c.focus || []).length ? `<p class="note">${icon('hedef')}<span>Bu sohbette üzerinde durduğun: <b>${c.focus.map(k => esc(Gap.name(k))).join(', ')}</b></span></p>` : ''}${aiChips(c)}<div class="talk" role="log" aria-label="Konuşma">${all.map((m, i) => m.me ? `<div class="msg mine"><span lang="en">${esc(m.text)}</span></div>`
      : `<div class="msg"><span lang="en">${esc(m.text)}</span>${m.tr ? `<em hidden>${esc(m.tr)}</em>` : ''}<p><button class="link" data-act="yz-dinle" data-text="${esc(m.text)}">Dinle</button>${m.tr ? '<button class="link" data-act="yz-tr" aria-expanded="false">Türkçesi</button>' : ''}</p></div>`).join('')}
      ${c.busy ? '<p class="soft" role="status">Cevap yazıyor…</p>' : ''}</div>
    ${note ? `<p class="warn" role="alert">${note}</p>` : ''}
    ${c.busy ? '' : wait ? '<button class="btn" data-act="yz-yine">Yeniden dene</button>' : done ? `<p>${Sohbet.placing(c) ? 'Sohbet tamam, seviyene bakabiliriz.' : 'Bu konuşma için cevap hakkın bitti.'}</p>` : `<div id="out" role="status"></div>${canTalk ? `<button class="btn" data-act="yz-mic">${icon('mikrofon')} <span>Konuş</span></button>` : ''}
      <form id="yz-form"><input id="answer" aria-label="Cevabın" placeholder="${canTalk ? 'ya da yaz' : onPhone() ? 'Klavyedeki mikrofonla söyle ya da yaz' : 'Cevabını yaz'}" lang="en" autocomplete="off" maxlength="${Sohbet.LONG}" enterkeyhint="send" value="${esc(draft)}"><button class="btn${canTalk ? ' quiet' : ''}">Gönder</button></form>
      ${last.hint ? '<button class="link" data-act="yz-ipucu">Ne diyebilirim?</button>' : ''} ${easierBtn(c)}${canTalk ? `<label class="check small"><input type="checkbox" id="akis"${aiFlow() ? ' checked' : ''}><span>Söyleyince kendiliğinden gönder</span></label><button class="link" data-act="canli-ac">Sohbet moduna geç</button>` : ''}`}
    ${c.busy ? '' : `<div class="end">${Sohbet.enough(c) ? `<button class="btn${done ? '' : ' quiet'}" data-act="yz-bitir">${Sohbet.placing(c) ? 'Bitir, seviyemi göster' : 'Bitir, hatalarımı göster'}</button>` : ''}</div>`}`);
  const rows = full.querySelectorAll('.msg'); if (c.list.length) rows[rows.length - 1].scrollIntoView({ block: 'center' });
}
function aiMic(b) {
  if (ear) return earDone();
  if (synth) synth.cancel(); aiHold();
  const label = b.querySelector('span'), me = quiz.c, before = quiz.draft = $('#answer').value.trim(); $('#out').innerHTML = '';
  listenMe(b, {
    // Ses tanıma yanılabilir: kişi göndermeden önce yazıyı görür ve düzeltebilir.
    done(texts) { if (!quiz || quiz.c !== me || !$('#answer')) return; $('#answer').value = quiz.draft = (before ? before + ' ' + texts[0] : texts[0]).slice(0, Sohbet.LONG); label.textContent = 'Devam et'; b.classList.add('quiet'); $('#yz-form .btn').classList.remove('quiet'); aiHeard(); $('#yz-form .btn').focus({ preventScroll: true }); },
    fail(text) { if (!quiz || quiz.c !== me || !$('#out')) return; if (canTalk) label.textContent = before ? 'Devam et' : 'Konuş'; else b.remove(); $('#out').innerHTML = `<p class="warn">${text}</p>`; }
  });
}
function aiSay(text) { stopEar(); aiHold(); quiz.draft = ''; if (Sohbet.say(quiz.c, text)) aiAsk(); }
async function aiAsk() {
  const me = quiz, c = me.c; if (c.busy) return; c.busy = true; aiShow();
  let r = null, code = '';
  try { r = await Api.chat(Sohbet.body(c, false, me.t)); } catch (e) { code = e.code; }
  c.busy = false; if (quiz !== me || full.hidden) return;
  if (Sohbet.heard(c, r)) { aiShow(); return aiVoice(); }
  // Reddedilen söz geri alınır, kişi başka türlü söyler. Öteki hatalarda aynı söz yeniden denenir.
  if (code === 'refused') { const x = c.list.pop(); return aiShow(Sohbet.why(code), x.text); }
  aiShow(Sohbet.why(code));
}
// Düzeltmeleri kaydeder: kısa cümleler tekrara, konular Eksiklerim'e, kelimeler Öneriler'e gider.
function aiKeep(r) {
  const ids = Drill.keepFixes(state, r.fixes, today()), keys = Gap.note(state, r.fixes, today()), won = Gap.used(state, r.used, keys, today(), grammarLevel()), words = Gap.suggest(state, r.words, today());
  if (ids.length || keys.length || won.length || words.length) save();
  return { ids, keys, won, words };
}
function aiFixes(r) {
  const { ids, keys, won, words } = aiKeep(r), only = quiz && quiz.only, shut = k => Gap.closed(state).some(g => g.key === k);
  return `${won.map(k => `<p class="note">${icon('hedef')}<span><b>${esc(Gap.name(k))}</b> konusunu konuşurken doğru kullandın.${shut(k) ? ' Bu eksiğini kapattın.' : ''}</span></p>`).join('')}${only && !won.includes(only) ? `<p class="note">${icon('hedef')}<span><b>${esc(Gap.name(only))}</b> ${keys.includes(only) ? 'konusunda yine hata oldu' : 'için bu kez yeterince örnek çıkmadı'}, adım açık kaldı.</span></p>` : ''}
    <h2>${r.fixes.length ? 'Şöyle demek daha doğru' : 'Belirgin bir hatan yok'}</h2>${r.fixes.length ? `<ul class="rows plain">${r.fixes.map(f => `<li><b class="tag">${esc(Gap.name(Gap.topic(f)))}</b><small>Sen: <span lang="en">${esc(f.said)}</span></small><strong lang="en">${esc(f.better)}</strong>${esc(f.why)}</li>`).join('')}</ul>` : ''}
    ${ids.length ? `<p id="tekrar" role="status">${ids.length === 1 ? 'Bir cümle' : `${ids.length} cümle`} <b>Günün konuşması</b>nda yeniden karşına çıkacak. <button class="link" data-act="yz-unut" data-ids="${ids.join()}">Listeden çıkar</button></p>` : ''}
    ${keys.length ? `<h2>Çalışma planın güncellendi</h2>${items(keys.map(k => ['eksikler', 'hedef', 'sun', esc(Gap.name(k)), gapSeen(Gap.open(state, today()).find(g => g.key === k)), { id: k }]))}` : ''}
    ${words.length ? `<h2>Bu kelimeler işine yarar</h2>${tipRows(words)}` : ''}
    ${r.next ? `<h2>Sırada ne var?</h2><p>${esc(r.next)}</p>` : ''}`;
}
// Sohbet yarıda kapanırsa da eksikler kaybolmasın: konuşma arkada bir kez okunur.
async function aiQuiet(c, t) {
  const box = store(); let r = null;
  try { r = Sohbet.report(await Api.chat(Sohbet.body(c, true, t))); } catch (e) { return; }
  if (!r || store() !== box) return;
  keep(box + '.sohbet', String(today())); const { keys, words } = aiKeep(r), n = keys.length; Sohbet.log(state, c, r, t.title, today(), Date.now()); save();
  toast(!n && !words.length ? 'Sohbetin Gelişimim\'e kaydedildi' : `Sohbetinden ${[n && `${n} konu Eksiklerim'e`, words.length && `${words.length} kelime Öneriler'e`].filter(Boolean).join(', ')} eklendi`);
  refreshView();
}
function aiForget(b) { Drill.forget(state, b.dataset.ids.split(',')); save(); $('#tekrar').textContent = 'Listeden çıkarıldı, sorulmayacak.'; }
async function writeAi(b) {
  const me = quiz, text = $('#yazi').value.trim(), box = $('#oku'); if (me.busy) return;
  if (text.length > Sohbet.TEXT) { box.innerHTML = `<p class="warn">Metin çok uzun. En fazla ${Sohbet.TEXT} harf okuyabilir.</p>`; return; }
  draftKeep(me.w.id, text); me.busy = true; b.disabled = true; box.innerHTML = '<p role="status">Metnini okuyor, birkaç saniye sürer…</p>';
  let r = null, code = '';
  try { r = Sohbet.report(await Api.chat(Sohbet.essay(me.w.id, text)), 8); } catch (e) { code = e.code; }
  me.busy = false; if (quiz !== me || full.hidden || !box.isConnected) return;
  if (!r) { b.disabled = false; box.innerHTML = `<p class="warn" role="alert">${code === 'refused' ? 'Bu metni okuyamadı.' : code === 'limit' ? 'Bugünkü yapay zekâ hakkın bitti, yarın devam edebilirsin.' : code === 'full' ? 'Yapay zekâ bugün çok yoğun, yarın yeniden dene.' : Sohbet.why(code)}</p>`; return; }
  b.nextElementSibling.remove(); b.remove(); box.innerHTML = `<h2>Yapay zekânın görüşü</h2><p>${esc(r.good)}</p>${aiFixes(r)}<p class="soft small">Bunları yapay zekâ yazdı, yanılabilir. Metnini düzeltip yeniden okutabilirsin.</p>`;
}
// Bu sohbetin gelişim özeti; konuşma başına ortalama ve önceki sohbetlerle farkı
function chatTrend(id) {
  const x = Sohbet.trend(state, id); if (!x) return ''; const num = v => String(v).replace('.', ','), [a, b] = x.len, s = x.slip, pct = e => Math.round(100 * e[1] / e[0]), [k, o] = x.ear || [];
  const lines = [`Cevap başına ortalama ${num(a)} kelime${b === null ? '' : a > b * 1.15 ? `. Önceki ortalaman ${num(b)} idi, daha uzun anlatıyorsun` : a < b * .85 ? `. Önceki ortalaman ${num(b)} idi, bu kez daha kısa kestin` : `, önceki sohbetlerinle aynı düzeyde`}.`,
    s && (s[0] < s[1] * .8 ? `Düzeltmelerin azaldı: 100 kelimede ${num(s[1])} iken ${num(s[0])}.` : s[0] > s[1] * 1.2 ? `Düzeltmelerin arttı: 100 kelimede ${num(s[1])} iken ${num(s[0])}. Zor konularda bu olağandır.` : `100 kelimede ${num(s[0])} düzeltme, öncekilerle aynı düzeyde.`),
    k && `Jack'in sözlerinin %${pct(k)} kadarını yazısına bakmadan dinledin${o[0] ? `, önceki sohbetlerinde bu %${pct(o)} idi` : ''}.`,
    k && !aiFixed() && Sohbet.hard(state) && 'Son sohbetlerde yazıyı sık açtın, Jack bir süre daha basit konuşacak.'].filter(Boolean);
  return `${x.now.parts ? skillBars({ scores: x.now.parts }, x.before && { scores: x.before.parts }, Sohbet.PARTS) + (x.before ? '<p class="soft small">İnce çizgi önceki sohbetini gösterir.</p>' : '') : '<p class="soft small">Bu sohbet seviye tahmini için kısa kaldı.</p>'}<ul class="plainlist">${lines.map(l => `<li>${l}</li>`).join('')}</ul>`;
}
async function aiEnd() {
  const me = quiz, c = me.c; if (c.busy) return; stopEar(); aiClip(c); Ses.stop(); aiHold(); if (synth) synth.cancel();
  c.busy = true; frame('<p role="status">Konuşmana bakıyor, birkaç saniye sürer…</p>');
  let r = null, code = '';
  try { const x = await Api.chat(Sohbet.body(c, true, me.t)); r = Sohbet.placing(c) ? Sohbet.verdict(x) : Sohbet.report(x); } catch (e) { code = e.code; }
  c.busy = false; if (quiz !== me || full.hidden) return;
  if (!r) return aiShow(Sohbet.why(code));
  me.over = true; keep(store() + '.sohbet', String(today()));
  if (Sohbet.placing(c)) return placeEnd(r);
  me.at = me.items.length; const kept = Sohbet.log(state, c, r, me.t.title, today(), Date.now()); echoKeep(c); save();
  frame(`${card(goat('sevinc') + 'Bitti', `${Sohbet.mine(c)} cevap verdin`, `<p>${esc(r.good)}</p>`)}
    ${Sohbet.said(c).length ? `<p>Çalıştığın kelimelerden <b lang="en">${esc(Sohbet.said(c).join(', '))}</b> ${Sohbet.said(c).length > 1 ? 'kelimelerini' : 'kelimesini'} konuşurken kullandın.</p>` : ''}
    <h2>Bu sohbetteki gelişimin</h2>${chatTrend(kept.id)}${aiMissed(c)}${aiFixes(r)}${kept.recall ? `<p class="soft small">Jack'in aklında kalan: ${esc(kept.recall)} Bir dahaki sohbette sorabilir, istemezsen <b>Yapay zekâ ile konuş</b> ekranından silebilirsin.</p>` : ''}<p class="soft small">Seviyeleri ve düzeltmeleri yapay zekâ yazdı, yanılabilir. Kapatınca konuşmanın geri kalanı silinir.</p>
    <div class="end"><button class="btn" data-act="yz">Yeni sohbet</button><button class="btn quiet" data-act="growth">Gelişimim</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* IELTS tarzı alıştırmalar */
const PRACTICE = [['read', 'Okuma', 'notes', x => `${x.asks.length} ifade, ${x.mins} dakika`], ['listen', 'Dinleme', 'ses', () => '5 boşluk doldurma'], ['speak', 'Konuşma', 'mikrofon', () => '1 dakika hazırlık, 2 dakika konuşma']];
const TFN = [['T', 'True'], ['F', 'False'], ['N', 'Not given']];
const mmss = s => `${Math.floor(s / 60)}.${String(Math.max(0, s) % 60).padStart(2, '0')}`;
function ieltsStart(more) { dropTake(); if (synth) synth.cancel(); if (quiz) clearInterval(quiz.clock); quiz = { mode: 'ielts', items: Array(2), at: 0, missed: [], ...more }; full.hidden = false; document.body.style.overflow = 'hidden'; }
function ieltsHome() {
  ieltsStart(); quiz.at = 0;
  frame(`<h1 class="ask">IELTS alıştırmaları</h1><p>Sınavdaki soru türlerine benzer, kısaltılmış alıştırmalar. B1 ve üstü için uygundur.</p>
    ${PRACTICE.map(([kind, name, sign, about]) => `<h2>${name}</h2><ul class="rows ders">${IELTS[kind].map(x => { const done = Lesson.record(state, x.id);
      return `<li><button data-act="ielts-ac" data-id="${x.id}"><i class="${done ? 'on' : ''}">${icon(done ? 'tamam' : sign)}</i><span><strong lang="en">${esc(x.title)}</strong>${about(x)}</span><small>${done ? '<span class="vh">Tamam</span>' : ''}</small></button></li>`; }).join('')}</ul>`).join('')}
    <p class="soft small">Befu'nun kendi alıştırmalarıdır, resmî IELTS sorusu değildir ve sınav puanını göstermez. IELTS'in sahipleriyle bağımız yok. Metinlerdeki yer ve kişiler kurgudur.</p>
    <div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function ieltsOpen(id) {
  const { kind, x } = Ielts.find(id); ieltsStart({ kind, x, from: Date.now(), plays: 0, recMax: 125000 });
  if (kind === 'read') return frame(`<p class="soft small part">IELTS tarzı okuma, önerilen süre ${x.mins} dakika</p><h1 class="ask" lang="en">${esc(x.title)}</h1><div lang="en">${x.paras.map(p => `<p class="oku">${esc(p)}</p>`).join('')}</div>
    <h2>Metne göre hangisi?</h2><p class="soft small"><b>True:</b> metin bunu söylüyor. <b>False:</b> metin tersini söylüyor. <b>Not given:</b> metinde bu bilgi yok.</p>
    ${x.asks.map((a, i) => `<fieldset class="tfn" data-i="${i}"><legend lang="en">${i + 1}. ${esc(a[0])}</legend><div>${TFN.map(([v, t]) => `<button type="button" data-act="ielts-tfn" data-v="${v}" aria-pressed="false" lang="en">${t}</button>`).join('')}</div></fieldset>`).join('')}
    <p id="hint" role="status"></p><div class="end"><button class="btn" data-act="ielts-bitir">Cevaplarımı kontrol et</button></div>`);
  if (kind === 'listen') return frame(`<p class="soft small part">IELTS tarzı dinleme</p><h1 class="ask" lang="en">${esc(x.title)}</h1><p>${esc(x.about)} Her boşluğa bir ya da birkaç kelime veya sayı yaz.</p>
    ${voice ? `<button class="btn quiet" data-act="ielts-dinle">${icon('ses')} <span>Dinle</span></button><p id="plays" class="soft small" role="status">Gerçek sınavda bir kez çalar. Burada iki kez dinleyebilirsin.</p>` : `<p class="warn">Bu cihazda İngilizce ses bulunamadı. Konuşmayı buradan okuyabilirsin.</p>${ieltsLines(x)}`}
    <form id="ielts-form"><h2 lang="en">${esc(x.form)}</h2>${x.gaps.map((g, i) => `<label class="gap" lang="en"><span>${esc(g[0])}</span><input data-i="${i}" aria-label="${esc(`${i + 1}. boşluk, ${g[0]} ${g[1]}`)}" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="30">${g[1] ? `<span>${esc(g[1])}</span>` : ''}</label>`).join('')}<p id="hint" role="status"></p><button class="btn">Cevaplarımı kontrol et</button></form>`);
  frame(`<p class="soft small part">IELTS tarzı konuşma</p>${ieltsCard(x)}<p>Bir dakika hazırlan, istersen kâğıda birkaç kelime not al. Sonra iki dakikaya kadar konuş.</p>
    <p id="clock" class="soft"></p><div class="end"><button class="btn quiet" data-act="ielts-hazirlan">1 dakikayı başlat</button><button class="btn" data-act="ielts-konus">Konuşmaya geç</button></div>`);
}
const ieltsLines = x => x.lines.map(([w, t]) => `<p class="oku"><b>${w}:</b> <span lang="en">${esc(t)}</span></p>`).join('');
const ieltsCard = x => `<div class="passage" lang="en"><p><strong>${esc(x.card)}</strong></p><p>You should say:</p><ul>${x.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p>${esc(x.last)}</p></div>`;
function ieltsClock(secs, end) {
  const me = quiz, from = Date.now(); clearInterval(quiz.clock);
  const tick = () => { if (quiz !== me || !$('#clock')) return clearInterval(me.clock); const left = Math.ceil(secs - (Date.now() - from) / 1000); $('#clock').textContent = left > 0 ? `Kalan süre ${mmss(left)}` : end; if (left <= 0) clearInterval(me.clock); };
  tick(); quiz.clock = setInterval(tick, 500);
}
function ieltsTalk() {
  quiz.at = 1; clearInterval(quiz.clock);
  frame(`<p class="soft small part">Şimdi konuş</p>${ieltsCard(quiz.x)}<p id="clock" class="soft"></p>
    <button class="btn quiet" data-act="ielts-sure">2 dakikayı başlat</button>${canRecord() ? `<button class="btn quiet" data-act="konus-kayit">${icon('mikrofon')} <span>Sesimi kaydet</span></button><div id="out" role="status"></div><p class="soft small">Kaydın hiçbir yere gönderilmez, bu sayfadan çıkınca silinir.</p>` : ''}
    <div class="end"><button class="btn" data-act="ielts-ornek">Bitirdim, örneği göster</button></div>`);
}
function ieltsSample() {
  const x = quiz.x; clearInterval(quiz.clock); if (rec && rec.m && rec.m.state !== 'inactive') rec.m.stop(); extraDone(x.id); quiz.at = 2;
  const mine = $('#out'); // süren kayıt bitince düğmesi yine bu alana gelir
  frame(`<h1 class="ask">Kendini değerlendir</h1><div id="mine"></div><ul class="plainlist"><li>Kartın dört maddesine de değindin mi?</li><li>En az bir dakika durmadan konuştun mu?</li><li>Geçmişi anlatırken fiilleri geçmiş zamanda kullandın mı?</li><li>Cümleleri <b lang="en">because, although, so</b> gibi kelimelerle bağladın mı?</li></ul>
    <h2>Örnek cevap</h2>${voice ? `<button class="btn quiet" data-act="ielts-oku">${icon('ses')} Örneği dinle</button>` : ''}<p class="oku" lang="en">${esc(x.sample)}</p>
    <h2>Devam soruları</h2><p class="soft small">Sınavda konuşmandan sonra buna benzer sorular gelir. Her birine üç dört cümleyle, sesli cevap ver.</p><ul class="plainlist" lang="en">${x.more.map(q => `<li>${esc(q)}</li>`).join('')}</ul>
    <div class="end"><button class="btn" data-act="ielts">Öteki alıştırmalar</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
  if (mine) $('#mine').append(mine);
}
function ieltsPlay(b) {
  if (quiz.plays >= 2) return; quiz.plays++; if (synth) synth.cancel();
  sayAll(quiz.x.lines.map(([who, en]) => ({ who, en })), .9);
  $('#plays').textContent = quiz.plays === 2 ? 'Son dinleyişin.' : 'Bir kez daha dinleyebilirsin.'; if (quiz.plays === 2) b.disabled = true; else b.querySelector('span').textContent = 'Yeniden dinle';
}
// Boş cevap varken ilk dokunuşta uyarır, ikincide kontrol eder.
function ieltsCheck() {
  const x = quiz.x, read = quiz.kind === 'read', got = read ? [...full.querySelectorAll('.tfn')].map(f => (f.querySelector('[aria-pressed=true]') || { dataset: {} }).dataset.v || '') : [...full.querySelectorAll('.gap input')].map(i => i.value.trim());
  const empty = got.filter(v => !v).length; if (empty && !quiz.warned) { quiz.warned = true; $('#hint').textContent = `${empty} soru boş. Yine de kontrol etmek için bir daha dokun.`; return; }
  if (synth) synth.cancel();
  const ok = got.map((v, i) => read ? v === x.asks[i][1] : Ielts.fits(x.gaps[i], v)), n = ok.filter(Boolean).length, secs = Math.round((Date.now() - quiz.from) / 1000), name = v => (TFN.find(t => t[0] === v) || ['', 'Boş'])[1];
  const d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 }; d.right += n; d.wrong += ok.length - n; extraDone(x.id); save(); quiz.at = 2;
  frame(`${card(goat(n >= 4 ? 'sevinc' : 'destek') + 'Bitti', `${n} / ${ok.length} doğru`, read ? `<p>${mmss(secs)} dakikada bitirdin, önerilen ${x.mins} dakika</p>` : '')}${bump(read ? 'pr' : 'pl', 10 * n / ok.length)}
    <h2>Cevaplar</h2>${ok.map((good, i) => `<div class="result ${good ? 'ok' : ''}">${read ? `<p lang="en">${esc(x.asks[i][0])}</p><strong lang="en">${name(x.asks[i][1])}</strong>${good ? '' : `<p>Senin cevabın: ${name(got[i])}</p>`}<p>${esc(x.asks[i][2])}</p>`
      : `<p lang="en">${esc(x.gaps[i][0])} <b>${esc(x.gaps[i][2][0])}</b> ${esc(x.gaps[i][1])}</p>${good ? '' : `<p>Senin cevabın: ${esc(got[i] || 'Boş')}</p>`}`}</div>`).join('')}
    <details><summary>${read ? 'Metne bak' : 'Konuşmanın yazısı'}</summary>${read ? x.paras.map(p => `<p class="oku" lang="en">${esc(p)}</p>`).join('') : ieltsLines(x)}</details>
    <div class="end"><button class="btn" data-act="ielts">Öteki alıştırmalar</button><button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* Ses tanıma: tarayıcının kendi özelliği, her cihazda yoktur.
   iPhone'da ana ekrandan açılan uygulamada var görünüp hiç yanıt vermeyebilir (WebKit 225298). O zaman klavyenin mikrofonu önerilir.
   iPhone'da stop/abort ile kesilen dinlemeden sonraki dinleme sağır kalır, sayfa yenilenince düzelir (WebKit 321436). Bu yüzden orada
   dinleme kesilmez, kendi biter; yine de sağır kalırsa sayfa yenilenir ve kişi aynı soruda sürer (renewMic). */
const Ear = window.SpeechRecognition || window.webkitSpeechRecognition;
let canTalk = !!Ear, ear = null, silent = 0, tail = null, cut = false, heardOnce = false; // tail: cevabı alınmış ama henüz kapanmamış dinleme
const KEY_MIC = 'iPhone ses tanımayı açmadı. Yine de sesli cevap verebilirsin: yazı kutusuna dokun, klavyeyi İngilizceye al, klavyedeki mikrofona basıp söyle.';
const noTalk = () => onPhone() ? KEY_MIC : 'Bu tarayıcıda ses tanıma yok, cevaplarını yazarak vereceksin.';
const typeHint = () => onPhone() && !canTalk ? ' placeholder="Klavyedeki mikrofonla söyle ya da yaz"' : '';
function earOff(e) {
  clearTimeout(e.timer); if (ear === e) ear = null; e.live.remove();
  const sign = e.b.querySelector('svg'); if (sign) sign.outerHTML = icon('mikrofon'); e.b.querySelector('span').textContent = e.label;
}
function stopEar() { if (ear) { const e = ear; earOff(e); if (onPhone()) cut = true; try { e.abort(); } catch (x) { } } }
function dropTail() { if (tail) { const e = tail; tail = null; cut = true; try { e.abort(); } catch (x) { } } }
const MIC_KEY = 'befu.mikrofon';
function renewMic(note = '') {
  try { sessionStorage.setItem(MIC_KEY, JSON.stringify({ time: Date.now(), who: store(), silent, note, quiz: { ...quiz, q: null, clock: 0 } })); } catch (e) { return false; }
  save(); location.reload(); return true;
}
function resumeMic() {
  let r = null; try { r = JSON.parse(sessionStorage.getItem(MIC_KEY)); sessionStorage.removeItem(MIC_KEY); } catch (e) { }
  const show = r && r.quiz && { talk: () => talkShow(r.note), gunluk: () => drillShow(r.note), telaffuz: () => sesShow(r.note), yz: () => aiShow(r.note, r.quiz.draft || ''), konusma: () => { quiz.at--; speakNext(); if (r.note) toast(r.note); } }[r.quiz.mode];
  if (!show || r.who !== store() || Date.now() - r.time > 60000 || $('#gate')) return;
  silent = r.silent; quiz = r.quiz; full.hidden = false; document.body.style.overflow = 'hidden'; show();
}
// "Bitti": tarayıcı kapanışı bildirmezse o ana kadar duyulanla devam edilir.
function earDone() { const e = ear; if (!e || e.ending) return; e.ending = true; clearTimeout(e.timer); if (onPhone()) { e.timer = setTimeout(e.finish, 700); return; } e.timer = setTimeout(e.finish, 2500); try { e.stop(); } catch (x) { e.finish(); } }
function listenMe(b, { begin, done, fail, pause = 4000, quick }) {
  stopEar();
  const phone = onPhone(), e = ear = new Ear(), wait = (ms, f) => { clearTimeout(e.timer); e.timer = setTimeout(f, ms); }; let texts = [], error = '', begun = false;
  const start = () => { if (!begun) { begun = true; if (begin) begin(); } };
  e.b = b; e.label = b.querySelector('span').textContent; b.querySelector('span').textContent = 'Bitti'; b.querySelector('svg').outerHTML = icon('tamam');
  b.insertAdjacentHTML('afterend', '<p class="live" role="status">Mikrofon açılıyor…</p>'); const live = e.live = b.nextElementSibling;
  // Android'de sürekli dinleme aynı sözü birkaç kez yazar, orada cümle bitince tarayıcı kendisi kapatır.
  e.lang = 'en-US'; e.maxAlternatives = 5; e.interimResults = true; e.continuous = !/Android/.test(navigator.userAgent) && !phone;
  e.finish = () => {
    if (ear !== e) return; earOff(e);
    if (phone && texts.length && !e.over) { tail = e; setTimeout(() => { if (tail === e) dropTail(); }, 6000); }
    else if (!e.over) { cut = phone; try { e.abort(); } catch (x) { } }
    if (texts.length) { silent = 0; heardOnce = true; return done(texts); }
    if (quick) return quick(); // kendiliğinden açılan dinlemede sayfa yenilenmez, kişiden dokunması istenir
    if (phone && !['not-allowed', 'network'].includes(error)) { if (++silent > 1) error = 'dead'; else if (renewMic('Seni duyamadım, mikrofonu yeniledim. Bir daha dene.')) return; }
    const off = !!error && !['no-speech', 'aborted'].includes(error); if (error === 'dead') canTalk = false;
    fail(error === 'not-allowed' ? 'Mikrofon izni verilmedi.' : error === 'network' ? 'Ses tanıma için internet gerekiyor.' : off ? (phone ? KEY_MIC : 'Bu cihazda ses tanıma çalışmadı.') : 'Seni duyamadım, bir daha dene.', off);
  };
  const dead = () => { error = 'dead'; e.finish(); };
  e.onstart = () => { if (ear !== e || e.ending) return; live.textContent = 'Dinliyorum, söyle…'; wait(phone && heardOnce ? 8000 : 12000, e.finish); };
  e.onspeechstart = () => { if (ear === e) start(); };
  e.onresult = x => {
    if (ear !== e) return; const got = Talk.heard(x.results); if (!got.length) return;
    texts = got; start(); live.lang = 'en'; live.classList.add('on'); live.textContent = got[0]; if (!e.ending) wait(pause, earDone);
  };
  e.onerror = x => { error = x.error; };
  e.onend = () => { e.over = true; if (tail === e) tail = null; if (e.next) e.next(); e.finish(); };
  if (quick) wait(2500, () => { stopEar(); quick(); }); else wait(10000, dead);
  // İzin sorusu ekrandayken süre uzar.
  if (!phone && navigator.permissions) navigator.permissions.query({ name: 'microphone' }).then(p => { if (p.state === 'prompt' && ear === e && live.textContent.startsWith('Mikrofon') && !e.ending) wait(30000, dead); }, () => { });
  let gone = false; const go = () => { if (gone || ear !== e) return; gone = true; try { e.start(); } catch (x) { dead(); } };
  if (tail) { tail.next = go; setTimeout(() => { if (!gone && ear === e) { dropTail(); go(); } }, 3000); } else go();
}

/* Günün konuşması */
const drillMemo = () => { let m = null; try { m = JSON.parse(keep(store() + '.konus')); } catch (e) { } return Drill.memo(m, state); };
/* Eksiklerim: yapay zekânın bulduğu konular ve her biri için üç adım */
const gapSeen = g => { const d = today() - g.seen; return `${g.n} kez görüldü, en son ${d < 1 ? 'bugün' : d === 1 ? 'dün' : `${d} gün önce`}`; };
const STEP = { [Gap.LESSON]: ['Dersi çalış', 'calis'], [Gap.DRILL]: ['Alıştırma yap', 'mikrofon'], [Gap.TALK]: ['Sohbette doğru kullan', 'sohbet'] };
function gapHome(show) {
  dropTake(); if (synth) synth.cancel(); openFull('view'); quiz.at = quiz.items.length;
  const level = grammarLevel(), open = Gap.open(state, today()), done = Gap.closed(state), first = open.some(g => g.key === show) ? show : open.length && open[0].key;
  const about = (g, s) => s === Gap.LESSON ? `${lessonNo(Lesson.get(Gap.lesson(g.key, level)))}. ders: ${esc(Lesson.get(Gap.lesson(g.key, level)).title)}` : s === Gap.DRILL ? chatLive() && drillOn ? `Sana özel yazılan ${Drill.SIZE} cümle, en az yüzde 70 doğru` : `${Gap.asks(state, g.key, level).length} cümle, en az yüzde 70 doğru` : chatLive() ? 'Yapay zekâ sana bunun için fırsat yaratır' : 'Giriş yapınca açılır';
  const own = g => Gap.mine(state, g.key).filter(l => !l.made).slice(0, 3);
  const one = g => { const at = Gap.next(state, g.key, level), list = Gap.steps(state, g.key, level);
    return `<details class="unit"${g.key === first ? ' open' : ''}><summary><i class="ring" style="--p:${Math.round(100 * list.filter(s => g.steps & s).length / list.length)}%"><b>${list.filter(s => g.steps & s).length}/${list.length}</b></i><span><strong>${esc(Gap.name(g.key))}</strong>${gapSeen(g)}</span>${icon('ileri')}</summary><p>${esc(Gap.about(g.key))}</p>
      <ol class="rows ders">${list.map((s, i) => { const d = g.steps & s; return `<li><button data-act="eksik-adim" data-id="${g.key}" data-step="${s}"><i class="${d ? 'on' : s === at ? 'now' : ''}">${d ? icon('tamam') : i + 1}</i><span><strong>${STEP[s][0]}</strong>${about(g, s)}</span>${icon(STEP[s][1])}</button></li>`; }).join('')}</ol>
      ${own(g).length ? `<h3>Senin cümlelerin</h3><ul class="rows plain">${own(g).map(l => `<li><small>Sen: <span lang="en">${esc(l.said)}</span></small><strong lang="en">${esc(l.better)}</strong>${esc(l.why)}</li>`).join('')}</ul>` : ''}<button class="link" data-act="eksik-sil" data-id="${g.key}">Bu bende sorun değil, kaldır</button></details>`; };
  frame(open.length ? `<h1 class="ask">Eksiklerim</h1><p>Yapay zekâ, konuşurken ve yazarken yaptığın hataları konularına ayırır. En çok takıldığın konu üstte durur, üç adımda kapanır.</p>${open.map(one).join('')}
    ${done.length ? `<h2>Kapattıkların</h2><p>${done.map(g => esc(Gap.name(g.key))).join(', ')}. Aynı hata yeniden görülürse konu tekrar açılır.</p>` : ''}
    <p class="soft small">Konuları yapay zekâ seçer, yanılabilir. Yanlış bulduğunu kaldırabilirsin.</p><div class="end"><button class="btn quiet" data-act="hatalar">Hatalı cümlelerimin tamamı</button><button class="btn quiet" data-act="close">Kapat</button></div>`
    : `${card(goat(done.length ? 'sevinc' : 'selam') + 'Eksiklerim', done.length ? 'Hepsini kapattın' : 'Önce biraz konuşalım', `<p>${done.length ? `Kapattıkların: ${done.map(g => esc(Gap.name(g.key))).join(', ')}.` : 'Yapay zekâ konuşurken takıldığın konuları bulur, her biri için ders, alıştırma ve sohbetten oluşan bir çalışma hazırlar.'}</p>`)}<div class="end">${chatLive() ? '<button class="btn" data-act="yz">Yapay zekâ ile konuş</button>' : ''}<button class="btn quiet" data-act="yazma">Kısa bir metin yaz</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
function gapStep(k, step) {
  const level = grammarLevel(); if (!Gap.has(k)) return gapHome();
  if (step === Gap.LESSON) return lessonActs.ders({ dataset: { id: Gap.lesson(k, level) } });
  if (step === Gap.DRILL) return gapDrill(k);
  chatLive() ? aiOpen('serbest', [k]) : toast('Bu adım için giriş yapman ve internete bağlı olman gerekiyor');
}
/* Hatalarından dersler: önce kişinin kendi cümlesi, sonra kural, sonra alıştırma */
const courseList = most => Gap.courses(state, today(), drillMemo().miss, grammarLevel(), most);
const courseSaid = c => { const l = c.ids[0] && state.lessons.find(x => x.id === c.ids[0]); return l && l.said ? `Sen: <span lang="en">${esc(l.said)}</span>` : c.key === c.lesson ? 'Derste kaçırdığın cümleler' : esc(Gap.about(c.key)); };
function courseBox() {
  const list = courseList(3);
  return area('mor', 'kep', 'Hatalarından dersler', list.length ? 'Kendi cümlelerinden kısa dersler' : 'Hata yaptıkça burada kısa dersler çıkar. Şu an bekleyen yok.', list.length ? items(list.map(c => ['hata-ders', 'kep', 'hot', esc(c.name), courseSaid(c), { id: c.key, end: `${c.n} hata` }])) : '');
}
function courseOpen(key, to = 0) {
  const c = courseList(99).find(x => x.key === key), level = grammarLevel(); if (!c) return Gap.has(key) ? gapStep(key, Gap.next(state, key, level)) : toast('Bu ders tamamlandı');
  const own = c.ids.map(id => ({ id, l: state.lessons.find(x => x.id === id) })), fixes = own.filter(x => x.l && x.l.better), r = Gap.rule(c), lost = fixes.length ? [] : c.key === c.lesson ? c.ids.map(id => Lesson.ask(id)).filter(q => q && q.tr) : [];
  if (to === 0 && !fixes.length && !lost.length) to = 1;
  if (to === 1 && !r) to = 2;
  if (to === 2) return c.key === c.lesson ? drillOpen(c.ids) : Gap.asks(state, key, level).length || (chatLive() && drillOn) ? gapDrill(key, true) : courseDone(key);
  dropTake(); if (synth) synth.cancel(); openFull('view', { items: Array(3) }); quiz.at = to;
  const btn = (n, text, quiet) => `<button class="btn${quiet ? ' quiet' : ''}" data-act="hata-ders" data-id="${esc(key)}" data-to="${n}">${text}</button>`;
  if (to === 0) return frame(`<p class="soft small part">${esc(c.name)}</p><h1 class="ask">${fixes.length ? 'Sen böyle söyledin' : 'Bunları kaçırdın'}</h1>
    ${fixes.length ? fixes.map(({ l }) => `<div class="trap"><p><s lang="en">${esc(l.said)}</s></p><p><strong lang="en">${esc(l.better)}</strong>${voice ? ` <button class="mini" data-act="say" data-text="${esc(l.better)}" aria-label="Doğrusunu dinle">${icon('ses')}</button>` : ''}</p>${l.why ? `<p>${esc(l.why)}</p>` : ''}</div>`).join('') : `<ul class="rows plain">${lost.map(q => `<li><small>${esc(q.tr)}</small><strong lang="en">${esc(Lesson.full(q))}</strong></li>`).join('')}</ul>`}
    ${fixes.length ? '<p class="soft small">Düzeltmeleri yapay zekâ yazdı, yanılabilir.</p>' : ''}<div class="end">${btn(r ? 1 : 2, r ? 'Neden? Kuralı gör' : 'Alıştırmaya geç')}</div>`);
  frame(`<p class="soft small part">${esc(c.name)}</p><h1 class="ask">Kural</h1>${r.rule.map(x => `<p>${fmt(x)}</p>`).join('')}<ul class="rows plain">${r.samples.map(x => `<li><strong lang="en">${esc(x.en)}</strong>${esc(x.tr)}</li>`).join('')}</ul>
    <h2>Buna dikkat</h2>${r.traps.map(t => `<div class="trap"><p><s lang="en">${esc(t.bad)}</s></p><p><strong lang="en">${esc(t.good)}</strong></p><p>${fmt(t.why)}</p></div>`).join('')}
    <div class="end">${btn(2, 'Şimdi dene')}${fixes.length || lost.length ? btn(0, 'Geri', true) : ''}${c.lesson ? `<button class="link" data-act="ders" data-id="${c.lesson}">Bu konunun tam dersini aç</button>` : ''}</div>`);
}
function courseDone(key) { Gap.did(state, key, Gap.LESSON, today(), grammarLevel()); save(); close(); toast('Ders tamam'); }
// Bekleyen hatalı cümlelerinin yanına yapay zekâ o konuda yeni cümleler yazar. Yazamazsa dersin cümleleri sorulur.
async function gapDrill(k, taught) {
  const level = grammarLevel(), old = Gap.asks(state, k, level);
  if (!chatLive() || !drillOn) return drillOpen(old, k, undefined, taught);
  dropTake(); openFull('view'); const me = quiz, box = store(); me.at = me.items.length;
  frame(`${goat('dusun')}<h1 class="ask">${esc(Gap.name(k))}</h1><p role="status">Yapay zekâ, takıldığın yerlere bakıp sana özel cümleler yazıyor. 10-20 saniye sürebilir.</p><div class="end"><button class="btn quiet" data-act="eksik-eski" data-id="${k}"${taught ? ' data-taught="1"' : ''}>Beklemeden dersin cümleleriyle başla</button></div>`);
  let extra = []; try { extra = Drill.made(await Api.chat(Gap.wish(state, k, level, aiWords())), k); } catch (e) {}
  if (quiz !== me || full.hidden || store() !== box) return;
  if (extra.length < 4) { toast('Yeni cümle yazamadı, dersin cümleleriyle başlıyoruz'); return drillOpen(old, k, undefined, taught); }
  drillOpen(Gap.mine(state, k).slice(0, 3).map(l => l.id), k, extra, taught);
}
// Biten adımı kısaca söyler
const gapLine = (k, shut) => `<p class="note">${icon('hedef')}<span><b>${esc(Gap.name(k))}</b> ${shut ? 'eksiğini kapattın.' : 'eksiğinde bir adım tamam.'} <button class="link" data-act="eksikler" data-id="${k}">Eksiklerim</button></span></p>`;

/* Hatalarım: bekleyen yanlışlar konularıyla */
let faults = [];
const faultCount = () => drillMemo().miss.length;
function faultHome() {
  dropTake(); if (synth) synth.cancel(); openFull('view'); quiz.at = quiz.items.length;
  faults = Drill.groups(state, (a, b, l) => { const k = Gap.topic(l); return [k, Gap.lesson(k, grammarLevel())]; }); const n = faults.reduce((a, g) => a + g.ids.length, 0), run = { fixes: {} };
  const line = id => { const l = Lesson.record(state, id), q = l && l.better ? null : Drill.ask(run, id); return q ? `<li><small>${esc(q.tr)}</small><strong lang="en">${esc(q.accept[0])}</strong></li>` : `<li><small>${l.made ? esc(l.said) : `Sen: <span lang="en">${esc(l.said)}</span>`}</small><strong lang="en">${esc(l.better)}</strong>${esc(l.why)}<button class="link" data-act="hata-unut" data-id="${esc(id)}" aria-label="Listeden çıkar: ${esc(l.better)}">Listeden çıkar</button></li>`; };
  const lesson = g => { const l = g.lesson && Lesson.get(g.lesson); return l ? `<button class="btn quiet" data-act="ders" data-id="${l.id}">${lessonNo(l)}. derse bak: ${esc(l.title)}</button>` : ''; };
  frame(n ? `${card('Hatalarım', `${n} cümle`, `<p>${faults.length > 1 ? `En çok takıldığın: ${esc(faultName(faults[0]))}` : esc(faultName(faults[0]))}</p>`)}
    <p>Doğru söylediğin cümle listeden çıkar.</p><button class="btn" data-act="hata-calis">${Math.min(n, Drill.SIZE)} cümle çalış</button>
    <h2>Konularına göre</h2>${faults.map((g, i) => `<details class="fault"><summary>${esc(faultName(g))} <small>${g.ids.length} cümle</small></summary><ul class="rows plain">${g.ids.slice(-20).reverse().map(line).join('')}</ul><button class="btn quiet" data-act="hata-calis" data-id="${i}">Bu konuyu çalış</button>${lesson(g)}</details>`).join('')}
    <p class="soft small">Yapay zekânın düzelttikleri yanılabilir. Yanlış bulduğunu listeden çıkar.</p><div class="end"><button class="btn quiet" data-act="close">Kapat</button></div>`
    : `${card(goat('sevinc') + 'Hatalarım', 'Bekleyen hatan yok', '<p>Günün konuşmasında kaçırdığın ve yapay zekânın düzelttiği cümleler burada toplanır.</p>')}<div class="end"><button class="btn" data-act="gunluk">Günün konuşması</button><button class="btn quiet" data-act="close">Kapat</button></div>`);
}
const faultName = g => g.fix ? Gap.name(g.key) : `${lessonNo(Lesson.get(g.lesson))}. ders: ${Lesson.get(g.lesson).title}`;
function faultRun(b) { const g = b.dataset.id && faults[+b.dataset.id], ids = g ? g.ids : drillMemo().miss; if (ids.length) drillOpen(ids); }
// taught: kural hemen önce anlatıldı, alıştırma tutarsa ders adımı da tamam sayılır
function drillOpen(only, gap, extra, taught) {
  dropTake(); const memo = drillMemo(), run = Drill.start(state, memo, grammarLevel(), Math.random, only, extra);
  openFull('gunluk', { items: Array(run.size), run, memo, only, gap, taught, typed: !canTalk });
  frame(`<div class="says">${goat('selam')}<p>${run.size} cümle. Türkçesini gör, İngilizcesini ${canTalk ? 'söyle' : 'yaz'}. Takıldığın cümle sonda ve sonraki günlerde yeniden gelir.${extra ? ' Yeni cümleleri yapay zekâ yazdı, yanılabilir.' : ''}</p></div><h1 class="ask">${gap ? esc(Gap.name(gap)) : only ? 'Hatalarını çalış' : 'Günün konuşması'}</h1>
    ${only ? '' : memo.miss.length ? `<p>Önceki günlerden ${memo.miss.length} cümle tekrar bekliyor.</p>` : ''}
    ${canTalk ? '<p class="soft small">Sesini yazıya tarayıcın çevirir. Bunun için sesini üreticisinin (Google ya da Apple gibi) sunucusuna gönderebilir. Befu sesini saklamaz.</p>' : `<p class="warn">${noTalk()}</p>`}
    <div class="end"><button class="btn" data-act="gunluk-basla">Başla</button>${canTalk ? '<button class="btn quiet" data-act="gunluk-yaz">Konuşamıyorum, yazayım</button>' : ''}</div>`);
}
function drillShow(note) {
  const run = quiz.run; stopEar(); if (synth) synth.cancel();
  if (run.at >= run.items.length) return drillEnd();
  if (cut && !quiz.typed && renewMic(note)) return;
  const q = Drill.ask(run, run.items[run.at]); quiz.at = Math.min(run.at, run.size); quiz.q = { q, tries: 0, done: false };
  frame(`<p class="soft small part">${run.at < run.size ? `Cümle ${run.at + 1} / ${run.size}` : 'Az önce kaçırdığın cümle'}</p>${q.fix ? card('Şöyle demiştin, doğrusunu ' + (quiz.typed ? 'yaz' : 'söyle'), q.tr) : card('İngilizcesini ' + (quiz.typed ? 'yaz' : 'söyle'), q.tr)}
    ${note ? `<p class="warn">${note}</p>` : ''}<div id="out" role="status"></div>
    <div id="act">${quiz.typed ? `<form id="drill-form"><input id="answer" aria-label="Cevabın"${typeHint()} lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="120" enterkeyhint="done"><button class="btn">Kontrol et</button></form>` : `<button class="btn" data-act="gunluk-mic">${icon('mikrofon')} <span>Konuş</span></button>`}
      <button class="btn quiet" data-act="gunluk-goster" style="margin-top:10px">Bilmiyorum, göster</button>${quiz.typed ? '' : '<button class="link" data-act="gunluk-gec">Konuşamıyorum, yazarak devam edeyim</button>'}</div>`);
  if (quiz.typed) $('#answer').focus();
}
function drillMic(b) {
  if (ear) return earDone();
  if (synth) synth.cancel();
  const label = b.querySelector('span'), me = quiz.q;
  listenMe(b, {
    done(texts) { if (quiz && quiz.q === me) { label.textContent = 'Bir daha söyle'; drillHeard(texts); } },
    fail(text, off) { if (!quiz || quiz.q !== me) return; if (off && !me.done) { quiz.typed = true; return drillShow(text + ' Yazarak devam edebilirsin.'); } label.textContent = 'Konuş'; $('#out').innerHTML = `<p class="warn">${text}</p>`; }
  });
}
// Ses tanıma da yanılabilir: ilk tutmayan denemede cevap gösterilmez, bir hak daha verilir.
function drillHeard(texts) {
  const s = quiz.q, ok = Drill.right(s.q, texts), x = Drill.near(s.q, texts);
  if (s.done) { $('#again').innerHTML = `<p>${ok ? 'Şimdi oldu.' : `Duyduğum: <span lang="en">${esc(x.said)}</span>`}</p>`; return; }
  if (ok) return drillSettle(true, x);
  if (++s.tries > 1) return drillSettle(false, x);
  $('#out').innerHTML = `<div class="result${Talk.almost(x.goal, x.said) ? ' half' : ''}"><p>${quiz.typed ? 'Yazdığın' : 'Duyduğum'}: <span lang="en">${esc(x.said)}</span></p><strong>${Talk.almost(x.goal, x.said) ? 'Neredeyse oldu, bir daha dene.' : 'Tam olmadı, bir daha dene.'}</strong></div>`;
}
function drillSettle(ok, x) {
  const s = quiz.q, run = quiz.run; if (s.done) return; s.done = true; stopEar();
  const goal = x && x.part ? x.goal : s.q.accept[0], first = run.at < run.size;
  const half = !ok && !!x && !!x.said && Talk.almost(x.goal, x.said);
  Drill.answer(run, quiz.memo, ok, half); keep(store() + '.konus', JSON.stringify({ seen: quiz.memo.seen }));
  if (first) { Drill.mark(state, s.q.id, ok, today(), s.q); const d = state.history[today()] = state.history[today()] || { right: 0, wrong: 0, learned: 0 }; d[ok ? 'right' : 'wrong']++; save(); }
  const ai = s.q.fix || s.q.made, why = ai ? esc(s.q.why) : fmt(Lesson.get(s.q.id.split('-')[0]).notes[s.q.note]), quiet = voice && !quiz.typed && onPhone(); // iPhone'da araya giren ses sonraki dinlemeyi bozabilir
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : half ? 'half' : ''}"><p>${ok ? 'Doğru' : half ? 'Neredeyse doğru, yarım puan. Doğrusu' : 'Doğrusu'}</p><strong lang="en">${esc(goal)}</strong>${!ok && x && x.said ? `<p>${quiz.typed ? 'Yazdığın' : 'Duyduğum'}: <span lang="en">${esc(x.said)}</span></p>` : ''}${ok ? '' : `<p>${why}</p>`}${ai && !ok ? `<button class="link" data-act="gunluk-unut" data-id="${s.q.id}">${s.q.made ? 'Bu cümle' : 'Bu düzeltme'} yanlış, bir daha sorma</button>` : ''}</div>`;
  $('#act').innerHTML = `${ok || quiz.typed ? '' : `<button class="btn quiet" data-act="gunluk-mic">${icon('mikrofon')} <span>Doğrusunu sesli tekrar et</span></button><div id="again" role="status"></div>`}${quiet ? `<button class="btn quiet" data-act="say" data-text="${esc(goal)}" style="margin-top:10px">${icon('ses')} Dinle</button>` : ''}<button class="btn" data-act="gunluk-sonra" style="margin-top:10px">Devam</button>`;
  if (!quiet) say(goal, .9);
}
function drillEnd() {
  const run = quiz.run, n = run.size; quiz.at = quiz.items.length;
  let step = ''; if (quiz.gap) { const ok = run.right + (run.half || 0) / 2 >= n * .7; if (ok && quiz.taught && Gap.steps(state, quiz.gap, grammarLevel()).includes(Gap.LESSON)) Gap.did(state, quiz.gap, Gap.LESSON, today(), grammarLevel()); step = ok ? gapLine(quiz.gap, Gap.did(state, quiz.gap, Gap.DRILL, today(), grammarLevel())) : '<p>Adımın tamam sayılması için yüzde 70 gerekiyor. Bir kez daha dene.</p>'; if (ok) save(); }
  const left = [...new Set(run.items.slice(n))].map(id => Drill.ask(run, id)).filter(q => !(q.fix || q.made) || Lesson.record(state, q.id));
  frame(`${card(goat(run.right >= n * .7 ? 'sevinc' : 'destek') + 'Bitti', `${run.right} / ${n} cümle`, `${run.half ? `<p>${run.half} cümle de neredeyse doğru, yarım puan aldı.</p>` : ''}<p>${left.length ? 'Kaçırdıkların sonraki günlerde yeniden gelecek.' : 'Hepsi doğru.'}</p>`)}${n < 5 ? '' : bump(quiz.typed ? 'pg' : 'ps', 10 * (run.right + (run.half || 0) / 2) / n)}${step}
    ${left.length ? `<h2>Yeniden gelecekler</h2><ul class="rows plain">${left.map(q => `<li><small>${esc(q.tr)}</small><strong lang="en">${esc(q.accept[0])}</strong></li>`).join('')}</ul>` : ''}
    <div class="end">${quiz.gap ? `<button class="btn" data-act="eksikler" data-id="${quiz.gap}">Eksiklerime dön</button>${drillOn ? `<button class="btn quiet" data-act="eksik-adim" data-id="${quiz.gap}" data-step="${Gap.DRILL}">Yeni cümlelerle devam et</button>` : ''}` : quiz.only ? '<button class="btn" data-act="hatalar">Hatalarıma dön</button>' : `<button class="btn quiet" data-act="gunluk">${Drill.SIZE} cümle daha</button>`}<button class="btn quiet" data-act="close">Bitir</button></div>`);
}

/* Konuşma testi */
function talkIntro() {
  openFull('talk', { items: Array(Talk.TOTAL) });
  frame(`${goat('selam')}<h1 class="ask">Konuşma testi</h1><p>Türkçe bir cümle göreceksin, İngilizcesini ${canTalk ? 'sesli söyleyeceksin' : 'yazacaksın'}. En fazla ${Talk.TOTAL} cümle, 3-5 dakika.</p>
    <ul class="plainlist"><li>Şık yok, cümleyi sen kurarsın. Kelimesi kelimesine aynı olması gerekmez.</li><li>Ne kadar çabuk başladığın da sayılır. Düşünmeden söyleyebildiğin seviyeyi arıyoruz.</li><li>Cümleler cevaplarına göre zorlaşır ya da kolaylaşır. Bilmediğini geç.</li></ul>
    ${canTalk ? '<p class="soft small">Sesini yazıya tarayıcın çevirir. Bunun için sesini üreticisinin (Google ya da Apple gibi) sunucusuna gönderebilir. Befu sesini saklamaz.</p>' : `<p class="warn">${noTalk()}</p>`}
    <div class="end"><button class="btn" data-act="talk-go">${canTalk ? 'Konuşarak başla' : 'Başla'}</button>${canTalk ? '<button class="btn quiet" data-act="talk-type">Konuşamıyorum, yazarak gireyim</button>' : ''}</div>`);
}
function talkGo(typed) { quiz.run = Talk.start(today()); quiz.run.typed = typed; talkShow(); }
function talkShow(note) {
  const run = quiz.run, q = Talk.next(run, talks(), Math.random);
  stopEar(); clearInterval(quiz.clock); if (!q) return talkEnd();
  if (!quiz.q || quiz.q.id !== q.id) quiz.q = { ...q, shown: Date.now(), secs: null, again: false };
  quiz.at = run.answers.length; if (cut && !run.typed && renewMic(note)) return;
  frame(`<p class="soft small part">Cümle ${run.answers.length + 1}</p>${card('İngilizcesini söyle', q.tr, q.lead ? `<p>Şöyle başla: <b lang="en">${esc(q.lead)}…</b></p>` : '')}
    ${note ? `<p class="warn">${note}</p>` : ''}<p id="clock" class="soft small"></p>
    ${run.typed ? `<form id="talk-form"><input id="answer" aria-label="Cevabın"${typeHint()} lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="120" enterkeyhint="done"><button class="btn">Tamam</button></form>`
      : `<div id="out" role="status"></div><button class="btn" data-act="talk-mic">${icon('mikrofon')} <span>Konuş</span></button>`}
    <div class="end"><button class="btn quiet" data-act="talk-skip">Bilmiyorum</button>${run.typed ? '' : '<button class="link" data-act="talk-switch">Konuşamıyorum, yazarak devam edeyim</button>'}</div>`);
  if (run.typed) $('#answer').focus();
  const limit = Talk.LIMIT * (run.typed ? 2 : 1), me = quiz, tick = () => {
    if (quiz !== me || full.hidden) return clearInterval(me.clock);
    const left = Math.ceil(limit - (Date.now() - quiz.q.shown) / 1000), el = $('#clock');
    if (el) el.textContent = left > 0 ? `${left} saniye` : '';
    if (left <= 0 && !ear) { clearInterval(me.clock); talkAnswer([]); }
  };
  tick(); quiz.clock = setInterval(tick, 500);
}
const talkSecs = () => { if (quiz.q.secs === null) quiz.q.secs = (Date.now() - quiz.q.shown) / 1000; };
function talkMic(b) {
  if (ear) return earDone();
  const label = b.querySelector('span'), me = quiz.q;
  listenMe(b, {
    begin: talkSecs,
    done(texts) {
      if (!quiz || quiz.q !== me) return;
      talkSecs(); clearInterval(quiz.clock); me.texts = texts; $('#clock').textContent = '';
      $('#out').innerHTML = `<div class="result ok"><p>Duyduğum</p><strong lang="en">${esc(texts[0])}</strong></div>`;
      b.outerHTML = `<button class="btn" data-act="talk-next">Devam</button>${me.again ? '' : '<button class="btn quiet" data-act="talk-again">Yanlış duydun, bir daha söyleyeyim</button>'}`;
    },
    fail(text, off) { if (!quiz || quiz.q !== me) return; if (off) { quiz.run.typed = true; me.shown = Date.now(); me.secs = null; return talkShow(text + ' Yazarak devam edebilirsin.'); } label.textContent = 'Konuş'; me.secs = null; $('#out').innerHTML = `<p class="warn">${text}</p>`; }
  });
}
function talkAnswer(texts) { clearInterval(quiz.clock); talkSecs(); Talk.answer(quiz.run, texts, quiz.q.secs); talkShow(); }
function talkEnd() {
  const run = quiz.run, before = lastTalk(), e = Talk.result(run, Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  state.exams.push(e); save(); quiz.at = quiz.items.length;
  const l = Exam.levelOf(e.scores.s), bad = run.answers.filter(a => !a.ok), half = bad.filter(a => a.half), slow = run.answers.filter(a => a.slow).length, next = Lesson.next(state, grammarLevel());
  setLevel(E.LEVELS.includes(l) ? l : 'A1');
  frame(`${card(goat('sevinc') + (run.typed ? 'Cümle kurma seviyen' : 'Konuşma seviyen'), l, `<p>${run.answers.length} cümlenin ${run.answers.length - bad.length} tanesi doğru${half.length ? `, ${half.length} tanesi neredeyse doğru` : ''}${before ? `. Önceki testte ${Exam.levelOf(before.scores.s)}` : ''}</p>`)}
    ${slow ? `<p>${slow} cümleyi doğru kurdun ama uzun düşündün, onlar bir seviye aşağıdan sayıldı.</p>` : ''}
    ${half.length ? '<p>Neredeyse doğru cümleler yarım puan aldı.</p>' : ''}<p class="soft small">Bu, Befu'nun tahminidir. ${run.typed ? 'Yazarak cevapladığın için telaffuzun ve konuşma hızın ölçülmedi.' : 'Cümle kurmanı ve hızını ölçer, telaffuza puan vermez.'}</p>
    ${bad.length ? `<h2>Bunlara bak</h2><ul class="rows plain">${[...half, ...bad.filter(a => !a.half)].map(a => { const q = Talk.find(a.id); return `<li>${a.half ? '<b class="tag">Neredeyse doğru</b>' : ''}<small>${esc(q.tr)}</small><strong lang="en">${esc(q.en)}</strong>${a.said ? `Sen: ${esc(a.said)}` : 'Boş geçtin'}${a.half && a.miss.length ? `<br>Eksik ya da farklı: <span lang="en">${esc(a.miss.join(', '))}</span>` : ''}</li>`; }).join('')}</ul>` : ''}
    <div class="end">${next ? `<button class="btn" data-act="ders" data-id="${next.id}">${begun() ? 'Sıradaki ders' : 'Sana uygun ilk ders'}: ${esc(next.title)}</button>` : ''}<button class="btn quiet" data-act="close">Bitir</button></div>`);
}
const readActs = {
  gunluk: () => drillOpen(), eksikler: b => gapHome(b.dataset.id), 'eksik-adim': b => gapStep(b.dataset.id, +b.dataset.step || Gap.next(state, b.dataset.id, grammarLevel())), 'eksik-eski': b => drillOpen(Gap.asks(state, b.dataset.id, grammarLevel()), b.dataset.id, undefined, !!b.dataset.taught), 'eksik-sil': b => { state.lessons = state.lessons.filter(l => l.id !== 'e' + b.dataset.id); save(); gapHome(); toast('Kaldırıldı'); }, 'oneri-ekle': b => tipDone(b, true), 'oneri-gec': b => tipDone(b, false), hatalar: faultHome, 'hata-calis': faultRun, 'hata-unut': b => { Drill.forget(state, [b.dataset.id]); save(); const g = faults.findIndex(g => g.ids.includes(b.dataset.id)), key = g < 0 ? '' : faults[g].key; faultHome(); const i = faults.findIndex(x => x.key === key); if (i >= 0) { const d = document.querySelectorAll('.fault')[i]; d.open = true; d.querySelector('summary').focus(); } toast('Listeden çıkarıldı'); }, 'gunluk-basla': () => drillShow(), 'gunluk-yaz': () => { quiz.typed = true; drillShow(); }, 'gunluk-gec': () => { quiz.typed = true; drillShow(); }, 'gunluk-mic': drillMic, 'gunluk-goster': () => drillSettle(false), 'gunluk-sonra': () => drillShow(),
  haftam: weekShow, 'hata-ders': b => courseOpen(b.dataset.id, +b.dataset.to || 0), 'yz-basit': aiEasier, 'test-sil': examDrop, 'yz-not-sil': b => { Sohbet.forget(state, b.dataset.id); save(); $('#notlar-yz').innerHTML = noteList(); toast('Not silindi'); },
  keci: cheer,
  telaffuz: sesHome, 'ses-ac': b => sesOpen(b.dataset.id), 'ses-basla': () => sesShow(), 'ses-dinle': sesPlay, 'ses-sec': sesPick, 'ses-mic': sesMic, 'ses-sonra': () => { quiz.at++; sesShow(); },
  kulak: echoOpen, 'kulak-dinle': echoSay, 'kulak-sec': echoPick, 'kulak-sonra': () => { quiz.at++; echoShow(); }, 'kulak-unut': b => { Echo.forget(state, b.dataset.id); save(); b.remove(); toast('Listeden çıktı'); },
  'soz-dinle': missedSay, 'soz-yazi': missedText, seviye: placeIntro, 'seviye-basla': placeOpen, 'yz-don': () => aiShow(), 'yz-dinle': b => sayAi(b.dataset.text, .9), canli: () => { keep('befu.yazisma', ''); aiOpen('serbest', null, true); }, 'canli-ac': () => { keep('befu.yazisma', ''); aiHold(); stopEar(); if (synth) synth.cancel(); if (voiceOn) flowOpen(); liveOn(); aiShow(); if (voiceOn) flowListen(); }, 'canli-dur': () => { if (Ses.live()) { Ses.stop(); flowSay('Durdu'); aiShow(); } else { flowOpen(); aiShow(); flowListen(); } }, 'canli-kes': () => { Ses.hush(); if (synth) synth.cancel(); flowListen(); }, 'canli-yazi': () => { stopEar(); Ses.stop(); if (synth) synth.cancel(); quiz.live = false; keep('befu.yazisma', '1'); aiShow(); }, 'canli-oku': aiPeek, 'canli-tekrar': aiAgain, 'canli-mic': b => liveMic(b), 'canli-tr': b => { const p = $('#canli-tr'); p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); }, 'yz-dur': aiPause, 'yz-kelime': b => { const w = E.find(state, b.dataset.en); if (w) toast(`${w.en}: ${w.tr}`); }, 'yz-kendim': () => { $('#yz-kendi').scrollIntoView({ block: 'center' }); $('#sahne-yaz').focus({ preventScroll: true }); }, 'yz-sil': () => { aiHold(); quiz.draft = ''; $('#answer').value = ''; aiMic($('[data-act=yz-mic]')); }, yz: aiHome, 'yz-ac': b => aiOpen(b.dataset.id), 'yz-mic': aiMic, 'yz-yine': aiAsk, 'yz-bitir': aiEnd, 'yz-unut': aiForget, 'yaz-oku': writeAi, 'gunluk-unut': b => { const id = b.dataset.id, run = quiz.run; Drill.forget(state, [id]); save(); run.items = run.items.filter((x, i) => i < run.at || x !== id); b.outerHTML = '<p>Bir daha sormayacak.</p>'; },
  'yz-tr': b => { const m = b.closest('.msg').querySelector('em'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); }, 'yz-ipucu': b => { b.outerHTML = `<p>Örneğin: <span lang="en">${esc(aiLast().hint)}</span></p>`; },
  yazma: writeHome, 'yaz-ac': b => writeOpen(b.dataset.id), 'yaz-ornek': writeSample, 'yaz-not': writeNote, 'yaz-dinle': () => say(quiz.w.sample, .9),
  is: workHome, ielts: ieltsHome, 'ielts-ac': b => ieltsOpen(b.dataset.id), 'ielts-tfn': b => b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)), 'ielts-bitir': ieltsCheck, 'ielts-dinle': ieltsPlay,
  'ielts-hazirlan': b => { b.remove(); ieltsClock(60, 'Hazırlık bitti, konuşmaya geç.'); }, 'ielts-konus': ieltsTalk, 'ielts-sure': b => { b.remove(); ieltsClock(120, 'Süre doldu.'); }, 'ielts-ornek': ieltsSample, 'ielts-oku': () => say(quiz.x.sample, .9),
  talk: talkIntro, 'talk-go': () => talkGo(!canTalk), 'talk-type': () => talkGo(true), 'talk-mic': talkMic, 'talk-skip': () => { stopEar(); talkAnswer([]); }, 'talk-next': () => talkAnswer(quiz.q.texts),
  'talk-again': () => { quiz.q.again = true; talkShow(); }, 'talk-switch': () => { quiz.run.typed = true; talkShow(); }, 'konus-kontrol': speakCheck,
  dinle: b => listenOpen(b.dataset.id),
  konus: b => speakOpen(b.dataset.id),
  'konus-sonra': () => speakNext(),
  'konus-ornek': () => { if (rec) return; if (take) take.player.pause(); say(quiz.turns[quiz.at - 1].line.en, .85); },
  'konus-kayit': b => speakRecord(b),
  'konus-dinle': () => { if (!take) return; if (synth) synth.cancel(); take.player.currentTime = 0; take.player.play().catch(() => toast('Kayıt çalınamadı')); },
  oku: b => readOpen(b.dataset.id),
  'oku-dinle': b => sayAll(quiz.r.paras.flat(), +b.dataset.rate || .85),
  'oku-cumle': b => {
    const [i, k] = b.dataset.at.split('-'), em = b.nextElementSibling, open = em.hidden;
    em.hidden = !open; b.setAttribute('aria-expanded', open); if (open) say(quiz.r.paras[i][k].en, .85);
  },
  'oku-sonra': () => readNextStep(),
  'oku-sec': b => readPick(+b.dataset.i),
  'oku-kelime': b => { const w = READY.get(E.normEn(b.dataset.en)), y = full.scrollTop; if (E.add(state, w, new Date()).word) { logPick(w.en); state.known = state.known.filter(k => k !== w.en); } save(); readEnd(); full.scrollTop = y; toast(`${w.en} listene eklendi`, true); }
};
const lessonActs = {
  'unite-seviye': b => { unitLevel = b.dataset.level; const y = scrollY; render(); scrollTo(0, y); },
  ders: b => { const half = readLesson(); half && half.mode === 'lesson' && half.id === b.dataset.id ? lessonRun(half) : lessonOpen('lesson', b.dataset.id); },
  'ders-resume': () => { const r = readLesson(); r ? lessonRun(r) : render(); },
  'ders-review': b => lessonOpen('review', b.dataset.id),
  'ders-unit': b => lessonOpen('unit', b.dataset.id),
  'ders-weak': b => lessonOpen('weak', b.dataset.id, b.dataset.weak.split(',').filter(Boolean)),
  'ders-basla': lessonShow, 'sahne-dinle': () => { if (synth) synth.cancel(); sayAll(quiz.scene.lines, .9); }, 'sahne-yazi': b => { $('#lines').innerHTML = sceneLines(false); b.remove(); }, 'sahne-sec': scenePick,
  'ders-step': b => { quiz.run.step += +b.dataset.to; lessonShow(); },
  'ders-talk': () => sayAll(Lesson.get(quiz.run.id).talk),
  'ders-line': b => { const x = Lesson.get(quiz.run.id).talk[+b.dataset.i], em = b.querySelector('em'); em.hidden = false; b.setAttribute('aria-expanded', 'true'); say(x.en, .85); },
  'ders-word': b => lessonAdd([READY.get(E.normEn(b.dataset.en))]),
  'ders-words': () => lessonAdd(lessonWords(Lesson.get(quiz.run.id))),
  'ders-hear': () => say(Lesson.full(quiz.q.q), .85),
  'ders-mute': () => { Lesson.mute(quiz.run, Math.random); lessonShow(); },
  'ders-pick': b => lessonPick(+b.dataset.i),
  'ders-tile': b => { const s = quiz.q, i = +b.dataset.i; if (s.done || s.put.includes(i)) return; s.put.push(i); lessonTiles(); },
  'ders-back': () => { quiz.q.put.pop(); lessonTiles(); },
  'ders-check': () => { const s = quiz.q; lessonSettle(Lesson.built(s.q, s.put.map(i => s.tiles[i]))); },
  'ders-give': () => lessonSettle(false),
  'ders-next': () => lessonShow()
};

function show() {
  const wordOf = i => i.word || byId(i.id);
  let item = quiz.items[quiz.at];
  while (item && !wordOf(item)) item = quiz.items[++quiz.at];
  if (!item) return finish();
  const w = wordOf(item);
  if (item.intro) {
    frame(`${card(fullOf(w) ? 'Yeni kısaltma' : 'Yeni kelime', w.en, `<p>${esc(w.tr)}</p>${fullLine(w)}${hear(w)}`)}${w.ex ? `<p>${esc(w.ex)}</p>` : ''}<div class="end"><button class="btn" data-act="next">Anladım</button></div>`);
    return say(w.en);
  }
  const canHear = !!voice && !item.mute, type = item.kind ? E.usable(w, item.kind, canHear) : E.kind(w, canHear);
  const q = quiz.q = { w, item, type, done: false, tried: false, answer: type === 'en-tr' || type === 'listen' ? w.tr : w.en };
  if (type === 'spell' || type === 'build') return showTiles(q);
  if (type === 'write' || type === 'dictate') {
    const gap = E.cloze(w);
    frame(`${type === 'dictate' ? card('Duyduğunu yaz', '', hear(w)) : card(fullOf(w) ? 'Kısaltmasını yaz' : 'İngilizcesini yaz', w.tr, gap ? `<p>${esc(gap)}</p>` : `<p>${esc(w.en[0])} ile başlıyor</p>`)}
      <form id="typed"><input id="answer" aria-label="Cevabın" lang="en" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
      <p id="hint" role="status" hidden></p>
      <div id="act"><button class="btn">Kontrol et</button><button type="button" class="btn quiet" data-act="give-up">Bilmiyorum</button>${type === 'dictate' ? MUTE : ''}</div></form><div id="out"></div>`);
    if (type === 'dictate') say(w.en);
    return $('#answer').focus();
  }
  const pool = WORDS.concat(state.words), field = q.answer === w.tr ? 'tr' : 'en';
  q.opts = item.opts || E.options(w, pool, field, Math.random); q.from = performance.now();
  const top = { 'en-tr': () => card('Anlamı hangisi?', w.en, voice ? hear(w) : ''), 'tr-en': () => card(fullOf(w) ? 'Kısaltması hangisi?' : 'İngilizcesi hangisi?', w.tr),
    cloze: () => card('Boşluğa hangisi gelir?', E.cloze(w), `<p>${esc(w.tr)}</p>`), listen: () => card('Dinle, anlamını bul', '', hear(w)) }[type]();
  frame(`${top}<div class="opts">${q.opts.map((o, i) => `<button data-act="pick" data-i="${i}">${esc(o)}</button>`).join('')}</div>
    ${type === 'listen' ? MUTE : ''}<div id="out"></div>`);
  if (type === 'listen') say(w.en);
}

function settle(ok) {
  const q = quiz.q; if (!q || q.done) return;
  q.done = true;
  const w = q.w, r = q.item.scored ? E.answer(state, w, ok, today()) : null;
  save();
  const own = quiz.mode === 'exam' || quiz.mode === 'duel';
  if (quiz.mode === 'duel') quiz.ms += Math.min(performance.now() - q.from, 60000);
  if (r || own) { ok ? quiz.right++ : quiz.wrong++; if (r && r.learned) quiz.learned.push(w.en); }
  if (!ok) own ? quiz.missed.push(w) : quiz.items.push({ id: w.id });
  const note = own ? '' : !r ? 'Pekiştirme sorusu, adımını değiştirmez.'
    : r.learned ? 'Yedinci adım: bu kelimeyi öğrendin!'
    : r.review ? (ok ? 'Hâlâ aklında.' : `Tekrar çalışılacaklara döndü, ${r.to}. adımdan devam.`)
    : r.from === r.to ? 'Merdivenin başında, birazdan yine sorulacak.' : `${r.from}. adımdan ${r.to}. adıma ${ok ? 'çıktı' : 'indi'}.`;
  $('#out').innerHTML = `<div class="result ${ok ? 'ok' : ''}" role="status"><strong>${ok ? 'Doğru' : 'Yanlış'}: ${esc(w.en)}</strong><p>${esc(w.tr)}</p>${fullLine(w)}${w.ex ? `<p class="small">${esc(w.ex)}</p>` : ''}${w.note ? `<p class="small">Notun: ${esc(w.note)}</p>` : ''}${own ? '' : steps(w, true) + `<p class="small">${note}</p>`}</div>
    <button class="btn" data-act="next">Devam</button>`;
  say(w.en);
  const b = $('#out .btn'); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
}

function finish() {
  quiz.at = quiz.items.length;
  if (quiz.mode === 'exam') return finishExam();
  if (quiz.mode === 'duel') return finishDuel();
  const n = quiz.right + quiz.wrong, more = state.words.some(w => E.isDue(w, today()));
  frame(`${card(n ? 'Test bitti' : 'Tekrar bitti', n ? `${quiz.right} / ${n} doğru` : 'Eline sağlık')}
    ${quiz.learned.length ? `<h2>Öğrendiklerin</h2><p>${quiz.learned.map(esc).join(', ')}</p>` : ''}
    ${n >= 5 ? bump('pv', 10 * quiz.right / n) : ''}<p>${more ? 'Bugün bu kelimeler için bir tur daha hakkın var. Biraz ara verip dönersen daha kalıcı olur.' : 'Bugünkü adımlar tamamlandı.'}</p>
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
  if (fullOf(q.w) && [fullOf(q.w), fullOf(q.w).split(' (')[0]].some(x => E.normEn(x) === E.normEn(input.value))) { hint.hidden = false; hint.textContent = 'Açılımı bu, doğru. Şimdi kısaltmasını yaz.'; return input.select(); }
  let res = E.check(q.w, input.value, WORDS.concat(state.words));
  if (res === 'synonym' && q.type === 'dictate') res = 'wrong';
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
  dlg.innerHTML = `<h2>${esc(w.en)}</h2>${fullLine(w)}<form id="edit" data-id="${w.id}">
    <label>İngilizce kelime<input id="e-en" name="en" lang="en" autocapitalize="none" autocorrect="off" required maxlength="80" value="${esc(w.en)}"></label>
    <label>Türkçe anlamı<input id="e-tr" name="tr" required maxlength="120" value="${esc(w.tr)}"></label>
    <label>Örnek cümle<input id="e-ex" name="ex" lang="en" maxlength="240" value="${esc(w.ex)}"></label>
    <label>Bu kelimeyle ilgili notun<textarea id="e-note" name="note" maxlength="1000" class="short">${esc(w.note)}</textarea></label>
    <p class="soft small">${w.right} doğru, ${w.wrong} yanlış</p>
    <div><button class="btn">Kaydet</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button>
    <button type="button" class="link" data-act="delete" data-id="${w.id}">Kelimeyi sil</button></div></form>`;
  dlg.showModal();
}

async function exportData() {
  const name = 'befu-yedek.json', file = new File([JSON.stringify(state)], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function importData(file) {
  let s = null; try { s = E.restore(JSON.parse(await file.text())); } catch (e) {}
  if (!s) return toast('Bu dosya bir Befu yedeği değil');
  dlg.innerHTML = `<h2>Yedek yüklensin mi?</h2><p>Yedekte ${s.words.length} kelime var. Bu cihazdaki ${state.words.length} kelimenin ve ilerlemenin yerine geçecek.</p><button class="btn" id="do-import">Yükle</button><button class="btn quiet" data-act="dlg-close">Vazgeç</button>`;
  $('#do-import').onclick = () => { state = renew(s); save(); dlg.close(); render(); toast('Yedek yüklendi'); };
  dlg.showModal();
}

/* Notlar */
let noteTimer = 0;
const when = t => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
function noteRows() {
  const q = E.norm(noteQuery), hit = (...s) => !q || s.some(x => E.norm(x).includes(q));
  const own = state.notes.filter(n => hit(n.title, n.text)).sort((a, b) => b.at - a.at), onWords = state.words.filter(w => w.note && hit(w.en, w.note));
  if (!own.length && !onWords.length) return `<p class="soft">${q ? 'Aramana uyan not yok.' : 'Henüz not yok. Gramer kuralı, duyduğun bir cümle, aklında kalsın istediğin her şeyi yazabilirsin.'}</p>`;
  return `<ul class="rows">${own.map(n => `<li><button data-act="note-open" data-id="${n.id}"><span><strong>${esc(n.title || 'Başlıksız')}</strong><em>${esc(n.text.slice(0, 90))}</em></span><small>${when(n.at)}</small></button></li>`).join('')}</ul>
    ${onWords.length ? `<h2>Kelime notları</h2><ul class="rows">${onWords.map(w => `<li><button data-act="edit" data-id="${w.id}"><span><strong>${esc(w.en)}</strong><em>${esc(w.note)}</em></span></button></li>`).join('')}</ul>` : ''}`;
}
function notes() {
  return `<header class="top"><button class="link back" data-act="tab" data-tab="profile">${icon('geri')}Profil</button><h1>Notlar</h1></header><div class="body"><button class="btn" data-act="note-new">Yeni not</button>
    <input id="note-search" type="search" placeholder="Notlarda ara" aria-label="Notlarda ara" value="${esc(noteQuery)}" autocomplete="off" style="margin-top:14px"><div id="note-rows">${noteRows()}</div></div>`;
}
function showNote(n) {
  openNote = n; full.hidden = false; document.body.style.overflow = 'hidden'; full.setAttribute('aria-label', 'Not');
  full.innerHTML = `<div class="qwrap"><div class="bar"><button data-act="note-close">Bitti</button><div class="gap"></div><button data-act="note-delete">Sil</button></div>
    <input id="n-title" aria-label="Başlık" placeholder="Başlık" maxlength="120" value="${esc(n.title)}"><textarea id="n-text" aria-label="Not" placeholder="Notunu yaz" maxlength="20000">${esc(n.text)}</textarea></div>`;
  (n.title || n.text ? $('#n-text') : $('#n-title')).focus({ preventScroll: true });
}
function flushNote() {
  clearTimeout(noteTimer);
  if (!openNote || !$('#n-title')) return;
  const title = $('#n-title').value.trim(), text = $('#n-text').value;
  if (title === openNote.title && text === openNote.text) return;
  Object.assign(openNote, { title, text, at: Date.now() });
  const i = state.notes.findIndex(n => n.id === openNote.id);
  if (i < 0) state.notes.push(openNote); else state.notes[i] = openNote;
  save();
}
function closeNote(remove) {
  flushNote(); const n = openNote; openNote = null;
  if (remove || (!n.title && !n.text.trim())) { state.notes = state.notes.filter(x => x.id !== n.id); save(); }
  full.hidden = true; full.innerHTML = ''; document.body.style.overflow = ''; full.setAttribute('aria-label', 'Test');
  render(); syncNow();
}

/* Hesap */
const MSG = { network: 'Bağlantı yok. İnternetini kontrol edip tekrar dene.', invalid_credentials: 'E-posta ya da şifre yanlış.',
  user_already_exists: 'Bu e-postayla bir hesap var. Giriş yapmayı dene.', email_exists: 'Bu e-postayla bir hesap var. Giriş yapmayı dene.',
  weak_password: 'Bu şifre çok zayıf. Daha uzun bir şifre seç.', same_password: 'Yeni şifre eskisiyle aynı olamaz.',
  email_address_invalid: 'Bu e-posta adresi geçerli görünmüyor.', validation_failed: 'Bu e-posta adresi geçerli görünmüyor.',
  over_request_rate_limit: 'Çok fazla deneme oldu. Birkaç dakika sonra tekrar dene.', signup_disabled: 'Şu an yeni hesap açılamıyor.',
  expired: 'Oturumun sona ermiş. Yeniden giriş yap.', 23505: 'Bu kullanıcı adı alınmış. Başka bir tane dene.', no_session: 'Hesap açıldı ama e-posta onayı bekleniyor.',
  google_cancel: 'Google girişi iptal edildi.', google_fail: 'Google ile giriş yapılamadı. Tekrar dene.' };
const said = e => MSG[e.code] || 'Bir şeyler ters gitti, tekrar dene. (' + e.code + ')';
async function busy(form, job) {
  const b = form.querySelector('.btn'), out = form.querySelector('.err');
  if (b.disabled) return;
  b.disabled = true; if (out) out.textContent = '';
  try { await job(); } catch (e) { if (!e.code) console.error(e); const t = said(e); if (out && out.isConnected) out.textContent = t; else toast(t); }
  b.disabled = false;
}
const avatar = () => me && me.photo ? `<img class="ava" src="${esc(me.photo)}" alt="Profil fotoğrafın">` : `<span class="ava" aria-hidden="true">${esc(((me && (me.display_name || me.username)) || 'B')[0].toLocaleUpperCase('tr'))}</span>`;
const syncText = () => ({ busy: 'Eşitleniyor', ok: 'Her şey hesabına kaydedildi', offline: 'Çevrimdışı, bağlanınca kaydedilecek', error: 'Eşitlenemedi, birazdan yeniden denenecek' }[syncState] || '');
const userField = v => `<label>Kullanıcı adı<input id="username" name="username" value="${esc(v || '')}" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" required minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" title="3-20 karakter: harf, rakam ve alt çizgi. Türkçe harf olmaz."></label>`;

// up: üye ol, değilse giriş. u: oturumu sona ermiş kişi.
const googleBtn = () => google ? `<button type="button" class="btn quiet" data-act="google"><svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285f4" d="M23 12.300c0-.8-.1-1.600-.2-2.300H12v4.500h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.600z"/><path fill="#34a853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900a7 7 0 0 1-10.400-3.700H1.700v3A11.500 11.500 0 0 0 12 23.500z"/><path fill="#fbbc05" d="M5.500 14.100a6.900 6.900 0 0 1 0-4.300v-3H1.700a11.500 11.500 0 0 0 0 10.300z"/><path fill="#ea4335" d="M12 5c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 0 0 1.700 6.800l3.800 3A6.900 6.900 0 0 1 12 5z"/></svg>Google ile devam et</button><p class="or">ya da e-postayla</p>` : '';
const authForm = (up, u) => `${googleBtn()}<form id="${up ? 'sign-up' : 'sign-in'}">${up ? userField('') : ''}<label>E-posta<input id="email" name="email" type="email" autocomplete="username" required value="${esc(u ? u.email : '')}"></label>
  <label>Şifre<input id="password" name="password" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" required minlength="${up ? 8 : 1}" maxlength="72"></label>
  <label class="check"><input type="checkbox" id="pw-show"><span>Şifreyi göster</span></label>
  ${up ? '<p class="soft small">En az 8 karakter. Şifreni bir yere not et: şifre sıfırlama henüz yok.</p>' : ''}
  <p class="err" role="alert"></p><button class="btn">${up ? 'Üye ol' : 'Giriş yap'}</button></form>`;
const authSeg = up => `<div class="seg"><button data-act="auth-mode" data-mode="up" aria-pressed="${up}">Üye ol</button><button data-act="auth-mode" data-mode="in" aria-pressed="${!up}">Giriş yap</button></div>`;
const nameForm = () => `<form id="make-profile">${userField('')}<p class="err" role="alert"></p><button class="btn">Devam et</button></form>`;

// Üyelik kapısı: giriş yapmayan ya da kullanıcı adı seçmemiş kişi uygulamadan önce bunu görür.
function gate() {
  const u = Api.user();
  if (entering) return '<div id="gate"><header class="top"><h1>Giriş yapılıyor</h1><p role="status">Birazdan hazır.</p></header></div>';
  if (!Api.ready() || (u ? Api.expired() || !me || !me.missing : asGuest)) return '';
  const up = authMode === 'up', mine = !u && !!(state.words.length || state.notes.length || state.lessons.length || state.exams.length);
  const title = u ? 'Son bir adım' : invite ? `@${esc(invite)} seni çağırıyor` : up ? 'Befu’ya hoş geldin' : 'Tekrar hoş geldin';
  const text = u ? 'Arkadaşların seni bu adla bulacak.' : invite ? 'Arkadaş olmak için üye ol ya da giriş yap.' : up ? 'İngilizce kelimeleri yedi adımda öğren, dersleri bitir, arkadaşlarınla yarış.' : 'Kaldığın yerden devam et.';
  return `<div id="gate"><header class="top home"><h1>${title}</h1><p>${text}</p><div class="stairs" aria-hidden="true">${goat('selam')}${Array.from({ length: E.GOAL + 1 }, (_, i) => `<div style="--h:${i}"></div>`).join('')}</div></header>
    <div class="body">${u ? `${nameForm()}<button class="link" data-act="sign-out-now">Çıkış yap</button>` : `${authSeg(up)}${mine ? '<p class="soft small">Bu cihazdaki kelimelerin ve ilerlemen hesabına aktarılır.</p>' : ''}${authForm(up)}
      ${mine ? '<button class="link" data-act="as-guest">Şimdilik üye olmadan devam et</button>' : ''}<p class="soft small"><a href="gizlilik.html">Gizlilik</a></p>`}</div></div>`;
}

// Telefonda Profil alt menüde değildir, ana ekrandaki daireden açılır.
const HOME_LINK = `<button class="link back eve" data-act="tab" data-tab="home">${icon('geri')}Bugün</button>`;
function profile() {
  const u = Api.user(), s = statsBody();
  let head, top = '';
  if (u && !Api.expired() && me && me.username) {
    const own = Profil.get(state), tags = Profil.tags(own), lack = [!me.avatar_path && 'fotoğraf', !me.status_text && 'durum yazısı', !own.why.length && 'öğrenme nedeni', !own.likes.length && 'ilgi alanları', !own.goal && 'günlük hedef'].filter(Boolean);
    head = `<div class="who"><button class="foto" data-act="foto" aria-label="Profil fotoğrafını değiştir">${avatar()}<i>${icon('kalem')}</i></button><div><h1>${esc(me.display_name || me.username)}</h1><p>@${esc(me.username)}</p></div></div>${me.status_text ? `<p class="durum">${esc(me.status_text)}</p>` : ''}${tags.length ? `<ul class="etiket">${tags.slice(0, 8).map(t => `<li>${t}</li>`).join('')}</ul>` : ''}`;
    const seg = `<div class="seg" id="prof-seg">${profSeg()}</div>`;
    if (profTab === 'friends') return `<header class="top">${HOME_LINK}${head}</header><div class="body">${seg}${friends()}</div>`;
    top = seg + `<div class="pair"><button class="btn quiet" data-act="edit-profile">Profili düzenle</button><button class="btn quiet" data-act="account">Hesap</button></div>${lack.length ? items([['edit-profile', 'profile', 'sun', 'Profilini tamamla', `Eksik: ${lack.join(', ')}`]]) : ''}<p class="soft small" id="sync" role="status">${syncText()}</p>`;
  } else if (u && !Api.expired()) {
    head = '<h1>Son bir adım</h1>';
    top = me && me.missing ? nameForm() : '<p class="soft">Profilin yükleniyor.</p><button class="btn quiet" data-act="retry">Yeniden dene</button>';
  } else if (Api.ready()) {
    const up = authMode === 'up' && !u;
    head = `<h1>${u ? 'Yeniden giriş yap' : invite ? '@' + esc(invite) + ' seni çağırıyor' : 'Hesabın'}</h1><p>${!u && invite ? 'Arkadaş olmak için üye ol ya da giriş yap. Uygulama ana ekranında kuruluysa oradan girip bu kullanıcı adını eklemen yeterli.' : u ? 'Oturumun sona ermiş. Kelimelerin bu cihazda duruyor, girince eşitlenir.' : 'Üye olursan kelimelerin ve notların telefon değişse de kaybolmaz.'}</p>`;
    top = (u ? '' : authSeg(up)) + authForm(up, u);
  } else { head = '<h1>İlerleme</h1>'; }
  return `<header class="top">${HOME_LINK}${head}</header><div class="body">${top}<div style="margin-top:${top ? 28 : 4}px">${s.nums}</div>${s.body}</div>`;
}

/* Arkadaşlar */
const INVITE = 'befu.davet', faces = new Map();
let profTab = 'me', circle = null, inbox = [], circleErr = '', invite = localStorage.getItem(INVITE) || '';
const signedIn = () => !!(Api.user() && !Api.expired() && me && me.username);
const waiting = () => circle ? circle.filter(p => p.state === 'in').length + inbox.length + duelNews() : 0;
const nameOf = p => p.display_name || p.username;
const person = id => (circle || []).find(p => p.id === id);
const plain = w => ({ en: w.en, tr: w.tr, ex: w.ex, pos: w.pos, level: w.level });

// Davet linki: adresin sonundaki #ekle=kullaniciadi
function readInvite() {
  const c = location.hash.match(/^#sohbet=([a-z0-9_]{3,20})$/);
  if (c) { history.replaceState(null, '', location.pathname); pendingChat = c[1]; tab = 'profile'; profTab = 'friends'; return openPending(); }
  const m = location.hash.match(/^#ekle=([A-Za-z0-9_]{3,20})$/);
  if (!m) return;
  history.replaceState(null, '', location.pathname);
  setInvite(m[1].toLowerCase()); tab = 'profile'; profTab = 'friends'; authMode = Api.user() ? 'in' : 'up';
}
function setInvite(name) { invite = name; try { name ? localStorage.setItem(INVITE, name) : localStorage.removeItem(INVITE); } catch (e) {} }

function badge() {
  const n = signedIn() ? waiting() + unreadTotal() : 0, b = $('#tabs [data-tab=profile]');
  for (const x of [b, $('#tabs [data-tab=home]'), $('.selam button')]) if (x) n ? x.dataset.badge = n : delete x.dataset.badge;
  if (navigator.setAppBadge) navigator.setAppBadge(n).catch(() => {});
  b.setAttribute('aria-label', n ? `Profil, ${n} yeni` : 'Profil');
}
async function loadCircle() {
  if (!signedIn()) return;
  const id = Api.user().id, same = () => Api.user() && Api.user().id === id;
  try {
    const [people, lists] = await Promise.all([Api.rpc('friend_list', { today: today() }), Api.rpc('list_inbox')]);
    if (!same()) return;
    circle = people; inbox = lists; circleErr = ''; openPending(); loadUnread(); await loadRace(same); if (!same()) return;
  } catch (e) { if (!e.code) console.error(e); if (!same()) return; circleErr = said(e); }
  paintCircle();
  for (const p of circle || []) if (p.avatar_path && !faces.has(p.avatar_path)) {
    faces.set(p.avatar_path, '');
    Api.getAvatar(p.avatar_path).then(b => { faces.set(p.avatar_path, URL.createObjectURL(b)); paintCircle(); }, () => faces.delete(p.avatar_path));
  }
}
function paintCircle() {
  badge();
  const c = $('#circle'); if (c) c.innerHTML = circleBody();
  const h = $('#panel'); if (h) h.innerHTML = panel();
  const s = $('#prof-seg'); if (s) s.innerHTML = profSeg();
}
const face = p => p.avatar_path && faces.get(p.avatar_path) ? `<img class="ava sm" src="${faces.get(p.avatar_path)}" alt="">` : `<span class="ava sm" aria-hidden="true">${esc(nameOf(p)[0].toLocaleUpperCase('tr'))}</span>`;
const profSeg = () => [['me', 'Profilim'], ['friends', 'Arkadaşlar' + (waiting() ? ` (${waiting()})` : '')]].map(([k, t]) =>
  `<button data-act="prof-tab" data-mode="${k}" aria-pressed="${profTab === k}">${t}</button>`).join('');

function progressLine(p) {
  if (!p.sharing) return 'İlerlemesini paylaşmıyor';
  return `${p.learned} öğrenilen, ${p.streak ? p.streak + ' gün üst üste' : 'seri yok'}`;
}
function friends() {
  return `${invite && invite !== me.username ? `<div class="result ok"><strong>@${esc(invite)} seni davet etti</strong><p>İstek gönderirsen, onaylayınca arkadaş olursunuz.</p><div class="pair" style="margin-top:10px"><button class="btn quiet" data-act="invite-drop">Vazgeç</button><button class="btn" data-act="invite-yes">İstek gönder</button></div></div>` : ''}
    <form id="add-friend"><label>Kullanıcı adıyla ekle<input id="friend-name" name="name" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" required maxlength="21" placeholder="kullanici_adi"></label>
    <p class="err" role="alert"></p><div class="pair"><button type="button" class="btn quiet" data-act="invite-link">Davet linki</button><button class="btn">İstek gönder</button></div></form>
    <div id="circle">${circleBody()}</div>
    <h2>Gizlilik</h2><label class="check"><input type="checkbox" id="share-progress" ${me.share_progress === false ? '' : 'checked'}><span>Arkadaşlarım ilerlememi görsün<small>Öğrendiğin kelime sayısı, günlük serin, bugün çalışıp çalışmadığın ve haftalık doğru cevap sayın. Kelimelerin ve notların görünmez.</small></span></label>${pushRow()}`;
}
const palRow = p => `<li class="pal"><button data-act="friend-open" data-id="${p.id}">${face(p)}<span><strong>${esc(nameOf(p))}</strong><em>${progressLine(p)}</em>${p.worked_today ? '<small class="did">Bugün çalıştı</small>' : ''}</span></button><button class="mini${unread[p.id] ? ' main' : ''}" data-act="chat-open" data-id="${p.id}">${unread[p.id] ? unread[p.id] + ' yeni mesaj' : 'Mesaj'}</button></li>`;
function circleBody() {
  if (!circle) return circleErr ? `<p class="err">${esc(circleErr)}</p><button class="btn quiet" data-act="circle-retry">Yeniden dene</button>` : '<p class="soft">Arkadaşların yükleniyor.</p>';
  const of = s => circle.filter(p => p.state === s), pals = of('friend').sort((a, b) => (b.streak || 0) - (a.streak || 0) || nameOf(a).localeCompare(nameOf(b), 'tr'));
  const row = (p, extra) => `<li class="pal">${face(p)}<span><strong>${esc(nameOf(p))}</strong><em>@${esc(p.username)}</em></span>${extra}</li>`;
  const small = (act, p, t, main) => `<button class="mini${main ? ' main' : ''}" data-act="${act}" data-id="${p.id}">${t}</button>`;
  const part = (title, list, f) => list.length ? `<h2>${title}</h2><ul class="rows">${list.map(f).join('')}</ul>` : '';
  return `${circleErr ? `<p class="err">${esc(circleErr)}</p>` : ''}
    ${part('Gelen istekler', of('in'), p => row(p, small('friend-no', p, 'Reddet') + small('friend-yes', p, 'Kabul et', true)))}
    ${part('Sana gelen listeler', inbox, l => `<li><button data-act="list-open" data-id="${l.id}"><span><strong>${esc(l.title || 'Kelime listesi')}</strong><em>${esc(nameOf(l))} gönderdi</em></span><small>${l.words.length} kelime</small></button></li>`)}
    ${raceBody()}
    <h2>Arkadaşların</h2>${pals.length ? `<ul class="rows">${pals.map(palRow).join('')}</ul>` : '<p class="soft">Henüz arkadaşın yok. Kullanıcı adını yaz ya da davet linkini gönder.</p>'}
    ${part('Yanıt bekleyenler', of('out'), p => row(p, small('friend-remove', p, 'Geri al')))}
    ${part('Engellediklerin', of('blocked'), p => row(p, small('friend-unblock', p, 'Engeli kaldır')))}`;
}

const ASKED = { sent: 'İstek gönderildi', accepted: 'Artık arkadaşsınız', already: 'Zaten arkadaşsınız', waiting: 'Bu kişiye zaten istek göndermiştin' };
const REFUSED = { not_found: 'Bu kullanıcı adında biri bulunamadı.', self: 'Bu senin kullanıcı adın.', blocked: 'Bu kişiyi engellemişsin. Önce engeli kaldır.', limit: 'Yanıt bekleyen çok fazla isteğin var. Birkaçını geri al.', no_profile: 'Önce profilini oluştur.' };
// Başarılıysa boş, değilse gösterilecek açıklama döner.
async function ask(name) {
  const r = await Api.rpc('friend_request', { name });
  if (!ASKED[r]) return REFUSED[r] || 'İstek gönderilemedi.';
  toast(ASKED[r]); await loadCircle(); return '';
}
async function friendAct(b, name, body, done) {
  if (b.disabled) return;
  b.disabled = true;
  try { await Api.rpc(name, body); if (dlg.open) dlg.close(); if (chat && /remove|block/.test(name)) closeChat(); toast(done); await loadCircle(); }
  catch (e) { toast(said(e)); }
  b.disabled = false;
}
const sure = (b, text) => { if (b.dataset.sure) return true; b.dataset.sure = 1; b.textContent = text; return false; };

let sendTo = null, sendFrom = 'active';
const sendable = () => state.words.filter(w => sendFrom === 'all' || w.status === sendFrom).slice(0, 200);
function sendRows() {
  const ws = sendable();
  return ws.length ? ws.map(w => `<label class="check"><input type="checkbox" name="w" value="${w.id}" checked><span>${esc(w.en)}<small>${esc(w.tr)}</small></span></label>`).join('') : '<p class="soft">Bu bölümde kelime yok.</p>';
}
function sendDialog() {
  dlg.innerHTML = `<h2>${esc(nameOf(sendTo))} için liste</h2><div class="seg">${[['active', 'Çalıştığım'], ['learned', 'Öğrendiğim'], ['all', 'Hepsi']].map(([k, t]) => `<button data-act="send-from" data-mode="${k}" aria-pressed="${sendFrom === k}">${t}</button>`).join('')}</div>
    <form id="send-list"><label>Listenin adı<input id="list-title" name="title" maxlength="60" placeholder="Bu haftanın kelimeleri"></label><div class="pick">${sendRows()}</div>
    <p class="soft small">Yalnızca kelime, anlam ve örnek cümle gider. Notların ve ilerlemen gitmez.</p><p class="err" role="alert"></p>
    <div><button class="btn">Gönder</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button></div></form>`;
  if (!dlg.open) dlg.showModal();
}
const friendForms = {
  async duel(d) { startDuel(d); },
  async 'add-friend'(d) {
    const err = await ask(d.name.trim());
    if (err) { const o = $('#add-friend .err'); if (o) o.textContent = err; } else { const i = $('#friend-name'); if (i) i.value = ''; }
  },
  async 'send-list'(d, f) {
    const ids = new FormData(f).getAll('w'), out = f.querySelector('.err');
    if (!ids.length) { out.textContent = 'En az bir kelime seç.'; return; }
    const r = await Api.rpc('send_list', { who: sendTo.id, title: d.title.trim(), words: ids.map(byId).filter(Boolean).map(plain) });
    if (r !== 'sent') { out.textContent = { not_friend: 'Artık arkadaş değilsiniz.', limit: 'Bu arkadaşında bekleyen çok liste var. Önce onlara baksın.' }[r] || 'Liste gönderilemedi.'; return; }
    dlg.close(); toast('Liste gönderildi');
  }
};
const friendActs = {
  'prof-tab': b => { profTab = b.dataset.mode; if (document.activeElement) document.activeElement.blur(); render(); if (profTab === 'friends') loadCircle(); },
  'circle-retry': () => loadCircle(),
  'invite-drop': () => { setInvite(''); render(); },
  'invite-yes': async b => {
    b.disabled = true;
    try { const err = await ask(invite); if (err) toast(err); setInvite(''); render(); } catch (e) { toast(said(e)); b.disabled = false; }
  },
  'invite-link': async () => {
    const url = location.origin + location.pathname + '#ekle=' + me.username, text = `Befu'da birlikte İngilizce kelime çalışalım. Kullanıcı adım: ${me.username}`;
    if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(text + '\n' + url); toast('Davet linki kopyalandı'); }
    catch (e) { dlg.innerHTML = `<h2>Davet linkin</h2><p style="overflow-wrap:anywhere;user-select:all">${esc(url)}</p><button class="btn quiet" data-act="dlg-close">Kapat</button>`; dlg.showModal(); }
  },
  'friend-yes': b => friendAct(b, 'friend_answer', { who: b.dataset.id, yes: true }, 'Artık arkadaşsınız'),
  'friend-no': b => friendAct(b, 'friend_answer', { who: b.dataset.id, yes: false }, 'İstek reddedildi'),
  'friend-remove': b => {
    const pal = person(b.dataset.id), isPal = pal && pal.state === 'friend';
    if (isPal && !sure(b, 'Emin misin? Çıkarmak için tekrar dokun')) return;
    friendAct(b, 'friend_remove', { who: b.dataset.id }, isPal ? 'Arkadaşlıktan çıkarıldı' : 'İstek geri alındı');
  },
  'friend-block': b => { if (sure(b, 'Emin misin? Engellemek için tekrar dokun')) friendAct(b, 'block_user', { who: b.dataset.id }, 'Engellendi'); },
  'friend-unblock': b => friendAct(b, 'unblock_user', { who: b.dataset.id }, 'Engel kaldırıldı'),
  'friend-open': b => {
    const p = person(b.dataset.id); if (!p) return;
    dlg.innerHTML = `<div class="who">${face(p)}<div><h2 style="margin:0">${esc(nameOf(p))}</h2><p class="soft">@${esc(p.username)}</p></div></div>${p.status_text ? `<p>${esc(p.status_text)}</p>` : ''}
      ${p.sharing ? `<div class="nums" style="margin:20px 0 8px"><div><b>${p.learned}</b>öğrenilen</div><div><b>${p.streak}</b>gün üst üste</div></div><p>${p.worked_today ? 'Bugün çalıştı.' : 'Bugün henüz çalışmadı.'}</p>` : '<p class="soft">İlerlemesini paylaşmıyor.</p>'}
      ${chat ? '' : `<button class="btn" data-act="chat-open" data-id="${p.id}">Mesaj yaz</button><button class="btn quiet" data-act="duel-open" data-id="${p.id}">Düelloya çağır</button>`}<button class="btn ${chat ? '' : 'quiet'}" data-act="send-open" data-id="${p.id}">Kelime listesi gönder</button><button class="btn quiet" data-act="dlg-close">Kapat</button>
      <button class="link" data-act="friend-remove" data-id="${p.id}">Arkadaşlıktan çıkar</button><br><button class="link" data-act="friend-block" data-id="${p.id}">Engelle</button><br><button class="link" data-act="report-open" data-id="${p.id}">Şikâyet et</button>`;
    dlg.showModal();
  },
  'send-open': b => { sendTo = person(b.dataset.id); sendFrom = count('active') ? 'active' : 'all'; if (sendTo) sendDialog(); },
  'send-from': b => { const t = $('#list-title').value; sendFrom = b.dataset.mode; sendDialog(); $('#list-title').value = t; },
  'list-open': b => {
    const l = inbox.find(x => x.id === b.dataset.id); if (!l) return;
    const fresh = l.words.filter(w => !E.find(state, w.en)).length;
    dlg.innerHTML = `<h2>${esc(l.title || 'Kelime listesi')}</h2><p class="soft">${esc(nameOf(l))} gönderdi</p><ul class="rows pick">${l.words.map(w => `<li class="pal"><span><strong>${esc(w.en)}</strong>${esc(w.tr)}</span>${E.find(state, w.en) ? '<small>Listende var</small>' : ''}</li>`).join('')}</ul>
      ${fresh ? `<button class="btn" data-act="list-take" data-id="${l.id}">${fresh} kelimeyi ekle</button>` : ''}<button class="btn quiet" data-act="dlg-close">Sonra bakarım</button><button class="link" data-act="list-drop" data-id="${l.id}">Listeyi sil</button>`;
    dlg.showModal();
  },
  'list-take': b => {
    const l = inbox.find(x => x.id === b.dataset.id); if (!l || b.disabled) return;
    let n = 0; for (const w of l.words) if (E.add(state, w, new Date()).word) n++;
    save(); friendAct(b, 'drop_list', { share: l.id }, `${n} kelime eklendi`);
  },
  'list-drop': b => { if (sure(b, 'Silmek için tekrar dokun')) friendAct(b, 'drop_list', { share: b.dataset.id }, 'Liste silindi'); }
};
async function setSharing(box) {
  const v = box.checked; box.disabled = true;
  try { await Api.updateProfile({ share_progress: v }); keepMe({ ...me, share_progress: v }); toast(v ? 'Arkadaşların ilerlemeni görebilir' : 'İlerlemen artık gizli'); }
  catch (e) { box.checked = !v; toast(said(e)); }
  box.disabled = false;
}

/* Düello ve haftalık sıralama */
const DUEL = 10;
let duels = [], board = [], duelTo = '', duelFrom = '';
const myTurn = () => duels.filter(d => !d.mine && !d.played), duelNews = () => myTurn().length + duels.filter(d => d.fresh).length;
const secs = ms => (ms / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' sn';
// Doğru sayısı, eşitse süre. Artı: kazandın, eksi: kaybettin, 0: berabere.
const duelWon = d => d.my_right - d.their_right || d.their_ms - d.my_ms;
const wonText = n => n > 0 ? 'Kazandın' : n < 0 ? 'Kaybettin' : 'Berabere';
const duelSources = () => sources().filter(x => x[2].length >= DUEL && x[0] !== 'hard');
// Sıralama ve düello sunucuda hazır değilse arkadaşlar bölümü yine çalışır.
async function loadRace(same) {
  try {
    const [d, b] = await Promise.all([Api.rpc('duel_list'), Api.rpc('week_board', { today: today() })]);
    if (!same()) return;
    duels = d; board = b;
    if (tab === 'profile' && profTab === 'friends' && duels.some(x => x.fresh)) Api.rpc('duel_seen').catch(() => {});
  } catch (e) { if (!e.code) console.error(e); }
}
function duelRow(d) {
  const p = person(d.who); if (!p) return '';
  const line = !d.played ? (d.mine ? `Sen ${d.my_right} doğru yaptın, sırası onda` : 'Seni düelloya çağırdı') : `Sen ${d.my_right}, o ${d.their_right} doğru${d.my_right === d.their_right ? `. Süre: ${secs(d.my_ms)}, ${secs(d.their_ms)}` : ''}`;
  const end = d.played ? `<small class="${duelWon(d) > 0 ? 'did' : ''}">${d.fresh ? 'Yeni: ' : ''}${wonText(duelWon(d))}</small>`
    : d.mine ? `<button class="mini" data-act="duel-drop" data-id="${d.id}">Geri al</button>` : `<button class="mini" data-act="duel-drop" data-id="${d.id}">Reddet</button><button class="mini main" data-act="duel-play" data-id="${d.id}">Çöz</button>`;
  return `<li class="pal duel">${face(p)}<span><strong>${esc(nameOf(p))}</strong><em>${line}</em><em>${esc(d.topic)}</em></span>${end}</li>`;
}
function raceBody() {
  if (!circle.some(p => p.state === 'friend')) return '';
  const rows = duels.map(duelRow).filter(Boolean);
  return `<h2>Düello</h2>${rows.length ? `<ul class="rows">${rows.slice(0, 8).join('')}</ul>` : '<p class="soft">Aynı 10 soruyu ikiniz de çözün, bakalım kim daha çok bilecek.</p>'}<button class="btn" data-act="duel-open">Düello başlat</button>${boardBody()}`;
}
function boardBody() {
  const mine = Api.user().id, list = board.map(r => ({ ...r, p: r.id === mine ? me : person(r.id) })).filter(r => r.p)
    .sort((a, b) => b.points - a.points || nameOf(a.p).localeCompare(nameOf(b.p), 'tr'));
  if (list.length < 2) return '';
  const top = Math.max(...list.map(r => r.last_points)), best = top ? list.filter(r => r.last_points === top).map(r => r.id === mine ? 'sen' : esc(nameOf(r.p))) : [];
  return `<h2>Bu haftanın sıralaması</h2><ol class="rows board">${list.map(r => `<li class="pal${r.id === mine ? ' me' : ''}"><b>${1 + list.filter(x => x.points > r.points).length}</b><span><strong>${r.id === mine ? 'Sen' : esc(nameOf(r.p))}</strong></span><small>${r.points} doğru</small></li>`).join('')}</ol>
    <p class="soft small">Günlük testlerdeki ve derslerdeki doğru cevapların sayılır. Pazartesi sıfırlanır.${best.length ? ` Geçen haftanın birincisi: ${best.join(', ')} (${top} doğru).` : ''}</p>`;
}
function duelDialog() {
  const pals = circle.filter(p => p.state === 'friend'), src = duelSources();
  if (!src.some(x => x[0] === duelFrom)) duelFrom = scanLevel;
  const opt = (v, t, on) => `<option value="${esc(v)}" ${on ? 'selected' : ''}>${esc(t)}</option>`;
  dlg.innerHTML = `<h2>Düello başlat</h2><form id="duel"><label>Kiminle<select name="who">${pals.map(p => opt(p.id, nameOf(p), p.id === duelTo)).join('')}</select></label>
    <label>Hangi kelimeler<select name="source">${src.map(x => opt(x[0], x[1], x[0] === duelFrom)).join('')}</select></label>
    <p class="soft small">Önce sen 10 soruyu çözersin, sonra aynı sorular arkadaşına gider. Çok bilen kazanır, eşitlikte hızlı olan.</p>
    <div><button class="btn">Başla</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button></div></form>`;
  if (!dlg.open) dlg.showModal();
}
function startDuel(d) {
  const src = duelSources().find(x => x[0] === d.source), p = person(d.who); if (!src || !p) return;
  duelTo = d.who; duelFrom = d.source;
  const pool = WORDS.concat(state.words), kinds = ['en-tr', 'tr-en', 'cloze'];
  const items = E.shuffle(src[2], Math.random).slice(0, DUEL).map((x, i) => {
    const word = plain(x), kind = E.usable(word, kinds[i % 3], false);
    return { word, kind, opts: E.options(word, pool, kind === 'en-tr' ? 'tr' : 'en', Math.random) };
  });
  dlg.close(); begin(items, { mode: 'duel', ms: 0, pal: p, topic: src[1] });
}
function playDuel(d) {
  const p = person(d.who); if (!p || !Array.isArray(d.questions)) return;
  begin(d.questions.map(x => ({ word: plain(x), kind: x.kind, opts: x.opts })), { mode: 'duel', ms: 0, pal: p, topic: d.topic, duel: d.id });
}
async function finishDuel() {
  const z = quiz, name = esc(nameOf(z.pal)), score = `${z.right} / ${DUEL} doğru`; z.over = true;
  const end = (title, text, retry) => { if (quiz === z) frame(`${card(title, score, `<p>${text}</p>`)}${missedBlock()}<div class="end">${retry ? '<button class="btn" data-act="duel-retry">Yeniden gönder</button>' : ''}<button class="btn ${retry ? 'quiet' : ''}" data-act="close">Bitir</button></div>`); };
  end('Düello bitti', 'Sonucun gönderiliyor.');
  try {
    const ms = Math.round(z.ms);
    if (z.duel) {
      const r = await Api.rpc('duel_finish', { duel: z.duel, score: z.right, ms }); z.sent = true;
      if (r.result !== 'done') end('Düello bitti', 'Bu düello artık yok ya da daha önce çözülmüş.');
      else end(wonText(duelWon({ my_right: z.right, my_ms: ms, their_right: r.their_right, their_ms: r.their_ms })), `${name} ${r.their_right} doğru yaptı. Senin süren ${secs(ms)}, onunki ${secs(r.their_ms)}.`);
    } else {
      const r = await Api.rpc('duel_send', { who: z.pal.id, topic: z.topic, score: z.right, ms, questions: z.items.map(i => ({ ...i.word, kind: i.kind, opts: i.opts })) }); z.sent = true;
      end('Düello bitti', { sent: `Sorular ${name} için hazır. O da çözünce sonucu Arkadaşlar bölümünde görürsün. Süren ${secs(ms)}.`, not_friend: 'Artık arkadaş değilsiniz.', limit: `${name} için bekleyen 5 düellon var. Önce onları çözsün.` }[r] || 'Düello gönderilemedi.');
    }
    loadCircle();
  } catch (e) { if (!e.code) console.error(e); end('Düello bitti', esc(said(e)), true); }
}
// Yarıda çıkmak: çağrılan kişide kalanlar yanlış sayılır, çağıranda düello hiç gönderilmez.
function leaveDuel(b) {
  if (quiz.over) return quiz.sent || sure(b, 'Yine de çık');
  if (!sure(b, 'Yine de çık')) { toast(quiz.duel ? 'Çıkarsan kalan sorular yanlış sayılır' : 'Çıkarsan düello gönderilmez', true); return false; }
  if (!quiz.duel) return true;
  finishDuel(); return false;
}
const duelActs = {
  'duel-open': b => { if (b.dataset.id) duelTo = b.dataset.id; duelDialog(); },
  'duel-play': b => { const d = duels.find(x => x.id === b.dataset.id); if (d) playDuel(d); },
  'duel-drop': b => { if (sure(b, 'Emin misin?')) friendAct(b, 'duel_drop', { duel: b.dataset.id }, 'Düello silindi'); },
  'duel-retry': () => finishDuel()
};

/* Mesajlar */
const drafts = new Map(), NOTIFY = 'befu.bildirim';
let chat = null, unread = {}, chatTimer = 0, pendingChat = '';
const unreadTotal = () => Object.values(unread).reduce((a, n) => a + n, 0);
async function loadUnread() {
  if (!signedIn() || document.hidden) return;
  const id = Api.user().id;
  try { const r = await Api.rpc('unread'); if (!Api.user() || Api.user().id !== id) return; unread = Object.fromEntries(r.map(x => [x.who, x.n])); }
  catch (e) { if (!e.code) console.error(e); return; }
  if (chat) delete unread[chat.who.id];
  const c = $('#circle') || $('#panel'); if (c && !c.contains(document.activeElement)) paintCircle(); else badge();
}
const clock = t => new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
function bubbles() {
  let day = '';
  return chat.list.map(m => {
    const d = when(m.created_at), head = d === day ? '' : `<p class="day">${d}</p>`; day = d;
    const inner = `<span>${esc(m.body)}</span><small>${clock(m.created_at)}</small>`;
    return head + (m.mine ? `<button class="msg mine" data-act="msg-tap" data-id="${m.id}" aria-label="Mesajın: ${esc(m.body)}">${inner}</button>` : `<div class="msg">${inner}</div>`);
  }).join('');
}
function openChat(p) {
  if (dlg.open) dlg.close();
  if (chat) closeChat(true);
  const c = chat = { who: p, list: [], more: false };
  full.hidden = false; document.body.style.overflow = 'hidden'; full.setAttribute('aria-label', 'Sohbet');
  full.innerHTML = `<div class="qwrap chat"><div class="bar"><button data-act="chat-close">Geri</button>${face(p)}<strong>${esc(nameOf(p))}</strong><button data-act="chat-menu" data-id="${p.id}">Seçenekler</button></div>
    <div id="msgs" role="log" aria-label="Mesajlar"><p class="soft">Mesajlar yükleniyor.</p></div>
    <form id="say"><textarea id="msg" name="body" rows="1" maxlength="1000" aria-label="Mesajın" placeholder="Mesaj yaz">${esc(drafts.get(p.id) || '')}</textarea><button class="btn">Gönder</button></form></div>`;
  fitChat();
  pullChat(c, true);
}
function paintChat(stick) {
  const box = $('#msgs'); if (!box) return;
  const near = stick || box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  box.innerHTML = (chat.more ? '<button class="link" data-act="chat-more">Daha eskiler</button>' : '') + (chat.list.length ? bubbles() : `<p class="soft">Henüz mesaj yok. ${esc(nameOf(chat.who))} için ilk mesajı yaz.</p>`);
  if (near) box.scrollTop = box.scrollHeight;
}
function addMessages(c, rows) {
  const have = new Set(c.list.map(m => m.id));
  c.list = c.list.concat(rows.filter(m => !have.has(m.id))).sort((a, b) => a.id - b.id);
}
async function pullChat(c, first) {
  clearTimeout(chatTimer);
  if (chat !== c) return;
  if (!document.hidden) try {
    const last = c.seen || 0, rows = await Api.rpc('chat_page', first ? { who: c.who.id } : { who: c.who.id, after_id: last });
    if (chat !== c) return;
    if (first) c.more = rows.length === 50;
    if (first || rows.length) {
      addMessages(c, rows); c.seen = Math.max(last, ...rows.map(m => m.id)); paintChat(first);
      const theirs = rows.filter(m => !m.mine).map(m => m.id);
      if (theirs.length) { await Api.rpc('mark_read', { who: c.who.id, upto: Math.max(...theirs) }); delete unread[c.who.id]; badge(); }
    }
    first = false; c.ready = true;
  } catch (e) {
    if (!e.code) console.error(e);
    if (chat === c && !c.ready) $('#msgs').innerHTML = `<p class="err">${esc(said(e))}</p>`;
  }
  if (chat === c) { clearTimeout(chatTimer); chatTimer = setTimeout(() => pullChat(c, first), 4000); }
}
function closeChat(quiet) {
  const t = $('#msg'); if (t) t.value.trim() ? drafts.set(chat.who.id, t.value) : drafts.delete(chat.who.id);
  clearTimeout(chatTimer); chat = null; full.hidden = true; full.innerHTML = ''; full.style.height = ''; full.style.top = ''; document.body.style.overflow = ''; full.setAttribute('aria-label', 'Test');
  if (!quiet) { render(); loadUnread(); }
}
// iPhone klavyesi açılınca yazı alanı altında kalmasın.
function fitChat() {
  const vv = window.visualViewport; if (!chat || !vv) return;
  const box = $('#msgs'), near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  full.style.height = vv.height + 'px'; full.style.top = vv.offsetTop + 'px';
  if (near) box.scrollTop = box.scrollHeight;
}
if (window.visualViewport) for (const n of ['resize', 'scroll']) visualViewport.addEventListener(n, fitChat);
function openPending() {
  if (!pendingChat || !circle || quiz || openNote) return;
  const p = circle.find(x => x.username === pendingChat && x.state === 'friend'); pendingChat = '';
  if (p) openChat(p);
}

/* Bildirim */
const canPush = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const onPhone = () => /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pushOn = () => canPush() && Notification.permission === 'granted' && localStorage.getItem(NOTIFY) === Api.user().id;
function pushRow() {
  if (!canPush()) return `<h2>Bildirimler</h2><p class="soft">${onPhone() ? 'Mesaj gelince bildirim almak için Befu\'yu Safari\'den ana ekrana ekle ve oradan aç.' : 'Bu tarayıcı bildirimleri desteklemiyor.'}</p>`;
  return `<h2>Bildirimler</h2><label class="check"><input type="checkbox" id="push-toggle" ${pushOn() ? 'checked' : ''}><span>Mesaj gelince haber ver<small>Bildirimde yalnızca gönderenin adı görünür, mesajın içeriği görünmez.</small></span></label>`;
}
async function subscribe() {
  const key = await Api.rpc('push_public_key');
  if (!key) throw Object.assign(new Error('no_push'), { code: 'no_push' });
  const reg = await navigator.serviceWorker.ready, raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
  const j = sub.toJSON();
  await Api.rpc('push_save', { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
}
async function unsubscribe() {
  localStorage.removeItem(NOTIFY);
  if (!canPush()) return;
  const reg = await navigator.serviceWorker.getRegistration(), sub = reg && await reg.pushManager.getSubscription();
  if (!sub) return;
  await Api.rpc('push_drop', { endpoint: sub.endpoint }).catch(() => {});
  await sub.unsubscribe();
}
async function setPush(box) {
  const on = box.checked; box.disabled = true;
  try {
    if (on) {
      if (await Notification.requestPermission() !== 'granted') { box.checked = false; toast('Bildirime izin verilmedi. Telefonun Ayarlar bölümünden açabilirsin.'); }
      else { await subscribe(); localStorage.setItem(NOTIFY, Api.user().id); toast('Bildirimler açık'); }
    } else { await unsubscribe(); toast('Bildirimler kapalı'); }
  } catch (e) { if (!e.code || typeof e.code === 'number') console.error(e); box.checked = pushOn(); toast(MSG[e.code] || 'Bildirimler açılamadı, biraz sonra tekrar dene.'); }
  box.disabled = false;
}
// Telefonun adresi zamanla değişebilir; uygulama açılınca tazelenir.
function renewPush() { if (signedIn() && pushOn()) subscribe().catch(() => {}); }

const WHY = [['rahatsiz', 'Rahatsız ediyor'], ['uygunsuz', 'Uygunsuz içerik'], ['spam', 'İstenmeyen mesaj'], ['diger', 'Başka bir sebep']];
const chatForms = {
  async say(d, f) {
    const c = chat, t = $('#msg'), text = d.body.trim(); if (!text) return t.focus();
    const r = await Api.rpc('send_message', { who: c.who.id, body: text });
    if (r.result !== 'sent') return toast({ not_friend: 'Artık arkadaş değilsiniz.', limit: 'Çok hızlı yazıyorsun. Bir dakika bekle.' }[r.result] || 'Mesaj gönderilemedi.');
    drafts.delete(c.who.id);
    if (chat !== c) return;
    addMessages(c, [{ id: r.id, mine: true, body: text, created_at: r.created_at }]); t.value = ''; growMsg(); paintChat(true); t.focus();
  },
  async report(d, f) {
    const id = f.dataset.id, r = await Api.rpc('report_user', { who: id, reason: d.reason, note: d.note });
    if (r !== 'sent') { f.querySelector('.err').textContent = r === 'limit' ? 'Bugün çok fazla şikâyet gönderdin. Yarın tekrar dene.' : 'Bu kişi şikâyet edilemedi.'; return; }
    if (d.block) await Api.rpc('block_user', { who: id });
    dlg.close(); if (chat && d.block) closeChat(); toast(d.block ? 'Şikâyetin iletildi, kişi engellendi' : 'Şikâyetin iletildi'); loadCircle();
  }
};
function growMsg() { const t = $('#msg'); if (!t) return; t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight + 4) + 'px'; }
const chatActs = {
  'chat-open': b => { const p = person(b.dataset.id); if (p) openChat(p); },
  'chat-close': () => closeChat(),
  'chat-menu': b => friendActs['friend-open'](b),
  'chat-more': async b => {
    const c = chat, box = $('#msgs'); b.disabled = true;
    try {
      const rows = await Api.rpc('chat_page', { who: c.who.id, before_id: c.list[0].id }); if (chat !== c) return;
      const from = box.scrollHeight - box.scrollTop; c.more = rows.length === 50; addMessages(c, rows); paintChat(); box.scrollTop = box.scrollHeight - from;
    } catch (e) { toast(said(e)); b.disabled = false; }
  },
  'msg-tap': b => {
    const m = chat.list.find(x => x.id === +b.dataset.id); if (!m) return;
    dlg.innerHTML = `<h2>Mesajın</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(m.body)}</p><button class="btn quiet" data-act="msg-delete" data-id="${m.id}">Mesajı iki taraftan da sil</button><button class="btn quiet" data-act="dlg-close">Kapat</button>`;
    dlg.showModal();
  },
  'msg-delete': async b => {
    const c = chat, id = +b.dataset.id; b.disabled = true;
    try { await Api.rpc('delete_message', { message: id }); if (chat === c) { c.list = c.list.filter(m => m.id !== id); paintChat(); } dlg.close(); toast('Mesaj silindi'); }
    catch (e) { toast(said(e)); b.disabled = false; }
  },
  'report-open': b => {
    const p = person(b.dataset.id); if (!p) return;
    dlg.innerHTML = `<h2>${esc(nameOf(p))} hakkında şikâyet</h2><form id="report" data-id="${p.id}">${WHY.map(([k, t], i) => `<label class="check"><input type="radio" name="reason" value="${k}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}
      <label>Eklemek istediğin<textarea name="note" maxlength="500" class="short"></textarea></label><label class="check"><input type="checkbox" name="block" value="1" checked><span>Bu kişiyi engelle</span></label>
      <p class="soft small">Şikâyetinle birlikte aranızdaki son 30 mesaj Befu yöneticisine gider. Karşı tarafa haber verilmez.</p><p class="err" role="alert"></p>
      <div><button class="btn">Şikâyet et</button><button type="button" class="btn quiet" data-act="dlg-close">Vazgeç</button></div></form>`;
    if (!dlg.open) dlg.showModal();
  }
};

const typing = () => /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName);
function refreshView() { if (!quiz && !openNote && !chat && !dlg.open && !typing()) render(); }
function setSync(s) { syncState = s; const el = $('#sync'); if (el) el.textContent = syncText(); }
function syncSoon() { clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, 2500); }

function syncNow() {
  if (!Api.user() || Api.expired() || !Api.ready()) return Promise.resolve();
  if (!syncing) syncing = runSync().finally(() => { syncing = null; });
  return syncing;
}
async function runSync() {
  const id = Api.user().id, same = () => Api.user() && Api.user().id === id;
  clearTimeout(syncTimer); setSync('busy');
  try {
    // Küçük bir pay bırakılır; aynı kaydı yeniden almak zararsızdır.
    const since = box.cursor ? new Date(Date.parse(box.cursor) - 10000).toISOString() : '', rows = [];
    for (;;) { const page = await Api.pull(since, rows.length); rows.push(...page); if (page.length < 500) break; }
    if (!same()) return;
    // Test ya da not açıkken gelenler ekrandaki kaydı değiştirmesin; kapanınca yeniden eşitlenir.
    if (!quiz && !openNote && !dlg.open) {
      const before = JSON.stringify(state);
      snap = Sync.track(box, snap, state, Date.now());
      Sync.merge(box, state, rows, Date.now()); snap = Sync.snapshot(renew(state));
      E.fill(state); snap = Sync.track(box, snap, state, Date.now()); write();
      if (JSON.stringify(state) !== before) refreshView();
    }
    const out = Sync.outgoing(box, state);
    for (let i = 0; i < out.length; i += 200) {
      const part = out.slice(i, i + 200); await Api.push(part);
      if (!same()) return;
      Sync.sent(box, part); write();
    }
    setSync('ok');
  } catch (e) {
    if (!same()) return;
    if (!e.code) console.error(e);
    setSync(e.code === 'network' ? 'offline' : 'error');
    if (e.code === 'expired') refreshView();
  }
}

async function loadMe() {
  try {
    const p = await Api.profile();
    if (!p) keepMe({ missing: true });
    else {
      const old = me || {}; let photo = old.avatar_path === p.avatar_path ? old.photo : '';
      keepMe({ ...p, photo });
      if (p.avatar_path && !photo) keepMe({ ...me, photo: await dataUrl(await Api.getAvatar(p.avatar_path)) });
    }
  } catch (e) { if (!e.code) console.error(e); }
  if (tab === 'profile' || (me && me.missing)) refreshView();
  loadCircle(); renewPush();
}
const dataUrl = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });

// Girişten önce cihazda biriken kelimeler hesaba katılır.
async function entered() {
  let guest = null;
  try { guest = E.restore(JSON.parse(localStorage.getItem(GUEST))); } catch (e) {}
  keepMe(null); state = load();
  if (guest) Sync.join(state, guest);
  snap = Sync.track(box, snap, state, Date.now()); write();
  if (guest && localStorage.getItem(store())) localStorage.removeItem(GUEST);
 
  if (document.activeElement) document.activeElement.blur();
}
async function makeProfile(username) {
  await Api.createProfile({ username: username.toLowerCase(), display_name: username });
}
function left() { keepMe(null); circle = null; inbox = []; duels = []; board = []; duelTo = ''; circleErr = ''; profTab = 'me'; unread = {}; drafts.clear(); if (chat) closeChat(true); for (const u of faces.values()) if (u) URL.revokeObjectURL(u); faces.clear(); syncState = ''; state = load(); authMode = 'in'; asGuest = false; tab = 'home'; if (dlg.open) dlg.close(); render(); scrollTo(0, 0); }

const accountForms = {
  async 'sign-up'(d) {
    await Api.signUp(d.email.trim(), d.password); await entered();
    try { await makeProfile(d.username); } catch (e) { toast(said(e)); }
    await loadMe(); render(); scrollTo(0, 0); syncNow();
    if (signedIn()) toast(`Hoş geldin, ${nameOf(me)}`);
  },
  async 'sign-in'(d) { await Api.signIn(d.email.trim(), d.password); await entered(); render(); scrollTo(0, 0); await loadMe(); await syncNow(); },
  async 'make-profile'(d) { await makeProfile(d.username); document.activeElement.blur(); await loadMe(); render(); scrollTo(0, 0); },
  async 'save-profile'(d) {
    const p = { username: d.username.toLowerCase(), display_name: d.display_name.trim(), status_text: d.status_text.trim() };
    const f = $('#save-profile'), all = n => [...f.querySelectorAll(`[name=${n}]:checked`)].map(x => x.value), own = { why: all('why'), likes: all('likes'), goal: +all('goal')[0] || 0, cover: all('cover')[0] };
    await Api.updateProfile(p); keepMe({ ...me, ...p }); Profil.set(state, own); save(); close(); render(); toast('Profil kaydedildi');
  },
  async 'new-password'(d) { await Api.setPassword(d.password); dlg.close(); toast('Şifren değişti'); },
  async 'delete-account'(d) {
    if (d.confirm.trim().toLowerCase().replace(/^@/, '') !== me.username) { $('#delete-account .err').textContent = 'Kullanıcı adın eşleşmiyor.'; return; }
    await unsubscribe().catch(() => {});
    if (me.avatar_path) await Api.dropAvatar(me.avatar_path);
    await Api.deleteMe();
    const key = store(), copy = JSON.stringify(state);
    Api.forget(); localStorage.setItem(GUEST, copy); localStorage.removeItem(key); localStorage.removeItem(key + '.secim'); left(); toast('Hesabın silindi');
  }
};
const accountActs = {
  'note-new': () => showNote({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), title: '', text: '', at: Date.now() }),
  'note-open': b => showNote({ ...state.notes.find(n => n.id === b.dataset.id) }),
  'note-close': () => closeNote(),
  'note-delete': b => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Silmek için tekrar dokun'; return; } closeNote(true); toast('Not silindi'); },
  'auth-mode': b => { const mail = $('#email').value; authMode = b.dataset.mode; render(); $('#email').value = mail; },
  google: async b => { b.disabled = true; try { await Api.google(); } catch (e) { b.disabled = false; toast(MSG.google_fail); } },
  'as-guest': () => { asGuest = true; render(); scrollTo(0, 0); },
  retry: () => loadMe(),
  'edit-profile': profileEdit, foto: photoMenu, 'pick-photo': () => $('#photo').click(), 'foto-hazir': b => photoReady(+b.dataset.at), 'foto-kaydet': cropSave,
  'drop-photo': async b => {
    const old = me.avatar_path; b.disabled = true;
    try { await Api.updateProfile({ avatar_path: null }); keepMe({ ...me, avatar_path: null, photo: '' }); dlg.close(); photoShown(); Api.dropAvatar(old).catch(() => {}); toast('Fotoğrafın kaldırıldı'); } catch (e) { b.disabled = false; toast(said(e)); }
  },
  account: () => {
    dlg.innerHTML = `<h2>Hesap</h2><p class="soft small">${esc(Api.user().email)}</p><button class="btn quiet" data-act="sign-out">Çıkış yap</button>
      <h2 style="margin-top:28px">Şifre değiştir</h2><form id="new-password"><label>Yeni şifre<input id="np" name="password" type="password" autocomplete="new-password" required minlength="8" maxlength="72"></label><p class="err" role="alert"></p><button class="btn quiet">Şifreyi değiştir</button></form>
      <h2 style="margin-top:28px">Hesabı sil</h2><p class="soft small">Profilin, fotoğrafın ve sunucudaki her şey kalıcı olarak silinir. Kelimelerin bu cihazda kalır.</p><form id="delete-account"><label>Onaylamak için kullanıcı adını yaz<input id="confirm" name="confirm" autocapitalize="none" autocomplete="off" required></label><p class="err" role="alert"></p><button class="btn quiet">Hesabı kalıcı olarak sil</button></form>
      <button class="link" data-act="dlg-close">Kapat</button>`;
    dlg.showModal();
  },
  'sign-out': async b => {
    b.disabled = true; dlg.close(); await syncNow(); await syncNow();
    if (Object.keys(box.dirty).length) {
      dlg.innerHTML = `<h2>Kaydedilmemiş değişiklik var</h2><p>Son değişikliklerin hesabına henüz ulaşmadı. Şimdi çıkarsan bu cihazdan silinirler.</p><button class="btn" data-act="dlg-close">Vazgeç</button><button class="btn quiet" data-act="sign-out-now">Yine de çık</button>`;
      return dlg.showModal();
    }
    await accountActs['sign-out-now']();
  },
  'sign-out-now': async () => { await unsubscribe().catch(() => {}); localStorage.removeItem(store()); localStorage.removeItem(picksKey()); dropRun(); await Api.signOut(); left(); }
};

/* Profil düzenleme. Ad, durum ve fotoğraf arkadaşlara görünür, gerisi Profil kaydında kalır. */
const choose = (name, type, all, on) => `<div class="secim">${all.map(([k, t]) => `<label><input type="${type}" name="${name}" value="${k}"${on(k) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
function profileEdit() {
  const p = Profil.get(state); openFull('view'); quiz.at = quiz.items.length;
  frame(`<h1 class="ask">Profili düzenle</h1><div class="fotokutu"><button class="foto" data-act="foto" aria-label="Profil fotoğrafını değiştir">${avatar()}<i>${icon('kalem')}</i></button><button class="btn quiet" data-act="foto">Fotoğrafı değiştir</button></div>
    <form id="save-profile">${area('mavi', 'profile', 'Arkadaşların görür', '', `<label>Adın<input id="display_name" name="display_name" maxlength="40" value="${esc(me.display_name || '')}"></label>${userField(me.username)}
      <label>Durumun<input id="status_text" name="status_text" maxlength="120" placeholder="Bugün 20 kelime hedefim var" value="${esc(me.status_text || '')}"></label>`)}
    ${area('mor', 'hedef', 'Yalnızca sen görürsün', '', `<fieldset><legend>Neden İngilizce öğreniyorsun?</legend>${choose('why', 'checkbox', Object.entries(Profil.WHY), k => p.why.includes(k))}</fieldset>
      <fieldset><legend>Neleri seversin?</legend><p class="soft small">Jack serbest sohbette bunlardan söz açar.</p>${choose('likes', 'checkbox', Object.entries(Profil.LIKES).map(([k, v]) => [k, v[0]]), k => p.likes.includes(k))}</fieldset>
      <fieldset><legend>Günde kaç soru çözmek istersin?</legend>${choose('goal', 'radio', [[0, 'Hedefim yok'], ...Profil.GOALS.map(n => [n, String(n)])], k => p.goal === k)}</fieldset>
      <fieldset class="renkler"><legend>Profilinin rengi</legend>${choose('cover', 'radio', Object.entries(Profil.COVERS), k => p.cover === k)}</fieldset>`)}
    <p class="err" role="alert"></p><button class="btn">Kaydet</button></form>`);
}
// Fotoğraf değişince hem açık düzenleme ekranı hem alttaki sayfa yenilenir, formda yazılanlar kalır.
function photoShown() { const a = full.hidden ? null : full.querySelector('.foto .ava'); if (a) a.outerHTML = avatar(); render(); }
const SKY = [['#ffd23f', '#ff9d2e'], ['#8a5fd6', '#4b2a86'], ['#4aa3f0', '#175499'], ['#f2668b', '#a81b4f'], ['#45c48d', '#0e644c'], ['#ffb48a', '#c9600f']];
const READY_PICS = [...['selam', 'sevinc', 'dusun', 'destek'].map((m, i) => ({ goat: m, sky: SKY[i] })), ...['🦊', '🐼', '🦁', '🐯', '🐧', '🦉', '🐨', '🐸', '🐙', '🦄', '🚀', '🎧'].map((e, i) => ({ emoji: e, sky: SKY[(i + 2) % SKY.length] }))];
function photoMenu() {
  if (!signedIn()) return;
  dlg.innerHTML = `<h2>Profil fotoğrafı</h2><div class="fotokutu">${avatar()}</div><input id="photo" type="file" accept="image/*" hidden><button class="btn" data-act="pick-photo">Fotoğraf seç</button>
    <h3>Ya da hazır bir resim</h3><div class="hazir">${READY_PICS.map((x, i) => `<button data-act="foto-hazir" data-at="${i}" aria-label="${x.goat ? 'Keçi' : 'Resim'} ${i + 1}" style="background:linear-gradient(${x.sky})">${x.goat ? goat(x.goat) : x.emoji}</button>`).join('')}</div>
    ${me.avatar_path ? '<button class="btn quiet" data-act="drop-photo">Fotoğrafı kaldır</button>' : ''}<button class="link" data-act="dlg-close">Kapat</button>`;
  if (!dlg.open) dlg.showModal();
}
const PHOTO = 400, square = () => { const c = document.createElement('canvas'); c.width = c.height = PHOTO; return c; };
async function photoReady(i) {
  const x = READY_PICS[i], c = square(), g = c.getContext('2d'), sky = g.createLinearGradient(0, 0, 0, PHOTO);
  sky.addColorStop(0, x.sky[0]); sky.addColorStop(1, x.sky[1]); g.fillStyle = sky; g.fillRect(0, 0, PHOTO, PHOTO);
  if (x.emoji) { g.font = `${PHOTO * .56}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(x.emoji, PHOTO / 2, PHOTO * .54); }
  else { const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent(goat(x.goat).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO}" height="${PHOTO}" `).replace(/<circle class="zemin"[^>]*>/, '')); await img.decode(); g.drawImage(img, PHOTO * .06, PHOTO * .1, PHOTO * .88, PHOTO * .88); }
  await photoSave(c);
}
// Kırpma: fotoğraf yuvarlağın içinde sürüklenir, çubukla büyütülür. x ve y fotoğrafın ortasının kaydığı yerdir.
let crop = null;
async function setPhoto(file) {
  const url = URL.createObjectURL(file), img = new Image(); img.src = url; img.alt = ''; img.draggable = false;
  try { await img.decode(); } catch (e) { URL.revokeObjectURL(url); return toast('Bu fotoğraf açılamadı. Başka bir tane dene.'); }
  if (!dlg.open) { URL.revokeObjectURL(url); return; }
  crop = { img, url, zoom: 1, x: 0, y: 0 };
  dlg.innerHTML = `<h2>Fotoğrafını yerleştir</h2><p class="soft small">Parmağınla ya da fareyle sürükle, çubukla büyüt.</p><div id="kirp"></div><label>Büyüklük<input id="kirp-zoom" type="range" min="1" max="4" step="0.01" value="1"></label>
    <input id="photo" type="file" accept="image/*" hidden><button class="btn" data-act="foto-kaydet">Kullan</button><button class="btn quiet" data-act="pick-photo">Başka fotoğraf seç</button><button class="link" data-act="dlg-close">Vazgeç</button>`;
  const box = $('#kirp'); box.append(img); let from = null;
  box.onpointerdown = e => { box.setPointerCapture(e.pointerId); from = { px: e.clientX, py: e.clientY, x: crop.x, y: crop.y }; };
  box.onpointermove = e => { if (!from || !crop) return; const w = box.clientWidth; crop.x = from.x + (e.clientX - from.px) / w; crop.y = from.y + (e.clientY - from.py) / w; cropPaint(); };
  box.onpointerup = box.onpointercancel = () => { from = null; };
  $('#kirp-zoom').oninput = e => { const z = +e.target.value, k = z / crop.zoom; crop.x *= k; crop.y *= k; crop.zoom = z; cropPaint(); };
  cropPaint();
}
// Ölçüler yuvarlağın genişliğine göredir; fotoğraf hiçbir yerde boşluk bırakmaz.
function cropSize() {
  const { img, zoom } = crop, n = Math.min(img.naturalWidth, img.naturalHeight), w = img.naturalWidth / n * zoom, h = img.naturalHeight / n * zoom, keepIn = (v, s) => Math.max(-(s - 1) / 2, Math.min((s - 1) / 2, v));
  crop.x = keepIn(crop.x, w); crop.y = keepIn(crop.y, h); return { w, h };
}
function cropPaint() { const { w, h } = cropSize(); Object.assign(crop.img.style, { width: w * 100 + '%', height: h * 100 + '%', left: (.5 + crop.x - w / 2) * 100 + '%', top: (.5 + crop.y - h / 2) * 100 + '%' }); }
function cropSave(b) {
  if (!crop) return; const { w, h } = cropSize(), c = square(), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, PHOTO, PHOTO);
  g.drawImage(crop.img, (.5 + crop.x - w / 2) * PHOTO, (.5 + crop.y - h / 2) * PHOTO, w * PHOTO, h * PHOTO); return photoSave(c, b);
}
// Yeniden çizildiği için konum gibi gizli fotoğraf bilgileri yüklenmez.
async function photoSave(c) {
  const all = dlg.querySelectorAll('button'); all.forEach(x => { x.disabled = true; });
  try {
    const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .88)), old = me.avatar_path, path = await Api.putAvatar(blob);
    await Api.updateProfile({ avatar_path: path }); keepMe({ ...me, avatar_path: path, photo: await dataUrl(blob) });
    if (old) Api.dropAvatar(old).catch(() => {});
    dlg.close(); photoShown(); toast('Fotoğrafın değişti');
  } catch (e) { all.forEach(x => { x.disabled = false; }); toast(e.code && MSG[e.code] ? said(e) : 'Bu fotoğraf yüklenemedi. Başka bir tane dene.'); }
}
dlg.addEventListener('close', () => { if (crop) { URL.revokeObjectURL(crop.url); crop = null; } });
dlg.addEventListener('close', () => { if (tab === 'profile') refreshView(); });

/* Olaylar */
const acts = {
  notlar: () => { tab = 'notes'; render(); scrollTo(0, 0); },
  tab: b => { tab = b.dataset.tab; if (tab === 'lessons' || tab === 'tests') unitLevel = ''; render(); scrollTo(0, 0); if (tab === 'home' || tab === 'profile') loadCircle(); },
  'go-friends': () => { tab = 'profile'; profTab = 'friends'; render(); scrollTo(0, 0); loadCircle(); },
  ...accountActs,
  ...lessonActs, ...readActs,
  ...friendActs,
  ...duelActs,
  ...chatActs,
  'go-add': b => { tab = 'add'; addMode = b.dataset.mode || 'scan'; render(); scrollTo(0, 0); },
  'add-mode': b => { addMode = b.dataset.mode; render(); },
  'scan-level': b => { setLevel(b.dataset.level); render(); },
  pack: b => { setPack(b.dataset.pack); render(); },
  'list-mode': b => { listMode = b.dataset.mode; render(); },
  say: b => say(b.dataset.text),
  know: () => { const w = scanNext(); if (!w) return; state.known.push(w.en); logPick(w.en); save(); render(); toast(`${w.en}: ${w.tr}${fullTail(w)}`, true); },
  'dont-know': () => { const w = scanNext(); if (!w) return; E.add(state, w, new Date()); logPick(w.en); save(); render(); toast(`${w.en}: ${w.tr}${fullTail(w)}`, true); },
  ...lookActs,
  'pick-set': setPick,
  'picks-all': () => { allPicks = true; $('#picks').innerHTML = pickRows(); },
  start: () => { const list = E.session(state, today(), Math.random); list.length ? begin(list) : toast('Bugün sırası gelen kelime yok. Kendi testini kurabilirsin.'); },
  'start-missed': () => begin(E.shuffle(missed(), Math.random).map(w => ({ id: w.id }))),
  'exam-open': openExam, match: startMatch, 'match-tap': matchTap,
  'exam-again': () => begin(quiz.missed.map(w => ({ word: w, kind: (quiz.items.find(i => i.word === w) || {}).kind })), { mode: 'exam' }),
  level: levelChoose, 'level-full': levelIntro, 'level-go': () => levelStart(), 'level-fresh': () => levelStart(true), 'level-play': levelPlay, 'level-pick': b => levelPick(+b.dataset.i), growth,
  'level-mute': () => { Exam.mute(quiz.run); levelShow(); },
  'level-later': () => { keep('befu.sinav-sonra', '1'); render(); },
  'add-missed': b => {
    let n = 0; for (const w of quiz.missed) if (E.add(state, w, new Date()).word) n++;
    save(); b.remove(); toast(`${n} kelime listene eklendi`);
  },
  tile: b => { const q = quiz.q, i = +b.dataset.i; if (q.done || q.put.includes(i)) return; q.put.push(i); paintTiles(); },
  'tile-back': () => { quiz.q.put.pop(); paintTiles(); },
  'tiles-check': checkTiles,
  pick: b => pick(+b.dataset.i),
  mute: () => { quiz.items[quiz.at].mute = true; show(); },
  next: () => { quiz.at++; show(); },
  'give-up': () => { const q = quiz.q; if (!q.done) q.tiles ? endTiles(false) : endTyped(false); },
  close: b => { if (quiz && quiz.mode === 'duel' && !leaveDuel(b)) return; close(); },
  edit: b => edit(byId(b.dataset.id)),
  'dlg-close': () => dlg.close(),
  delete: b => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Emin misin? Silmek için tekrar dokun'; return; }
    state.words = state.words.filter(w => w.id !== b.dataset.id);
    E.fill(state); save(); dlg.close(); render(); toast('Kelime silindi');
  },
  export: exportData,
  import: () => $('#file').click()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) acts[b.dataset.act](b); });

// Açılan ünite hatırlanır, dersten dönünce aynı yer açık kalır.
document.addEventListener('toggle', e => { if (e.target.dataset && e.target.dataset.unit && e.target.open) openUnit = e.target.dataset.unit; }, true);
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (chatForms[f.id]) return busy(f, () => chatForms[f.id](d, f));
  if (friendForms[f.id]) return busy(f, () => friendForms[f.id](d, f));
  if (accountForms[f.id]) return busy(f, () => accountForms[f.id](d));
  if (f.id === 'typed') return submitTyped();
  if (f.id === 'yz-kendi') return aiOwn($('#sahne-yaz').value);
  if (f.id === 'yz-form') return aiSay($('#answer').value);
  if (f.id === 'write-form') return writeCheck();
  if (f.id === 'drill-form') { const v = $('#answer').value.trim(); return v ? drillHeard([v]) : undefined; }
  if (f.id === 'ielts-form') return ieltsCheck();
  if (f.id === 'warm-form') return warmDone();
  if (f.id === 'talk-form') { const v = $('#answer').value.trim(); return v ? talkAnswer([v]) : undefined; }
  if (f.id === 'ders-typed') return lessonTyped();
  if (f.id === 'exam') return startExam(d);
  if (f.id === 'own') return busy(f, () => addOwn(d, f));
  if (f.id === 'bulk') return busy(f, () => addBulk(d));
  if (f.id === 'edit') {
    const w = byId(f.dataset.id), same = E.find(state, d.en);
    if (!E.normEn(d.en) || !d.tr.trim()) return toast('Kelime ve anlam boş olamaz');
    if (same && same !== w) return toast('Bu kelime zaten listende');
    Object.assign(w, { en: d.en.trim(), tr: d.tr.trim(), ex: d.ex.trim(), note: d.note.trim() });
    save(); dlg.close(); render();
  }
});
document.addEventListener('input', e => { if (e.target.id === 'search') { query = e.target.value; $('#rows').innerHTML = rows(); }
  if (e.target.id === 'en') lookSoon();
  if (e.target.id === 'tr' && look && look.r && options().length) paintLook();
  if (e.target.id === 'msg') growMsg();
  if (e.target.id === 'yazi' && quiz && quiz.w) { draftKeep(quiz.w.id, e.target.value); $('#sayac').textContent = lengthLine(quiz.w, Writing.count(e.target.value)); }
  if (e.target.id === 'note-search') { noteQuery = e.target.value; $('#note-rows').innerHTML = noteRows(); }
  if (e.target.id === 'n-title' || e.target.id === 'n-text') { clearTimeout(noteTimer); noteTimer = setTimeout(flushNote, 600); }
});
// Kişi yazıyı düzeltmeye başlarsa kendiliğinden gönderme durur.
for (const k of ['focusin', 'input']) document.addEventListener(k, e => { if (e.target.id === 'answer') { aiPause(); if (k === 'input' && quiz) quiz.spoke = false; } });
document.addEventListener('change', e => {
  if (e.target.id === 'duzey') { keep(store() + '.zorluk', e.target.value); return; }
  if (e.target.id === 'ses') return voiceSet(e.target.value);
  if (e.target.id === 'akis') { keep('befu.akis', e.target.checked ? '1' : '0'); return aiPause(); }
  if (e.target.id === 'pw-show') $('#password').type = e.target.checked ? 'text' : 'password';
  if (e.target.id === 'push-toggle') setPush(e.target);
  if (e.target.id === 'share-progress') setSharing(e.target);
  if (e.target.id === 'photo' && e.target.files[0]) { setPhoto(e.target.files[0]); e.target.value = ''; }
  if (e.target.id === 'file' && e.target.files[0]) { importData(e.target.files[0]); e.target.value = ''; }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.act === 'oku-cumle') { e.preventDefault(); return e.target.click(); }
  if (e.target.id === 'msg' && e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(hover:hover)').matches) { e.preventDefault(); $('#say').requestSubmit(); }
  // Klavyede rakamla şık seçilir
  if (/^[1-9]$/.test(e.key) && quiz && !dlg.open && !e.ctrlKey && !e.altKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { const o = full.querySelectorAll('.opts:not(.match) button')[e.key - 1]; if (o && !o.disabled) return o.click(); }
  if (e.key === 'Escape' && chat && !dlg.open) return closeChat();
  if (e.key === 'Escape' && quiz) full.querySelector('[data-act=close]').click(); else if (e.key === 'Escape' && openNote) closeNote(); });
// Uygulama arka plandan dönünce gün değişmiş olabilir.
document.addEventListener('visibilitychange', () => { 
  if (document.hidden) return flushNote();
  if (!quiz && !dlg.open && !openNote && !chat && tab === 'home' && !$('#gate')) render();
  syncNow(); loadCircle(); if (chat) pullChat(chat, !chat.ready);
});
setInterval(loadUnread, 30000);
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && /^[a-z0-9_]{3,20}$/.test(e.data.sohbet)) { pendingChat = e.data.sohbet; loadCircle(); } });
window.addEventListener('online', () => { syncNow(); loadCircle(); });
window.addEventListener('hashchange', () => { readInvite(); if (invite) refreshView(); });
// Uygulama iki sekmede açıksa biri diğerinin kaydını ezmesin.
window.addEventListener('storage', e => { if (e.key === store() && !quiz && !openNote && !chat) { state = load(); refreshView(); } });

// Google'dan dönen kişi: oturum açılır, kullanıcı adı yoksa kapı onu sorar.
async function fromGoogle(job) {
  entering = true; render();
  try {
    await job; await entered(); if (invite) { tab = 'profile'; profTab = 'friends'; }
    await loadMe(); syncNow();
  } catch (e) { if (!e.code) console.error(e); toast(said(e)); }
  entering = false; render();
}
// Google girişi sunucuda açılınca düğme kendiliğinden görünür.
function checkGoogle() {
  Api.hasGoogle().then(on => {
    if (on === google) return;
    google = on; keep('befu.google-acik', on ? '1' : '0');
    if (view.querySelector('#sign-up, #sign-in') && ![...view.querySelectorAll('form input:not([type=checkbox])')].some(i => i.value)) refreshView();
  }, () => {});
}

readInvite();
const back = Api.returned();
if (back) fromGoogle(back); else { render(); resumeMic(); }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (Api.user()) { loadMe(); syncNow(); }
if (Api.ready() && (!Api.user() || Api.expired())) checkGoogle();
}

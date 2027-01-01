// Yapay zekâ ile sohbet: konular ve konuşma kuralları. Cevapları sunucudaki "sohbet" işlevi verir.
// Kimlikler ve ilk cümleler o işlevdekiyle aynı olmalıdır. Konuşma ekran kapanınca silinir, düzeltilen kısa cümleler (konusma.js, Drill.keepFixes) ve gelişim kaydı (log) kalır.
var CHATS = [
  { id: 'serbest', level: 'A2', title: 'Serbest sohbet', about: 'Konu yok, aklına geleni konuş', first: "Hey, good to see you! I've just burnt my lunch, so I'm having toast. How's your day going?", tr: 'Selam, seni görmek güzel! Az önce öğle yemeğimi yaktım, tost yiyorum. Senin günün nasıl geçiyor?', hint: "Not bad, thanks. I've had a busy morning." },
  { id: 'tanisma', level: 'A1', title: 'Yeni biriyle tanış', about: 'Jack ile hobiler ve günlük hayat', first: "Hi! I'm Jack. Nice to meet you. How are you today?", tr: 'Merhaba! Ben Jack. Tanıştığımıza memnun oldum. Bugün nasılsın?', hint: "I'm fine, thanks. My name is …" },
  { id: 'kafe', level: 'A1', title: 'Kafede sipariş ver', about: 'Siparişini ver, fiyatı sor', first: 'Hi there! What can I get for you?', tr: 'Merhaba! Size ne verebilirim?', hint: "I'd like a coffee, please." },
  { id: 'otel', level: 'A2', title: 'Otele giriş yap', about: 'Rezervasyon, oda ve kahvaltı', first: 'Good evening, and welcome. Do you have a booking with us?', tr: 'İyi akşamlar, hoş geldiniz. Bizde rezervasyonunuz var mı?', hint: 'Yes, I booked a room for two nights.' },
  { id: 'doktor', level: 'A2', title: 'Doktora derdini anlat', about: 'Hayalî bir hastalığı anlat', first: "Hello, come in and take a seat. What's the problem?", tr: 'Merhaba, içeri gelin, oturun. Sorun nedir?', hint: "I've had a headache since yesterday." },
  { id: 'telefon', level: 'B1', title: 'İş telefonu', about: 'Aradığın kişi toplantıda, not bırak', first: 'Good morning, Brightwell, Daniel speaking. How can I help you?', tr: 'Günaydın, Brightwell, ben Daniel. Nasıl yardımcı olabilirim?', hint: 'Could I speak to Ms Carter, please?' },
  { id: 'toplanti', level: 'B1', title: 'Proje toplantısı', about: 'Geciken işi konuş, çözüm öner', first: "Thanks for joining. So, the project is a week behind. What's your view?", tr: 'Katıldığın için teşekkürler. Proje bir hafta geride. Sen ne düşünüyorsun?', hint: 'I think we need more time for testing.' },
  { id: 'gorusme', level: 'B1', title: 'İş görüşmesi', about: 'Kendini anlat, soruları cevapla', first: 'Thank you for coming in today. Could you start by telling me a little about yourself?', tr: 'Bugün geldiğiniz için teşekkürler. Biraz kendinizden bahsederek başlar mısınız?', hint: 'I have worked in sales for three years.' },
  { id: 'fikir', level: 'B2', title: 'Fikrini savun', about: 'Karşı görüşe cevap ver', first: "Here's something I've been thinking about: should everyone work from home? What do you think?", tr: 'Bir süredir şunu düşünüyorum: Herkes evden mi çalışmalı? Sen ne dersin?', hint: 'It depends on the job, in my opinion.' }
];
// Sohbet ederek seviye tespiti. Kimlik, cevap sayısı ve ilk cümle sunucudaki PLACE ile aynıdır.
var PLACE = { id: 'seviye', turns: 10, title: 'Seviye sohbeti', first: "Hi, I'm Jack! No test questions today, let's just chat for a few minutes. So, how's your day going?", tr: 'Merhaba, ben Jack! Bugün test sorusu yok, birkaç dakika sohbet edelim. Günün nasıl geçiyor?' };
var Sohbet = (function () {
  const TURNS = 12, LIVE = 30, LONG = 500, ENOUGH = 2, PLACE_ENOUGH = 6;
  const start = (topic, level, words = [], focus = []) => ({ topic, level, words, focus, list: [], busy: false });
  // Kişinin çalıştığı kelimeler: önce bugün yanlış yaptıkları, sonra sırası gelenler. words: kelime kayıtları, due: bugün sorulacak mı
  const FIT = /^[A-Za-z][A-Za-z' -]{1,29}$/, COUNT = 4;
  function pick(words, day, due, rnd) {
    const rank = w => w.missDay === day ? 0 : due(w) ? 1 : 2;
    return words.filter(w => w.status === 'active' && w.pos !== 'abbr' && FIT.test(w.en)).map(w => [rank(w), rnd(), w.en]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, COUNT).map(x => x[2]);
  }
  // Düzensiz fiiller: kök ve öteki hâlleri
  const ODD = {}; for (const x of 'be am is are was were been|begin began begun|break broke broken|bring brought|build built|buy bought|catch caught|choose chose chosen|come came|do does did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feel felt|fight fought|find found|fly flew flown|forget forgot forgotten|get got gotten|give gave given|go goes went gone|grow grew grown|have has had|hear heard|hide hid hidden|hold held|keep kept|know knew known|lead led|leave left|lend lent|lose lost|make made|mean meant|meet met|pay paid|ride rode ridden|ring rang rung|rise rose risen|run ran|say said|see saw seen|sell sold|send sent|shake shook shaken|shine shone|show shown|sing sang sung|sit sat|sleep slept|speak spoke spoken|spend spent|stand stood|steal stole stolen|swim swam swum|take took taken|teach taught|tell told|think thought|throw threw thrown|understand understood|wake woke woken|wear wore worn|win won|write wrote written|child children|man men|woman women|foot feet|tooth teeth|person people|life lives|knife knives|wife wives|half halves'.split('|')) { const [k, ...r] = x.split(' '); ODD[k] = r; }
  function forms(w) {
    const l = w.slice(-1), cut = w.slice(0, -1), out = [w, w + 's', w + 'es', w + 'ed', w + 'ing', ...(ODD[w] || [])];
    if (l === 'e') out.push(w + 'd', cut + 'ing'); else if (/[^aeiou]y$/.test(w)) out.push(cut + 'ies', cut + 'ied'); else if (/[aeiou][bdgklmnprt]$/.test(w)) out.push(w + l + 'ed', w + l + 'ing');
    return out;
  }
  // Kelime sözde geçiyor mu? Çekimli hâli de sayılır: wake up, woke up.
  function uses(text, en) {
    const flat = x => ' ' + String(x).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z']+/g, ' ').trim() + ' ', [head, ...rest] = flat(en).trim().split(' '), tail = rest.length ? ' ' + rest.join(' ') : '', all = flat(text);
    return forms(head).some(f => all.includes(' ' + f + tail + ' ')) || (!!tail && forms(rest[rest.length - 1]).some(f => all.includes(' ' + [head, ...rest.slice(0, -1), f].join(' ') + ' ')));
  }
  // Yapay zekânın konu vermediği düzeltmenin konusu: iki cümlenin farklı kelimelerinden bulunur. Döner: [konu, varsa ders]
  const SET = x => new Set(x.split(' ')), ART = SET('a an the'), PREP = SET('in on at to for of from with by about since during into onto over under between until after before through around'), AUX = SET('am is are was were be been being do does did have has had will not');
  const roots = w => { const m = w.match(/^(.{2,}?)(ied|ies|ing|ed|es|s)$/); return [w, ...Object.keys(ODD).filter(k => ODD[k].includes(w)), ...(m ? [m[1], m[1] + 'e', ...(m[2][0] === 'i' && m[2] !== 'ing' ? [m[1] + 'y'] : []), ...(/(.)\1$/.test(m[1]) ? [m[1].slice(0, -1)] : [])] : [])]; };
  function topic(was, goal) {
    const bag = s => Lesson.plain(s).split(' ').filter(Boolean), minus = (a, b) => { const left = [...b]; return a.filter(w => { const i = left.indexOf(w); if (i < 0) return true; left.splice(i, 1); return false; }); };
    const a = bag(was), b = bag(goal), fresh = minus(b, a), stale = minus(a, b), diff = [...fresh, ...stale], all = (...s) => diff.every(w => s.some(x => x.has(w)));
    if (!diff.length) return ['sira', ''];
    if (all(ART)) return ['tarif', 'a36'];
    if (all(ART, PREP)) return ['edat', 'a91'];
    let same = null; for (const f of fresh) for (const s of stale) if (!same && f !== s) { const r = roots(s), x = roots(f).find(y => r.includes(y)); if (x) same = [x, f]; }
    if (same) { const w = WORDS.find(x => x.en === same[0]); if ((w && w.pos === 'n') || ['child', 'man', 'woman', 'person', 'foot', 'tooth'].includes(same[0])) return ['cogul', 'a4']; }
    if (!same && !all(AUX, ART, PREP)) return ['kelime', ''];
    const has = x => fresh.some(w => SET(x).has(w)), f = same ? same[1] : '';
    return ['fiil', has('had') ? 'a47' : has('have has been') ? 'a31' : has('did') ? 'a19' : has('will') ? 'a28' : has('was were') ? (/ing$/.test(f) ? 'a26' : 'a16') : /ing$/.test(f) ? (has('am is are') ? 'a14' : 'a35') : has('do does') ? 'a8' : /[^s]s$/.test(f) ? 'a7' : f && f === same[0] + 'ed' || (ODD[same && same[0]] || []).includes(f) ? 'a18' : ''];
  }
  const said = c => (c.words || []).filter(w => c.list.some(m => m.me && uses(m.text, w)));
  // Kişinin yazdığı konu: ilk cümle de sunucudan gelir ve sonraki isteklerde open ile geri yollanır.
  const OWN = 'kendi', SCENE = 200, scene = x => String(x || '').replace(/\s+/g, ' ').trim().slice(0, SCENE);
  const opening = (text, level, words = [], focus = []) => ({ topic: OWN, level, scene: scene(text), ...(words.length ? { words } : {}), ...(focus.length ? { focus } : {}), messages: [] });
  const opened = (text, r) => r && word(r.reply) ? { id: OWN, title: 'Kendi konun', scene: scene(text), first: word(r.reply), tr: word(r.tr), hint: word(r.hint) } : null;
  // Jack'in serbest sohbetlerden aklında kalanlar: her gelişim kaydında en çok bir kısa not. Kişi istediğini sildirebilir.
  const PAL = 'serbest', NOTES = 3, notes = state => past(state).filter(l => l.recall).reverse();
  const recall = (state, day) => notes(state).slice(0, NOTES).map(l => ({ ago: Math.max(0, day - l.done), text: l.recall }));
  const forget = (state, id) => { const l = state.lessons.find(x => x.id === id); if (l) delete l.recall; };
  const again = (level, list) => ({ topic: PAL, level, recall: list, messages: [] });
  const greeted = (t, r, list) => r && word(r.reply) ? { ...t, first: word(r.reply), tr: word(r.tr), hint: word(r.hint), recall: list } : null;
  const placing = c => c.topic === PLACE.id, turns = c => placing(c) ? PLACE.turns : c.long ? LIVE : TURNS; // long: sesli sohbet modunda daha uzun konuşulur
  const mine = c => c.list.filter(m => m.me).length;
  // Cevap beklerken, boş yazıyla ya da hak bitince söz eklenmez
  function say(c, text) {
    text = String(text || '').trim().slice(0, LONG);
    if (!text || c.busy || mine(c) >= turns(c) || (c.list.length && c.list[c.list.length - 1].me)) return false;
    c.list.push({ me: true, text }); return true;
  }
  const word = x => typeof x === 'string' ? x.trim().slice(0, 1500) : '';
  function heard(c, r) {
    if (!r || !word(r.reply)) return false;
    c.list.push({ me: false, text: word(r.reply), tr: word(r.tr), hint: word(r.hint) }); return true;
  }
  const body = (c, end, t) => ({ topic: c.topic, level: c.level, end: !!end, ...(c.easy ? { easy: true } : {}), ...(c.topic === OWN ? { scene: t.scene, open: t.first } : t && t.recall ? { open: t.first, recall: t.recall } : {}), ...((c.words || []).length ? { words: c.words } : {}), ...((c.focus || []).length ? { focus: c.focus } : {}), messages: c.list.map(m => ({ me: m.me, text: m.text })) });
  function report(r, most = 8) {
    if (!r || !word(r.good)) return null;
    return { good: word(r.good), next: word(r.next), fixes: (Array.isArray(r.fixes) ? r.fixes : []).map(f => ({ said: word(f && f.said), better: word(f && f.better), why: word(f && f.why), ...(f && Gap.has(f.topic) ? { topic: f.topic } : {}) })).filter(f => f.said && f.better && f.said !== f.better).slice(0, most), ...(Array.isArray(r.words) ? { words: r.words.slice(0, 4) } : {}), ...(Array.isArray(r.used) ? { used: r.used } : {}), ...(word(r.recall) ? { recall: word(r.recall).slice(0, 200) } : {}), ...(bands(r) && r.enough === true ? { parts: bands(r) } : {}) };
  }
  // Seviye kararı: dört alanın ortalaması, sınavdaki puan ölçeğine çevrilir (Exam.levelOf ile aynı seviyeyi verir).
  const BANDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'], PARTS = [['vocabulary', 'Kelime'], ['grammar', 'Dil bilgisi'], ['fluency', 'Akıcılık'], ['interaction', 'Karşılıklı konuşma']];
  function bands(r) {
    if (!r || !PARTS.every(([k]) => BANDS.includes(r[k]))) return null;
    const parts = {}; for (const [k] of PARTS) parts[k] = BANDS.indexOf(r[k]) - .16; // tam ortada kalan, alttaki seviyeyi alır
    return parts;
  }
  function verdict(r) {
    const base = report(r), parts = bands(r); if (!base || !parts) return null;
    return { ...base, enough: r.enough === true, parts, score: Math.round(PARTS.reduce((s, [k]) => s + parts[k], 0) / PARTS.length * 100) / 100 };
  }
  /* Gelişim kaydı: her sohbetten konu, cevap ve kelime sayısı, düzeltme sayısı, alan seviyeleri, yazısına bakmadan dinlenen söz sayısı ve kısa yorum kalır. Konuşmanın kendisi kaydedilmez. */
  // Sesli sohbette [dinlenen söz, yazısına bakmadan dinlenen söz]. Üç sözden azı bir şey söylemez.
  const ears = c => c.ears && c.ears.size >= 3 ? [c.ears.size, [...c.ears].filter(n => !(c.peeks && c.peeks.has(n))).length] : null;
  const isEar = e => Array.isArray(e) && e.length === 2 && e.every(Number.isInteger) && e[0] >= 3 && e[0] <= 100 && e[1] >= 0 && e[1] <= e[0];
  const LOGS = 40, isLog = l => l.id[0] === 'c', past = state => state.lessons.filter(isLog).sort((a, b) => a.id < b.id ? -1 : 1);
  function log(state, c, r, title, day, time) {
    const all = c.list.filter(m => m.me).map(m => m.text.trim().split(/\s+/).length);
    const l = cleanLog({ id: 'c' + time.toString(36), done: day, title, n: all.length, w: all.reduce((a, b) => a + b, 0), slips: r.fixes.length, parts: r.parts, good: r.good, recall: r.recall, ear: ears(c) });
    const old = past(state).slice(0, Math.max(0, past(state).length + 1 - LOGS)); state.lessons = state.lessons.filter(x => !old.includes(x)); state.lessons.push(l); return l;
  }
  function cleanLog(r) {
    const n = v => Number.isInteger(v) && v >= 0 ? v : 0, p = r.parts, ok = p && PARTS.every(([k]) => Number.isFinite(p[k]) && p[k] >= -1 && p[k] <= 6), parts = {}; if (ok) for (const [k] of PARTS) parts[k] = p[k];
    return { id: r.id, done: n(r.done), stage: 0, due: 0, title: word(r.title).slice(0, 60), n: Math.max(1, n(r.n)), w: n(r.w), slips: n(r.slips), parts: ok ? parts : null, good: word(r.good).slice(0, 300), ...(word(r.recall) ? { recall: word(r.recall).slice(0, 200) } : {}), ...(isEar(r.ear) ? { ear: [r.ear[0], r.ear[1]] } : {}) };
  }
  // Kişinin konuşurken gerçekten gösterdiği seviye: son üç yeterli sohbetin ortalaması. Test sonucundan daha günceldir.
  function shown(state) {
    const l = past(state).filter(x => x.parts && x.w >= 30).slice(-3); if (!l.length) return '';
    const all = l.flatMap(x => PARTS.map(([k]) => x.parts[k])), v = Exam.levelOf(all.reduce((a, b) => a + b, 0) / all.length); return Engine.LEVELS.includes(v) ? v : 'A1';
  }
  const heardOf = logs => logs.filter(l => l.ear).reduce((s, l) => [s[0] + l.ear[0], s[1] + l.ear[1]], [0, 0]);
  // Son üç sesli sohbette sözlerin yarısından çoğunun yazısı açıldıysa konuşma kulağa zor geliyordur: bir düzey aşağıdan konuşulur.
  function hard(state) { const [all, ok] = heardOf(past(state).filter(l => l.ear).slice(-3)); return all >= 8 && ok * 2 < all; }
  const ease = (state, level) => hard(state) ? Engine.LEVELS[Math.max(0, Engine.LEVELS.indexOf(level) - 1)] : level;
  // Son sohbet, önceki en çok üç sohbetin ortalamasıyla karşılaştırılır. Düzeltme sayısı tavana vurduysa oran bilinmez.
  function trend(state, id) {
    const all = past(state), i = id ? all.findIndex(l => l.id === id) : all.length - 1, now = all[i], old = all.slice(Math.max(0, i - 3), Math.max(0, i)); if (!now) return null;
    const mean = (list, f) => list.length ? Math.round(10 * list.reduce((s, l) => s + f(l), 0) / list.length) / 10 : null, len = l => l.w / l.n, slip = l => 100 * l.slips / Math.max(1, l.w), sure = l => l.w >= 30 && l.slips < 8;
    return { now, before: old.filter(l => l.parts).pop() || null, len: [mean([now], len), mean(old, len)], ear: now.ear ? [now.ear, heardOf(old)] : null, slip: sure(now) && old.some(sure) ? [mean([now], slip), mean(old.filter(sure), slip)] : null };
  }
  const WHY = { limit: 'Bugünkü sohbet hakkın bitti, yarın devam edebilirsin.', full: 'Bugün sohbet çok yoğun, yarın yeniden dene.', network: 'İnternet bağlantısı yok. Bağlanınca yeniden dene.', refused: 'Buna cevap veremedi. Başka bir cümleyle dene.', expired: 'Oturumun kapanmış. Profilden yeniden giriş yap.', no_user: 'Oturumun kapanmış. Profilden yeniden giriş yap.' };
  const why = code => (Object.prototype.hasOwnProperty.call(WHY, code) && WHY[code]) || 'Şu an cevap gelmedi, birazdan yeniden dene.';
  // Yazma görevi: metin aynı işleve gider, cevap report ile okunur.
  const TEXT = 3000, essay = (id, text) => ({ write: id, text: String(text).trim() });
  return { ears, heardOf, hard, ease, shown, PAL, notes, recall, forget, again, greeted, topic, pick, uses, said, OWN, SCENE, scene, opening, opened, TEXT, essay, TURNS, LIVE, LONG, past, log, cleanLog, trend, start, mine, say, heard, body, report, why, PARTS, verdict, placing, turns, full: c => mine(c) >= turns(c), enough: c => mine(c) >= (placing(c) ? PLACE_ENOUGH : ENOUGH), get: id => CHATS.find(x => x.id === id) };
})();

// Kulak çalışması: sohbette yazısını açmak zorunda kaldığı sözler 1, 3 ve 7 gün sonra yazısız dinletilir, anlamı şıklardan sorulur.
// Kayıt: { id: 'j' + özet, text, tr, stage, due }. Üç kez üst üste anlaşılan söz listeden çıkar.
var Echo = (function () {
  const GAP = [1, 3, 7], MAX = 20, SIZE = 4, is = l => l.id[0] === 'j', all = state => state.lessons.filter(is);
  const hash = x => { let h = 5381; for (const c of x.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()) h = (h * 33 + c.codePointAt(0)) >>> 0; return 'j' + h.toString(36); };
  const line = x => typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : '', n = v => Number.isInteger(v) && v >= 0 ? v : 0;
  function clean(r) {
    const text = line(r.text), tr = line(r.tr);
    return text && tr && text.length <= 300 && tr.length <= 400 ? { id: r.id, done: n(r.done), stage: Math.min(GAP.length - 1, n(r.stage)), due: n(r.due), text, tr } : null;
  }
  // Çok kısa söz bir şey öğretmez, çok uzunu tek seferde akılda kalmaz
  function keep(state, lines, today) {
    let count = 0;
    for (const x of lines) {
      const k = line(x.text).split(' ').length, l = k < 3 || k > 40 ? null : clean({ id: hash(line(x.text)), done: today, stage: 0, due: today + GAP[0], text: x.text, tr: x.tr }); if (!l) continue;
      state.lessons = state.lessons.filter(o => o.id !== l.id); state.lessons.push(l); count++;
    }
    const drop = all(state).slice(0, Math.max(0, all(state).length - MAX)); state.lessons = state.lessons.filter(l => !drop.includes(l)); return count;
  }
  const due = (state, today) => all(state).filter(l => l.due <= today).sort((a, b) => a.due - b.due);
  // Yanlış şıklar öteki sözlerin anlamlarıdır, yetmezse sohbet açılışlarından alınır
  function start(state, today, rnd) {
    return due(state, today).slice(0, SIZE).map(l => {
      const mine = Engine.shuffle(all(state).map(x => x.tr), rnd), rest = Engine.shuffle(CHATS.map(x => x.tr), rnd), wrong = [...new Set([...mine, ...rest])].filter(x => x !== l.tr).slice(0, 2);
      return { id: l.id, text: l.text, tr: l.tr, opts: Engine.shuffle([l.tr, ...wrong], rnd) };
    });
  }
  const forget = (state, id) => { state.lessons = state.lessons.filter(l => !(is(l) && l.id === id)); };
  function answer(state, id, ok, today) {
    const l = state.lessons.find(x => x.id === id); if (!l) return;
    if (ok && l.stage + 1 >= GAP.length) return forget(state, id);
    l.stage = ok ? l.stage + 1 : 0; l.done = today; l.due = today + GAP[l.stage];
  }
  return { SIZE, clean, keep, due, start, answer, forget };
})();

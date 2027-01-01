// Yerel deneme sunucusu: dosyaları verir, Supabase uçlarını bellekte taklit eder.
// Kullanım: node araclar/sahte-sunucu.js 8790   (Google iptalini denemek için CANCEL=1)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = path.join(__dirname, '..'), port = +process.argv[2] || 8790;
const users = new Map(), profiles = new Map(), codes = new Map(), items = new Map(); let fails = 0, n = 0, google = true;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const sess = u => ({ access_token: 'T' + u.id, refresh_token: 'R' + u.id, expires_in: 3600, user: { id: u.id, email: u.email } });
const mk = (email, password) => { const u = { id: 'u' + ++n, email, password }; users.set(email, u); return u; };
mk('dolu@ornek.test', 'x'); profiles.set('u1', { id: 'u1', username: 'dolu' });

// Arkadaş, liste, mesaj ve düello işlevleri: SQL dosyalarındaki kuralların bellekteki karşılığı.
const ties = [], blocks = [], lists = [], msgs = [], duels = [], reports = []; let serial = 0;
const tie = (a, b) => ties.find(t => (t.from === a && t.to === b) || (t.from === b && t.to === a));
const drop = (list, f) => { for (let i = list.length; i--;) if (f(list[i])) list.splice(i, 1); };
const pal = (a, b) => !!(tie(a, b) || {}).ok, blocked = (a, b) => blocks.some(x => x.by === a && x.who === b);
const rowsOf = (id, kind) => [...(items.get(id) || new Map()).values()].filter(x => x.kind === kind && !x.deleted);
const now = () => new Date().toISOString(), sentIn = (me, ms) => msgs.filter(m => m.from === me && Date.now() - Date.parse(m.at) < ms).length;
function progress(id, t) {
  const days = new Set(rowsOf(id, 'day').filter(d => d.data.right || d.data.wrong).map(d => +d.id)); let last = days.has(t) ? t : t - 1, streak = 0;
  while (days.has(last)) { streak++; last--; }
  return { learned: rowsOf(id, 'word').filter(w => w.data.status === 'learned').length, streak, worked_today: days.has(t) };
}
const RPC = {
  friend_request(me, { name }) {
    if (!profiles.has(me)) return 'no_profile';
    const who = ([...profiles.values()].find(x => x.username === name.replace(/^[ @]+|[ @]+$/g, '').toLowerCase()) || {}).id;
    if (who === me) return 'self'; if (!who || blocked(who, me)) return 'not_found'; if (blocked(me, who)) return 'blocked';
    const t = tie(me, who); if (t) { if (t.ok) return 'already'; if (t.from === me) return 'waiting'; t.ok = true; return 'accepted'; }
    ties.push({ from: me, to: who, ok: false }); return 'sent';
  },
  friend_answer(me, { who, yes }) { const t = tie(me, who); if (!t || t.ok || t.from !== who) return; if (yes) t.ok = true; else drop(ties, x => x === t); },
  friend_remove(me, { who }) { const t = tie(me, who); if (t && (t.ok || t.from === me)) drop(ties, x => x === t); },
  block_user(me, { who }) { if (!blocked(me, who)) blocks.push({ by: me, who }); const t = tie(me, who); drop(ties, x => x === t); drop(lists, l => (l.from === who && l.to === me) || (l.from === me && l.to === who)); },
  unblock_user(me, { who }) { drop(blocks, x => x.by === me && x.who === who); },
  friend_list(me, { today }) {
    const card = (id, state, t) => { const p = profiles.get(id), on = !!(t && t.ok), sharing = on && p.share_progress !== false;
      return { id, username: p.username, display_name: p.display_name || '', status_text: on && p.status_text || '', avatar_path: null, state, sharing, learned: null, streak: null, worked_today: null, ...(sharing ? progress(id, today) : {}) }; };
    return [...ties.filter(t => t.from === me || t.to === me).map(t => card(t.from === me ? t.to : t.from, t.ok ? 'friend' : t.from === me ? 'out' : 'in', t)), ...blocks.filter(x => x.by === me).map(x => card(x.who, 'blocked'))];
  },
  send_list(me, { who, title, words }) {
    if (!pal(me, who)) return 'not_friend'; if (!Array.isArray(words) || !words.length || words.length > 200) return 'bad_list';
    if (lists.filter(l => l.from === me && l.to === who).length >= 20) return 'limit';
    lists.push({ id: crypto.randomUUID(), from: me, to: who, title: title || '', words, created_at: now() }); return 'sent';
  },
  list_inbox: me => lists.filter(l => l.to === me).map(({ from, to, ...l }) => ({ ...l, username: profiles.get(from).username, display_name: profiles.get(from).display_name || '' })).reverse(),
  drop_list(me, { share }) { drop(lists, l => l.id === share && l.to === me); },
  send_message(me, { who, body }) {
    const text = (body || '').trim(); if (!pal(me, who)) return { result: 'not_friend' }; if (!text || text.length > 1000) return { result: 'bad_text' }; if (sentIn(me, 60000) >= 30) return { result: 'limit' };
    const m = { id: ++serial, from: me, to: who, body: text, at: now(), read: false }; msgs.push(m); return { result: 'sent', id: m.id, created_at: m.at };
  },
  chat_page: (me, { who, after_id, before_id }) => !pal(me, who) ? [] : msgs.filter(m => ((m.from === me && m.to === who) || (m.from === who && m.to === me)) && (after_id == null || m.id > after_id) && (before_id == null || m.id < before_id))
    .reverse().slice(0, after_id == null ? 50 : 500).map(m => ({ id: m.id, mine: m.from === me, body: m.body, created_at: m.at })),
  mark_read(me, { who, upto }) { msgs.forEach(m => { if (m.to === me && m.from === who && m.id <= upto) m.read = true; }); },
  unread(me) { const c = {}; msgs.forEach(m => { if (m.to === me && !m.read && pal(me, m.from)) c[m.from] = (c[m.from] || 0) + 1; }); return Object.entries(c).map(([who, n]) => ({ who, n })); },
  delete_message(me, { message }) { drop(msgs, m => m.id === message && m.from === me); },
  report_user(me, { who, reason, note }) { if (!tie(me, who) && !msgs.some(m => m.from === who && m.to === me)) return 'not_found'; reports.push({ me, who, reason, note }); return 'sent'; },
  duel_send(me, { who, topic, questions: qs, score, ms }) {
    if (!pal(me, who)) return 'not_friend';
    const good = x => x.en && x.tr && ['en-tr', 'tr-en', 'cloze'].includes(x.kind) && Array.isArray(x.opts) && x.opts.length === 4 && x.opts.includes(x.kind === 'en-tr' ? x.tr : x.en);
    if (!Array.isArray(qs) || qs.length !== 10 || !qs.every(good) || !(score >= 0 && score <= 10) || ms == null) return 'bad';
    if (duels.filter(d => d.c === me && d.o === who && d.or == null).length >= 5) return 'limit';
    duels.push({ id: crypto.randomUUID(), c: me, o: who, topic, qs, cr: score, cm: ms, or: null, om: null, seen: true, at: now() }); return 'sent';
  },
  duel_list: me => duels.filter(d => (d.c === me && pal(me, d.o)) || (d.o === me && pal(me, d.c))).map(d => { const mine = d.c === me, played = d.or != null;
    return { id: d.id, who: mine ? d.o : d.c, topic: d.topic, mine, questions: !mine && !played ? d.qs : null, my_right: mine ? d.cr : d.or, my_ms: mine ? d.cm : d.om, their_right: mine ? d.or : played ? d.cr : null, their_ms: mine ? d.om : played ? d.cm : null, played, fresh: mine && !d.seen, created_at: d.at }; })
    .sort((a, b) => a.played - b.played || (a.created_at < b.created_at ? 1 : -1)).slice(0, 30),
  duel_finish(me, { duel, score, ms }) { const d = duels.find(x => x.id === duel && x.o === me && x.or == null && pal(me, x.c)); if (!d) return { result: 'gone' }; Object.assign(d, { or: score, om: ms, seen: false }); return { result: 'done', their_right: d.cr, their_ms: d.cm }; },
  duel_seen(me) { duels.forEach(d => { if (d.c === me) d.seen = true; }); },
  duel_drop(me, { duel }) { drop(duels, d => d.id === duel && d.or == null && (d.c === me || d.o === me)); },
  week_board(me, { today }) {
    const mon = today - (today + 3) % 7, sum = (id, a, b) => rowsOf(id, 'day').filter(d => +d.id >= a && +d.id <= b).reduce((n, d) => n + (d.data.right || 0), 0);
    return [me, ...ties.filter(t => t.ok && (t.from === me || t.to === me)).map(t => t.from === me ? t.to : t.from).filter(id => profiles.get(id).share_progress !== false)].map(id => ({ id, points: sum(id, mon, today), last_points: sum(id, mon - 7, mon - 1) }));
  },
  delete_me(me) { for (const [k, u] of users) if (u.id === me) users.delete(k); profiles.delete(me); items.delete(me); drop(ties, t => t.from === me || t.to === me); drop(blocks, x => x.by === me || x.who === me); drop(msgs, m => m.from === me || m.to === me); drop(lists, l => l.from === me || l.to === me); drop(duels, d => d.c === me || d.o === me); },
  push_public_key: () => null, push_save() {}, push_drop() {}
};
const photos = new Map();
http.createServer((q, r) => {
  let b = ''; const parts = []; q.on('data', c => { b += c; parts.push(c); }).on('end', () => {
    const u = new URL(q.url, 'http://x'), p = u.pathname, J = (s, d) => { r.writeHead(s, { 'Content-Type': 'application/json' }); r.end(d === undefined ? '' : JSON.stringify(d)); };
    let body = {}; try { body = JSON.parse(b); } catch (e) {}
    const id = (q.headers.authorization || '').slice(8);
    if (p === '/mock') { google = u.searchParams.get('google') === '1'; return J(200, { google }); }
    if (p === '/auth/v1/settings') return J(200, { external: { google } });
    if (p === '/auth/v1/signup') return users.has(body.email) ? J(422, { error_code: 'user_already_exists' }) : J(200, sess(mk(body.email, body.password)));
    if (p === '/google') {
      const s = u.searchParams, back = s.get('redirect_uri'); if (s.get('response_type') !== 'id_token' || !s.get('nonce') || !s.get('client_id')) return J(400, {});
      const h = process.env.CANCEL ? { error: 'access_denied' } : { id_token: 'belge1' };
      codes.set('belge1', s.get('nonce')); r.writeHead(302, { Location: back + '#' + new URLSearchParams({ ...h, state: s.get('state') }) }); return r.end();
    }
    if (p === '/auth/v1/token') {
      const g = u.searchParams.get('grant_type');
      if (g === 'id_token') { const h = crypto.createHash('sha256').update(body.nonce).digest('hex'), ok = codes.get(body.id_token) === h; codes.delete(body.id_token); return ok ? J(200, sess(users.get('g@ornek.test') || mk('g@ornek.test'))) : J(400, { error_code: 'bad_id_token' }); }
      const x = users.get(body.email); return x && x.password === body.password ? J(200, sess(x)) : J(400, { error_code: 'invalid_credentials' });
    }
    if (p === '/auth/v1/logout') return J(204);
    if (p.startsWith('/storage/v1/object/')) {
      const k = decodeURIComponent(p.slice(19)).replace(/^authenticated\//, '');
      if (q.method === 'DELETE') { for (const x of body.prefixes || []) photos.delete('avatars/' + x); return J(200, []); }
      if (q.method === 'POST') { photos.set(k, Buffer.concat(parts)); return J(200, { Key: k }); }
      if (!photos.has(k)) return J(404, {}); r.writeHead(200, { 'Content-Type': 'image/jpeg' }); return r.end(photos.get(k));
    }
    if (p === '/rest/v1/profiles') {
      if (q.method === 'GET') return J(200, profiles.has(id) ? [{ display_name: '', status_text: '', avatar_path: null, share_progress: true, ...profiles.get(id) }] : []);
      if ([...profiles.values()].some(x => x.id !== id && x.username === body.username)) return J(409, { code: '23505' });
      profiles.set(id, q.method === 'PATCH' ? { ...profiles.get(id), ...body } : body); return J(q.method === 'PATCH' ? 204 : 201);
    }
    if (p === '/rest/v1/items') { 
      if (!items.has(id)) items.set(id, new Map()); const mine = items.get(id);
      if (q.method === 'GET') { const from = Date.parse((u.searchParams.get('synced_at') || '').replace('gte.', '')) || 0, off = +u.searchParams.get('offset') || 0;
        return J(200, [...mine.values()].filter(x => Date.parse(x.synced_at) >= from).sort((a, b) => a.synced_at < b.synced_at ? -1 : 1).slice(off, off + 500)); }
      for (const x of body) { const k = x.kind + ':' + x.id, old = mine.get(k); if (!old || x.updated >= old.updated) mine.set(k, { deleted: false, data: {}, ...x, synced_at: now() }); }
      return J(201); }
    if (p.startsWith('/rest/v1/rpc/')) { const f = RPC[p.slice(13)]; if (!f) return J(404, { code: 'PGRST202' }); const out = f(id, body); return out === undefined ? J(204) : J(200, out); }
    if (p === '/functions/v1/sohbet') {
      if (body.ping) return J(200, { ready: true, write: true, level: true, own: true, words: true, drill: true, recall: true, voice: process.env.SES === '1', say: process.env.SES === '1' });
      const tone = () => { const n = 4000, b = Buffer.alloc(44 + n * 2); b.write('RIFF'); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b.toString('base64'); };
      if (body.say) { r.writeHead(200, { 'Content-Type': 'application/octet-stream' }); const x = Buffer.from(tone(), 'base64'), h = Buffer.alloc(4); h.writeUInt32LE(x.length); const one = Buffer.concat([h, x]); setTimeout(() => r.write(one.subarray(0, 3000)), 200); setTimeout(() => r.write(Buffer.concat([one.subarray(3000), one])), 300); return setTimeout(() => r.end(), 500); }
      if (body.speak) return J(200, { audio: tone() });
      if (body.audio) { const n = body.messages.filter(m => m.me).length + 1, size = Buffer.from(body.audio, 'base64').length, heard = n === 2 && !fails++ ? '' : `Sentence number ${n} is here`; return setTimeout(() => n === 5 ? J(429, { error: 'voice_full' }) : J(200, heard ? { heard, reply: `Right, ${size > 20000 ? 'a long one' : 'a short one'}. What came after number ${n}?`, tr: 'Peki sonra ne geldi?', hint: 'Then I went home.', ...(!body.apart && { audio: tone() }) } : { heard }), 400); }
      if (body.write) return setTimeout(() => J(200, { good: 'Hafta sonunu sırayla anlatmışsın.', fixes: [{ said: 'I go to cinema yesterday', better: 'I went to the cinema yesterday.', why: 'Dün olduğu için geçmiş zaman gerekir.', topic: 'past' }], words: [], next: 'Geçmiş zamanı çalış.' }), 400);
      if (body.drill) return setTimeout(() => body.drill === 'article' ? J(502, { error: 'server' }) : J(200, { asks: [['I left my bag on the bus.', 'Çantamı otobüste unuttum.'], ['We usually meet at noon.', 'Genelde öğlen buluşuruz.'], ['Are you good at cooking?', 'Yemek yapmada iyi misin?'], ['She arrived in Izmir on Friday.', '(o, kadın) Cuma günü İzmir\'e vardı.'], ["I'm not interested in football.", 'Futbolla ilgilenmiyorum.'], ['Wait for me at the station.', 'Beni istasyonda bekle.'], ['He depends on his brother.', '(o, erkek) Kardeşine bağlı.'], ['Bad. Two.', 'x']].map(([en, tr]) => ({ en, tr, also: [], why: 'Bu kalıpta edat değişmez.' })) }), 600);
      if (body.topic === 'kendi' && !body.open) return setTimeout(() => /^refuse$/i.test(body.scene) ? J(422, { error: 'refused' }) : J(200, { reply: 'Come in, sit down. You wanted a word?', tr: 'Gel, otur. Konuşmak istemişsin?', hint: "Yes, I'd like to talk about my salary." }), 400);
      if (body.topic === 'serbest' && body.recall && !body.messages.length) return setTimeout(() => J(200, { reply: `Hey, you're back! Notes: ${body.recall.length}. How did the presentation go?`, tr: 'Hoş geldin! Sunum nasıl geçti?', hint: 'It went really well, thanks.' }), 500);
      const last = (body.messages[body.messages.length - 1] || {}).text || '';
      if (/^limit$/i.test(last)) return J(429, { error: 'limit' }); if (/^refuse$/i.test(last)) return J(422, { error: 'refused' }); if (/^fail$/i.test(last) && !fails++) return J(502, { error: 'server' });
      if (body.topic === 'seviye') return setTimeout(() => J(200, body.end ? { enough: !body.messages.filter(m => m.me).slice(-1).some(m => /^short$/i.test(m.text)), vocabulary: 'C1', grammar: 'B2', fluency: 'B2', interaction: 'C1', good: 'Fikrini gerekçeleriyle savundun.', fixes: [{ said: 'he have a dog', better: 'He has a dog.', why: 'He ile has kullanılır.' }], next: 'Karşı görüşe cevap vermeyi çalış.' } : { level: 'B2', reply: `Hang on, "${last}"? What would you do if it happened again?` }), 400);
      return setTimeout(() => J(200, body.end ? { enough: body.messages.filter(m => m.me).length > 2, vocabulary: 'B2', grammar: 'B1', fluency: 'B2', interaction: 'B2', good: 'Sorulara tam cümleyle cevap verdin.', fixes: [{ said: 'I want coffee', better: "I'd like a coffee, please.", why: 'Sipariş verirken "I\'d like" daha kibardır.', topic: 'modal' }, { said: 'I am very very tired', better: "I'm exhausted.", why: 'Tek kelimeyle söyleyebilirsin.', topic: 'choice' }], used: body.focus || [], words: [{ en: 'exhausted', tr: 'bitkin', ex: 'I was exhausted after work.', why: '"very very tired" dedin, "exhausted" bunu tek kelimeyle söyler.' }, { en: 'keep someone up', tr: 'uyutmamak', ex: 'The noise kept me up all night.', why: 'Gürültü yüzünden uyuyamadığını uzun anlattın, bunun kısa bir kalıbı var.' }], next: 'Fiyat sormayı çalış.', ...(body.topic === 'serbest' && { recall: 'Cuma günü işte sunum yapacaktı ve biraz gergindi.' }) }
        : { reply: `You said "${last}". What size would you like?`, tr: 'Hangi boy istersiniz?', hint: 'A small one, please.' }), 400);
    }
    if (p === '/config.js') { r.writeHead(200, { 'Content-Type': 'text/javascript' }); return r.end(`var CONFIG = { url: location.origin, key: 'deneme', google: 'deneme', googleUrl: location.origin + '/google', sohbet: true };`); }
    const f = path.join(dir, p === '/' ? 'index.html' : path.basename(p) === p.slice(1) ? p : 'icons/' + path.basename(p));
    if (!fs.existsSync(f)) return J(404, {});
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain', 'Cache-Control': 'no-store' }); r.end(fs.readFileSync(f));
  });
}).listen(port, '127.0.0.1');

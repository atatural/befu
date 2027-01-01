// Çalıştırmak için: tests/run.sh
load('engine.js'); load('words.js'); load('sinav.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sync.js');
let failed = 0, passed = 0;
function eq(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) passed++; else { failed++; print('HATA  ' + name + '\n  gelen: ' + g + '\n  beklenen: ' + w); }
}
const now = new Date(2026, 11, 24, 12), D = Engine.dayOf(now), T = now.getTime();

// Sunucunun kurallarını taklit eder: eski kayıt yenisinin üstüne yazamaz.
function server() {
  const rows = {}; let tick = 0;
  return { rows,
    push(list) { for (const r of list) { const k = r.kind + ':' + r.id; if (rows[k] && r.updated < rows[k].updated) continue;
      rows[k] = JSON.parse(JSON.stringify({ ...r, synced_at: 'T' + String(++tick).padStart(6, '0') })); } },
    pull(c) { return JSON.parse(JSON.stringify(Object.values(rows).filter(r => r.synced_at > c).sort((a, b) => a.synced_at < b.synced_at ? -1 : 1))); } };
}
function device(srv) {
  const d = { state: Engine.empty(), box: Sync.blank(), t: T };
  d.snap = Sync.snapshot(d.state);
  d.save = t => { d.snap = Sync.track(d.box, d.snap, d.state, t || ++d.t); };
  d.sync = () => { Sync.merge(d.box, d.state, srv.pull(d.box.cursor), ++d.t); d.snap = Sync.snapshot(d.state);
    Engine.fill(d.state); d.save(); const o = Sync.outgoing(d.box, d.state); srv.push(o); Sync.sent(d.box, o); };
  return d;
}
const view = d => d.state.words.map(w => [w.en, w.streak]).sort();

{ // iki cihaz aynı hesaba
  const s = server(), a = device(s), b = device(s);
  Engine.add(a.state, WORDS[0], now); Engine.add(a.state, WORDS[1], now); a.save(); a.sync(); b.sync();
  eq('kelimeler ikinci cihaza gelir', view(b), view(a));
  eq('bekleyen kalmaz', Object.keys(a.box.dirty).length + Object.keys(b.box.dirty).length, 0);

  Engine.answer(b.state, b.state.words.find(w => w.en === WORDS[0].en), true, D); b.save(T + 1000); b.sync(); a.sync();
  eq('ilerleme geri gelir', view(a), view(b)); eq('gün sayacı', a.state.history[D].right, 1);

  // çevrimdışı: a eski, b yeni değişiklik yapar; a sonra eşitler
  a.state.words.find(w => w.en === WORDS[1].en).tr = 'eski'; a.save(T + 2000);
  b.state.words.find(w => w.en === WORDS[1].en).tr = 'yeni'; b.save(T + 3000); b.sync(); a.sync(); b.sync();
  eq('son değişiklik kazanır', [a, b].map(d => d.state.words.find(w => w.en === WORDS[1].en).tr), ['yeni', 'yeni']);

  a.state.words = a.state.words.filter(w => w.en !== WORDS[1].en); a.save(T + 9000); a.sync(); b.sync();
  eq('silme yayılır', view(b), view(a)); eq('silindi', b.state.words.length, 1);

  a.state.notes.push({ id: 'n1', title: 'Başlık', text: 'metin', at: T }); a.state.known.push('empty'); a.save(T + 9500); a.sync(); b.sync();
  eq('not ve bilinen gelir', [b.state.notes, b.state.known], [a.state.notes, ['empty']]);
  a.state.known = []; a.save(T + 9900); a.sync(); b.sync(); eq('geri alınan bilinen', b.state.known, []);
}
{ // aynı kelime iki cihazda çevrimdışı eklenir
  const s = server(), a = device(s), b = device(s);
  Engine.add(a.state, WORDS[3], now); Engine.add(b.state, WORDS[3], now);
  Engine.answer(b.state, b.state.words[0], true, D); a.save(); b.save();
  a.sync(); b.sync(); a.sync(); b.sync();
  eq('çift kelime birleşir', [view(a), view(b)], [[[WORDS[3].en, 1]], [[WORDS[3].en, 1]]]);
}
{ // gönderim sürerken değişen kayıt kaybolmaz
  const s = server(), a = device(s);
  Engine.add(a.state, WORDS[0], now); a.save(); const o = Sync.outgoing(a.box, a.state).map(r => ({ ...r }));
  a.state.words[0].tr = 'değişti'; a.save(); Sync.sent(a.box, o);
  eq('yeniden değişen bekler', Object.keys(a.box.dirty).length, 1);
}
{ // girişten önceki veri hesaba katılır
  const s = server(), a = device(s);
  Engine.add(a.state, WORDS[0], now); a.save(); a.sync();
  const guest = Engine.empty(); Engine.add(guest, WORDS[0], now); Engine.add(guest, WORDS[5], now);
  Engine.answer(guest, guest.words[0], true, D);
  const b = device(s); Sync.join(b.state, guest); b.save(); b.sync(); a.sync();
  eq('misafir verisi', view(a), [[WORDS[0].en, 1], [WORDS[5].en, 0]].sort()); eq('iki cihaz aynı', view(b), view(a));
}
{ // sınav sonuçları
  const s = server(), a = device(s), b = device(s), e = { id: 'e1', day: D, scores: { v: 1.2, g: 2 }, seen: ['gA1-0'] };
  a.state.exams.push(e); a.save(); a.sync(); b.sync(); eq('sınav ikinci cihaza gelir', b.state.exams, [e]);
  const guest = Engine.empty(); guest.exams.push({ ...e, id: 'e2' }, e); Sync.join(b.state, guest); eq('misafir sınavı', b.state.exams.map(x => x.id), ['e1', 'e2']);
  eq('yedekten döner', Engine.restore(JSON.parse(JSON.stringify(a.state))).exams, [e]);
  eq('eski kutu baştan çeker', [Sync.clean({ cursor: 'T1', meta: { x: 1 } }).cursor, Sync.clean({ v: 11, cursor: 'T1' }).cursor], ['', 'T1']);
}
{ // yanlış söylenen cümleler cihazlar arasında gezer
  const s = server(), a = device(s), b = device(s), of = d => Drill.memo(null, d.state).miss;
  Drill.mark(a.state, 'a1-14', false, D); a.save(); a.sync(); b.sync(); eq('yanlış cümle ikinci cihaza gelir', of(b), ['a1-14']);
  Drill.mark(a.state, 'a1-15', false, D); a.save(); Drill.mark(b.state, 'a2-14', false, D); b.save(); a.sync(); b.sync(); a.sync();
  eq('iki cihazın listesi birleşir', [of(a).sort(), of(b).sort()], [['a1-14', 'a1-15', 'a2-14'], ['a1-14', 'a1-15', 'a2-14']]);
  Drill.mark(b.state, 'a1-14', true, D); b.save(); b.sync(); a.sync(); eq('doğru söylenen öteki cihazdan da kalkar', of(a).sort(), ['a1-15', 'a2-14']);
  eq('yedekten döner', Drill.memo(null, Engine.restore(JSON.parse(JSON.stringify(a.state)))).miss.length, 2);
}
{ // hesaptan gelen bozuk kayıt uygulamayı bozmaz
  const a = device(server());
  Sync.merge(a.box, a.state, [{ kind: 'word', id: '"><b>', data: { en: 'x', tr: 'y' }, updated: 1, synced_at: 'a' },
    { kind: 'word', id: 'ok1', data: {}, updated: 1, synced_at: 'b' }, { kind: 'day', id: 'x', data: {}, updated: 1, synced_at: 'c' }], T);
  eq('bozuk kayıt atlanır', [a.state.words.length, Object.keys(a.state.history).length], [0, 0]);
}
print('eşitleme: ' + passed + ' geçti, ' + failed + ' hata');
if (failed) throw new Error('test başarısız');

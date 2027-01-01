// Profil ayrıntıları
load('engine.js'); load('sorular.js'); load('sinav.js'); load('words.js'); load('dersler.js'); load('ders.js'); load('konusma.js'); load('sohbet.js'); load('eksik.js'); load('sync.js'); load('profil.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const P0 = Engine.empty();
eq('boş profil', [Profil.get(P0).goal, Profil.get(P0).cover, Profil.tags(Profil.get(P0)), Profil.opener(P0), P0.lessons.length], [0, 'yesil', [], null, 0]);
Profil.set(P0, { why: ['is', 'is', 'yok'], likes: ['spor', 'constructor', 'kitap'], goal: '20', cover: 'mor' });
eq('yalnızca bilinenler kalır', Profil.get(P0), { id: 'b1', done: 0, stage: 0, due: 0, why: ['is'], likes: ['spor', 'kitap'], goal: 20, cover: 'mor' });
eq('etiketler', Profil.tags(Profil.get(P0)), ['İş', 'Spor', 'Kitap']);
eq('ilk söz', [Profil.opener(P0, () => 0).first, Profil.opener(P0, () => .99).recall], ['Hi! What sport do you enjoy the most?', [{ ago: 0, text: 'They like books.' }]]);
eq('her ilgi alanının ilk sözü var', Object.keys(Profil.LIKES).filter(k => { const s = Engine.empty(); Profil.set(s, { likes: [k] }); const o = Profil.opener(s); return !(o && /\?$/.test(o.first) && /\?$/.test(o.tr) && /\.$/.test(o.hint)); }), []);
Profil.set(P0, { ...Profil.get(P0), goal: 33, cover: 'x' });
eq('geçersiz hedef ve renk', [Profil.get(P0).goal, Profil.get(P0).cover, P0.lessons.length], [0, 'yesil', 1]);
eq('kayıttan geri gelir', Lesson.clean({ id: 'b1', likes: ['oyun'], goal: 10 }), { id: 'b1', done: 0, stage: 0, due: 0, why: [], likes: ['oyun'], goal: 10, cover: 'yesil' });
eq('ders sayılmaz', [Lesson.due(P0, 99999).length, Engine.restore(JSON.parse(JSON.stringify(P0))).lessons.length], [0, 1]);
{ const b = Sync.blank(), s = Engine.empty(); Sync.merge(b, s, [{ kind: 'lesson', id: 'b1', data: { goal: 30, cover: 'gece' }, updated: 5, deleted: false, synced_at: 'T1' }], 9); eq('başka cihazdan gelir', [Profil.get(s).goal, Profil.get(s).cover], [30, 'gece']); }
print(`profil: ${passed} geçti, ${failed} hata`);

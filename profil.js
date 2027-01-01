// Profilin yalnızca sahibine görünen kısmı: neden öğreniyor, ilgi alanları, günlük hedef, kapak rengi.
// Ders kayıtları arasında tek kayıt olarak durur ve hesapla eşitlenir: { id: 'b1', why, likes, goal, cover }
var Profil = (function () {
  const WHY = { is: 'İş', okul: 'Okul', sinav: 'Sınav', gezi: 'Seyahat', tasin: 'Yurt dışında yaşamak', dizi: 'Dizi ve film', oyun: 'Oyun', arkadas: 'Yeni insanlar', zevk: 'Kendim için' };
  // Türkçesi ekranda, İngilizcesi Jack'e giden notta kullanılır.
  const LIKES = { spor: ['Spor', 'sports'], futbol: ['Futbol', 'football'], muzik: ['Müzik', 'music'], film: ['Film ve dizi', 'films and series'], kitap: ['Kitap', 'books'], yemek: ['Yemek', 'cooking and food'], gezi: ['Seyahat', 'travelling'], tekno: ['Teknoloji', 'technology'], oyun: ['Oyun', 'video games'], is: ['İş dünyası', 'business'], doga: ['Doğa', 'nature'], hayvan: ['Hayvanlar', 'animals'], sanat: ['Sanat', 'art'], moda: ['Moda', 'fashion'], araba: ['Arabalar', 'cars'], bilim: ['Bilim', 'science'] };
  const GOALS = [10, 20, 30, 50], COVERS = { yesil: 'Yeşil', mor: 'Mor', mavi: 'Mavi', kirmizi: 'Kırmızı', turuncu: 'Turuncu', gece: 'Gece' };
  const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const pick = (o, list) => [...new Set(Array.isArray(list) ? list : [])].filter(k => has(o, k));
  const clean = r => ({ id: 'b1', done: 0, stage: 0, due: 0, why: pick(WHY, r.why), likes: pick(LIKES, r.likes), goal: GOALS.includes(+r.goal) ? +r.goal : 0, cover: has(COVERS, r.cover) ? r.cover : 'yesil' });
  const get = state => state.lessons.find(l => l.id === 'b1') || clean({});
  function set(state, r) { const x = clean(r), i = state.lessons.findIndex(l => l.id === 'b1'); if (i < 0) state.lessons.push(x); else state.lessons[i] = x; return x; }
  const tags = p => [...new Set([...p.why.map(k => WHY[k]), ...p.likes.map(k => LIKES[k][0])])];
  // Serbest sohbette Jack'e verilen not. Önceki bir konuşma olmadığı açıkça yazar.
  const hint = state => { const l = get(state).likes.slice(0, 6).map(k => LIKES[k][1]); return l.length ? [{ ago: 0, text: `From their profile, not from a past chat: they are interested in ${l.join(', ')}.` }] : []; };
  return { WHY, LIKES, GOALS, COVERS, clean, get, set, tags, hint };
})();

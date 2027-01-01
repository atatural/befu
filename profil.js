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
  // Serbest sohbetin ilk sözü. Hazır yazılıdır: yapay zekâya bırakılınca hiç geçmemiş bir konuşmayı hatırlıyormuş gibi yapıyordu.
  const OPEN = {
    spor: ['Hi! What sport do you enjoy the most?', 'Selam! En çok hangi sporu seviyorsun?', 'I really enjoy swimming.'],
    futbol: ['Hi! Did you watch any football this week?', 'Selam! Bu hafta hiç futbol izledin mi?', 'Yes, I watched a match on Sunday.'],
    muzik: ['Hi! What have you been listening to lately?', 'Selam! Son zamanlarda ne dinliyorsun?', "I've been listening to a lot of rock."],
    film: ['Hi! Have you watched anything good lately?', 'Selam! Son zamanlarda güzel bir şey izledin mi?', 'Yes, I watched a great series.'],
    kitap: ['Hi! What are you reading at the moment?', 'Selam! Şu sıralar ne okuyorsun?', "I'm reading a crime novel."],
    yemek: ['Hi! What is your favourite thing to cook?', 'Selam! En çok ne pişirmeyi seversin?', 'I love cooking pasta.'],
    gezi: ['Hi! Where would you like to travel next?', 'Selam! Bundan sonra nereye gitmek istersin?', "I'd like to go to Italy."],
    tekno: ['Hi! Which app or gadget do you use the most?', 'Selam! En çok hangi uygulamayı ya da aleti kullanıyorsun?', 'I use my phone for everything.'],
    oyun: ['Hi! What game are you playing these days?', 'Selam! Bu aralar hangi oyunu oynuyorsun?', "I'm playing a racing game."],
    is: ['Hi! How is work going these days?', 'Selam! Bu aralar iş nasıl gidiyor?', "It's busy, but I like it."],
    doga: ['Hi! When did you last spend a day in nature?', 'Selam! En son ne zaman doğada bir gün geçirdin?', 'I went to a forest last month.'],
    hayvan: ['Hi! Do you have any pets?', 'Selam! Evcil hayvanın var mı?', 'Yes, I have a cat.'],
    sanat: ['Hi! What kind of art do you like?', 'Selam! Ne tür sanatı seversin?', 'I like modern paintings.'],
    moda: ['Hi! How would you describe your style?', 'Selam! Tarzını nasıl anlatırsın?', 'I like simple, comfortable clothes.'],
    araba: ['Hi! What is your dream car?', 'Selam! Hayalindeki araba ne?', "I'd love to have an old sports car."],
    bilim: ['Hi! What topic in science interests you the most?', 'Selam! Bilimde en çok hangi konu ilgini çekiyor?', "I'm interested in space."]
  };
  function opener(state, rnd) {
    const l = get(state).likes, k = l[Math.floor((rnd || Math.random)() * l.length)]; if (!k) return null;
    const [first, tr, hint] = OPEN[k]; return { first, tr, hint, recall: [{ ago: 0, text: `They like ${LIKES[k][1]}.` }] };
  }
  return { WHY, LIKES, GOALS, COVERS, clean, get, set, tags, opener };
})();

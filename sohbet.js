// Yapay zekâ ile sohbet: konular ve konuşma kuralları. Cevapları sunucudaki "sohbet" işlevi verir.
// Kimlikler ve ilk cümleler o işlevdekiyle aynı olmalıdır. Konuşma ekran kapanınca silinir, yalnızca düzeltilen kısa cümleler tekrar için kayda geçer (konusma.js, Drill.keepFixes).
var CHATS = [
  { id: 'tanisma', level: 'A1', title: 'Yeni biriyle tanış', about: 'Emma ile hobiler ve günlük hayat', first: "Hi! I'm Emma. Nice to meet you. How are you today?", tr: 'Merhaba! Ben Emma. Tanıştığımıza memnun oldum. Bugün nasılsın?', hint: "I'm fine, thanks. My name is …" },
  { id: 'kafe', level: 'A1', title: 'Kafede sipariş ver', about: 'Siparişini ver, fiyatı sor', first: 'Hi there! What can I get for you?', tr: 'Merhaba! Size ne verebilirim?', hint: "I'd like a coffee, please." },
  { id: 'otel', level: 'A2', title: 'Otele giriş yap', about: 'Rezervasyon, oda ve kahvaltı', first: 'Good evening, and welcome. Do you have a booking with us?', tr: 'İyi akşamlar, hoş geldiniz. Bizde rezervasyonunuz var mı?', hint: 'Yes, I booked a room for two nights.' },
  { id: 'doktor', level: 'A2', title: 'Doktora derdini anlat', about: 'Hayalî bir hastalığı anlat', first: "Hello, come in and take a seat. What's the problem?", tr: 'Merhaba, içeri gelin, oturun. Sorun nedir?', hint: "I've had a headache since yesterday." },
  { id: 'telefon', level: 'B1', title: 'İş telefonu', about: 'Aradığın kişi toplantıda, not bırak', first: 'Good morning, Brightwell, Daniel speaking. How can I help you?', tr: 'Günaydın, Brightwell, ben Daniel. Nasıl yardımcı olabilirim?', hint: 'Could I speak to Ms Carter, please?' },
  { id: 'toplanti', level: 'B1', title: 'Proje toplantısı', about: 'Geciken işi konuş, çözüm öner', first: "Thanks for joining. So, the project is a week behind. What's your view?", tr: 'Katıldığın için teşekkürler. Proje bir hafta geride. Sen ne düşünüyorsun?', hint: 'I think we need more time for testing.' },
  { id: 'gorusme', level: 'B1', title: 'İş görüşmesi', about: 'Kendini anlat, soruları cevapla', first: 'Thank you for coming in today. Could you start by telling me a little about yourself?', tr: 'Bugün geldiğiniz için teşekkürler. Biraz kendinizden bahsederek başlar mısınız?', hint: 'I have worked in sales for three years.' },
  { id: 'fikir', level: 'B2', title: 'Fikrini savun', about: 'Karşı görüşe cevap ver', first: "Here's something I've been thinking about: should everyone work from home? What do you think?", tr: 'Bir süredir şunu düşünüyorum: Herkes evden mi çalışmalı? Sen ne dersin?', hint: 'It depends on the job, in my opinion.' }
];
var Sohbet = (function () {
  const TURNS = 12, LONG = 500, ENOUGH = 2;
  const start = (topic, level) => ({ topic, level, list: [], busy: false });
  const mine = c => c.list.filter(m => m.me).length;
  // Cevap beklerken, boş yazıyla ya da hak bitince söz eklenmez
  function say(c, text) {
    text = String(text || '').trim().slice(0, LONG);
    if (!text || c.busy || mine(c) >= TURNS || (c.list.length && c.list[c.list.length - 1].me)) return false;
    c.list.push({ me: true, text }); return true;
  }
  const word = x => typeof x === 'string' ? x.trim().slice(0, 1500) : '';
  function heard(c, r) {
    if (!r || !word(r.reply)) return false;
    c.list.push({ me: false, text: word(r.reply), tr: word(r.tr), hint: word(r.hint) }); return true;
  }
  const body = (c, end) => ({ topic: c.topic, level: c.level, end: !!end, messages: c.list.map(m => ({ me: m.me, text: m.text })) });
  function report(r, most = 5) {
    if (!r || !word(r.good)) return null;
    return { good: word(r.good), next: word(r.next), fixes: (Array.isArray(r.fixes) ? r.fixes : []).map(f => ({ said: word(f && f.said), better: word(f && f.better), why: word(f && f.why) })).filter(f => f.said && f.better && f.said !== f.better).slice(0, most) };
  }
  const WHY = { limit: 'Bugünkü sohbet hakkın bitti, yarın devam edebilirsin.', full: 'Bugün sohbet çok yoğun, yarın yeniden dene.', network: 'İnternet bağlantısı yok. Bağlanınca yeniden dene.', refused: 'Buna cevap veremedi. Başka bir cümleyle dene.', expired: 'Oturumun kapanmış. Profilden yeniden giriş yap.', no_user: 'Oturumun kapanmış. Profilden yeniden giriş yap.' };
  const why = code => (Object.prototype.hasOwnProperty.call(WHY, code) && WHY[code]) || 'Şu an cevap gelmedi, birazdan yeniden dene.';
  // Yazma görevi: metin aynı işleve gider, cevap report ile okunur.
  const TEXT = 3000, essay = (id, text) => ({ write: id, text: String(text).trim() });
  return { TEXT, essay, TURNS, LONG, start, mine, say, heard, body, report, why, full: c => mine(c) >= TURNS, enough: c => mine(c) >= ENOUGH, get: id => CHATS.find(x => x.id === id) };
})();

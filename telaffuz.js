// Telaffuz: Türkçede olmayan ya da kolay karışan İngilizce sesler. Her seste önce fark duyulur, sonra kelime ve cümle söylenir.
// pairs: kelime=anlam, kelime=anlam. lines: cümle | Türkçesi | o sesi taşıyan kelimeler (ses tanımada aranır).
// Kayıt kimliği 'l' + n. Yeni ses yalnızca sona eklenir.
var SOUNDS = [
  { n: 1, sign: 'th', title: 'think, sink değil', how: 'Dilinin ucunu dişlerinin arasına koy ve hava üfle. Dil içeride kalırsa "s" ya da "t" çıkar.',
    pairs: ['think=düşünmek, sink=batmak', 'thick=kalın, sick=hasta', 'mouth=ağız, mouse=fare', 'path=patika, pass=geçmek', 'thank=teşekkür etmek, tank=tank', 'three=üç, tree=ağaç'],
    lines: ['I think he has three brothers.|Sanırım üç erkek kardeşi var.|think three', 'Thank you for the birthday present.|Doğum günü hediyesi için teşekkürler.|thank birthday', 'Both of them are healthy.|İkisi de sağlıklı.|both healthy'] },
  { n: 2, sign: 'th', title: 'they, day değil', how: 'Dilin yine dişlerinin arasında, ama bu kez sesini de titret. "this", "that", "mother" böyle söylenir.',
    pairs: ['they=onlar, day=gün', 'then=sonra, den=in, mağara', 'though=yine de, dough=hamur', 'breathe=nefes almak, breed=üremek', 'those=şunlar, doze=uyuklamak'],
    lines: ['They live with their mother.|Anneleriyle yaşıyorlar.|they mother', 'I would rather go there together.|Oraya birlikte gitmeyi tercih ederim.|rather together', 'Those are better than the others.|Şunlar ötekilerden daha iyi.|those others'] },
  { n: 3, sign: 'w', title: 'west, vest değil', how: 'Dudaklarını "u" der gibi yuvarla, sonra aç. Dişlerin dudağına değerse "v" çıkar.',
    pairs: ['west=batı, vest=atlet', 'wine=şarap, vine=asma', 'wet=ıslak, vet=veteriner', 'worse=daha kötü, verse=dize', 'while=iken, vile=iğrenç'],
    lines: ['We went for a walk in the west of the city.|Şehrin batısında yürüyüşe çıktık.|went walk west', 'The weather was very wet last week.|Geçen hafta hava çok yağışlıydı.|weather very wet', 'I want to visit a small village.|Küçük bir köyü ziyaret etmek istiyorum.|want visit village'] },
  { n: 4, sign: 'i', title: 'ship ve sheep', how: '"ship" kısa ve gevşektir, "ı" ile "i" arası. "sheep" uzundur, gülümser gibi söylenir.',
    pairs: ['ship=gemi, sheep=koyun', 'live=yaşamak, leave=ayrılmak', 'fill=doldurmak, feel=hissetmek', 'sit=oturmak, seat=koltuk', 'hit=vurmak, heat=ısı', 'hill=tepe, heel=topuk'],
    lines: ['Please sit in this seat.|Lütfen bu koltuğa otur.|sit seat', 'I feel ill, so I need to leave.|Hasta hissediyorum, o yüzden gitmem gerek.|feel ill leave', 'We could see six sheep on the hill.|Tepede altı koyun görebiliyorduk.|sheep hill'] },
  { n: 5, sign: 'a', title: 'bad, bed değil', how: '"bad" derken ağzını iyice aç, "a" ile "e" arası bir ses çıkar. "bed" bildiğimiz "e"dir.',
    pairs: ['bad=kötü, bed=yatak', 'man=adam, men=adamlar', 'sad=üzgün, said=söyledi', 'pan=tava, pen=kalem', 'bag=çanta, beg=yalvarmak', 'had=sahipti, head=baş'],
    lines: ['The man had a black bag.|Adamın siyah bir çantası vardı.|man had bag', 'I had a bad headache yesterday.|Dün başım kötü ağrıyordu.|had bad headache', 'She sat on the bed and read.|Yatağa oturup okudu.|sat bed'] },
  { n: 6, sign: 'u', title: 'cup, cap değil', how: '"cup" kısa bir "a"dır, ağız az açılır. "cap" derken ağız iyice açılır.',
    pairs: ['cup=fincan, cap=kep', 'cut=kesmek, cat=kedi', 'run=koşmak, ran=koştu', 'fun=eğlence, fan=hayran', 'bug=böcek, bag=çanta', 'much=çok, match=maç'],
    lines: ['I had so much fun on the bus.|Otobüste çok eğlendim.|much fun bus', 'My cat drank from my cup.|Kedim fincanımdan içti.|cat cup', 'He runs in the sun every summer.|Her yaz güneşte koşar.|runs sun summer'] },
  { n: 7, sign: 'ng', title: 'sing, sin değil', how: '"ng" genizden gelir ve sonunda "g" duyulmaz. Dilinin arkasını damağına daya, ucunu kaldırma.',
    pairs: ['sing=şarkı söylemek, sin=günah', 'thing=şey, thin=ince', 'wing=kanat, win=kazanmak', 'rang=çaldı, ran=koştu', 'bang=gümbürtü, ban=yasak'],
    lines: ['The phone rang in the morning.|Telefon sabah çaldı.|rang morning', 'She is singing a long song.|Uzun bir şarkı söylüyor.|singing long song', 'I was doing nothing wrong.|Yanlış bir şey yapmıyordum.|doing nothing wrong'] },
  { n: 8, sign: 'oo', title: 'pool ve pull', how: '"pool" uzun ve gergindir, dudaklar öne çıkar. "pull" kısa ve gevşektir.',
    pairs: ['pool=havuz, pull=çekmek', 'fool=aptal, full=dolu', 'suit=takım elbise, soot=kurum, is'],
    lines: ['The pool is full of people.|Havuz insan dolu.|pool full', 'Look at this good book.|Şu güzel kitaba bak.|look good book', 'He wore a blue suit to school.|Okula mavi takım elbise giydi.|blue suit school'] },
  { n: 9, sign: '-d', title: 'Son harfi yumuşak tut', how: 'Türkçede sondaki "b, d, g, z" sertleşir, İngilizcede sertleşmez. "bag" derken "g"yi bırakma ve öndeki sesi biraz uzat.',
    pairs: ['bag=çanta, back=geri', 'need=ihtiyaç duymak, neat=düzenli', 'rode=sürdü, wrote=yazdı', 'eyes=gözler, ice=buz', 'prize=ödül, price=fiyat', 'bed=yatak, bet=bahis'],
    lines: ['I need to read this big red book.|Bu büyük kırmızı kitabı okumam gerek.|need read big red', 'He won a prize for his old bag.|Eski çantasıyla ödül kazandı.|prize bag', 'Close your eyes and go to bed.|Gözlerini kapat ve yat.|close eyes bed'] },
  { n: 10, sign: 'st', title: 'state, estate değil', how: 'Başta iki sessiz harf varsa araya ya da başa sesli ekleme. "ıstate" ya da "sıtate" değil, doğrudan "s" ile başla.',
    pairs: ['state=eyalet, estate=arazi', 'sleep=uyumak, asleep=uyuyan', 'sport=spor, support=destek', 'blow=üflemek, below=aşağıda', 'claps=alkışlar, collapse=çökmek', 'round=yuvarlak, around=etrafında'],
    lines: ['I play sport at school.|Okulda spor yapıyorum.|play sport school', 'The train stops at the next station.|Tren bir sonraki istasyonda durur.|train stops station', 'She speaks Spanish with her students.|Öğrencileriyle İspanyolca konuşur.|speaks spanish students'] },
  { n: 11, sign: 'ir', title: 'work, walk değil', how: '"work", "bird", "first" aynı sesi taşır: dudaklar düz, "ö" ile "ı" arası. Yazılışına aldanıp "o" deme.',
    pairs: ['work=çalışmak, walk=yürümek', 'bird=kuş, board=tahta', 'first=birinci, forced=zorlanmış', 'shirt=gömlek, short=kısa', 'worm=solucan, warm=ılık'],
    lines: ['I walk to work every morning.|Her sabah işe yürüyerek giderim.|walk work', 'The first bird I saw was small.|Gördüğüm ilk kuş küçüktü.|first bird', 'Her shirt is too short.|Gömleği çok kısa.|her shirt short'] },
  { n: 12, sign: 'o', title: 'low, law değil', how: '"low", "boat", "home" tek bir "o" değildir: "o" ile başlar, "u" ile biter.',
    pairs: ['low=alçak, law=yasa', 'boat=tekne, bought=satın aldı', 'coat=palto, caught=yakaladı', 'hole=delik, hall=salon', 'woke=uyandı, walk=yürümek'],
    lines: ["I don't know if he is at home.|Evde mi bilmiyorum.|don't know home", 'We bought an old boat.|Eski bir tekne satın aldık.|bought old boat', 'Hold my coat and open the window.|Paltomu tut ve pencereyi aç.|hold coat open window'] }
].map(s => ({ ...s, id: 'l' + s.n, pairs: s.pairs.map(p => p.split(/, (?=[a-z]+=)/).map(x => { const [en, tr] = x.split('='); return { en, tr }; })), lines: s.lines.map(l => { const [en, tr, keys] = l.split('|'); return { en, tr, keys: keys.split(' ') }; }) }));

var Telaffuz = (function () {
  const HEAR = 6, WORDS_N = 3, PASS = .7;
  // Ses tanıma aynı okunan kelimeyi başka türlü yazabilir: three → 3, road → rode
  const SAME = { 3: 'three', 6: 'six', road: 'rode', rowed: 'rode', sync: 'sink', whine: 'wine', knead: 'need', heal: 'heel', "he'll": 'heel', whole: 'hole', haul: 'hall', bored: 'board', pries: 'prize', doe: 'dough', tho: 'though' };
  const bag = s => Talk.open(s).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean).map(w => SAME[w] || w);
  const get = id => SOUNDS.find(s => s.id === id), carrier = w => `Please say ${w} again.`;
  // canHear: cihaz okuyabiliyor mu, canSay: ses tanıma var mı
  function start(id, rnd, canHear, canSay) {
    const s = get(id), side = () => rnd() < .5 ? 0 : 1, items = [], pairs = Engine.shuffle(s.pairs.map((p, i) => i), rnd);
    if (canHear) for (let i = 0; i < HEAR; i++) items.push({ kind: 'h', pair: pairs[i % pairs.length], side: side() });
    // Aynı çift ikinci kez gelirse bu kez öteki kelime sorulur
    items.forEach((x, i) => { const old = items.slice(0, i).find(y => y.pair === x.pair); if (old) x.side = 1 - old.side; });
    if (canSay) { const turn = side(); pairs.slice(0, WORDS_N).forEach((p, i) => items.push({ kind: 'w', pair: p, side: (turn + i) % 2 })); }
    if (canSay || canHear) Engine.shuffle(s.lines.map((l, i) => i), rnd).slice(0, 2).forEach(i => items.push({ kind: 's', line: i }));
    return { id, items, right: 0, asked: 0 };
  }
  // Döner: ok, other (öteki kelime duyuldu), miss (duyulmayan kelimeler). Kararı en olası yazım verir, ötekiler yalnızca hiçbiri duyulmadıysa bakılır.
  function judge(s, item, heard) {
    if (item.kind === 's') {
      const l = s.lines[item.line], rows = heard.map(h => { const b = bag(h); return { said: h, miss: l.keys.filter(k => !b.includes(k)) }; }).sort((a, b) => a.miss.length - b.miss.length), r = rows[0] || { said: '', miss: l.keys };
      return { ok: !r.miss.length, other: false, miss: r.miss, said: r.said };
    }
    const want = s.pairs[item.pair][item.side].en, not = s.pairs[item.pair][1 - item.side].en;
    for (const h of heard) { const b = bag(h); if (b.includes(want)) return { ok: true, other: false, miss: [], said: h }; if (b.includes(not)) return { ok: false, other: true, miss: [want], said: h }; }
    return { ok: false, other: false, miss: [want], said: heard[0] || '' };
  }
  const passed = run => run.asked > 0 && run.right / run.asked >= PASS;
  const next = state => SOUNDS.find(s => !Lesson.record(state, s.id)) || null;
  return { get, carrier, start, judge, passed, next };
})();

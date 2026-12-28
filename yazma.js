// Kısa yazma görevleri ve sık yapılan hataların denetimi. Ekrandan bağımsızdır; testler: tests/yazma.test.js
// Kimlik (y1…) kayıtlarda durur, değiştirilmez. words: en az ve en çok kelime. use: kullanılabilecek kalıplar.
var WRITES = [
  { id: 'y1', level: 'A1', title: 'Kendini tanıt', words: [25, 60], ask: 'Bir dil kursuna yeni başladın. Sınıf arkadaşlarına kendini tanıtan kısa bir yazı yaz.',
    points: ['Adın ve nereli olduğun', 'Yaptığın iş ya da okuduğun okul', 'Boş zamanında yapmayı sevdiğin bir şey'], use: ['My name is', 'I am from', 'I live in', 'I like'],
    sample: 'Hello! My name is Zeynep and I am from Izmir. I live in Ankara now. I am a nurse and I work in a big hospital. In my free time, I like reading and cooking. I have a cat. Her name is Pamuk.' },
  { id: 'y2', level: 'A1', title: 'Hafta sonun', words: [30, 70], ask: 'Arkadaşın hafta sonu ne yaptığını sordu. Ona kısa bir mesaj yaz.',
    points: ['Cumartesi ne yaptığın', 'Pazar ne yaptığın', 'Hafta sonunun nasıl geçtiği'], use: ['On Saturday', 'On Sunday', 'I went to', 'It was'],
    sample: 'Hi Emma! My weekend was great. On Saturday I went to the market with my mother and we bought some fish. On Sunday it was rainy, so I stayed at home. I watched a film and slept a lot. It was a quiet day. How was your weekend?' },
  { id: 'y3', level: 'A2', title: 'Davet mesajı', words: [35, 80], ask: 'Doğum günün için yemek düzenliyorsun. Bir arkadaşını çağıran bir mesaj yaz.',
    points: ['Neyi kutladığın', 'Gün, saat ve yer', 'Gelip gelemeyeceğini sorman'], use: ['Would you like to', 'I am having', 'Let me know', 'I hope you can come'],
    sample: 'Hi Tom, I am having a small birthday dinner next Friday. Would you like to come? We are going to meet at my house at seven. My brother is going to cook, so the food will be good! You don\'t need to bring anything. Let me know by Wednesday. I hope you can come!' },
  { id: 'y4', level: 'A2', title: 'Toplantıyı ertele (iş)', words: [35, 80], ask: 'Yarınki toplantıya katılamıyorsun. Ms Grant\'e toplantıyı ertelemek için kibar bir e-posta yaz.',
    points: ['Neden katılamadığın', 'Önerdiğin yeni gün ve saat', 'Özür ve uygun bir kapanış'], use: ['Dear Ms Grant', 'I am sorry, but', 'Could we', 'Kind regards'],
    sample: 'Dear Ms Grant,\n\nI am sorry, but I can\'t come to our meeting tomorrow. I have to visit a customer in Bursa and I will be back late.\n\nCould we meet on Thursday at ten instead? If that is not a good time for you, I am also free on Friday afternoon.\n\nKind regards,\nDeniz Kaya' },
  { id: 'y5', level: 'B1', title: 'Unutamadığın bir yolculuk', words: [60, 130], ask: 'Aklından çıkmayan bir yolculuğu anlat.',
    points: ['Nereye, kiminle ve ne zaman gittiğin', 'Beklemediğin bir olay', 'Sonunda ne hissettiğin'], use: ['A few years ago', 'While', 'Suddenly', 'In the end'],
    sample: 'A few years ago, I went to Cappadocia with two friends. We wanted to see the balloons, so we got up at five. While we were driving to the valley, the car made a strange noise. Suddenly, it stopped in the middle of nowhere. We had run out of petrol! We were sitting by the road and feeling very stupid when an old farmer stopped his tractor. He gave us some petrol and invited us to breakfast. We missed the balloons, but in the end I felt really lucky, because we had the best breakfast of our lives. I still send him a card every New Year.' },
  { id: 'y6', level: 'B1', title: 'Şikâyet e-postası (iş)', words: [60, 130], ask: 'İnternetten aldığın ürün bozuk çıktı. Mağazaya sorunu anlatan ve ne istediğini söyleyen bir e-posta yaz.',
    points: ['Ne aldığın ve ne zaman aldığın', 'Sorunun ne olduğu', 'Mağazadan ne istediğin'], use: ['I am writing to', 'Unfortunately', 'I would like', 'I look forward to hearing from you'],
    sample: 'Dear Sir or Madam,\n\nI am writing to complain about a coffee machine that I bought from your website on 3 May. It arrived two days late, and unfortunately it does not work. When I turn it on, the red light comes on, but the water does not get hot.\n\nI have followed all the steps in the manual and I have also tried another cable. I would like you to send me a new machine or give me a refund. I have attached a photo and a copy of my receipt.\n\nI look forward to hearing from you.\n\nKind regards,\nElif Demir' },
  { id: 'y7', level: 'B2', title: 'Evden çalışmak', words: [90, 180], ask: '"Evden çalışmak ofiste çalışmaktan iyidir." Bu görüş hakkında ne düşündüğünü yaz.',
    points: ['Görüşün', 'Onu destekleyen iki neden ve bir örnek', 'Karşı görüş ve ona cevabın'], use: ['In my opinion', 'For example', 'On the other hand', 'To sum up'],
    sample: 'More and more companies let their staff work from home. In my opinion, this is a good change, as long as people can still meet regularly.\n\nThe main advantage is time. Someone who lives an hour from the office saves ten hours a week, which can be spent with family or on exercise. It is also easier to concentrate at home. For example, I finish reports much faster when nobody is talking next to me.\n\nOn the other hand, some people feel lonely, and new employees may find it harder to learn from others. However, this can be solved by spending one or two days a week in the office.\n\nTo sum up, I believe that a mixture of the two works best for most people.' },
  { id: 'y8', level: 'B2', title: 'Müdürüne öneri (iş)', words: [90, 180], ask: 'Ekibinde toplantılar çok uzun sürüyor. Müdürüne durumu anlatan ve çözüm öneren bir e-posta yaz.',
    points: ['Sorun ve etkisi', 'Somut bir öneri', 'Önerinin nasıl deneneceği'], use: ['I would like to suggest', 'As a result', 'This would', 'What do you think'],
    sample: 'Hi Sara,\n\nI have been thinking about our weekly meetings. Last month they took almost two hours each time, although only half of the topics concerned the whole team. As a result, several people had to work late to finish their own tasks.\n\nI would like to suggest two small changes. First, we could send short updates by email the day before, so that the meeting is only for decisions. Second, we could set a limit of forty-five minutes and ask a different person to watch the clock each week. This would also give everyone a chance to lead.\n\nWe could try it for a month and then decide whether to keep it. What do you think? I would be happy to prepare the first agenda.\n\nBest,\nKerem' },
  { id: 'y9', level: 'C1', title: 'Kentte araba', words: [130, 240], ask: '"Şehir merkezleri özel araçlara kapatılmalı." Bu öneriyi iki yönüyle tartış ve bir sonuca var.',
    points: ['Önerinin yararları', 'Kimlerin zarar görebileceği', 'Koşullu bir sonuç'], use: ['It is often argued that', 'While', 'Not only', 'provided that'],
    sample: 'It is often argued that private cars have no place in a modern city centre. Having lived on a busy street for years, I have some sympathy with this view, but the question is less simple than it looks.\n\nThe benefits are hard to deny. Not only does the air become cleaner, but the streets also become places where people want to stay. Shops often fear that they will lose customers, yet people who walk past a window are more likely to stop than people who drive past it.\n\nWhile most residents would gain, some would clearly lose. Older people, workers on night shifts and families with small children cannot always rely on a bus. A ban that ignores them would simply move the problem to the next district.\n\nI would therefore support closing the centre to private cars, provided that public transport is improved first and that exceptions are made for those who genuinely need them. The order matters: people give up their cars when they have a better choice, not when they are merely told to.' },
  { id: 'y10', level: 'C2', title: 'Bir alışkanlığı savun', words: [150, 280], ask: 'Çoğu kişinin zaman kaybı saydığı bir alışkanlığı savunan, ince mizahlı bir köşe yazısı yaz.',
    points: ['Dikkat çeken bir giriş', 'Eleştirilere verdiğin cevap', 'Akılda kalan bir son'], use: ['Admittedly', 'far from', 'let alone', 'as it were'],
    sample: 'I am, by most accounts, an accomplished starer out of windows. Others collect stamps or run marathons; I watch pigeons fail to land on a wet railing, and I regret nothing.\n\nAdmittedly, it does not look impressive. No one has ever put it on a CV, let alone been promoted for it. My phone, which counts everything I do, has no category for it and suggests, with some concern, that I might like to stand up.\n\nYet staring is far from idle. It is what the mind does when it is finally left alone in the house, as it were: it opens drawers, finds a sentence it lost in March, and remembers the name of that actor. Every sensible idea I have had arrived while I was looking at nothing in particular. The foolish ones came in meetings.\n\nWe are told to fill each spare minute, as though time were a suitcase and we were late for a flight. I would suggest leaving a little room in it. You never know what you might want to bring home.\n\nNow, if you will excuse me, the pigeon is about to try again.' }
];

var Writing = (function () {
  const count = t => (String(t).match(/[\p{L}\d]+(?:['’-][\p{L}\d]+)*/gu) || []).length;
  const V = 'went|came|saw|did|had|was|were|took|got|made|bought|ate|gave|knew|said|told|found(?! (?:[a-z]+ ){0,2}(?:company|business|firm|school|university|club|city|organi[sz]ation)\\b)|left|thought|wrote|slept|spoke|met|began|forgot';
  const START = '(?:^|[.!?\\n]\\s*|\\b(?:and|but|because|so) )';
  // [kalıp, açıklama]. Doğru cümleyi yanlış saymaması, hepsini yakalamasından önemlidir.
  const RULES = [
    [/\b(?:am|is|are|was|were) agree\b/gi, '<b>Agree</b> zaten fiildir, önüne <i>am/is/are</i> gelmez: <i>I agree</i>.'],
    [new RegExp('(?:(?:^|[.!?\\n]\\s*)[^\\s.!?]+ |\\b(?:my|his|her|your|our|their) (?:[a-z]+ )?[a-z]+ |\\b(?:he|she) )and (?:he|she) (?:have|go|do|want|like|need|work|live|make|say|think|know|don\'t)\\b|' + START + '(?:he|she|it) (?:have|go|do|want|like|need|work|live|make|say|think|know|don\'t)\\b', 'gi'), '<b>He, she, it</b> ile fiil <i>-s</i> alır: <i>has, goes, likes, doesn\'t</i>.', w => !/^(?!and ).* and (?:he|she) /i.test(w)],
    [new RegExp(START + '(?:we|they) (?:was|has|is)\\b|(?:^|[.!?\\n]\\s*|\\b(?:but|because|so) )you (?:was|has|is)\\b', 'gi'), '<b>You, we, they</b> ile <i>were, have, are</i> kullanılır.'],
    [new RegExp('\\b(?:did not|didn\'t) (?:' + V + ')\\b', 'gi'), '<b>Didn\'t</b> geçmişi zaten anlatır, ardından fiilin yalın hâli gelir: <i>didn\'t go</i>.'],
    [new RegExp(START + '(?:I|you|he|she|it|we|they|people|everyone|(?:my|his|her|our|your|their) [a-z]+) (?:can|could|should|must|might) to\\b', 'gi'), '<b>Can, could, should, must</b> ardından <i>to</i> gelmez: <i>I can go</i>.'],
    [/\bsince (?:\d+|two|three|four|five|six|seven|eight|nine|ten|many|a few) (?:minutes|hours|days|weeks|months|years)\b(?! (?:ago|before|earlier|later|is|isn't|are|aren't|was|were|have|has|had|passed)\b)/gi, 'Süre söylerken <b>for</b> kullanılır: <i>for two years</i>. <i>Since</i> başlangıç anını söyler: <i>since 2020</i>.'],
    [/\bmore (?:better|worse|easier|bigger|smaller|cheaper|faster|older|younger|happier|harder|higher|longer)(?= than\b|\s*(?:[.,!?\n]|$)| (?:for|to|and|but|now|because|when|if)\b)/gi, '<i>-er</i> alan sıfatın önüne <b>more</b> gelmez: <i>better, easier</i>.'],
    [/\b(?:information|advice|homework|furniture|luggage|equipment)s\b/gi, 'Bu kelime sayılamaz, <i>-s</i> almaz: <i>information, advice, homework</i>.'],
    [/\bmarried with\b(?! (?:[\w-]+ ){0,2}(?:child|children|kids?|sons?|daughters?|baby|babies|twins)\b)/gi, '"Biriyle evli" derken <b>to</b> kullanılır: <i>married to</i>.'],
    [/\blisten(?:s|ed|ing)? (?:music|the(?! (?:first|second|third|last|next|whole|entire|other) )|my|your|him|her|me|them|songs|podcasts)\b/gi, '<b>Listen</b> ardından <i>to</i> ister: <i>listen to music</i>.'],
    [/\b(?:go|goes|going|went|come|came) to home\b(?! (?:depot|games?|match(?:es)?|improvement|school|offices?)\b)/gi, '<b>Home</b> önüne <i>to</i> almaz: <i>go home</i>.'],
    [/\b(?:go|goes|going|went) to (?:shopping|swimming|fishing|skiing|camping|running)(?=\s*(?:[.,!?\n]|$)| (?:with|in|on|at|every|and|after|before|together|yesterday|today|tomorrow|last|for|because|but|when)\b)/gi, '<b>Go</b> ve <i>-ing</i> arasına <i>to</i> girmez: <i>go shopping</i>.'],
    [/\bdepend(?:s|ed|ing)? (?:from|to(?! (?:a|an|some|any|what|the|which) (?:[a-z]+ )?(?:extent|degree)\b))\b/gi, '<b>Depend</b> ardından <i>on</i> gelir: <i>it depends on</i>.'],
    [/\bexplain(?:ed|s)? (?:me|him|us)\b/gi, '"Bana açıkladı" derken <i>to</i> gerekir: <i>explained it to me</i>.'],
    [/\bsaid (?:me|us|him)\b/gi, '<b>Say</b> ardından kişi doğrudan gelmez: <i>told me</i> ya da <i>said to me</i>.'],
    [/\binterested (?:with|about)\b|\binterested to (?:music|art|sports?|science|history|books?|films?|the|a|my|your|this|it)\b/gi, 'Bir konuya ilgi duymak <b>interested in</b> ile söylenir: <i>interested in music</i>.'],
    [/\bresponsible from\b(?! (?:the (?:start|beginning)|day)\b)|\b(?:(?:most|more|less|least) )?responsible of\b/gi, '<b>Responsible</b> ardından <i>for</i> gelir.', w => !/^(?:most|more|less|least) /i.test(w)],
    [/\bdiscuss(?:ed|es|ing)? about\b(?! (?:\d+|half|two|three|four|five|six|seven|eight|nine|ten|twenty)\b)/gi, '<b>Discuss</b> ardından <i>about</i> gelmez: <i>discuss the plan</i>.'],
    [/\blook(?:ing)? forward to (?:hear|see|meet|visit|work (?:with|for|together)|talk (?:to|with|about)|speak|get|receive)\b/gi, '<b>Look forward to</b> ardından fiil gelirse <i>-ing</i> alır: <i>look forward to hearing</i>.'],
    [/\benjoy(?:ed|s)? to\b(?! the\b)/gi, '<b>Enjoy</b> ardından fiil gelirse <i>-ing</i> alır: <i>enjoy reading</i>.'],
    [/\b(?:have|has|had) (?:\d+|twenty|thirty|forty|fifty)(?:-\w+)? years old\b/gi, 'Yaş <b>be</b> ile söylenir: <i>I am 30 years old</i>.'],
    [/(?:\bwas )?\bI born\b/gi, '"Doğdum" <b>I was born</b> diye söylenir.', w => !/^was/i.test(w)],
    [new RegExp(START + 'there is (?:two|three|four|five|six|seven|eight|nine|ten|many|several)\\b(?!-| (?:minutes|hours|days|weeks|months|years|metres|meters|kilometres|kilometers|percent|per cent|pounds|dollars|euros|lira)\\b)', 'gi'), 'Birden çok şey için <b>there are</b> kullanılır.'],
    [new RegExp(START + '(?:everybody|everyone|somebody|someone|nobody) (?:are|were|have(?! (?:a|fun)\\b))\\b', 'gi'), '<b>Everybody, someone</b> gibi kelimeler tekil sayılır: <i>everybody is</i>.'],
    [new RegExp(START + '(?:(?:the|these|those|some|many|most|all|other|young|old|poor|rich|turkish|english) ){0,3}people (?:is|was|has)\\b', 'gi'), '<b>People</b> çoğuldur: <i>people are</i>.', w => !/^and /i.test(w)],
    [/\b(?:do|did|does|doing) (?:a|an|some|many|the same) mistakes?(?=\s*(?:[.,!?\n]|$)| (?:in|on|at|and|but|because|when|while|again|with|about|yesterday|today)\b)/gi, '"Hata yapmak" <b>make a mistake</b> diye söylenir.'],
    [/\bin (?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b(?!'| (?:traffic|school|prayers?)\b)/gi, 'Günlerden önce <b>on</b> gelir: <i>on Monday</i>.'],
    [/(?:^|[.!?\n]\s*)although [^.!?\n,]*, but\b/gi, '<b>Although</b> varken ayrıca <i>but</i> kullanılmaz.'],
    [/(?:^|[\s"(])a (?=(?:[aei]|o(?!ne\b|nce\b)|u(?!-|ni|se|su|ti|bi|fo|kul|k\b|s\b|sb|rl|r[aeio]))[a-z]+)[a-z]+/g, 'Ünlü sesten önce <b>an</b> gelir: <i>an apple</i>.', w => !/^a eu/.test(w)],
    [/(?:^|[\s"(])an (?=[bcdfgjklmnpqrstvwxyz]|h(?!our|onest|ono|eir|r\b|tml))(?!mp\d|sms\b|mba\b|fm\b|lcd\b|nba\b|xl\b)[a-z]{2,}/g, 'Ünsüz sesten önce <b>a</b> gelir: <i>a book</i>.'],
    [/(?:^|[\s"(])(?!(?:had|that|very|really|so|no|yes|bye|ha|long|many|much|well|in|on|is|her|do|did|now|please) )([a-z]+) \1(?![\w'çğıöşü-])/gi, 'Aynı kelime iki kez yazılmış olabilir.', w => !/^[A-Z][a-z]+ [A-Z]/.test(w)],
    [/(?:^|[\s"(])(?:i|i'm|i've|i'll|i'd)(?=[\s,.!?)]|$)/g, '"Ben" anlamındaki <b>I</b> her zaman büyük yazılır.'],
    [/\b(?:dont|doesnt|didnt|isnt|arent|wasnt|couldnt|wouldnt|shouldnt|havent|hasnt|ive|im)\b/gi, 'Kısaltmada kesme işareti gerekir: <i>don\'t, I\'m</i>.'],
    [/(?:^|[\s"(])(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|september|october|november|december|english|turkish|istanbul|ankara|izmir|london)(?![\w@]|\.\w)/g, 'Gün, ay, dil ve yer adları büyük harfle başlar.']
  ];
  // Aynı kural bir kez anlatılır, bulduğu yerler yan yana gösterilir.
  function check(text) {
    const t = String(text).replace(/[’‘]/g, "'").replace(/[ \t]+/g, ' ').replace(/\b(?:(?:[a-z]\.){2,}|(?:etc|mr|mrs|ms|dr|prof|ltd|inc|vs|approx)\.)/gi, x => x.replace(/\./g, '').toUpperCase()), out = [];
    for (const [re, why, ok] of RULES) {
      const found = [...new Set([...t.matchAll(re)].map(m => m[0].replace(/^[.!?\s"(]+/, '').trim()).filter(x => x && (!ok || ok(x))))];
      if (found.length) out.push({ found: found.slice(0, 3), why });
    }
    const low = [...t.matchAll(/(?:^\s*|[!?]\s+|[^.\d]\.\s+)([a-z][\w']*)/g)].map(m => m[1]).filter(w => !/^i('|$)|^[a-z][A-Z]/.test(w));
    if (low.length) out.push({ found: [...new Set(low)].slice(0, 3), why: 'Cümle büyük harfle başlar.' });
    if (count(t) > 40 && (t.match(/[.!?]/g) || []).length < 2) out.push({ found: [], why: 'Uzun bir metinde çok az nokta var. Cümlelere bölmeyi dene.' });
    return out;
  }
  const flat = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\bi'm\b/g, 'i am').replace(/\bi'd\b/g, 'i would').replace(/\s+/g, ' ');
  const used = (task, text) => task.use.filter(u => flat(text).includes(flat(u)));
  const get = id => WRITES.find(x => x.id === id);
  return { count, check, used, get };
})();

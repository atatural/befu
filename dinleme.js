// Dinleme parçaları: her ünitenin bir konuşması vardır, metin sorular bitince görünür.
// Başlık: dN|başlık. dN, N. ünitenin konuşmasıdır, sırası değişmez.
// Satır: konuşan|İngilizcesi|Türkçesi. "? " soru: soru|doğru|yanlış|yanlış
var LISTENINGS = `
d1|Yeni komşu
Emma|Hello! Are you our new neighbour?|Merhaba! Yeni komşumuz sen misin?
Murat|Yes, I am. My name is Murat.|Evet, benim. Adım Murat.
Emma|Nice to meet you, Murat. I'm Emma. Are you from Istanbul?|Memnun oldum Murat. Ben Emma. İstanbullu musun?
Murat|No, I'm from Izmir. And you?|Hayır, İzmirliyim. Ya sen?
Emma|I'm from Canada. Is this your dog?|Ben Kanadalıyım. Bu senin köpeğin mi?
Murat|No, it's my sister's dog. His name is Max.|Hayır, kız kardeşimin köpeği. Adı Max.
Emma|He is beautiful!|Çok güzel!
? Murat nereli?|İzmirli|İstanbullu|Kanadalı
? Köpek kimin?|Murat'ın kız kardeşinin|Murat'ın|Emma'nın
? Max kim?|Köpek|Komşu|Emma'nın erkek kardeşi

d2|Hafta içi
Ali|What time do you get up, Sara?|Saat kaçta kalkarsın Sara?
Sara|I get up at six. My train leaves at seven.|Altıda kalkarım. Trenim yedide kalkıyor.
Ali|That's early! Do you have breakfast at home?|Çok erken! Evde kahvaltı eder misin?
Sara|No, I don't. I drink a coffee on the train.|Hayır. Trende kahve içerim.
Ali|And your husband?|Ya eşin?
Sara|He works at home. He gets up at nine!|O evde çalışır. Dokuzda kalkar!
? Sara'nın treni saat kaçta kalkıyor?|Yedide|Altıda|Dokuzda
? Sara trende ne yapar?|Kahve içer|Kahvaltı eder|Uyur
? Eşi nerede çalışır?|Evde|Trende|Okulda

d3|Anahtar nerede?
Tom|Mum, I can't find my key!|Anne, anahtarımı bulamıyorum!
Anne|Is it on the kitchen table?|Mutfak masasının üstünde mi?
Tom|No, there is only a cup on the table.|Hayır, masada yalnızca bir fincan var.
Anne|Look in your jacket.|Ceketine bak.
Tom|It isn't there. What are you doing?|Orada değil. Ne yapıyorsun?
Anne|I'm looking under your bed. There are three socks and a sandwich here!|Yatağının altına bakıyorum. Burada üç çorap ve bir sandviç var!
Tom|Oh! The key is in the door.|A! Anahtar kapının üstündeymiş.
? Masanın üstünde ne var?|Fincan|Anahtar|Sandviç
? Annesi nereye bakıyor?|Yatağın altına|Ceketin içine|Dolaba
? Anahtar neredeymiş?|Kapıda|Yatağın altında|Ceketin içinde

d4|Hafta sonun nasıldı?
Can|How was your weekend, Emma?|Hafta sonun nasıldı Emma?
Emma|It was great! I went to my grandmother's house.|Harikaydı! Büyükannemin evine gittim.
Can|What did you do there?|Orada ne yaptın?
Emma|We made a cake and watched an old film. And you?|Kek yaptık ve eski bir film izledik. Ya sen?
Can|I didn't do anything. It rained, and I slept all day.|Hiçbir şey yapmadım. Yağmur yağdı, bütün gün uyudum.
Emma|Are you going to stay at home next weekend, too?|Gelecek hafta sonu da evde mi kalacaksın?
Can|No, I'm not. I'm going to visit my brother in Ankara.|Hayır. Ankara'daki erkek kardeşimi ziyaret edeceğim.
? Emma hafta sonu nereye gitti?|Büyükannesine|Sinemaya|Ankara'ya
? Can hafta sonu ne yaptı?|Uyudu|Kek yaptı|Film izledi
? Can gelecek hafta sonu ne yapacak?|Kardeşini ziyaret edecek|Evde kalacak|Emma ile buluşacak

d5|Restoranda
Garson|Good evening. What would you like?|İyi akşamlar. Ne alırsınız?
Leyla|I'd like the chicken, please. Is it bigger than the fish?|Tavuk alayım lütfen. Balıktan daha mı büyük?
Garson|Yes, but the fish is cheaper. It's eight euros.|Evet ama balık daha ucuz. Sekiz euro.
Leyla|Then I'll have the fish and a glass of water.|O zaman balık ve bir bardak su alayım.
Garson|Of course. Do you need anything else?|Elbette. Başka bir şey lazım mı?
Leyla|Yes. Where is the toilet, please?|Evet. Tuvalet nerede acaba?
Garson|Go straight and turn left. It's next to the kitchen.|Düz gidin ve sola dönün. Mutfağın yanında.
? Leyla ne yiyecek?|Balık|Tavuk|Çorba
? Balık kaç euro?|Sekiz|On sekiz|Seksen
? Tuvalet nerede?|Mutfağın yanında|Kapının sağında|Üst katta

d6|Hiç uçağa bindin mi?
Nina|Have you ever been to Italy, Mert?|Hiç İtalya'ya gittin mi Mert?
Mert|No, I haven't. I've never been on a plane.|Hayır, gitmedim. Hiç uçağa binmedim.
Nina|Really? Why not?|Gerçekten mi? Neden?
Mert|I'm afraid. Once I was sitting at the airport, and I went home!|Korkuyorum. Bir keresinde havaalanında oturuyordum, eve döndüm!
Nina|You should try a short flight first.|Önce kısa bir uçuş denemelisin.
Mert|Maybe. Which is the shortest?|Belki. En kısası hangisi?
Nina|Izmir is only one hour. I'll come with you!|İzmir yalnızca bir saat. Ben de seninle gelirim!
? Mert neden İtalya'ya gitmemiş?|Uçaktan korkuyor|Parası yok|Zamanı yok
? Mert bir keresinde havaalanındayken ne yaptı?|Eve döndü|Nina'yı aradı|İzmir'e uçtu
? Nina ne öneriyor?|Kısa bir uçuş|Trenle gitmeyi|Evde kalmayı

d7|Yeni iş
Oya|How long have you worked here, James?|Ne zamandır burada çalışıyorsun James?
James|I've worked here since March.|Marttan beri burada çalışıyorum.
Oya|Did you use to work in a bank?|Eskiden bankada mı çalışırdın?
James|Yes, I did. I hated it. There was too much work, and I didn't have enough time for my children.|Evet. Nefret ederdim. İş çok fazlaydı ve çocuklarıma yeterince zamanım yoktu.
Oya|And now?|Ya şimdi?
James|Now I finish at four. I enjoy cooking dinner with them.|Şimdi dörtte bitiriyorum. Onlarla akşam yemeği yapmayı seviyorum.
Oya|If you have time on Friday, we'll go for a coffee.|Cuma günü zamanın olursa kahve içmeye gideriz.
? James ne zamandır burada çalışıyor?|Marttan beri|Mayıstan beri|Dört yıldır
? Eskiden nerede çalışırdı?|Bankada|Restoranda|Okulda
? Eski işinde sorun neydi?|Çocuklarına zamanı kalmıyordu|Az para kazanıyordu|İş yeri uzaktı

d8|Kayıp çanta
Görevli|Good morning. How can I help you?|Günaydın. Nasıl yardımcı olabilirim?
Ela|I left a bag on the bus yesterday. Has anyone found it?|Dün otobüste bir çanta unuttum. Bulan oldu mu?
Görevli|Maybe. What does the bag look like?|Olabilir. Çanta nasıl bir şey?
Ela|It's a small blue bag that has a red button.|Kırmızı düğmesi olan küçük mavi bir çanta.
Görevli|Is there anything in it?|İçinde bir şey var mı?
Ela|Yes, there's an umbrella and a book, but there's no money.|Evet, bir şemsiye ve bir kitap var ama para yok.
Görevli|You're lucky! The driver who found it brought it here an hour ago.|Şanslısınız! Onu bulan şoför bir saat önce buraya getirdi.
? Çanta ne renk?|Mavi|Kırmızı|Siyah
? Çantanın içinde ne yok?|Para|Kitap|Şemsiye
? Çantayı kim getirdi?|Şoför|Bir yolcu|Ela'nın arkadaşı

d9|The Broken Window
Kate|Have you seen the kitchen window? It's been broken!|Mutfak camını gördün mü? Kırılmış!
Ben|I've just come home. When did it happen?|Eve yeni geldim. Ne zaman olmuş?
Kate|I don't know. It might be the wind.|Bilmiyorum. Rüzgâr olabilir.
Ben|It can't be the wind. There's a ball in the sink.|Rüzgâr olamaz. Lavaboda bir top var.
Kate|Then it must be the boy next door. This morning he told me that he was sorry, and I didn't understand why!|O zaman yandaki çocuk olmalı. Bu sabah benden özür diledi, nedenini anlamadım!
Ben|If I were you, I would talk to his parents.|Yerinde olsam anne babasıyla konuşurdum.
Kate|No, he's only six. I'll give him his ball back.|Hayır, daha altı yaşında. Topunu geri vereceğim.
? How do they know it wasn't the wind?|There is a ball in the sink|The window was open|There was no wind
? What did the boy do in the morning?|He said sorry|He asked for his ball|He ran away
? What will Kate do?|Return the ball|Talk to the parents|Call the police

d10|A Bad Start
Lucy|You look tired. You haven't slept, have you?|Yorgun görünüyorsun. Uyumadın, değil mi?
Omar|Not much. I'm not used to starting at six.|Pek değil. Altıda başlamaya alışkın değilim.
Lucy|You'll get used to it. How was your first day?|Alışırsın. İlk günün nasıldı?
Omar|Terrible! When I arrived, everyone had already left for a meeting.|Berbat! Ben vardığımda herkes toplantıya gitmişti bile.
Lucy|Oh no! What did you do?|Olamaz! Ne yaptın?
Omar|I was so nervous that I went into the wrong room. Although nobody knew me, they gave me a coffee.|O kadar gergindim ki yanlış odaya girdim. Beni kimse tanımasa da bana kahve verdiler.
Lucy|That's such a nice story!|Ne hoş bir hikâye!
? Why is Omar tired?|He starts work very early|He was at a party|He works at night
? What had happened before he arrived?|Everyone had gone to a meeting|The office had closed|Someone had taken his room
? What did the people in the wrong room do?|They gave him a drink|They laughed at him|They sent him home

d11|If Only I Had Asked
Selin|I like your hair! Did you cut it yourself?|Saçını beğendim! Kendin mi kestin?
Mark|No, I had it cut yesterday. I wish I hadn't.|Hayır, dün kestirdim. Keşke kestirmeseydim.
Selin|Why? It looks good.|Neden? Güzel duruyor.
Mark|It cost ninety pounds! If I had asked the price first, I would have left.|Doksan pound tuttu! Önce fiyatı sorsaydım çıkıp giderdim.
Selin|Ninety! You'd better go somewhere else next time.|Doksan mı! Bir dahaki sefere başka yere gitsen iyi olur.
Mark|I'd rather cut it myself.|Kendim kesmeyi tercih ederim.
Selin|Please don't. I'll give you my hairdresser's number so that you don't have to.|Lütfen yapma. Buna gerek kalmasın diye sana kuaförümün numarasını vereyim.
? What is Mark unhappy about?|The price|The colour|The hairdresser's words
? What would he have done if he had known?|Left the shop|Paid less|Asked for a different style
? What does Selin offer him?|A phone number|Some money|To cut his hair

d12|Where Is Daniel?
Ayla|Daniel should have been here an hour ago.|Daniel bir saat önce burada olmalıydı.
Chris|He may have missed the train.|Treni kaçırmış olabilir.
Ayla|He can't have missed it. He sent me a photo from the train.|Kaçırmış olamaz. Bana trenden fotoğraf gönderdi.
Chris|Then the train must have been delayed. The line is being repaired this week.|O zaman tren gecikmiş olmalı. Bu hafta hat onarılıyor.
Ayla|Unless he calls in the next ten minutes, I'll drive there.|Önümüzdeki on dakikada aramazsa arabayla oraya gideceğim.
Chris|Did you remember to tell him the new address?|Ona yeni adresi söylemeyi hatırladın mı?
Ayla|Oh no. He's standing outside our old flat, isn't he?|Eyvah. Eski dairemizin önünde duruyor, değil mi?
? How does Ayla know Daniel caught the train?|He sent her a photo|He called her|Chris saw him
? What is happening to the train line this week?|It is being repaired|It is closed for good|It is being cleaned
? What was the real problem?|Ayla forgot to give the new address|Daniel lost his phone|The train never came

d13|The Interview
Host|You've agreed to talk about your new book, but first, is it true that you hated school?|Yeni kitabınızı konuşmayı kabul ettiniz ama önce, okuldan nefret ettiğiniz doğru mu?
Writer|People say I did. In fact, it was the uniform that I hated.|Öyle diyorlar. Aslında nefret ettiğim şey üniformaydı.
Host|If you hadn't left at sixteen, would you be a writer today?|On altı yaşında ayrılmasaydınız bugün yazar olur muydunuz?
Writer|Probably not. My teacher advised me to stay, and my mother refused to speak to me for a week.|Büyük ihtimalle hayır. Öğretmenim kalmamı öğütledi, annem de bir hafta benimle konuşmayı reddetti.
Host|And your next book?|Peki sıradaki kitabınız?
Writer|I'll have finished it by December. This time next year I'll be lying on a beach!|Aralığa kadar bitirmiş olacağım. Gelecek yıl bu zamanlar bir plajda yatıyor olacağım!
? What did the writer really hate?|The uniform|The teachers|The lessons
? How did the mother react?|She didn't speak to the writer for a week|She was very proud|She called the teacher
? When will the next book be finished?|By December|In a year|By the summer

d14|Almost
Rosa|Why didn't you call? You were supposed to be here at eight.|Neden aramadın? Sekizde burada olman gerekiyordu.
Ken|I was going to call, but my phone died.|Arayacaktım ama telefonumun şarjı bitti.
Rosa|I wish you would charge it at night.|Keşke onu geceleri şarj etsen.
Ken|I know. The older it gets, the faster it dies.|Biliyorum. Eskidikçe daha çabuk bitiyor.
Rosa|It's time you bought a new one, then.|O zaman artık yenisini almanın vakti geldi.
Ken|Either that or a watch. Walking here, I had no idea how late it was.|Ya o ya da bir saat. Buraya yürürken saatin ne kadar geç olduğunu hiç bilmiyordum.
Rosa|Neither the soup nor the fish is warm now, by the way.|Bu arada artık ne çorba sıcak ne balık.
? Why didn't Ken call?|His phone had no power|He forgot the number|He was driving
? What does Rosa think he should do?|Get a new phone|Buy a watch|Eat earlier
? What does her last sentence tell us?|The food has gone cold|She hasn't cooked|She doesn't like fish

d15|Two Offers
Irem|Could you tell me what you think of these two jobs?|Bu iki iş hakkında ne düşündüğünü söyler misin?
Paul|Well, the first one pays more, whereas the second is close to your home.|Birincisi daha çok kazandırıyor, ikincisi ise evine yakın.
Irem|Exactly. On the other hand, the first office seems friendlier.|Aynen. Öte yandan birinci ofis daha sıcak görünüyor.
Paul|Do you know how long the journey takes?|Yolun ne kadar sürdüğünü biliyor musun?
Irem|Nearly two hours each way.|Tek yön neredeyse iki saat.
Paul|Never have I heard you say that you enjoy buses.|Otobüsleri sevdiğini söylediğini hiç duymadım.
Irem|You talk as if I had already decided. But you're right, it needs thinking about.|Çoktan karar vermişim gibi konuşuyorsun. Ama haklısın, üstünde düşünmek gerek.
? What is good about the second job?|It is near her home|It pays more|The people are friendlier
? How long is the journey to the first job?|Almost two hours one way|Two hours there and back|Twenty minutes
? What does Paul suggest with his joke?|She would hate the long journey|She should buy a car|She loves travelling by bus

d16|The Report
Boss|It's essential that the report be ready by Monday.|Raporun pazartesiye hazır olması şart.
Dora|I finished it last night, actually.|Aslında dün gece bitirdim.
Boss|You needn't have worked so late! I told Sam to let you know.|O kadar geç saate kadar çalışmana gerek yoktu! Sana haber vermesini Sam'e söylemiştim.
Dora|He tends to forget things like that. Had I known, I would have gone to my daughter's concert.|Böyle şeyleri genelde unutur. Bilseydim kızımın konserine giderdim.
Boss|I'm sorry. The fact that you missed it is my fault, not Sam's.|Üzgünüm. Onu kaçırman Sam'in değil, benim hatam.
Dora|He could at least have sent a message.|En azından bir mesaj atabilirdi.
Boss|Take Friday off. I insist.|Cuma günü izin yap. Israr ediyorum.
? What did Dora miss?|Her daughter's concert|The deadline|A meeting with Sam
? What had Sam forgotten to do?|Pass on the message|Finish the report|Come to work
? How does the boss react?|By taking the blame|By blaming Sam|By asking for more work

d17|A Ten-Hour Flight
Vera|How was the flight?|Uçuş nasıldı?
Luis|I hardly slept. No sooner had I closed my eyes than the baby behind me woke up.|Neredeyse hiç uyumadım. Gözlerimi kapar kapamaz arkamdaki bebek uyandı.
Vera|A ten-hour flight with a crying baby! Poor you.|Ağlayan bebekle on saatlik uçuş! Yazık sana.
Luis|Whatever the parents tried, nothing worked. Then an old man started singing, and the baby stopped.|Anne babası ne denediyse işe yaramadı. Sonra yaşlı bir adam şarkı söylemeye başladı, bebek sustu.
Vera|So everyone could sleep?|Yani herkes uyuyabildi mi?
Luis|I'm afraid not. He sang until we landed.|Korkarım hayır. İnene kadar şarkı söyledi.
Vera|Well, at least somebody was happy.|Eh, en azından biri mutluymuş.
Luis|The baby was. So was the old man.|Bebek mutluydu. Yaşlı adam da öyle.
? What finally calmed the baby?|A man's singing|The parents|The food
? Why couldn't Luis sleep afterwards?|The man didn't stop singing|The baby woke up again|The seat was too small
? Who enjoyed the flight?|The baby and the old man|Luis and Vera|The parents

d18|Honestly
Mina|What if you won a million pounds tomorrow?|Ya yarın bir milyon pound kazansan?
Jack|Frankly, I wouldn't tell anyone.|Açıkçası kimseye söylemezdim.
Mina|Not even me?|Bana bile mi?
Jack|You'd make me buy you a car!|Bana araba aldırırdın!
Mina|All I'd want is a small one.|Tek isteyeceğim küçük bir tane olurdu.
Jack|Few people would stop at that. My uncle won some money once, and his cousins got him to pay for everything.|Pek az insan bununla yetinirdi. Amcam bir keresinde biraz para kazanmıştı, kuzenleri her şeyi ona ödetti.
Mina|Did he have any left?|Elinde bir şey kaldı mı?
Jack|A little. Enough for a bus ticket out of town, fortunately.|Biraz. Neyse ki şehirden kaçmak için bir otobüs biletine yetecek kadar.
? What would Jack do if he won?|Keep it a secret|Buy Mina a car|Give it to his uncle
? What happened to his uncle?|His relatives made him pay for things|He lost his ticket|He bought a bus
? How much money did the uncle have in the end?|Very little|None at all|More than before

d19|Turning It Down
Caller|I was wondering if you would be interested in joining our committee.|Kurulumuza katılmak ister misiniz diye merak ediyordum.
Nora|That's very kind of you. What would it involve?|Çok naziksiniz. Ne gerektirir?
Caller|We're due to meet every Tuesday evening, and members take turns making the coffee.|Her salı akşamı toplanacağız, üyeler de kahveyi sırayla yapıyor.
Nora|I'm afraid Tuesdays are difficult. I'm responsible for my father, and he depends on me.|Korkarım salılar zor. Babamdan ben sorumluyum ve bana ihtiyacı var.
Caller|I see. We could put it off until Wednesday.|Anlıyorum. Çarşambaya erteleyebiliriz.
Nora|To be honest, I can't put up with long meetings.|Dürüst olayım, uzun toplantılara katlanamam.
Caller|Neither can we. That's why we're looking for someone to end them.|Biz de öyle. O yüzden onları bitirecek birini arıyoruz.
? What reason does Nora give first?|She looks after her father|She works in the evenings|She dislikes coffee
? What does she then admit?|She hates long meetings|She has never heard of the committee|She is free on Wednesdays
? Why does the committee want her?|To stop meetings going on too long|To make better coffee|To meet more often

d20|The Old Theatre
Guide|On this stage stood some of the greatest actors of the century.|Yüzyılın en büyük oyuncularından bazıları bu sahneye çıktı.
Visitor|Is it still used?|Hâlâ kullanılıyor mu?
Guide|Rarely. Beautiful though it is, the roof lets in the rain.|Nadiren. Ne kadar güzel olsa da çatısı yağmuru geçiriyor.
Visitor|Surely it's worth repairing?|Onarmaya değer herhâlde?
Guide|It would be, if anyone knew who owned it. The papers seem to have been lost in a fire.|Değerdi, sahibinin kim olduğunu bilen olsa. Belgeler bir yangında kaybolmuş gibi görünüyor.
Visitor|I'd love to have seen it full.|Onu dolu görmüş olmayı çok isterdim.
Guide|Come on a windy night and, when asked nicely, the old seats still applaud.|Rüzgârlı bir gecede gelin; kibarca istenince eski koltuklar hâlâ alkışlar.
? Why is the theatre rarely used?|The roof is damaged|It is too small|No actors want to come
? Why hasn't it been repaired?|Nobody knows who owns it|It isn't beautiful enough|The visitors are against it
? What does the guide mean by the last sentence?|The seats make a noise in the wind|There are shows on windy nights|People still come every night

d21|Not Exactly a Success
Grace|So, how was his speech?|Eee, konuşması nasıldı?
Henry|Well, it wasn't exactly short.|Şey, pek kısa sayılmazdı.
Grace|Oh dear. Was anyone listening?|Eyvah. Dinleyen var mıydı?
Henry|I could barely stay awake, let alone take notes. Then it turned out that he had brought the wrong speech.|Not almayı bırak, zor uyanık kaldım. Sonra meğer yanlış konuşmayı getirmiş.
Grace|No! Whose was it?|Yok artık! Kiminkiymiş?
Henry|His daughter's. We had heard twenty minutes on the life of the penguin.|Kızınınki. Penguenin hayatı üzerine yirmi dakika dinlemiştik.
Grace|And nobody noticed?|Kimse fark etmedi mi?
Henry|If anything, people thought it was his best yet.|Aksine, insanlar bunun şimdiye kadarki en iyi konuşması olduğunu düşündü.
? What does Henry suggest about the speech at first?|It was too long|It was too quiet|It was too short
? What had gone wrong?|He read his daughter's text|He lost his notes|He came on the wrong day
? How did the audience react?|They liked it more than usual|They left early|They complained about the mistake
`.trim().split('\n\n').map(block => {
  const [head, ...lines] = block.split('\n'), [id, title] = head.split('|'), paras = [], asks = [];
  for (const line of lines) {
    if (line.startsWith('? ')) { const [q, ...opts] = line.slice(2).split('|'); asks.push({ q, opts }); }
    else { const [who, en, tr] = line.split('|'); paras.push([{ who, en, tr }]); }
  }
  return { id, title, paras, asks };
});

// Ders sonundaki kısa sahneler: iki replik dinlenir, "ne oldu?" sorusuna iki şıktan biri seçilir.
// Satır: ders|1. replik|Türkçesi|2. replik|Türkçesi|doğru şık|yanlış şık
var SCENES = {};
`
a1|Hi! Are you a teacher?|Merhaba! Öğretmen misin?|No, I'm a student.|Hayır, öğrenciyim.|Öğrenciymiş|Öğretmenmiş
a2|Who is she?|O kim?|She is my doctor. She is very good.|O benim doktorum. Çok iyidir.|Kadın onun doktoru|Kadın onun hastası
a3|Are you from Germany?|Almanyalı mısın?|No, but my mother is.|Hayır ama annem öyle.|Annesi Almanyalı|Kendisi Almanyalı
a4|Are these your books?|Bunlar senin kitapların mı?|No. That is my book, on the chair.|Hayır. Benim kitabım şu, sandalyenin üstündeki.|Onun kitabı sandalyenin üstünde|Yakındaki kitaplar onun
a5|Is this your brother's car?|Bu, erkek kardeşinin arabası mı?|No, it's my father's car.|Hayır, babamın arabası.|Araba babasının|Araba kardeşinin
a6|Do you walk to work?|İşe yürüyerek mi gidiyorsun?|I walk on Mondays. On other days I take the bus.|Pazartesileri yürürüm. Öteki günler otobüse binerim.|Çoğu gün otobüse biniyor|Çoğu gün yürüyor
a7|What does your sister do?|Kız kardeşin ne iş yapar?|She works in a hospital, but she isn't a doctor.|Hastanede çalışır ama doktor değil.|Hastanede başka bir işi var|Hastanede doktor
a8|Do you like coffee?|Kahve sever misin?|I don't drink coffee. I love tea.|Kahve içmem. Çaya bayılırım.|Çay ikram etmek daha iyi|Kahve ikram etmek daha iyi
a9|The film starts at half past seven.|Film yedi buçukta başlıyor.|Then let's meet at seven.|O zaman yedide buluşalım.|Filmden önce buluşacaklar|Filmden sonra buluşacaklar
a10|Do you have any brothers or sisters?|Kardeşin var mı?|I have a brother, but I don't have a sister.|Bir erkek kardeşim var ama kız kardeşim yok.|Bir erkek kardeşi var|Bir kız kardeşi var
a11|Can you help me? I can't open this door.|Yardım edebilir misin? Bu kapıyı açamıyorum.|Yes, I can. Just a minute.|Evet, ederim. Bir dakika.|Yardım edecek|Yardım edemeyecek
a12|Is there any milk?|Süt var mı?|There isn't any milk, but there is some juice.|Süt yok ama biraz meyve suyu var.|Evde meyve suyu var|Evde süt var
a13|Where is my phone? It isn't on the table.|Telefonum nerede? Masanın üstünde değil.|Look under your bag.|Çantanın altına bak.|Telefon çantanın altında olabilir|Telefon masanın üstünde
a14|Are you watching TV?|Televizyon mu izliyorsun?|No, I'm cooking. The TV is on for the children.|Hayır, yemek yapıyorum. Televizyon çocuklar için açık.|Şu an yemek yapıyor|Şu an televizyon izliyor
a15|How much are these shoes?|Bu ayakkabılar ne kadar?|They are eighty dollars, but today they are only fifty.|Seksen dolar ama bugün yalnızca elli.|Ayakkabılar bugün elli dolar|Ayakkabılar bugün seksen dolar
a16|You weren't at school yesterday.|Dün okulda değildin.|I was at home. I was ill.|Evdeydim. Hastaydım.|Dün hasta olduğu için evdeydi|Dün okuldaydı
a17|Did you play football on Saturday?|Cumartesi futbol oynadın mı?|No, it rained, so I watched a film at home.|Hayır, yağmur yağdı, ben de evde film izledim.|Cumartesi evde film izledi|Cumartesi futbol oynadı
a18|How did you get here?|Buraya nasıl geldin?|I took a taxi because I lost my car keys.|Taksiye bindim çünkü arabamın anahtarlarını kaybettim.|Taksiyle geldi|Kendi arabasıyla geldi
a19|Did you call Anna?|Anna'yı aradın mı?|I didn't call her. I sent her a message.|Aramadım. Ona mesaj attım.|Anna'ya mesaj attı|Anna ile telefonda konuştu
a20|Are you going to cook tonight?|Bu akşam yemek yapacak mısın?|No, we are going to eat out.|Hayır, dışarıda yiyeceğiz.|Akşam dışarıda yiyecekler|Akşam evde yemek yapacak
a21|Do you know Tom and Sarah?|Tom ve Sarah'yı tanıyor musun?|I know her, but I don't know him.|Kadını tanıyorum ama adamı tanımıyorum.|Sarah'yı tanıyor|Tom'u tanıyor
a22|Would you like some cake?|Biraz kek ister misiniz?|No, thank you. I'd like a glass of water, please.|Hayır, teşekkürler. Bir bardak su rica edeyim.|Su istiyor|Kek istiyor
a23|The red bag is cheaper than the blue one.|Kırmızı çanta mavi olandan daha ucuz.|Yes, but the blue one is better.|Evet ama mavi olan daha iyi.|Mavi çantayı daha çok beğendi|Mavi çanta daha ucuz
a24|Do I have to wear a tie?|Kravat takmak zorunda mıyım?|You don't have to, but you can.|Zorunda değilsin ama takabilirsin.|Kravat takıp takmamak ona kalmış|Kravat takmak yasak
a25|Excuse me, where is the bank?|Affedersiniz, banka nerede?|Go straight and turn left. Don't cross the bridge.|Düz gidin ve sola dönün. Köprüyü geçmeyin.|Banka köprüden önce, solda|Banka köprünün öteki tarafında
a26|Why didn't you answer your phone?|Telefonunu neden açmadın?|Sorry, I was having a shower when you called.|Kusura bakma, sen aradığında duş alıyordum.|Telefon çaldığında duştaydı|Telefon çalınca duşa girdi
a27|Have you ever eaten sushi?|Hiç suşi yedin mi?|I've never tried it, but I want to.|Hiç denemedim ama istiyorum.|Şimdiye kadar hiç suşi yememiş|Daha önce suşi yemiş
a28|This bag is so heavy.|Bu çanta çok ağır.|Give it to me. I'll carry it.|Bana ver. Ben taşırım.|Yardım etmeyi teklif ediyor|Çantanın kendisinin olduğunu söylüyor
a29|I have a terrible headache.|Başım çok kötü ağrıyor.|You shouldn't look at your phone. You should get some sleep.|Telefonuna bakmamalısın. Biraz uyumalısın.|Uyumasını öneriyor|Telefonla birini aramasını öneriyor
a30|Is this the best hotel in town?|Burası şehrin en iyi oteli mi?|No, but it is the cheapest.|Hayır ama en ucuzu.|Ondan daha ucuz otel yok|Ondan daha iyi otel yok
a31|How long have you worked here?|Ne zamandır burada çalışıyorsun?|I've been here since May.|Mayıstan beri buradayım.|Hâlâ orada çalışıyor|Mayısta işten ayrıldı
a32|Do you play the guitar?|Gitar çalıyor musun?|I used to, but I sold it last year.|Eskiden çalardım ama geçen yıl sattım.|Artık çalmıyor|Geçen yıl çalmaya başladı
a33|Are we going to the beach tomorrow?|Yarın plaja gidiyor muyuz?|If it's sunny, we'll go.|Hava güneşli olursa gideriz.|Gitmeleri havaya bağlı|Hava nasıl olursa olsun gidecekler
a34|Do the shoes fit?|Ayakkabılar oldu mu?|No, they aren't big enough.|Hayır, yeterince büyük değiller.|Daha büyük numara gerekiyor|Daha küçük numara gerekiyor
a35|Do you want to go swimming?|Yüzmeye gitmek ister misin?|I enjoy swimming, but I need to study today.|Yüzmeyi severim ama bugün ders çalışmam gerek.|Bugün yüzmeye gitmeyecek|Yüzmeyi sevmiyor
a36|I bought a shirt and a jacket.|Bir gömlek ve bir ceket aldım.|Nice! Was the jacket expensive?|Güzel! Ceket pahalı mıydı?|Yeni alınan ceketi soruyor|Herhangi bir ceketi soruyor
a37|Why are you so late?|Neden bu kadar geç kaldın?|I missed the bus, so I had to walk.|Otobüsü kaçırdım, bu yüzden yürümek zorunda kaldım.|Otobüsü kaçırdığı için yürüdü|Yürümek istediği için otobüse binmedi
a38|Did anyone call me?|Beni arayan oldu mu?|No one called, but somebody left you a letter.|Arayan olmadı ama biri sana mektup bıraktı.|Ona bir mektup gelmiş|Onu biri aramış
a39|How was his driving?|Araba kullanması nasıldı?|He drove carefully, but very slowly.|Dikkatli sürdü ama çok yavaş.|Yavaş ama dikkatli sürmüş|Hızlı ve dikkatsiz sürmüş
a40|Who is Mark?|Mark kim?|He's the man who fixed our roof.|Çatımızı onaran adam.|Mark çatıyı onarmış|Mark'ın çatısı onarılmış
a41|Do you want some lunch?|Öğle yemeği ister misin?|No, thanks. I've just eaten.|Hayır, teşekkürler. Az önce yedim.|Karnı tok|Yemek yemek üzere
a42|This is a beautiful bridge.|Bu güzel bir köprü.|It was built by my grandfather's company.|Büyükbabamın şirketi tarafından yapıldı.|Köprüyü o şirket yapmış|Köprüyü o şirket satın almış
a43|Is that Kate over there?|Oradaki Kate mi?|It can't be Kate. She's in Italy this week.|Kate olamaz. Bu hafta İtalya'da.|O kişinin Kate olmadığından emin|O kişi belki Kate'tir diyor
a44|Are you going to buy that house?|O evi alacak mısın?|I would buy it if I had the money.|Param olsaydı alırdım.|Parası yok, almayacak|Parası var, alacak
a45|Is Paul coming to dinner?|Paul yemeğe geliyor mu?|He said he was busy.|Meşgul olduğunu söyledi.|Paul büyük olasılıkla gelmeyecek|Paul kesin gelecek
a46|Is it hard to get up at five?|Beşte kalkmak zor mu?|It was at first, but I'm used to it now.|İlk başta öyleydi ama şimdi alıştım.|Artık ona zor gelmiyor|Artık beşte kalkmıyor
a47|Did you see Lucy at the party?|Partide Lucy'yi gördün mü?|No, she had left before I arrived.|Hayır, ben varmadan önce gitmişti.|Lucy ondan önce ayrılmış|Lucy ondan sonra gelmiş
a48|Was the hotel good?|Otel iyi miydi?|We enjoyed it, although the room was tiny.|Oda minicik olsa da hoşumuza gitti.|Küçük odaya rağmen memnun kalmışlar|Oda küçük diye memnun kalmamışlar
a49|Did you finish the book?|Kitabı bitirdin mi?|It was so boring that I stopped after ten pages.|O kadar sıkıcıydı ki on sayfa sonra bıraktım.|Kitabı yarım bıraktı|Kitabı bir solukta okudu
a50|You've met my wife, haven't you?|Eşimle tanıştın, değil mi?|No, I haven't. Is she here?|Hayır, tanışmadım. Burada mı?|Eşiyle henüz tanışmamış|Eşiyle tanışmış
a51|Do you like living in the city?|Şehirde yaşamayı seviyor musun?|I wish it weren't so noisy.|Keşke bu kadar gürültülü olmasa.|Şehir ona fazla gürültülü geliyor|Şehir ona fazla sessiz geliyor
a52|Your kitchen looks great! Did you paint it yourself?|Mutfağın harika görünüyor! Kendin mi boyadın?|No, I had it painted.|Hayır, boyattım.|Mutfağı başkası boyadı|Mutfağı kendisi boyadı
a53|Shall we go out tonight?|Bu akşam dışarı çıkalım mı?|I'd rather stay in, if you don't mind.|Senin için sorun olmazsa evde kalmayı tercih ederim.|Evde kalmak istiyor|Dışarı çıkmak istiyor
a54|Why are you whispering?|Neden fısıldıyorsun?|So that we don't wake the baby.|Bebeği uyandırmayalım diye.|Bebek uyuyor|Bebek uyandı
a55|Why didn't you say you were in hospital?|Hastanede olduğunu neden söylemedin?|If I had told you, you would have worried.|Söyleseydim endişelenirdin.|Hastanede olduğunu ona söylememiş|Söylemiş ama o endişelenmemiş
a56|Tom isn't answering.|Tom cevap vermiyor.|He must have left his phone at home.|Telefonunu evde bırakmış olmalı.|Bu bir tahmin, telefonu görmedi|Telefonu evde kendi gördü
a57|Can we use the meeting room?|Toplantı odasını kullanabilir miyiz?|Not now. It's being cleaned.|Şimdi olmaz. Temizleniyor.|Temizlik sürüyor|Temizlik bitti
a58|Did you lock the door?|Kapıyı kilitledin mi?|I remember locking it.|Kilitlediğimi hatırlıyorum.|Kapıyı kilitlemiş|Kapıyı kilitlemeyi unutmuş
a59|Can I borrow your car?|Arabanı ödünç alabilir miyim?|You can, as long as you're back by six.|Altıya kadar dönmen şartıyla alabilirsin.|İzin veriyor ama bir şartı var|İzin vermiyor
a60|Why is that woman upset?|O kadın neden üzgün?|She's the one whose flight was cancelled.|Uçuşu iptal edilen kişi o.|Uçuşu iptal edilmiş|Uçuşu kendisi iptal etmiş
a61|Can I call you at nine?|Seni dokuzda arayabilir miyim?|I'll be driving then. Call me at ten.|O sırada araba kullanıyor olacağım. Onda ara.|Saat dokuzda yolda olacak|Saat onda yola çıkacak
a62|Is it true that the actor is ill?|Oyuncunun hasta olduğu doğru mu?|He is said to be in hospital, but nobody is sure.|Hastanede olduğu söyleniyor ama kimse emin değil.|Bu bir söylenti|Bu kesin bir haber
a63|Did Mike pay for the window?|Camın parasını Mike mı ödedi?|He refused to pay. He denied breaking it.|Ödemeyi reddetti. Kırdığını kabul etmedi.|Mike suçu kabul etmemiş|Mike suçu kabul etmiş
a64|You look exhausted.|Bitkin görünüyorsun.|If I had gone to bed early, I wouldn't be so tired now.|Erken yatsaydım şimdi bu kadar yorgun olmazdım.|Dün gece geç yatmış|Dün gece erken yatmış
a65|Did Anna break the vase?|Vazoyu Anna mı kırdı?|No, it was the cat that broke it.|Hayır, onu kıran kediydi.|Vazoyu kedi kırmış|Vazoyu Anna kırmış
a66|Do your parents speak English or French?|Annenle baban İngilizce ya da Fransızca konuşur mu?|They speak neither English nor French.|Ne İngilizce ne Fransızca konuşurlar.|İki dili de bilmiyorlar|Dillerden yalnızca birini biliyorlar
a67|When do you want the report?|Raporu ne zaman istersin?|The sooner, the better.|Ne kadar erken, o kadar iyi.|Raporu bir an önce istiyor|Rapor için acelesi yok
a68|Did you talk to the boss?|Patronla konuştun mu?|I was going to, but he left early.|Konuşacaktım ama erken çıktı.|Patronla konuşamamış|Patronla konuşmuş
a69|It's almost midnight.|Neredeyse gece yarısı.|It's time we went home.|Artık eve gitsek iyi olur.|Hâlâ evde değiller|Eve varmışlar
a70|How did you hurt your leg?|Bacağını nasıl incittin?|I fell while getting off the bus.|Otobüsten inerken düştüm.|Otobüsten inerken düşmüş|Otobüse yetişmeye çalışırken düşmüş
a71|Could you tell me where the station is?|İstasyonun nerede olduğunu söyler misiniz?|I'm afraid I have no idea where it is.|Korkarım nerede olduğunu hiç bilmiyorum.|İstasyonun yerini bilmiyor|İstasyona gitmekten korkuyor
a72|Is your new flat better?|Yeni dairen daha mı iyi?|It's bigger. On the other hand, it's far from work.|Daha büyük. Öte yandan işe uzak.|Hem iyi hem kötü yanı var|Her bakımdan daha iyi
a73|Can I take the car today?|Bugün arabayı alabilir miyim?|No, the brakes need checking.|Hayır, frenlerin kontrol edilmesi gerekiyor.|Frenlere henüz bakılmamış|Frenlere bakılmış, sorun yok
a74|How was the storm?|Fırtına nasıldı?|Never have I been so frightened.|Hiç bu kadar korkmamıştım.|Hayatının en büyük korkusunu yaşamış|Fırtınadan hiç korkmamış
a75|How is the new manager?|Yeni müdür nasıl?|He talks as if he owned the company.|Şirketin sahibiymiş gibi konuşuyor.|Şirketin sahibi değil|Şirketin sahibi
a76|Are children afraid of dogs?|Çocuklar köpeklerden korkar mı?|Some are, but they tend to get over it.|Bazıları korkar ama genelde atlatırlar.|Korku çoğunlukla geçiyor|Korku çoğunlukla büyüyor
a77|What did the doctor say?|Doktor ne dedi?|She insisted that he stay in bed.|Yataktan çıkmaması konusunda ısrar etti.|Hastanın yatması gerekiyor|Hasta zaten yatakta kalmak istiyor
a78|I made food for twenty people.|Yirmi kişilik yemek yaptım.|You needn't have made so much. Only five are coming.|O kadar çok yapmana gerek yoktu. Yalnızca beş kişi geliyor.|Gereğinden çok yemek yapılmış|Yemek herkese yetmeyecek
a79|How was the map I gave you?|Sana verdiğim harita nasıldı?|But for that map, I would still be lost.|O harita olmasaydı hâlâ kayıp olurdum.|Harita işe yaramış|Harita işe yaramamış
a80|Why is Dad angry?|Babam neden kızgın?|Your coming home at three upset him.|Eve üçte gelmen canını sıktı.|Eve geç gelinmesine kızmış|Evden erken çıkılmasına kızmış
a81|Which seat should I take?|Hangi koltuğa oturayım?|Sit wherever you like.|Nereye istersen otur.|İstediği yere oturabilir|Yerler önceden belli
a82|Will the shop be open?|Dükkân açık olur mu?|I don't think so. It's Sunday.|Sanmıyorum. Bugün pazar.|Dükkânın kapalı olacağını düşünüyor|Dükkânın açık olacağını düşünüyor
a83|Did sales go up?|Satışlar arttı mı?|No. As a result, two shops will be closed.|Hayır. Bu nedenle iki mağaza kapatılacak.|Satışlar artmadığı için mağazalar kapanıyor|Mağazalar kapandığı için satışlar artmadı
a84|Did you hear the talk?|Konuşmayı duydun mu?|I could hardly hear a word.|Neredeyse tek kelime duyamadım.|Konuşmanın çok azını duymuş|Konuşma ona çok ağır gelmiş
a85|How far is the village?|Köy ne kadar uzakta?|It's a ten-minute walk.|Yürüyerek on dakika.|Oraya yürüyerek gidilebilir|Oraya on saatte gidilir
a86|Did you want to join the choir?|Koroya katılmak istedin mi?|No, my mother made me do it.|Hayır, bunu bana annem yaptırdı.|Koroya kendi isteğiyle girmemiş|Annesi koroya girmesine izin vermemiş
a87|What would you like for your birthday?|Doğum günün için ne istersin?|All I want is a quiet weekend.|Tek istediğim sakin bir hafta sonu.|Yalnızca dinlenmek istiyor|Pahalı bir hediye istiyor
a88|Did many people come?|Çok kişi geldi mi?|Few came, but every one of them helped.|Az kişi geldi ama her biri yardım etti.|Gelenlerin hepsi yardım etmiş|Gelenlerin pek azı yardım etmiş
a89|What did you think of the play?|Oyunu nasıl buldun?|Frankly, I nearly fell asleep.|Açıkçası neredeyse uyuyakalıyordum.|Oyunu sıkıcı bulmuş|Oyunu sürükleyici bulmuş
a90|Suppose you lost your job.|Diyelim ki işini kaybettin.|I'd move back to my home town.|Memleketime geri taşınırdım.|İşini kaybetmiş değil, varsayıyorlar|İşini kaybetmiş, taşınıyor
a91|Are you coming to the picnic?|Pikniğe geliyor musun?|It depends on the weather.|Havaya bağlı.|Henüz kesin karar vermemiş|Kesinlikle gelmeyecek
a92|Did you take the job?|İşi kabul ettin mi?|I haven't made a decision yet.|Henüz karar vermedim.|Hâlâ düşünüyor|İşi kabul etmiş
a93|How is your new flatmate?|Yeni ev arkadaşın nasıl?|I can't put up with the noise any longer.|Gürültüye artık katlanamıyorum.|Ev arkadaşı çok gürültücü|Ev arkadaşı çok sessiz
a94|I was wondering if you could work on Sunday.|Pazar günü çalışabilir misin diye soracaktım.|I'd love to help, but I'm afraid I have plans.|Yardım etmeyi çok isterdim ama korkarım planlarım var.|Kibarca hayır diyor|Seve seve evet diyor
a95|What's in the news?|Haberlerde ne var?|The president is to visit Japan in May.|Cumhurbaşkanı mayısta Japonya'yı ziyaret edecek.|Ziyaret henüz olmadı|Ziyaret mayısta yapıldı
a96|What did you see when you opened the door?|Kapıyı açınca ne gördün?|On the step sat a tiny kitten.|Basamakta minicik bir yavru kedi oturuyordu.|Kapının önünde bir yavru kedi varmış|Kapının önü bomboşmuş
a97|Did she finish the race?|Yarışı bitirdi mi?|Injured as she was, she finished second.|Sakat olmasına rağmen ikinci bitirdi.|Sakat hâlde yarışı bitirmiş|Sakatlandığı için yarışı bırakmış
a98|Should I tell the guests?|Konuklara söyleyeyim mi?|Only if asked.|Yalnızca sorulursa.|Sormazlarsa söylemesin|Sormasalar da söylesin
a99|Shall I call him again?|Onu bir daha arayayım mı?|There's no point in calling. He's asleep.|Aramanın anlamı yok. Uyuyor.|Aramak boşuna olur|Hemen aramak gerek
a100|I hear you met the Queen.|Kraliçeyle tanıştığını duydum.|No, but I'd love to have met her.|Hayır ama tanışmış olmayı çok isterdim.|Kraliçeyle hiç tanışmamış|Kraliçeyle tanıştığına çok sevinmiş
a101|Do you see your cousins much?|Kuzenlerini sık görür müsün?|Once in a blue moon.|Kırk yılda bir.|Çok seyrek görüşüyorlar|Her ay görüşüyorlar
a102|He lost his keys, his wallet and his passport.|Anahtarlarını, cüzdanını ve pasaportunu kaybetti.|Not his best day, then.|Pek parlak bir gün geçirmemiş demek.|Çok kötü bir gün olduğunu söylüyor|İyi bir gün olduğunu söylüyor
a103|Can your son swim across the lake?|Oğlun gölü yüzerek geçebilir mi?|He can't swim a metre, let alone cross a lake.|Bırak gölü geçmeyi, bir metre bile yüzemez.|Oğlu yüzme bilmiyor|Oğlu gölü geçebilir
a104|You bought the painting for ten pounds?|Tabloyu on sterline mi aldın?|Yes. Little did I know it was worth a fortune.|Evet. Meğer bir servet değerindeymiş.|Alırken değerini bilmiyordu|Değerini bilerek aldı
a105|Is your new watch any good?|Yeni saatin iyi mi?|It looked cheap, so I took it back.|Ucuz duruyordu, ben de iade ettim.|Saatin görünüşünü beğenmemiş|Saatin fiyatını uygun bulmuş
`.trim().split('\n').forEach(line => {
  const [id, a, aTr, b, bTr, right, wrong] = line.split('|');
  SCENES[id] = { lines: [{ who: 'A', en: a, tr: aTr }, { who: 'B', en: b, tr: bTr }], right, wrong };
});

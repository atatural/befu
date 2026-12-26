// Okuma parçaları: her ünitenin bir metni vardır, o üniteye kadar öğretilen kalıplarla yazılır.
// Başlık: rN|başlık|metinden seçilen kelimeler (words.js içinde olmalı). rN, N. ünitenin metnidir, sırası değişmez.
// Cümle: İngilizcesi|Türkçesi. "-" tek başına yeni paragraf açar. "? " soru: soru|doğru|yanlış|yanlış
var READINGS = `
r1|Benim sınıfım|teacher, student, brother, new, friend
Hello! My name is Deniz.|Merhaba! Benim adım Deniz.
I am from Turkey and I am a student.|Türkiyeliyim ve öğrenciyim.
My school is big and new.|Okulum büyük ve yeni.
This is my friend Emma.|Bu, arkadaşım Emma.
She is not from Turkey. She is from Canada.|O Türkiyeli değil. O Kanadalı.
-
Our teacher is Mr Brown.|Öğretmenimiz Bay Brown.
He is tall and very funny.|Uzun boylu ve çok komik.
His wife is a teacher, too.|Onun eşi de öğretmen.
My brother Can is not a student. He is a doctor.|Erkek kardeşim Can öğrenci değil. O bir doktor.
We are a happy family!|Biz mutlu bir aileyiz!
? Emma nereli?|Kanadalı|Türkiyeli|Alman
? Bay Brown nasıl biri?|Uzun ve komik|Kısa ve komik|Yaşlı ve yorgun
? Can ne iş yapıyor?|Doktor|Öğretmen|Öğrenci

r2|Bir hemşirenin günü|nurse, night, sleep, breakfast, bus
Leyla is a nurse.|Leyla hemşire.
She works at a big hospital.|Büyük bir hastanede çalışır.
She does not work in the morning. She works at night.|Sabah çalışmaz. Gece çalışır.
She starts at ten o'clock and finishes at six.|Saat onda başlar, altıda bitirir.
-
After work she goes home by bus.|İşten sonra eve otobüsle gider.
Her husband gets up at seven, and they have breakfast together.|Eşi yedide kalkar ve birlikte kahvaltı ederler.
Then he goes to work and Leyla goes to bed.|Sonra eşi işe, Leyla yatağa gider.
She sleeps for seven hours.|Yedi saat uyur.
They have a cat. It sleeps all day, too!|Bir kedileri var. O da bütün gün uyur!
? Leyla ne zaman çalışır?|Gece|Sabah|Öğleden sonra
? İşten sonra eşiyle ne yapar?|Kahvaltı eder|Otobüse biner|Yemek pişirir
? Kedi bütün gün ne yapar?|Uyur|Oynar|Yemek yer

r3|Küçük kafe|street, table, window, coffee, cook
There is a small café in our street.|Sokağımızda küçük bir kafe var.
It is next to the bank.|Bankanın yanında.
There are only five tables in it, but it is always full.|İçinde yalnızca beş masa var ama hep dolu.
You can drink very good coffee there. It is two euros.|Orada çok güzel kahve içebilirsin. İki euro.
-
I am sitting near the window now.|Şu an pencerenin yanında oturuyorum.
It is raining, and there are no people in the street.|Yağmur yağıyor ve sokakta kimse yok.
A man is reading a book. His dog is sleeping under the table.|Bir adam kitap okuyor. Köpeği masanın altında uyuyor.
Maria is in the kitchen. She is making a cake.|Maria mutfakta. Kek yapıyor.
She can cook very well, but she can't sing!|Çok iyi yemek yapar ama şarkı söyleyemez!
? Kafe nerede?|Bankanın yanında|Okulun arkasında|Parkın içinde
? Köpek ne yapıyor?|Masanın altında uyuyor|Yağmurda oynuyor|Kek yiyor
? Maria neyi yapamıyor?|Şarkı söylemeyi|Yemek yapmayı|Kahve yapmayı

r4|Kayıp telefon|phone, number, find, sad, tomorrow
Last Sunday we went to the sea.|Geçen pazar denize gittik.
The weather was hot, and we swam all morning.|Hava sıcaktı ve bütün sabah yüzdük.
At lunch I did not have my phone. It was not in my bag!|Öğle yemeğinde telefonum yoktu. Çantamda değildi!
We looked for it for two hours, but we did not find it.|İki saat aradık ama bulamadık.
I was very sad.|Çok üzgündüm.
-
In the evening my mother called my number.|Akşam annem numaramı aradı.
A little girl answered.|Küçük bir kız cevap verdi.
"Hello," she said. "Your phone was under my chair."|"Merhaba," dedi. "Telefonun sandalyemin altındaydı."
We are going to visit her family tomorrow.|Yarın ailesini ziyaret edeceğiz.
I am going to take a big cake!|Büyük bir pasta götüreceğim!
? Telefon neredeydi?|Bir sandalyenin altında|Çantanın içinde|Denizde
? Numarayı kim aradı?|Annesi|Küçük kız|Babası
? Yarın ne yapacaklar?|Kızın ailesini ziyaret edecekler|Yeni telefon alacaklar|Yine denize gidecekler

r5|İstasyona nasıl giderim?|station, train, door, left, right
Dear Tom,|Sevgili Tom,
I am very happy that you are coming on Friday!|Cuma günü geleceğin için çok mutluyum!
You can come by bus or by train.|Otobüsle ya da trenle gelebilirsin.
The bus is cheaper than the train, but the train is faster.|Otobüs trenden daha ucuz ama tren daha hızlı.
You don't have to buy your ticket today. You can buy it at the station.|Biletini bugün almak zorunda değilsin. İstasyonda alabilirsin.
-
I have to work on Friday, so I can't meet you.|Cuma günü çalışmam gerek, bu yüzden seni karşılayamam.
Leave the station and turn left.|İstasyondan çık ve sola dön.
Go straight and turn right at the bank.|Düz git, bankadan sağa dön.
My house is next to the school. It has a red door.|Evim okulun yanında. Kapısı kırmızı.
My mother is at home, and she would like to meet you.|Annem evde ve seninle tanışmak istiyor.
Don't eat on the train. She is making a big dinner!|Trende yemek yeme. Büyük bir akşam yemeği hazırlıyor!
See you, Ali|Görüşürüz, Ali
? Tren için hangisi doğru?|Otobüsten daha hızlı|Otobüsten daha ucuz|Cuma günü yok
? Ali neden Tom'u karşılayamıyor?|Çalışması gerekiyor|Evi çok uzak|Hasta
? Tom trende neden yemek yememeli?|Evde akşam yemeği hazırlanıyor|Trende yemek yasak|Trende yemek pahalı

r6|Karlı bir gece|mountain, snow, hungry, midnight, holiday
Have you ever slept in a train station?|Hiç bir tren istasyonunda uyudun mu?
I have. It was the best night of my holiday!|Ben uyudum. Tatilimin en güzel gecesiydi!
Two years ago I was travelling in the mountains with my sister.|İki yıl önce kız kardeşimle dağlarda geziyordum.
We were waiting for the last train when it started to snow.|Kar yağmaya başladığında son treni bekliyorduk.
"The train won't come tonight," a man told us.|Bir adam bize "Tren bu gece gelmeyecek," dedi.
-
There were nine people in the station.|İstasyonda dokuz kişi vardı.
It was cold, and everyone was hungry.|Hava soğuktu ve herkes açtı.
"You shouldn't sit near the door," an old woman said. "I'll make some tea."|Yaşlı bir kadın "Kapının yanında oturmamalısınız," dedi. "Ben çay yaparım."
A student had a guitar, and we sang until midnight.|Bir öğrencinin gitarı vardı ve gece yarısına kadar şarkı söyledik.
In the morning the sun was shining and the train came.|Sabah güneş parlıyordu ve tren geldi.
Nobody wanted to say goodbye.|Kimse vedalaşmak istemedi.
? Tren neden gelmedi?|Kar yağdığı için|Bozulduğu için|Geç kaldıkları için
? Yaşlı kadın ne yaptı?|Çay yaptı|Gitar çaldı|Kapıyı kapattı
? Yazar o gece için ne düşünüyor?|Tatilinin en güzel gecesiydi|Çok korkutucuydu|Unutmak istiyor

r7|Televizyonsuz ev|village, garden, enough, enjoy, visit
Emma and Paul have lived in a small village for three years.|Emma ile Paul üç yıldır küçük bir köyde yaşıyor.
They used to live in London.|Eskiden Londra'da yaşarlardı.
Their flat was too small, and they never had enough time.|Daireleri fazla küçüktü ve hiç yeterince zamanları olmazdı.
Paul used to come home at nine every evening.|Paul her akşam eve dokuzda gelirdi.
-
Now he works from home, and Emma teaches at the village school.|Şimdi o evden çalışıyor, Emma da köy okulunda öğretmenlik yapıyor.
They don't have a television, but they have a big garden.|Televizyonları yok ama büyük bir bahçeleri var.
Emma enjoys growing tomatoes, and Paul has learned to make bread.|Emma domates yetiştirmeyi seviyor, Paul da ekmek yapmayı öğrendi.
"The winters are long," Emma says, "but we don't want to go back."|Emma "Kışlar uzun ama geri dönmek istemiyoruz," diyor.
"If you visit us in summer, you'll understand why!"|"Yazın bizi ziyaret edersen nedenini anlarsın!"
? Emma ve Paul köyde ne zamandır yaşıyor?|Üç yıldır|Dokuz yıldır|Geçen yazdan beri
? Londra'daki daireleri nasıldı?|Fazla küçük|Fazla pahalı|Fazla sessiz
? Paul ne öğrendi?|Ekmek yapmayı|Domates yetiştirmeyi|Öğretmenliği

r8|Kapıdaki kutu|box, nobody, letter, slowly, wall
Last Tuesday someone left a box in front of my door.|Geçen salı biri kapımın önüne bir kutu bıraktı.
It was a small box, and there was no name on it.|Küçük bir kutuydu ve üstünde isim yoktu.
I looked outside, but there was nobody in the street.|Dışarı baktım ama sokakta kimse yoktu.
I opened the box slowly and carefully.|Kutuyu yavaşça ve dikkatle açtım.
-
There was an old photo in it.|İçinde eski bir fotoğraf vardı.
The photo showed a boy who was standing in front of my house.|Fotoğrafta evimin önünde duran bir çocuk görünüyordu.
There was also a letter, so I sat down and read it.|Bir de mektup vardı, ben de oturup onu okudum.
"I am the man who lives in number twelve," it said.|"On iki numarada oturan adamım," yazıyordu.
"When I was a child, your house was my home."|"Ben çocukken senin evin benim yuvamdı."
"I found this photo yesterday, and I think it should be yours."|"Bu fotoğrafı dün buldum ve bence senin olmalı."
Now the photo is on my wall, and the man often comes for coffee.|Şimdi fotoğraf duvarımda ve adam sık sık kahveye geliyor.
? Kutunun içinde ne vardı?|Bir fotoğraf ve bir mektup|Bir anahtar ve para|Bir kitap ve bir fotoğraf
? Fotoğraftaki çocuk kim?|On iki numarada oturan adam|Yazarın kardeşi|Kutuyu getiren postacı
? Adam fotoğrafı neden verdi?|Evin şimdiki sahibinde kalsın diye|Satmak istediği için|Kim olduğunu öğrenmek için

r9|The Clock Tower|clock, tower, repair, part, local
The clock tower in our town was built in 1887.|Kasabamızdaki saat kulesi 1887'de yapıldı.
For many years it was used by everybody, because few people had a watch.|Uzun yıllar herkes onu kullandı, çünkü az kişinin saati vardı.
Ten years ago the clock stopped at twenty past four.|On yıl önce saat dördü yirmi geçe durdu.
The council said that it was too expensive to repair.|Belediye, tamirinin fazla pahalı olduğunu söyledi.
-
Now the tower has just been opened again.|Şimdi kule yeniden, daha yeni açıldı.
The clock was repaired by a group of students from the local school.|Saati, yerel okuldan bir grup öğrenci tamir etti.
They haven't told anyone how much it cost, but it can't be much.|Kaça mal olduğunu kimseye söylemediler ama çok olamaz.
Most of the parts were made from old bicycles!|Parçaların çoğu eski bisikletlerden yapıldı!
"If I had more time, I would build another one," said Ada, who is sixteen.|On altı yaşındaki Ada "Daha çok zamanım olsa bir tane daha yapardım," dedi.
? Why didn't the council repair the clock?|It cost too much|Nobody used it|It was too old to open
? What did the students use for the parts?|Old bicycles|Old watches|Parts from another tower
? What would Ada do if she had more time?|Build another clock|Visit the tower|Buy a bicycle

r10|A Quiet Neighbour|although, upstairs, complain, silence, strange
When I moved into my flat, the man upstairs had already lived there for thirty years.|Daireme taşındığımda üst kattaki adam otuz yıldır orada yaşıyordu.
Although we met on the stairs every day, he never spoke to me.|Her gün merdivende karşılaşsak da benimle hiç konuşmazdı.
He played the piano every night at eleven, and it was so loud that I couldn't sleep.|Her gece on birde piyano çalardı ve ses o kadar yüksekti ki uyuyamazdım.
-
I had planned to complain, but I never did.|Şikâyet etmeyi planlamıştım ama hiç yapmadım.
After a few months I got used to the music.|Birkaç ay sonra müziğe alıştım.
In fact, I started to go to bed at eleven because it helped me sleep.|Hatta uyumama yardımcı olduğu için on birde yatmaya başladım.
Then one night there was no music.|Sonra bir gece müzik yoktu.
It was such a strange silence that I went upstairs and knocked on his door.|Öyle tuhaf bir sessizlikti ki yukarı çıkıp kapısını çaldım.
He had fallen and couldn't get up.|Düşmüştü ve kalkamıyordu.
"You were waiting for the music, weren't you?" he said, and he smiled.|"Müziği bekliyordun, değil mi?" dedi ve gülümsedi.
? How did the writer feel about the music after a few months?|It helped with sleeping|It was still a problem|It was too quiet to hear
? Why did the writer go upstairs?|There was no music that night|To complain about the noise|The man asked for help
? What had happened to the man?|He had fallen|He had moved out|He had sold the piano

r11|The Shop That Sells Nothing|repair, customer, almost, lamp, radio
I wish there were a shop like this in every city.|Keşke her şehirde böyle bir dükkân olsa.
You can't buy anything there, but you can have almost anything repaired.|Orada hiçbir şey satın alamazsın ama neredeyse her şeyi tamir ettirebilirsin.
Marta opened it five years ago in order to stop people throwing things away.|Marta orayı beş yıl önce, insanlar eşyalarını atmasın diye açtı.
"Most people would rather fix a lamp than buy a new one," she says. "They just don't know how."|"Çoğu insan yeni lamba almaktansa eskisini tamir etmeyi tercih eder," diyor. "Yalnızca nasıl yapılacağını bilmiyorlar."
-
Customers don't pay with money.|Müşteriler parayla ödeme yapmaz.
Instead, they have to teach somebody else what they have learned.|Bunun yerine öğrendiklerini başka birine öğretmeleri gerekir.
Last year a man had his grandfather's radio repaired there.|Geçen yıl bir adam büyükbabasının radyosunu orada tamir ettirdi.
If he had thrown it away, he would never have heard the old tape inside it.|Onu atsaydı içindeki eski kaseti hiç duyamayacaktı.
His grandfather was singing on it.|Kasette büyükbabası şarkı söylüyordu.
? What can people do in Marta's shop?|Get things repaired|Buy old lamps|Sell things they don't need
? How do customers pay?|By teaching someone else|With a little money|By bringing something new
? Why was the man lucky?|He found a recording of his grandfather|He sold the radio for a lot of money|He learned to sing

r12|The Missing Painting|guard, museum, empty, notice, thief
On Monday morning, a guard whose job was to open the museum noticed an empty space on the wall.|Pazartesi sabahı, görevi müzeyi açmak olan bir bekçi duvarda boş bir yer fark etti.
A small painting, which had hung there for sixty years, was gone.|Altmış yıldır orada asılı duran küçük bir tablo yok olmuştu.
No window had been broken, so the police thought that the thief must have had a key.|Hiçbir cam kırılmamıştı, bu yüzden polis hırsızın anahtarı olmalı diye düşündü.
Everyone who worked there was being questioned when the phone rang.|Orada çalışan herkes sorguya çekilirken telefon çaldı.
-
It was the director, who was on holiday.|Arayan, tatilde olan müdürdü.
"I may have forgotten to tell you something," he said.|"Size bir şey söylemeyi unutmuş olabilirim," dedi.
The painting was being cleaned in another city, and it wouldn't be back until June.|Tablo başka bir şehirde temizleniyordu ve hazirana kadar dönmeyecekti.
He remembered writing a note, but he hadn't remembered to leave it on anyone's desk.|Bir not yazdığını hatırlıyordu ama onu birinin masasına bırakmayı unutmuştu.
"Unless you want to be woken by the police," the guard says now, "always leave the note."|Bekçi şimdi "Polisin sizi uyandırmasını istemiyorsanız notu mutlaka bırakın," diyor.
? Why did the police think the thief had a key?|Nothing had been broken|A key was missing|The guard told them so
? Where was the painting?|It was being cleaned somewhere else|It was in the director's house|It was behind another painting
? What did the director forget to do?|Leave the note|Write the note|Lock the museum

r13|A Letter to Myself|future, promise, regret, famous, worry
It was my teacher who suggested writing a letter to our future selves.|Gelecekteki kendimize mektup yazmayı öneren, öğretmenimizdi.
We were fourteen, and she promised to post the letters ten years later.|On dört yaşındaydık ve mektupları on yıl sonra postalayacağına söz verdi.
I had forgotten all about mine until it arrived last week.|Geçen hafta gelene kadar benimkini tamamen unutmuştum.
-
"By the time you read this, you will have become a famous footballer," it began.|"Sen bunu okuyana kadar ünlü bir futbolcu olmuş olacaksın," diye başlıyordu.
"You will be living in Spain, and you will have bought Mum a house."|"İspanya'da yaşıyor olacaksın ve anneme ev almış olacaksın."
I am a nurse, I live ten minutes from my old school, and Mum refuses to move.|Hemşireyim, eski okuluma on dakika uzakta oturuyorum ve annem taşınmayı reddediyor.
If I had practised every day, perhaps I would be a footballer now.|Her gün antrenman yapsaydım belki şimdi futbolcu olurdum.
But I don't regret it, because I do love my job.|Ama pişman değilim, çünkü işimi gerçekten seviyorum.
What surprised me most was the last line.|Beni en çok şaşırtan son satırdı.
"If none of this has happened, don't worry. I only wanted you to be happy."|"Bunların hiçbiri olmadıysa üzülme. Ben yalnızca mutlu olmanı istedim."
? Whose idea were the letters?|The teacher's|The writer's|The writer's mother's
? What is the writer's job now?|A nurse|A footballer|A teacher
? How does the writer feel about not being a footballer?|Happy with life as it is|Full of regret|Angry with the teacher

r14|The Last Bus|passenger, suddenly, sky, star, neither
I was going to walk home that night, but it was raining, so I took the last bus.|O gece eve yürüyecektim ama yağmur yağıyordu, ben de son otobüse bindim.
There were only two passengers: a woman in a red coat and me.|Yalnızca iki yolcu vardı: kırmızı paltolu bir kadın ve ben.
Neither of us said a word.|İkimiz de tek kelime etmedik.
The further we went, the emptier the streets became.|Biz ilerledikçe sokaklar daha da boşalıyordu.
-
Suddenly the driver stopped in the middle of nowhere.|Şoför birden ıssız bir yerde durdu.
"I wish people would look up from their phones," he said, turning off the lights.|Işıkları kapatırken "Keşke insanlar başlarını telefonlarından kaldırsa," dedi.
Not knowing what to do, I looked at the woman.|Ne yapacağımı bilemeden kadına baktım.
She was looking out of the window, smiling.|Gülümseyerek pencereden dışarı bakıyordu.
The rain had stopped, and the whole sky was full of stars.|Yağmur dinmişti ve bütün gökyüzü yıldızlarla doluydu.
"It's time we went," said the driver after a minute. "I'm supposed to be on time."|Şoför bir dakika sonra "Artık gitsek iyi olur," dedi. "Vaktinde varmam gerekiyor."
? Why did the writer take the bus?|Because of the rain|Because it was cheaper|Because the streets were empty
? Why did the driver stop?|To show them the stars|Because the bus had broken down|To let the woman get off
? What does the driver dislike?|People always looking at their phones|Driving in the rain|Working at night

r15|Do We Need Zoos?|whereas, animal, prison, instead of, look after
Few questions divide my students as quickly as this one: should zoos be closed?|Öğrencilerimi şu soru kadar çabuk bölen az şey var: Hayvanat bahçeleri kapatılmalı mı?
Half of them speak as if zoos were prisons, whereas the other half remember a happy day with their parents.|Yarısı hayvanat bahçeleri hapishaneymiş gibi konuşur, öteki yarısı ise anne babasıyla geçirdiği mutlu bir günü hatırlar.
-
On the one hand, some animals would have disappeared without zoos.|Bir yandan, bazı hayvanlar hayvanat bahçeleri olmasa yok olurdu.
On the other hand, never have we known so much about what animals need, and a cage is not on the list.|Öte yandan, hayvanların neye ihtiyaç duyduğunu hiç bu kadar iyi bilmemiştik ve listede kafes yok.
An elephant that walks fifty kilometres a day in the wild seems to suffer in a small garden.|Doğada günde elli kilometre yürüyen bir fil, küçük bir bahçede acı çekiyor gibi görünüyor.
-
I sometimes ask my students whether they have ever visited an animal hospital.|Bazen öğrencilerime hiç hayvan hastanesine gidip gitmediklerini sorarım.
Instead of showing healthy animals to visitors, such places look after sick ones and then let them go.|Böyle yerler, sağlıklı hayvanları ziyaretçilere göstermek yerine hastalara bakar, sonra onları salar.
Perhaps zoos don't need closing. Perhaps they need changing.|Belki hayvanat bahçelerinin kapatılması gerekmiyor. Belki değiştirilmesi gerekiyor.
? What do the students think about zoos?|They have different opinions|They all want to close them|They have no interest in them
? What is the point of the elephant example?|Some animals need much more space|Elephants are easy to look after|Zoos have saved elephants
? What does the writer suggest?|Zoos should become something different|All zoos should close at once|Zoos are fine as they are

r16|The Best Mistake|mistake, essential, discovery, laboratory, blame
We tend to think of great discoveries as the result of careful plans.|Büyük keşifleri genelde dikkatli planların sonucu diye düşünürüz.
The fact that so many of them began with a mistake is rarely mentioned at school.|Birçoğunun bir hatayla başladığı okulda pek anlatılmaz.
-
In 1928 Alexander Fleming returned from holiday to find that he had left some dishes uncovered in his laboratory.|1928'de Alexander Fleming tatilden dönünce laboratuvarında bazı kapları açık bıraktığını gördü.
Something had grown on one of them, and the bacteria around it had died.|Birinin üstünde bir şey üremiş, çevresindeki bakteriler ölmüştü.
He could have thrown it away, and nobody would have blamed him.|Onu atabilirdi ve kimse onu suçlamazdı.
Had he cleaned the dish before his holiday, the world might have waited years for penicillin.|Kabı tatilden önce temizleseydi dünya penisilini yıllarca bekleyebilirdi.
-
It would be wrong to say that he was simply lucky.|Yalnızca şanslıydı demek yanlış olur.
Other people had probably seen the same thing; what matters is that he asked why.|Başkaları da muhtemelen aynı şeyi görmüştü; önemli olan, onun nedenini sormasıydı.
It is essential that a scientist be curious, even about a dirty dish.|Bir bilim insanının, kirli bir kap için bile olsa, meraklı olması şarttır.
? What does the writer say about schools?|They seldom mention the role of mistakes|They teach too much science|They encourage pupils to make mistakes
? What did Fleming find after his holiday?|Something had killed the bacteria|Someone had cleaned the dishes|His laboratory had been closed
? Why does the writer think Fleming deserves credit?|He wanted to know the reason|He planned everything carefully|He was luckier than others

r17|The Four-Minute Mile|impossible, hardly, therefore, claim, improve
For decades, running a mile in under four minutes was thought to be impossible.|On yıllar boyunca bir mili dört dakikanın altında koşmak imkânsız sayıldı.
Whoever tried it failed, however hard they trained.|Kim denediyse, ne kadar çok çalışırsa çalışsın, başaramadı.
Then, on a windy day in May 1954, Roger Bannister, a twenty-five-year-old medical student, did it in three minutes fifty-nine.|Sonra Mayıs 1954'te rüzgârlı bir günde, yirmi beş yaşındaki tıp öğrencisi Roger Bannister bunu üç dakika elli dokuz saniyede başardı.
He could hardly stand when he crossed the line.|Çizgiyi geçtiğinde ayakta zor duruyordu.
-
What happened next is almost as interesting.|Ardından olanlar da neredeyse bunun kadar ilginç.
Hardly had the celebrations ended when another runner beat his time.|Kutlamalar daha yeni bitmişti ki başka bir koşucu onun süresini geçti.
Within a few years, several others had done so too.|Birkaç yıl içinde başka birçok kişi de aynısını yaptı.
-
Some people therefore claim that the real barrier was in the mind.|Bu nedenle bazıları asıl engelin zihinde olduğunu öne sürer.
Others are less sure, pointing out that tracks, shoes and training were improving anyway.|Başkaları ise pistlerin, ayakkabıların ve antrenmanın zaten geliştiğini söyleyerek bundan o kadar emin değil.
Was it belief or better shoes? A little of both, I suspect.|İnanç mıydı, daha iyi ayakkabılar mı? Bence ikisinden de biraz.
? What was special about Bannister's run?|Nobody had been known to do it before|He had never trained for it|It was the longest race of the year
? What happened soon after his success?|Another runner was even faster|The race was no longer held|Bannister lost his record because of the wind
? What does the writer believe?|Both the mind and better conditions helped|Only belief made the difference|Only the shoes made the difference

r18|The Man Who Said Yes|stranger, frankly, few, fortunately, adventure
Suppose you had to say yes to everything for a month. What would you do?|Diyelim ki bir ay boyunca her şeye evet demek zorundasın. Ne yapardın?
My friend Marcus got himself to try it, and, frankly, I thought he had lost his mind.|Arkadaşım Marcus kendini buna ikna etti ve açıkçası ben aklını kaçırdığını düşündüm.
All he wanted, he said, was to stop being afraid of new things.|Tek istediğinin yeni şeylerden korkmayı bırakmak olduğunu söyledi.
-
In the first week, his sister made him sing at a wedding.|İlk hafta kız kardeşi ona bir düğünde şarkı söyletti.
Surprisingly, a few people asked for more.|Şaşırtıcı biçimde birkaç kişi devamını istedi.
In the second, he let a stranger cut his hair, which he regretted.|İkinci hafta bir yabancının saçını kesmesine izin verdi ve buna pişman oldu.
By the third, few of his friends dared to ask him anything, because every question turned into an adventure.|Üçüncü haftaya gelindiğinde arkadaşlarının pek azı ona bir şey sormaya cesaret ediyordu, çünkü her soru bir maceraya dönüşüyordu.
-
"Did it change your life?" I asked him at the end of the month.|Ay sonunda ona "Hayatını değiştirdi mi?" diye sordum.
"No," he said. "What it changed was my idea of how dangerous life is."|"Hayır," dedi. "Değiştirdiği şey, hayatın ne kadar tehlikeli olduğuna dair fikrimdi."
Then he asked me to lend him some money, and, fortunately, I had made no promise to say yes.|Sonra benden borç para istedi ve neyse ki ben evet demeye söz vermemiştim.
? Why did Marcus start the experiment?|To be less afraid of new things|To win some money|To please his sister
? Why did his friends stop asking him things?|His answers led to too much adventure|He always refused|He had cut their hair
? What did Marcus learn?|Life is less dangerous than he had thought|Strangers can't be trusted|He should sing for a living

r19|No, Thank You|apologise, refuse, excuse, colleague, respect
I was brought up to believe that refusing an invitation was a kind of crime.|Bir daveti geri çevirmenin bir tür suç olduğuna inanarak büyütüldüm.
As a result, I spent my twenties at parties I hated, apologising for leaving early.|Sonuç olarak yirmili yaşlarımı nefret ettiğim partilerde, erken çıktığım için özür dileyerek geçirdim.
I was forever making excuses, and I could never keep up with my own lies.|Durmadan bahane uyduruyordum ve kendi yalanlarıma bir türlü yetişemiyordum.
-
It was a colleague who put an end to it.|Buna son veren bir iş arkadaşımdı.
I had asked her whether she would mind helping me on a Sunday.|Ona pazar günü bana yardım edip edemeyeceğini sormuştum.
"I'm afraid I'd rather not," she said. "I look forward to my Sundays."|"Korkarım istemem," dedi. "Pazarlarımı iple çekiyorum."
There was no excuse, no sick aunt, no broken car.|Ne bahane vardı ne hasta bir teyze ne de bozuk bir araba.
I waited to be offended and, to my surprise, felt nothing but respect.|Alınmayı bekledim ama şaşırtıcı biçimde saygıdan başka bir şey hissetmedim.
-
A new book on the subject is due to be published in the autumn, and I was asked to write a few words for the cover.|Sonbaharda bu konuda yeni bir kitap yayımlanacak ve kapağı için birkaç söz yazmam istendi.
I thought about it for a moment and said that I would rather not.|Bir an düşündüm ve istemediğimi söyledim.
? What was the writer's problem in the past?|Not being able to say no honestly|Not being invited anywhere|Having too much work on Sundays
? Why did the writer respect the colleague?|She refused without inventing an excuse|She agreed to help in the end|She apologised many times
? What is amusing about the ending?|The writer has learned to say no|The book was never written|The writer forgot about the book

r20|The House on the Hill|abandoned, curious, gate, architect, curtain
At the end of our road stood a house that no one admitted to owning.|Yolumuzun sonunda kimsenin sahibi olduğunu kabul etmediği bir ev duruyordu.
Empty though it was, it never seemed abandoned.|Boş olmasına rağmen hiç terk edilmiş gibi görünmezdi.
The curtains, when seen from the bus, appeared to have been moved since the day before.|Otobüsten bakıldığında perdeler bir gün öncesine göre yer değiştirmiş gibi dururdu.
As children, we thought it no use asking our parents, who would change the subject if pressed.|Çocukken anne babamıza sormanın faydası olmadığını düşünürdük; üstelersek konuyu değiştirirlerdi.
-
Curious as we were, none of us ever went further than the gate.|Ne kadar meraklı olsak da hiçbirimiz kapıdan öteye geçmedik.
Years later, having become an architect, I was asked to report on whether the house was worth saving.|Yıllar sonra, mimar olduğumda, evin kurtarılmaya değer olup olmadığına dair rapor yazmam istendi.
On the kitchen table lay a list, written in my mother's hand: Monday, curtains; Thursday, post; Saturday, lights.|Mutfak masasında annemin el yazısıyla bir liste duruyordu: pazartesi perdeler, perşembe posta, cumartesi ışıklar.
-
The owner, it turned out, had gone into hospital and had asked her neighbours to make the place look lived in until she returned.|Meğer evin sahibi hastaneye yatmış ve dönene kadar evin içinde yaşanıyormuş gibi görünmesini komşularından rica etmiş.
She never did return. They had simply not been able to stop.|Hiç dönmedi. Onlar da bir türlü bırakamamıştı.
I would like to have asked my mother about it.|Bunu anneme sormuş olmayı isterdim.
? Why did the curtains seem to move?|The neighbours were looking after the house|The owner was hiding inside|The children imagined it
? How did the writer finally learn the truth?|By finding a list in the kitchen|By asking the parents|By talking to the owner
? What does the last sentence suggest?|It is too late to ask her|The mother refused to answer|The writer has forgotten the question

r21|A Modest Expert|reputation, subtle, judge, refuse, uncle
My uncle was not exactly ignorant of wine.|Amcam şaraptan pek de anlamaz sayılmazdı.
He owned eleven books on the subject, and once in a blue moon he even opened a bottle.|Bu konuda on bir kitabı vardı ve kırk yılda bir şişe açtığı bile olurdu.
At dinner he would hold his glass to the light, close his eyes and say nothing at all, which was generally taken for wisdom.|Yemekte kadehini ışığa tutar, gözlerini kapar ve hiçbir şey söylemezdi; bu da genelde bilgelik sanılırdı.
-
So great was his reputation that a local restaurant invited him to judge a competition.|Ünü o kadar büyüktü ki yerel bir restoran onu bir yarışmada jüri olmaya çağırdı.
He could hardly refuse, let alone explain.|Reddetmesi zordu, açıklaması ise hiç mümkün değildi.
He tasted six wines, paused, and pointed to the fourth. "Unforgettable," he said.|Altı şarap tattı, durdu ve dördüncüyü gösterdi. "Unutulmaz," dedi.
Little did he know that the fourth glass had been filled with grape juice, for the driver.|Dördüncü bardağa, şoför için, üzüm suyu konduğundan haberi yoktu.
-
Nobody laughed. If anything, his reputation grew.|Kimse gülmedi. Aksine ünü daha da büyüdü.
The owner decided that it must have been a joke, and a rather subtle one at that.|Restoranın sahibi bunun bir şaka, hem de epey ince bir şaka olduğuna karar verdi.
My uncle, asked about it for years afterwards, would simply close his eyes and say nothing at all.|Sonraki yıllarda kendisine bu sorulduğunda amcam yalnızca gözlerini kapar ve hiçbir şey söylemezdi.
? How much did the uncle really know about wine?|Less than people believed|More than any other judge|Nothing had ever interested him more
? What was in the fourth glass?|Fruit juice|The most expensive wine|Water
? Why did his reputation survive?|People took his mistake for a clever joke|He admitted his mistake at once|Nobody found out what was in the glass
`.trim().split('\n\n').map(block => {
  const [head, ...lines] = block.split('\n'), [id, title, words] = head.split('|'), paras = [[]], asks = [];
  for (const line of lines) {
    if (line === '-') paras.push([]);
    else if (line.startsWith('? ')) { const [q, ...opts] = line.slice(2).split('|'); asks.push({ q, opts }); }
    else { const [en, tr] = line.split('|'); paras[paras.length - 1].push({ en, tr }); }
  }
  return { id, title, words: words.split(', '), paras, asks };
});

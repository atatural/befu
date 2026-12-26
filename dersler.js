// A1 dersleri (a1-a25), A2 dersleri (a26-a40), B1 dersleri (a41-a55), B2 dersleri (a56-a75) C1 dersleri (a76-a95) ve C2 dersleri (a96-a105). Her satır bir harfle başlar:
// D konuşan|İngilizce|Türkçe      K kural      X örnek|Türkçe      T yanlış|doğru|neden
// W kelimeler (words.js'te olmalı)   N harf|açıklama (soruların son sütunu bu harfi gösterir)
// Sorular: t soru|doğru|yanlış|yanlış|N (tanı)   g boşluklu cümle|cevap|Türkçe|N (yaz)
//   b Türkçe|cümle|fazladan kelime|N (sırala)   c Türkçe|cümle|N (çevir)   l cümle|yanlış|yanlış|N (dinle seç)   e cümle|Türkçe|N (dinle yaz)
// Birden fazla doğru " / " ile ayrılır. *yıldız* İngilizce örneği gösterir.
// Soruların kimliği dersteki sırasıdır: yeni soru yalnızca dersin sonuna eklenir.
var UNITS = [
  { id: 'u1', level: 'A1', title: 'Ben ve çevrem', lessons: ['a1', 'a2', 'a3', 'a4', 'a5'] },
  { id: 'u2', level: 'A1', title: 'Günlük hayat', lessons: ['a6', 'a7', 'a8', 'a9', 'a10'] },
  { id: 'u3', level: 'A1', title: 'Evde ve dışarıda', lessons: ['a11', 'a12', 'a13', 'a14', 'a15'] },
  { id: 'u4', level: 'A1', title: 'Dün ve yarın', lessons: ['a16', 'a17', 'a18', 'a19', 'a20'] },
  { id: 'u5', level: 'A1', title: 'İnsanlarla ve yolda', lessons: ['a21', 'a22', 'a23', 'a24', 'a25'] },
  { id: 'u6', level: 'A2', title: 'Deneyimler ve öğütler', lessons: ['a26', 'a27', 'a28', 'a29', 'a30'] },
  { id: 'u7', level: 'A2', title: 'Eskiden, şimdi, belki', lessons: ['a31', 'a32', 'a33', 'a34', 'a35'] },
  { id: 'u8', level: 'A2', title: 'Cümleleri zenginleştir', lessons: ['a36', 'a37', 'a38', 'a39', 'a40'] },
  { id: 'u9', level: 'B1', title: 'Haberler ve hayaller', lessons: ['a41', 'a42', 'a43', 'a44', 'a45'] },
  { id: 'u10', level: 'B1', title: 'Hikâyeni anlat', lessons: ['a46', 'a47', 'a48', 'a49', 'a50'] },
  { id: 'u11', level: 'B1', title: 'Keşke ve belki', lessons: ['a51', 'a52', 'a53', 'a54', 'a55'] },
  { id: 'u12', level: 'B2', title: 'Ne olmuş olabilir?', lessons: ['a56', 'a57', 'a58', 'a59', 'a60'] },
  { id: 'u13', level: 'B2', title: 'Sözün gücü', lessons: ['a61', 'a62', 'a63', 'a64', 'a65'] },
  { id: 'u14', level: 'B2', title: 'Akıcı konuş', lessons: ['a66', 'a67', 'a68', 'a69', 'a70'] },
  { id: 'u15', level: 'B2', title: 'Düşünceni savun', lessons: ['a71', 'a72', 'a73', 'a74', 'a75'] },
  { id: 'u16', level: 'C1', title: 'İnce ayar', lessons: ['a76', 'a77', 'a78', 'a79', 'a80'] },
  { id: 'u17', level: 'C1', title: 'Ustaca anlat', lessons: ['a81', 'a82', 'a83', 'a84', 'a85'] },
  { id: 'u18', level: 'C1', title: 'Duyguyu kat', lessons: ['a86', 'a87', 'a88', 'a89', 'a90'] },
  { id: 'u19', level: 'C1', title: 'Kelimenin eşi', lessons: ['a91', 'a92', 'a93', 'a94', 'a95'] },
  { id: 'u20', level: 'C2', title: 'Zarif cümleler', lessons: ['a96', 'a97', 'a98', 'a99', 'a100'] },
  { id: 'u21', level: 'C2', title: 'Ana dili gibi', lessons: ['a101', 'a102', 'a103', 'a104', 'a105'] }
];
var LESSONS = Object.entries({
'a1|Merhaba, ben…|Kendini tanıtmak': `
D Tom|Hello! I am Tom.|Merhaba! Ben Tom.
D Elif|Hi, Tom! I'm Elif.|Selam Tom! Ben Elif.
D Tom|Nice to meet you, Elif.|Tanıştığımıza memnun oldum Elif.
D Elif|Nice to meet you too. I'm a student.|Ben de memnun oldum. Ben öğrenciyim.
D Tom|I am a teacher.|Ben öğretmenim.
D Elif|You are a good teacher!|Siz iyi bir öğretmensiniz!
K Türkçede "-im" ve "-sin" kelimeye yapışır. İngilizcede bu iş için ayrı bir kelime gerekir: *I am*, *you are*.
K *You* hem "sen" hem "siz" demektir.
K Konuşurken kısalır: *I'm*, *you're*.
X I am tired.|Yorgunum.
X You are happy.|Mutlusun.
X I'm a doctor.|Ben doktorum.
T I tired.|I am tired.|Türkçedeki "-um" ekinin karşılığı "am". Yazmazsan cümle eksik kalır.
W student, teacher, doctor, friend, happy, tired, hungry, good
N b|"Yorgunum"daki "-um" eki İngilizcede *am* olur. Atlanmaz.
N y|*I* her zaman *am* ile, *you* her zaman *are* ile kullanılır.
N k|*I'm* = I am, *you're* = you are.
N m|Meslek söylerken başına *a* gelir: a doctor, a student.
N n|Bu bir kalıp, olduğu gibi söylenir: *Nice to meet you*.
t I ___ tired.|am|are|is|y
t You ___ a student.|are|am|is|y
t Ben doktorum.|I am a doctor.|I a doctor.|I are a doctor.|b
t Sen mutlusun.|You are happy.|You happy.|You am happy.|b
t ___ am hungry.|I|You|Hello|y
t ___ a good friend.|You're|You|You am|k
t Yorgunum.|I'm tired.|I tired.|Am tired.|b
g I ___ a teacher.|am|Ben öğretmenim.|y
g You ___ hungry.|are|Sen açsın.|y
g ___ are a good student.|You|Sen iyi bir öğrencisin.|y
b Ben öğrenciyim.|I am a student.|are|y
b Sen iyi bir arkadaşsın.|You are a good friend.|am|y
b Tanıştığımıza memnun oldum.|Nice to meet you.|are|n
b Sen doktorsun.|You are a doctor.|am|y
c Açım.|I am hungry.|b
c Sen yorgunsun.|You are tired.|b
l I'm happy.|You're happy.|I'm hungry.|k
l You're a teacher.|I'm a teacher.|You're a student.|k
l I'm tired.|You're tired.|I'm Tom.|k
e I am a student.|Ben öğrenciyim.|m`,

'a2|O kim?|Başkasından söz etmek': `
D Anna|This is my friend, Ali.|Bu arkadaşım Ali.
D Tom|Is he a teacher?|O öğretmen mi?
D Anna|No, he is not a teacher. He is a nurse.|Hayır, öğretmen değil. O hemşire.
D Tom|And Elif?|Peki ya Elif?
D Anna|She is a student. She is very young.|O öğrenci. Çok genç.
D Tom|The house is big!|Ev büyükmüş!
D Anna|Yes, but it is cold.|Evet ama soğuk.
K Türkçede herkes "o". İngilizcede üçe ayrılır: erkek için *he*, kadın için *she*, eşya ve hayvan için *it*.
K Üçü de *is* alır: *he is*, *she is*, *it is*.
K "Değil" demek için *not* eklenir: *he is not*, *I am not*, *you are not*.
K Kısaları: *he's*, *she's*, *it's*, *isn't*, *aren't*.
X She is a nurse.|O (kadın) hemşire.
X He isn't tired.|O (erkek) yorgun değil.
X It is a small car.|O küçük bir araba.
T She teacher.|She is a teacher.|Araya "is" girer. Türkçede görünmediği için en çok unutulan kelime budur.
W nurse, young, old, big, small, cold, hot, car, house
N c|Kadın için *she*, erkek için *he*, eşya için *it*.
N i|*He, she, it* her zaman *is* alır ve *is* atlanmaz.
N d|*Not*, am / is / are kelimesinden sonra gelir: she is not.
N k|*isn't* = is not, *aren't* = are not. *I'm not* başka türlü kısalmaz.
t Elif ___ a student.|is|are|am|i
t Ali yorgun. ___ is tired.|He|She|It|c
t Anna hemşire. ___ is a nurse.|She|He|It|c
t Araba eski. ___ is old.|It|He|She|c
t O hemşire. (Ali)|He is a nurse.|He a nurse.|She is a nurse.|i
t Elif yaşlı değil.|Elif is not old.|Elif not is old.|Elif not old.|d
t I ___ hungry.|'m not|not|isn't|k
g The house ___ big.|is|Ev büyük.|i
g Tom is ___ a student.|not|Tom öğrenci değil.|d
g It ___ hot.|is / 's|O sıcak.|i
b O çok genç. (Anna)|She is very young.|he|c
b O öğretmen değil. (Tom)|He is not a teacher.|she|d
b Araba küçük değil.|The car is not small.|are|d
b Aç değilim.|I am not hungry.|is|d
c O mutlu. (Elif)|She is happy.|c
c O doktor. (Ali)|He is a doctor.|c
l She's a doctor.|He's a doctor.|She's a teacher.|c
l He isn't tired.|He's tired.|She isn't tired.|k
l It's cold.|It isn't cold.|It's old.|k
e She is a nurse.|O (kadın) hemşire.|c`,

'a3|Nerelisin?|Soru sormak, ülkeler': `
D Emma|Hi! What is your name?|Selam! Adın ne?
D Ali|My name is Ali. Are you English?|Adım Ali. Sen İngiliz misin?
D Emma|No, I'm not. I'm German. Where are you from?|Hayır, değilim. Almanım. Sen nerelisin?
D Ali|I'm from Turkey.|Türkiye'denim.
D Emma|Who are they?|Onlar kim?
D Ali|They are Elif and Anna. We are friends.|Onlar Elif ve Anna. Biz arkadaşız.
D Emma|Are they students?|Onlar öğrenci mi?
D Ali|Yes, they are.|Evet, öyleler.
K Soruda *am / is / are* başa geçer: *You are* → *Are you?* Türkçedeki "mi" için ayrı kelime yoktur.
K Soru kelimesi en başa gelir: *what* (ne), *where* (nerede), *who* (kim).
K *We* (biz) ve *they* (onlar) da *are* alır.
X Are you Turkish?|Türk müsün?
X Where is she from?|O nereli?
X We are from Canada.|Biz Kanadalıyız.
T You are from where?|Where are you from?|Türkçedeki sırayla değil: önce soru kelimesi, sonra "are", sonra kişi.
W Turkish, German, English, Turkey, Germany, Canada, name, city
N s|Soruda *am / is / are* kişinin önüne geçer: Is he…?
N q|Önce soru kelimesi, sonra *am / is / are*, sonra kişi.
N w|*What* ne, *where* nerede, *who* kim.
N a|*We, you, they* her zaman *are* alır.
N r|Kısa cevapta kısaltma yapılmaz: Yes, I am. Hayırda olur: No, I'm not.
t Türk müsün?|Are you Turkish?|You are Turkish?|You Turkish?|s
t ___ are you from?|Where|Who|What|w
t ___ is your name?|What|Where|Who|w
t They ___ from Germany.|are|is|am|a
t O (Ali) öğretmen mi?|Is he a teacher?|He is a teacher?|Are he a teacher?|s
t Are you a student? Yes, I ___.|am|are|is|r
t O (Emma) nereli?|Where is she from?|Where she is from?|She where from?|q
g We ___ friends.|are|Biz arkadaşız.|a
g ___ is she? She is Anna.|Who|O kim? O Anna.|w
g ___ they from Canada?|Are|Onlar Kanadalı mı?|s
b Nerelisin?|Where are you from?|is|q
b Onlar kim?|Who are they?|is|q
b Biz öğrenciyiz.|We are students.|is|a
b O (Elif) Alman mı?|Is she German?|are|s
c Aç mısın?|Are you hungry?|s
c Biz Türkiye'deniz.|We are from Turkey.|a
l Where are you from?|Who are you?|Where is he from?|w
l Is he German?|He is German.|Is she German?|s
l They are Turkish.|Are they Turkish?|We are Turkish.|a
e Who is she?|O (kadın) kim?|w`,

'a4|Bu ne?|Eşyalar, tek ve çok': `
D Can|What is this?|Bu ne?
D Emma|It's a key.|O bir anahtar.
D Can|And what is that?|Peki şu ne?
D Emma|That is an umbrella.|Şu bir şemsiye.
D Can|Is this your bag?|Bu senin çantan mı?
D Emma|Yes, it is. Two books, one phone and an apple.|Evet. İki kitap, bir telefon ve bir elma.
D Can|Three apples!|Üç elma!
K Yakındaki için *this* (bu), uzaktaki için *that* (şu, o).
K Tek bir şey söylerken başına *a* gelir. Kelime sesli harf sesiyle başlıyorsa *an* olur: *an apple*.
K Birden fazlaysa sona *-s* gelir ve başındaki *a* gider: *a book* → *books*.
K Türkçede "iki kitap" deriz, İngilizcede sayıdan sonra da çoğul gerekir: *two books*.
X This is a phone.|Bu bir telefon.
X That is an egg.|Şu bir yumurta.
X They are keys.|Onlar anahtar.
T two book|two books|Sayı çokluğu zaten söylese de İngilizcede "-s" atılmaz.
W book, phone, key, bag, apple, egg, umbrella, table, chair
N t|Yakındaki *this*, uzaktaki *that*.
N a|Sesli harf sesiyle başlayan tek şeyin önüne *an*, ötekilere *a* gelir.
N p|Birden fazlaysa kelime *-s* alır, sayı olsa bile.
N o|Çoğul kelimenin önüne *a / an* gelmez.
t This is ___ umbrella.|an|a|two|a
t This is ___ key.|a|an|two|a
t İki kitap|two books|two book|a two books|p
t Şu bir masa. (uzakta)|That is a table.|This is a table.|That is table.|t
t Onlar sandalye.|They are chairs.|They are a chairs.|They are chair.|o
t It is ___ egg.|an|a|three|a
t Bu bir telefon. (elinde)|This is a phone.|This is phone.|That is a phone.|t
g That is ___ apple.|an|Şu bir elma.|a
g What is ___? It's a bag.|this / that|Bu ne? O bir çanta.|t
g It is ___ book.|a|O bir kitap.|a
b Üç anahtar|three keys|key|p
b Bu bir yumurta. (yakında)|This is an egg.|a|a
b Onlar kitap değil.|They are not books.|book|p
b Şu ne? (uzakta)|What is that?|are|t
c Bu bir araba. (yakında)|This is a car.|a
c İki elma|two apples / 2 apples|p
l two phones|a phone|three phones|p
l That is a chair.|This is a chair.|That is a table.|t
l They are books.|It is a book.|They are bags.|p
e This is an apple.|Bu bir elma.|a`,

'a5|Ailem|Kimin olduğunu söylemek': `
D Mary|Is this your family?|Bu senin ailen mi?
D Ali|Yes. This is my mother. Her name is Zeynep.|Evet. Bu annem. Adı Zeynep.
D Mary|And who is he?|Peki o kim?
D Ali|He is my brother. His name is Mert.|O benim kardeşim. Adı Mert.
D Mary|Is that Mert's car?|Şu Mert'in arabası mı?
D Ali|No, it is our father's car. Their house is very big!|Hayır, babamızın arabası. Onların evi çok büyük!
K Türkçede "annem" tek kelime. İngilizcede sahibi başa ayrı yazılır: *my mother*.
K *I* → *my*, *you* → *your*, *he* → *his*, *she* → *her*, *we* → *our*, *they* → *their*.
K *His* ya da *her*, sahibine göre seçilir: Ali'nin annesi *his mother*, Elif'in babası *her father*.
K İsimle söylerken *'s* gelir: *Ali's car* (Ali'nin arabası).
X My sister is a doctor.|Kız kardeşim doktor.
X Her brother is young.|Onun (kadının) erkek kardeşi genç.
X This is Anna's phone.|Bu Anna'nın telefonu.
T Ali and her mother|Ali and his mother|Anne kadın ama sahibi Ali, yani erkek. Bu yüzden "his".
W mother, father, sister, brother, son, daughter, family, wife, husband
N h|Sahibi erkekse *his*, kadınsa *her*. Sahip olunan kişiye bakılmaz.
N m|Sahibi kelimenin önünde ayrı yazılır: my, your, his, her, our, their.
N s|İsimden sonra *'s* gelir: Ali's car. Sıra Türkçedeki gibi: önce sahibi.
N b|Bunlarda da *is / are* gerekir: My mother is…
t Annem|my mother|I mother|mother my|m
t Ali'nin kızı: ___ daughter|his|her|he|h
t Elif'in kocası: ___ husband|her|his|she|h
t Tom'un arabası|Tom's car|Tom car|car Tom's|s
t We are a family. This is ___ house.|our|their|we|m
t Babam öğretmen.|My father is a teacher.|My father a teacher.|I father is a teacher.|b
t They are happy. ___ son is a doctor.|Their|They|Our|m
g ___ name is Emma. (Emma söylüyor)|My|Benim adım Emma.|m
g This is Ali. ___ wife is a nurse.|His|Bu Ali. Karısı hemşire.|h
g This is Anna. ___ sister is a student.|Her|Bu Anna. Kız kardeşi öğrenci.|h
b Erkek kardeşim yaşlı değil, o genç.|My brother is not old, he is young.|she|b
b Bu Elif'in çantası.|This is Elif's bag.|her|s
b Senin kız kardeşin nerede?|Where is your sister?|you|m
b Onların evi küçük.|Their house is small.|they|m
c Adın ne?|What is your name?|m
c Kız kardeşim öğrenci.|My sister is a student.|b
l His son is young.|Her son is young.|His son is old.|h
l This is our car.|This is their car.|This is your car.|m
l Anna's mother is a doctor.|Anna is a doctor.|Anna's father is a doctor.|s
e Her name is Mary.|Onun adı Mary.|h`,

'a6|Her gün|Ne yaptığını anlatmak': `
D Tom|You are tired, Ali.|Yorgunsun Ali.
D Ali|Yes. I get up at six every day.|Evet. Her gün altıda kalkıyorum.
D Tom|And then?|Sonra?
D Ali|I eat breakfast and I go to work.|Kahvaltı ederim ve işe giderim.
D Tom|We get up late. We drink coffee and read.|Biz geç kalkarız. Kahve içer, kitap okuruz.
D Ali|You live well! My friends work every day.|İyi yaşıyorsunuz! Arkadaşlarım her gün çalışır.
K Her zaman ya da sık yaptığın şey için fiili olduğu gibi söylersin: *I work*, *you work*, *we work*, *they work*.
K Fiil varken *am / are* eklenmez. "Çalışırım" = *I work*.
K Sıra Türkçeden farklı: önce kişi, sonra fiil, sonra gerisi. "Ben kahve içerim" → *I drink coffee*.
K *Every day* (her gün) genelde sona gelir.
X I drink tea every day.|Her gün çay içerim.
X They live in Germany.|Almanya'da yaşıyorlar.
X We go to school.|Okula gideriz.
T I am go to work.|I go to work.|"Go" zaten fiil. "Am" yalnızca "yorgunum, öğrenciyim" gibi fiilsiz cümlelerde gelir.
W get up, eat, drink, go, work, live, read, sleep, breakfast, coffee, tea
N f|Fiil varsa *am / are* gelmez: I work.
N o|Sıra: kişi, fiil, gerisi. I drink tea.
N b|Fiil yoksa *am / are* gerekir: I am tired.
N g|"-e, -a gitmek" *go to* ile söylenir: go to school.
t Her gün çalışırım.|I work every day.|I am work every day.|I every day work.|f
t Çay içeriz.|We drink tea.|We tea drink.|We are drink tea.|o
t They ___ in Canada.|live|are live|are|f
t I ___ tired every day.|am|go|work|b
t Okula giderim.|I go to school.|I go school.|I am go to school.|g
t You ___ a book every day.|read|are|are read|f
t Arkadaşlarım kahve içer.|My friends drink coffee.|My friends coffee drink.|My friends are drink coffee.|o
g I ___ up at six.|get|Altıda kalkarım.|f
g We go ___ work every day.|to|Her gün işe gideriz.|g
g They ___ breakfast every day.|eat / have|Her gün kahvaltı ederler.|f
b Almanya'da yaşıyorum.|I live in Germany.|am|f
b Her gün kahve içerim.|I drink coffee every day. / Every day I drink coffee.|am|o
b Onlar okula gider.|They go to school.|are|f
b Geç kalkarız.|We get up late.|are|f
c Çay içerim.|I drink tea.|o
c Biz Türkiye'de yaşıyoruz.|We live in Turkey.|f
l We work every day.|They work every day.|We walk every day.|f
l I eat breakfast.|I eat bread.|You eat breakfast.|o
l They live in Turkey.|We live in Turkey.|They live in Germany.|f
e I go to work.|İşe giderim.|g`,

'a7|O ne yapar?|He, she, it ve -s': `
D Emma|Where is Mert?|Mert nerede?
D Elif|He is at work. He works in a hospital.|İşte. Bir hastanede çalışıyor.
D Emma|And your sister?|Peki kız kardeşin?
D Elif|She goes to school. She studies English.|O okula gidiyor. İngilizce çalışıyor.
D Emma|Your father is a teacher, yes?|Baban öğretmen, değil mi?
D Elif|Yes. He teaches German and he watches TV every evening!|Evet. Almanca öğretiyor ve her akşam televizyon izliyor!
K *He, she, it* ve tek bir kişi için fiile *-s* gelir: *I work* ama *she works*.
K *go, watch, teach* gibi fiiller *-es* alır: *goes, watches, teaches*.
K *study* gibi sessiz harf + y ile bitenler *-ies* olur: *studies*. *play* yalnızca *-s* alır: *plays*.
K *My brother* de "he" demektir, yani *-s* ister.
X Ali works in a bank.|Ali bankada çalışır.
X She lives in a big city.|O büyük bir şehirde yaşar.
X My mother reads every evening.|Annem her akşam okur.
T She work in a bank.|She works in a bank.|Çoğul -s ile karıştırma: burada -s "tek bir kişi yapıyor" demek.
W hospital, bank, office, school, study, watch, teach, evening
N s|*He, she, it* ya da tek kişi varsa fiil *-s* alır.
N e|*go, watch, teach* fiilleri *-es* alır: goes, watches, teaches.
N y|Sessiz harf + y ile biten fiil *-ies* olur: studies.
N n|*I, you, we, they* ile *-s* gelmez.
N f|Fiil varsa *is* gelmez: She works.
t She ___ in an office.|works|work|is work|s
t My friends ___ in a bank.|work|works|is work|n
t Kız kardeşim okula gider.|My sister goes to school.|My sister go to school.|My sister is go to school.|e
t Tom ___ English.|studies|studys|study|y
t Babam çay içer.|My father drinks tea.|My father drink tea.|My father is drinks tea.|s
t I ___ TV every evening.|watch|watches|am watch|n
t Ali ve Elif İzmir'de yaşar.|Ali and Elif live in Izmir.|Ali and Elif lives in Izmir.|Ali and Elif is live in Izmir.|n
g My brother ___ in a hospital. (work)|works|Erkek kardeşim hastanede çalışır.|s
g She ___ German. (teach)|teaches|Almanca öğretir.|e
g They ___ coffee. (drink)|drink|Kahve içerler.|n
b O (Ali) her akşam okur.|He reads every evening. / Every evening he reads.|read|s
b Annem bir okulda çalışır.|My mother works in a school.|is|f
b Anna büyük bir evde yaşar.|Anna lives in a big house.|live|s
b O (Elif) işe gider.|She goes to work.|go|e
c O (Tom) kahve içer.|He drinks coffee.|s
c O (Anna) bir bankada çalışır.|She works in a bank.|s
l He works in an office.|She works in an office.|He works in a hospital.|s
l She goes to school.|She goes to work.|They go to school.|e
l My brother studies English.|My brothers study English.|My brother is English.|y
e She lives in Turkey.|O (kadın) Türkiye'de yaşar.|s`,

'a8|Sever misin?|Sormak ve "yapmam" demek': `
D Anna|Do you like fish, Ali?|Balık sever misin Ali?
D Ali|No, I don't. But I like cheese.|Hayır, sevmem. Ama peynir severim.
D Anna|Does your brother eat meat?|Kardeşin et yer mi?
D Ali|Yes, he does. But he doesn't drink milk.|Evet, yer. Ama süt içmez.
D Anna|What do you want?|Ne istersin?
D Ali|I want coffee, please.|Kahve istiyorum, lütfen.
D Anna|I don't want coffee. I want tea.|Ben kahve istemiyorum. Çay istiyorum.
K "-mem, -mez" için *don't* kullanılır: *I don't like*. *He, she, it* ile *doesn't* olur.
K Soru *do* ile başlar: *Do you like…?* *He, she, it* ile *does*: *Does she like…?*
K *-s* yalnızca bir kez görünür. *Does / doesn't* gelince fiil yalın kalır: *She doesn't like*.
K Kısa cevap: *Yes, I do.* / *No, she doesn't.*
X I don't eat meat.|Et yemem.
X Does he speak English?|İngilizce konuşur mu?
X What do they want?|Ne istiyorlar?
T She doesn't likes tea.|She doesn't like tea.|"-s" zaten "does" içinde. İkinci kez yazılmaz.
W like, want, speak, fish, meat, milk, cheese, music
N d|*I, you, we, they* → *do / don't*. *He, she, it* → *does / doesn't*.
N s|*Does / doesn't* varsa fiil *-s* almaz.
N q|Fiilli soruda başa *do / does* gelir, *are / is* değil.
N k|Kısa cevapta fiil değil *do / does* tekrarlanır.
t Çay sever misin?|Do you like tea?|You like tea?|Are you like tea?|q
t She ___ meat.|doesn't eat|don't eat|doesn't eats|s
t Süt içmem.|I don't drink milk.|I not drink milk.|I am not drink milk.|d
t ___ your sister speak English?|Does|Do|Is|d
t Do they want coffee? No, they ___.|don't|aren't|doesn't|k
t O (Ali) balık sever mi?|Does he like fish?|Does he likes fish?|Is he like fish?|s
t What ___ you want?|do|are|does|q
g I ___ like cheese.|don't / do not|Peynir sevmem.|d
g ___ you speak German?|Do|Almanca konuşur musun?|q
g He doesn't ___ in a bank. (work)|work|Bankada çalışmaz.|s
b O (Elif) müzik sever mi?|Does she like music?|is|q
b Et yemeyiz.|We don't eat meat.|aren't|d
b Kardeşim kahve içmez.|My brother doesn't drink coffee.|drinks|s
b Nerede yaşıyorsun?|Where do you live?|are|q
c Balık sevmem.|I don't like fish.|d
c İngilizce konuşur musun?|Do you speak English?|q
l She doesn't like milk.|She likes milk.|He doesn't like milk.|d
l Do you want tea?|Do they want tea?|Do you want meat?|q
l We don't work every day.|We work every day.|They don't work every day.|d
e Do you like music?|Müzik sever misin?|q`,

'a9|Saat kaçta?|Zaman söylemek': `
D Tom|What time do you get up?|Saat kaçta kalkarsın?
D Mary|I usually get up at seven o'clock.|Genelde yedide kalkarım.
D Tom|Do you work on Monday?|Pazartesi çalışır mısın?
D Mary|Yes. I start at nine in the morning and finish at five.|Evet. Sabah dokuzda başlar, beşte bitiririm.
D Tom|And on Sunday?|Peki pazar?
D Mary|I never work on Sunday! I sometimes sleep in the afternoon.|Pazar asla çalışmam! Bazen öğleden sonra uyurum.
D Tom|I am always tired in winter.|Ben kışın hep yorgunum.
K Türkçede hepsi "-de" ya da ekssiz söylenir. İngilizcede üç ayrı kelime var:
K *at* saatle: *at seven*. *on* günle: *on Monday*. *in* daha uzun zamanla: *in the morning, in May, in winter*.
K "Geceleyin" bir istisnadır: *at night*.
K *always, usually, often, sometimes, never* fiilden önce gelir: *I never work*. *am / is / are* varsa ondan sonra: *I am always tired*.
X She starts at nine.|Dokuzda başlar.
X We usually eat at home.|Genelde evde yeriz.
X It is cold in winter.|Kışın hava soğuktur.
T in Monday|on Monday|Gün adlarıyla her zaman "on".
T I don't never work.|I never work.|"Never" zaten olumsuz. Yanına "don't" gelmez.
W Monday, Sunday, winter, afternoon, start, finish, always, usually, sometimes, never
N a|Saatle *at*: at nine. "Geceleyin" de *at night*.
N o|Gün adıyla *on*: on Sunday.
N i|Ay, mevsim ve "the morning / afternoon / evening" ile *in*.
N v|*Always, usually, never* fiilden önce, *am / is / are* kelimesinden sonra gelir.
N n|*Never* varken *don't* kullanılmaz.
N s|Saat sorarken *what time* başa gelir, sonra *do*, kişi ve fiil.
t I get up ___ seven.|at|on|in|a
t She doesn't work ___ Sunday.|on|in|at|o
t We drink tea ___ the evening.|in|at|on|i
t It is hot ___ May.|in|on|at|i
t Asla kahve içmem.|I never drink coffee.|I don't never drink coffee.|I drink never coffee.|n
t He ___ late.|is always|always is|does always|v
t Geceleyin çalışırlar.|They work at night.|They work in night.|They work on night.|a
g They start ___ nine o'clock.|at|Saat dokuzda başlarlar.|a
g I go to school ___ Monday.|on|Pazartesi okula giderim.|o
g She reads ___ the morning.|in|Sabahları okur.|i
b Genelde yedide bitiririm.|I usually finish at seven.|on|v
b Pazar günü asla çalışmaz. (Ali)|He never works on Sunday. / On Sunday he never works.|doesn't|n
b Saat kaçta kalkarsın?|What time do you get up?|are|s
b Kışın hep yorgunuz.|We are always tired in winter. / In winter we are always tired.|on|v
c Yedide kalkarım.|I get up at seven. / I get up at 7. / I get up at seven o'clock. / I get up at 7 o'clock.|a
c Pazartesi çalışırım.|I work on Monday. / I work on Mondays. / On Monday I work. / On Mondays I work.|o
l I finish at five.|I finish at nine.|I start at five.|a
l She never drinks milk.|She sometimes drinks milk.|She never drinks tea.|v
l We work in the afternoon.|We work in the morning.|We walk in the afternoon.|i
e He starts at nine.|O dokuzda başlar.|a`,

'a10|Sahip olduklarım|"Var" demek': `
D Emma|Do you have a pet, Can?|Evcil hayvanın var mı Can?
D Can|Yes, I have a dog. My sister has two cats.|Evet, bir köpeğim var. Kız kardeşimin iki kedisi var.
D Emma|Do you have a garden?|Bahçeniz var mı?
D Can|No, we don't have a garden, but we have a big park here.|Hayır, bahçemiz yok ama burada büyük bir park var.
D Emma|Does your brother have a dog?|Erkek kardeşinin köpeği var mı?
D Can|No, he doesn't have time!|Hayır, onun vakti yok!
K Türkçede "bir köpeğim var" deriz. İngilizcede "ben bir köpeğe sahibim" gibi kurulur: *I have a dog*.
K *He, she, it* ile *have* değişir: *she has*.
K "Yok" ve soru, öteki fiiller gibi: *I don't have*, *Do you have…?*, *She doesn't have*.
K İngiltere'de *I have got* ya da *I've got* da duyarsın, aynı anlama gelir.
X I have a sister.|Bir kız kardeşim var.
X He has a new bicycle.|Yeni bir bisikleti var.
X We don't have money.|Paramız yok.
T My dog is there.|I have a dog.|"Köpeğim var" cümlesinde kişi başa geçer, sonra "have" gelir.
W dog, cat, pet, garden, park, bicycle, money, time, new
N h|"Benim … var" → *I have*. Kişi başa gelir.
N s|*He, she, it* ile *has*.
N d|"Yok" → *don't have*. *He, she, it* ile *doesn't have*.
N q|Soru *do / does* ile, fiil *have* kalır: Does she have…?
N g|*I've got* = I have.
t Bir kedim var.|I have a cat.|I am a cat.|My cat is.|h
t My mother ___ a new car.|has|have|is|s
t Vaktimiz yok.|We don't have time.|We haven't time have.|We are not time.|d
t ___ you have a bicycle?|Do|Are|Does|q
t Tom doesn't ___ a garden.|have|has|is|d
t I've got a dog.|Köpeğim var.|Köpek aldım.|Ben köpeğim.|g
t Ali'nin iki kız kardeşi var.|Ali has two sisters.|Ali have two sisters.|Ali's two sisters is.|s
g She ___ a cat.|has / has got|Onun bir kedisi var.|s
g They ___ a big house.|have / have got|Büyük bir evleri var.|h
g Does he ___ a pet?|have|Evcil hayvanı var mı?|q
b Bir erkek kardeşim var.|I have a brother.|am|h
b Paran var mı?|Do you have money?|are|q
b Annemin yeni bir telefonu var.|My mother has a new phone.|have|s
b Köpeğimiz yok.|We don't have a dog.|aren't|d
c Bir arabam var.|I have a car. / I have got a car.|h
c Vaktim yok.|I don't have time. / I have no time. / I haven't got time. / I don't have any time.|d
l She has a dog.|He has a dog.|She has a cat.|s
l I don't have a car.|I have a car.|I don't have a cat.|d
l Do you have a bicycle?|Do they have a bicycle?|Do you have a garden?|q
e He has two cats.|Onun (erkek) iki kedisi var.|s`,

'a11|Yapabilirim|"-ebilmek" demek': `
D Elif|Can you swim, Tom?|Yüzebilir misin Tom?
D Tom|Yes, I can. I can swim very well.|Evet. Çok iyi yüzebilirim.
D Elif|Can your sister swim too?|Kız kardeşin de yüzebilir mi?
D Tom|No, she can't. But she can sing and dance.|Hayır, yüzemez. Ama şarkı söyleyip dans edebilir.
D Elif|I can't sing, but I can cook.|Ben şarkı söyleyemem ama yemek pişirebilirim.
D Tom|Good! Can you help me in the kitchen?|Güzel! Mutfakta bana yardım edebilir misin?
K Türkçede "-ebil" fiile yapışır. İngilizcede fiilin önüne ayrı bir kelime gelir: *I can swim* (yüzebilirim).
K *Can* herkesle aynı kalır, fiil de yalındır: *she can swim*. Burada *-s* ya da *to* olmaz.
K "-emem, -emez" için *can't* denir: *I can't sing*. Uzun hâli bitişik yazılır: *cannot*.
K Soruda *can* başa geçer: *Can you cook?* Kısa cevap: *Yes, I can.* / *No, I can't.*
X She can drive a car.|Araba kullanabilir.
X We can't dance.|Dans edemeyiz.
X Can you help me?|Bana yardım edebilir misin?
T She can swims.|She can swim.|"Can" varken fiil hep yalın kalır, kişi kim olursa olsun.
W swim, sing, dance, cook, drive, help, kitchen
N c|"-ebil" ekinin karşılığı *can*, fiilin önüne ayrı yazılır.
N v|*Can* herkesle aynıdır ve ardından yalın fiil gelir: she can swim.
N n|"-emem, -emez" → *can't*. Yanına *don't* gelmez.
N q|Soruda *can* başa geçer, *do* gerekmez. Kısa cevapta da *can* tekrarlanır.
t Yüzebilirim.|I can swim.|I swim can.|I am can swim.|c
t She can ___ English.|speak|speaks|to speak|v
t ___ your brother drive?|Can|Is|Are|q
t Şarkı söyleyemem.|I can't sing.|I don't can sing.|I not can sing.|n
t Can she cook? Yes, she ___.|can|does|is|q
t My father ___ drive a car.|can|cans|is can|v
t Can they dance? No, they ___.|can't|don't|aren't|q
t Dans edebilir misin?|Can you dance?|Do you can dance?|Are you can dance?|q
g I ___ swim.|can't / cannot|Yüzemem.|n
g She can ___ very well. (sing)|sing|Çok iyi şarkı söyleyebilir.|v
g ___ you help me?|Can / Could|Bana yardım edebilir misin?|q
b Annem çok iyi yemek pişirebilir.|My mother can cook very well.|cooks|v
b Araba kullanamam.|I can't drive a car.|don't|n
b Almanca konuşabilir misin?|Can you speak German?|do|q
b Erkek kardeşim yüzemez.|My brother can't swim.|doesn't|n
c Dans edebilirim.|I can dance.|c
c O (Elif) yüzemez.|She can't swim.|n
l I can swim.|I can't swim.|I can sing.|n
l Can you drive?|Can you dance?|Can she drive?|q
l She can't cook.|She can cook.|He can't cook.|n
e He can speak German.|O (erkek) Almanca konuşabilir.|v`,

'a12|Evde ne var?|Bir yerde "var" ve "yok"': `
D Anna|Is your new house big?|Yeni evin büyük mü?
D Can|Yes. There are three rooms and a big kitchen.|Evet. Üç oda ve büyük bir mutfak var.
D Anna|Is there a garden?|Bahçe var mı?
D Can|No, there isn't. But there is a park near the house.|Hayır, yok. Ama evin yakınında bir park var.
D Anna|Are there any shops there?|Orada dükkân var mı?
D Can|Yes, there are two shops and a bank.|Evet, iki dükkân ve bir banka var.
K Türkçede "var" iki işe yarar. Birinin bir şeyi varsa *have*: *I have a car*. Bir yerde bir şey varsa *there is*: *There is a car in the garden*.
K Tek şey için *there is* (kısası *there's*), birden fazlası için *there are*.
K "Yok" demek için *there isn't* ve *there aren't*. Soruda *is / are* başa geçer: *Is there a bank?*
K Çoğulda "yok" derken ve sorarken araya *any* girer: *There aren't any chairs. Are there any shops?*
X There is a bed in the room.|Odada bir yatak var.
X There are two bathrooms.|İki banyo var.
X There isn't a window here.|Burada pencere yok.
T In the room has a bed.|There is a bed in the room.|Oda bir şeye sahip değil, odada bir şey var. O yüzden "has" değil "there is".
W room, bed, bathroom, window, door, picture, shop
N h|Birinin bir şeyi varsa *have*, bir yerde bir şey varsa *there is / there are*.
N t|Tek şey için *there is*, birden fazlası için *there are*.
N n|"Yok" → *there isn't*, çoğulda *there aren't*. *Do / does* kullanılmaz.
N q|Soruda *is / are* başa geçer: Is there…? Kısa cevap: Yes, there is.
N a|Çoğulda "yok" derken ve sorarken *any* gelir: There aren't any shops.
t Odada bir yatak var.|There is a bed in the room.|The room is a bed.|In the room has a bed.|h
t There ___ two windows in the kitchen.|are|is|have|t
t There ___ a park near my house.|is|are|has|t
t Bahçede köpek yok.|There isn't a dog in the garden.|There doesn't a dog in the garden.|There not is a dog in the garden.|n
t ___ there a bank here?|Is|Are|Does|q
t There aren't ___ chairs.|any|a|an|a
t Is there a bathroom? Yes, ___.|there is|it has|there has|q
t Bir arabam var.|I have a car.|There is a car.|I am a car.|h
g There ___ three beds in the room.|are|Odada üç yatak var.|t
g ___ there a shop here?|Is|Burada dükkân var mı?|q
g There aren't ___ pictures in the room.|any|Odada hiç resim yok.|a
b Mutfakta bir masa var.|There is a table in the kitchen. / In the kitchen there is a table.|has|h
b Evde iki banyo var.|There are two bathrooms in the house. / In the house there are two bathrooms.|is|t
b Burada hastane var mı?|Is there a hospital here?|has|q
b Banyoda pencere yok.|There isn't a window in the bathroom. / In the bathroom there isn't a window.|doesn't|n
c Bahçede bir kedi var.|There is a cat in the garden. / In the garden there is a cat.|h
c Burada bir park var.|There is a park here. / Here there is a park.|h
l There is a chair in the room.|There are chairs in the room.|There is a chair in the garden.|t
l There isn't a shop here.|There is a shop here.|There isn't a school here.|n
l Are there two beds?|Are there two bags?|There are two beds.|q
e There are two cats in the garden.|Bahçede iki kedi var.|t`,

'a13|Anahtarım nerede?|Yer söylemek': `
D Ali|Where are my keys?|Anahtarlarım nerede?
D Mary|Are they on the table?|Masanın üstünde mi?
D Ali|No, they aren't.|Hayır, değil.
D Mary|Look, they are under the chair!|Bak, sandalyenin altında!
D Ali|Thank you! And where is my bag?|Teşekkürler! Peki çantam nerede?
D Mary|It is in the car, next to your umbrella.|Arabada, şemsiyenin yanında.
K Türkçede yer sona yazılır: "masanın üstünde". İngilizcede yer söyleyen kelime öne geçer: *on the table*.
K *in* içinde, *on* üstünde, *under* altında.
K *behind* arkasında, *near* yakınında. İki de çok kelimeli var: *next to* yanında, *in front of* önünde.
K Bazı yerler *at* ile kalıplaşmıştır: *at home* (evde), *at work* (işte), *at school* (okulda).
X The dog is under the bed.|Köpek yatağın altında.
X The bank is next to the school.|Banka okulun yanında.
X My father is at work.|Babam işte.
T The cat is the table under.|The cat is under the table.|"Under" kelimesi "the table"dan önce gelir, Türkçedeki sıranın tersi.
W under, behind, next to, in front of, near, box
N o|Yer söyleyen kelime eşyadan önce gelir: *under the table*.
N i|*in* içinde, *on* üstünde, *under* altında, *behind* arkasında.
N n|*next to* (yanında) ve *in front of* (önünde) eksiksiz söylenir.
N h|Kalıp: *at home, at work, at school*.
N s|Yer sorarken önce *where*, sonra *is / are*, sonra kişi ya da eşya.
t Çanta masanın üstünde.|The bag is on the table.|The bag is under the table.|The bag is in the table.|i
t Kedi sandalyenin altında.|The cat is under the chair.|The cat is the chair under.|The cat under is the chair.|o
t Süt mutfakta. The milk is ___ the kitchen.|in|on|under|i
t Banka parkın yanında. The bank is ___ the park.|next to|next|behind|n
t Okulun önünde bekleriz. We wait ___ the school.|in front of|in front|front of|n
t Annem evde.|My mother is at home.|My mother is on home.|My mother is to home.|h
t Köpek kapının arkasında. The dog is ___ the door.|behind|under|on|i
t Telefonum nerede?|Where is my phone?|Where my phone is?|My phone is where?|s
g The key is ___ the box.|in / inside|Anahtar kutunun içinde.|i
g Your bag is ___ the bed.|under|Çantan yatağın altında.|i
g The shop is next ___ the bank.|to|Dükkân bankanın yanında.|n
b Kitap masanın üstünde.|The book is on the table.|in|i
b Araba evin önünde.|The car is in front of the house.|behind|n
b Köpek nerede?|Where is the dog?|does|s
b Kız kardeşim okulda.|My sister is at school.|on|h
c Kedi kutunun içinde.|The cat is in the box. / The cat is inside the box.|i
c Evdeyim.|I am at home. / I am home.|h
l The phone is on the book.|The phone is under the book.|The phone is on the bed.|i
l The park is behind the school.|The park is next to the school.|The bank is behind the school.|i
l Where is your umbrella?|Where is your brother?|Where is her umbrella?|s
e The bag is under the table.|Çanta masanın altında.|i`,

'a14|Şu an ne yapıyorsun?|Şu anda olanı anlatmak': `
D Tom|Hi, Emma! What are you doing?|Selam Emma! Ne yapıyorsun?
D Emma|I'm cooking. And you?|Yemek pişiriyorum. Ya sen?
D Tom|I'm watching TV. Is your brother at home?|Televizyon izliyorum. Erkek kardeşin evde mi?
D Emma|Yes, but he is sleeping now.|Evet ama şu an uyuyor.
D Tom|He sleeps every afternoon!|Her öğleden sonra uyuyor!
D Emma|Yes! And it's raining, so we aren't going to the park.|Evet! Hem yağmur yağıyor, o yüzden parka gitmiyoruz.
K Şu an olan şey için iki parça gerekir: *am / is / are* ve fiilin *-ing* hâli. "Okuyorum" → *I am reading*.
K Türkçede "her gün çay içiyorum" da denir. İngilizcede ikisi ayrılır: her gün *I drink tea*, şu an *I am drinking tea*.
K *Not* ve soru, *am / is / are* ile yapılır: *He isn't sleeping. Are you working?*
K Yazarken sondaki *-e* düşer: *write → writing*. Bazı kısa fiillerde son harf ikilenir: *run → running, sit → sitting*.
K *like, want* gibi fiiller şu an için de *-ing* almaz: "Çay istiyorum" → *I want tea*.
X She is working now.|Şu an çalışıyor.
X They aren't listening.|Dinlemiyorlar.
X What are you reading?|Ne okuyorsun?
T I reading now.|I am reading now.|"-ing" tek başına yetmez, önünde "am / is / are" olmalı.
W now, wait, listen, write, run, sit, play, rain, for
N b|Şu an olan şey: *am / is / are* + *-ing*. İkisi birden gerekir.
N h|Her zaman yapılan şeyde *-ing* olmaz: She drinks coffee every day.
N n|"-miyor" → *am not / isn't / aren't* + *-ing*. *Don't* kullanılmaz.
N q|Soruda *am / is / are* kişinin önüne geçer: What are you doing?
N y|Sondaki *-e* düşer: writing. Bazı kısa fiillerde son harf ikilenir: running, sitting.
N w|*Like* ve *want* genelde *-ing* almaz: I want tea.
t I ___ a book now.|am reading|reading|am read|b
t They ___ in the garden now.|are playing|is playing|playing|b
t O (Ali) şu an uyuyor.|He is sleeping now.|He sleeping now.|He is sleep now.|b
t She ___ coffee every day.|drinks|is drinking|drinking|h
t Look! It ___.|is raining|raining|is rain|b
t We ___ working now.|aren't|don't|not|n
t What ___ you doing?|are|do|is|q
t Çay istiyorum.|I want tea.|I am want tea.|I wanting tea.|w
g She is ___ her name. (write)|writing|Adını yazıyor.|y
g My brother is ___ in the park. (run)|running|Erkek kardeşim parkta koşuyor.|y
g ___ he sleeping?|Is|Uyuyor mu?|q
b Müzik dinliyorum.|I am listening to music.|listen|b
b Annem mutfakta yemek pişiriyor.|My mother is cooking in the kitchen.|cooks|b
b Şu an çalışmıyorum.|I am not working now. / Now I am not working.|don't|n
b Ne yapıyorsun?|What are you doing?|do|q
c Kitap okuyorum. (şu an)|I am reading a book. / I am reading a book now. / I am reading a book right now. / I am reading. / I am reading now.|b
c Bekliyoruz. (şu an)|We are waiting. / We are waiting now. / We are waiting right now.|b
l He is eating.|He is reading.|She is eating.|b
l We are walking in the park.|We are working in the park.|They are walking in the park.|b
l They aren't playing.|They are playing.|We aren't playing.|n
e I am waiting for you.|Seni bekliyorum.|b`,

'a15|Alışverişte|Fiyat ve miktar sormak': `
D Mary|Hello. Do you have any tomatoes?|Merhaba. Domates var mı?
D Ali|Yes. How many do you want?|Evet. Kaç tane istiyorsunuz?
D Mary|Five, please. How much are they?|Beş tane lütfen. Ne kadar?
D Ali|They are two euros. Do you want some cheese?|İki euro. Biraz peynir ister misiniz?
D Mary|Yes, please. How much is it?|Evet, lütfen. Ne kadar?
D Ali|It is six euros. We have some good bread too.|Altı euro. Güzel ekmeğimiz de var.
D Mary|No, thank you. I don't want any bread.|Hayır, teşekkürler. Ekmek istemiyorum.
K Fiyat sorarken tek şey için *How much is it?*, birden fazlası için *How much are they?*
K Sayabildiğin şeyde "kaç" → *how many eggs*. Sayamadığın şeyde "ne kadar" → *how much water*.
K Süt, su, ekmek, peynir, pirinç, para İngilizcede sayılmaz. Başına *a*, sonuna *-s* gelmez: *some bread*.
K "Biraz, birkaç" → *some*. Olumsuzda ve çoğu soruda *any*: *I don't have any milk. Do you have any eggs?*
K İkram ederken soruda da *some* denir: *Do you want some tea?*
X How much is this shirt?|Bu gömlek ne kadar?
X We need some eggs.|Birkaç yumurtaya ihtiyacımız var.
X There isn't any sugar.|Hiç şeker yok.
T How much eggs?|How many eggs?|Yumurta sayılır, sayılan şeylerde "many" kullanılır.
W tomato, rice, sugar, shirt, shoe, euro, need, cheap, expensive, these
N p|Fiyat: tek şey için *how much is*, birden fazlası için *how much are*.
N m|Sayılan şeyle *how many*, sayılmayanla *how much*.
N s|"Biraz, birkaç" → *some*. Süt, ekmek, su gibi şeyler *a* ve *-s* almaz.
N a|Olumsuzda ve çoğu soruda *any* gelir.
t How much ___ this bag?|is|are|do|p
t How much ___ these apples?|are|is|do|p
t How ___ eggs do you want?|many|much|some|m
t How ___ milk do you want?|much|many|any|m
t I have ___ bread.|some|any|a|s
t We don't have ___ sugar.|any|a|many|a
t Biraz su istiyorum.|I want some water.|I want some waters.|I want any water.|s
t Do you have ___ tomatoes?|any|much|a|a
g How ___ is this shirt?|much|Bu gömlek ne kadar?|p
g How ___ apples do you want?|many|Kaç elma istiyorsun?|m
g I don't have ___ money.|any|Hiç param yok.|a
b Bu ayakkabılar ne kadar?|How much are these shoes?|is|p
b Biraz peynir istiyorum.|I want some cheese.|any|s
b Hiç elmamız yok.|We don't have any apples.|some|a
b Kaç yumurta istiyorsun?|How many eggs do you want?|much|m
c Bu ne kadar?|How much is this? / How much is it? / How much does this cost? / How much does it cost?|p
c Biraz pirinç istiyorum.|I want some rice. / I want a little rice. / I would like some rice.|s
l How much is this bag?|How much is this book?|How much are these bags?|p
l We have some milk.|We have some meat.|We don't have any milk.|s
l How many tomatoes do you want?|How many apples do you want?|How much tea do you want?|m
e I want some sugar.|Biraz şeker istiyorum.|s`,

'a16|Dün neredeydin?|Geçmişte "idi" demek': `
D Tom|Hi, Elif! Where were you yesterday?|Selam Elif! Dün neredeydin?
D Elif|I was at home. I was sick.|Evdeydim. Hastaydım.
D Tom|Oh no! Are you OK now?|Eyvah! Şimdi iyi misin?
D Elif|Yes, thank you. How was the party?|Evet, teşekkürler. Parti nasıldı?
D Tom|It was great, but Ali and Anna weren't there.|Harikaydı ama Ali ile Anna yoktu.
D Elif|They were at work.|İşteydiler.
K "Yorgunum" *I am tired*, "yorgundum" *I was tired*. Geçmişte *am* ve *is* yerine *was*, *are* yerine *were* gelir.
K *I, he, she, it* → *was*. *You, we, they* → *were*.
K "Değildi" için *wasn't* ve *weren't* denir.
K Soruda *was / were* başa geçer: *Were you at home?* Soru kelimesi ondan da önce gelir: *Where were you?*
X The film was good.|Film iyiydi.
X We weren't busy.|Meşgul değildik.
X Was she at school?|Okulda mıydı?
T I were tired.|I was tired.|"I" ile her zaman "was" gelir. "Were" ise "you, we, they" içindir.
W yesterday, party, film, great, sick, busy, weather, children
N w|*I, he, she, it* ve tek bir şey için *was*.
N r|*You, we, they* ve birden fazlası için *were*.
N n|"Değildi" → *wasn't / weren't*. *Didn't* burada kullanılmaz.
N q|Soruda *was / were* kişinin önüne geçer. Kısa cevapta da onlar tekrarlanır.
t I ___ at home yesterday.|was|were|am|w
t We ___ tired last night.|were|was|are|r
t Dün hava soğuktu.|It was cold yesterday.|It is cold yesterday.|It were cold yesterday.|w
t They ___ at school yesterday. They were at home.|weren't|wasn't|aren't|n
t ___ you at the party?|Were|Was|Did|q
t O (Elif) meşgul değildi.|She wasn't busy.|She weren't busy.|She didn't busy.|n
t Dün neredeydin?|Where were you yesterday?|Where you were yesterday?|Where are you yesterday?|q
t Was the film good? Yes, it ___.|was|were|did|q
g The film ___ very good.|was|Film çok iyiydi.|w
g My brothers ___ at work yesterday.|were|Erkek kardeşlerim dün işteydi.|r
g ___ he at school yesterday?|Was|Dün okulda mıydı?|q
b Dün çok yorgundum.|I was very tired yesterday. / Yesterday I was very tired.|am|w
b Çocuklar parktaydı.|The children were in the park.|was|r
b Parti güzel değildi.|The party wasn't good.|didn't|n
b Film nasıldı?|How was the film?|were|q
c Hastaydım.|I was sick. / I was ill.|w
c Evde değildik.|We weren't at home. / We weren't home.|n
l She was at work.|She is at work.|He was at work.|w
l We were happy.|We are happy.|They were happy.|r
l It wasn't cold.|It was cold.|It isn't cold.|n
e They were at home.|Evdeydiler.|r`,

'a17|Hafta sonun nasıldı?|Geçmişte ne yaptığını söylemek': `
D Mary|How was your weekend, Can?|Hafta sonun nasıldı Can?
D Can|Good! I stayed at home on Saturday.|İyiydi! Cumartesi evde kaldım.
D Mary|And on Sunday?|Peki pazar?
D Can|I visited my grandmother. We cooked dinner together.|Büyükannemi ziyaret ettim. Birlikte akşam yemeği pişirdik.
D Mary|Nice! I worked on Saturday and watched a film in the evening.|Ne güzel! Ben cumartesi çalıştım, akşam da film izledim.
D Can|You always work, Mary!|Sen hep çalışıyorsun Mary!
K "-dim, -di" için fiile *-ed* gelir: *work → worked*. Kişi kim olursa olsun değişmez: *I worked, she worked*.
K Yazım: *-e* ile bitene yalnızca *-d* gelir (*live → lived*). Sessiz harf + y ile biten *-ied* olur (*study → studied*).
K Okunuş: *worked* tek hecedir, "vörkt" gibi. *-t* ya da *-d* ile biten fiillerde ek ayrıca duyulur: *visited*, *wanted*.
K Zaman genelde sona gelir: *yesterday, last week, two days ago* (iki gün önce).
X I called my father yesterday.|Dün babamı aradım.
X She lived in Germany.|Almanya'da yaşadı.
X They studied last night.|Dün gece ders çalıştılar.
T Yesterday I work.|Yesterday I worked.|"Yesterday" demek yetmez, fiilin de geçmiş hâlde olması gerekir.
W weekend, Saturday, stay, visit, call, dinner, last, ago
N d|Geçmişte fiile *-ed* gelir: worked, called, watched.
N p|Geçmişte kişiye göre ek değişmez: I stayed, he stayed.
N y|*-e* ile bitene *-d* (lived), sessiz harf + y ile bitene *-ied* (studied).
N z|*Ago* zamanın arkasına gelir: two days ago. *Yesterday, last week* genelde sondadır.
N b|Fiil varsa *was / were* eklenmez: I worked.
t I ___ yesterday.|worked|work|was work|d
t She ___ in Germany last year.|lived|lives|was live|b
t Dün annemi aradım.|I called my mother yesterday.|I call my mother yesterday.|I was call my mother yesterday.|b
t He ___ English last night.|studied|studyed|studies|y
t They ___ TV yesterday.|watched|watch|were watch|d
t İki gün önce|two days ago|ago two days|last two days|z
t My brother ___ at home last week.|stayed|stayeds|stays|p
t We ___ at the party. (dance)|danced|danceed|dancied|y
g I ___ a film yesterday. (watch)|watched|Dün film izledim.|d
g She ___ her friend. (call)|called|Arkadaşını aradı.|p
g They ___ in Canada. (live)|lived|Kanada'da yaşadılar.|y
b Dün gece yemek pişirdim.|I cooked last night. / Last night I cooked.|was|b
b Geçen hafta Almanca çalıştık.|We studied German last week. / Last week we studied German.|study|y
b Annem bir hastanede çalıştı.|My mother worked in a hospital.|works|p
b İki yıl önce Türkiye'de yaşadı. (Tom)|He lived in Turkey two years ago. / Two years ago he lived in Turkey.|was|z
c Dün çalıştım.|I worked yesterday. / Yesterday I worked.|d
c Evde kaldık.|We stayed at home. / We stayed home.|d
l I worked at home.|I work at home.|She worked at home.|d
l She visited her mother.|She visits her mother.|She visited her brother.|d
l They played in the garden.|They play in the garden.|They stayed in the garden.|d
e We watched a film.|Film izledik.|d`,

'a18|Denize gittim|Kurala uymayan fiiller': `
D Anna|You look happy, Ali!|Mutlu görünüyorsun Ali!
D Ali|I had a great weekend. I went to the sea.|Harika bir hafta sonu geçirdim. Denize gittim.
D Anna|By car?|Arabayla mı?
D Ali|No, I took the bus. I saw my friend Can there.|Hayır, otobüse bindim. Orada arkadaşım Can'ı gördüm.
D Anna|What a nice day!|Ne güzel bir gün!
D Ali|Yes. We ate fish and drank tea. I came home late.|Evet. Balık yedik, çay içtik. Eve geç geldim.
K En sık kullanılan bazı fiiller *-ed* almaz, kendi geçmiş hâlleri vardır. Bunlar ezberlenir.
K *go → went*, *come → came*, *see → saw*, *have → had*
K *eat → ate*, *drink → drank*, *buy → bought*, *take → took*, *make → made*, *get up → got up*
K Bunlar da kişiye göre değişmez: *I went, she went*.
X He bought a new phone.|Yeni bir telefon aldı.
X We had breakfast at nine.|Dokuzda kahvaltı ettik.
X I made dinner yesterday.|Dün akşam yemeğini ben yaptım.
T I goed to school.|I went to school.|"Go" kurala uymaz, "-ed" almaz. Geçmişi başka bir kelimedir: "went".
W see, come, take, make, buy, bus, sea, eight
N i|Bu fiiller *-ed* almaz, geçmiş hâlleri ezberlenir.
N g|*go → went*, *come → came*, *see → saw*
N e|*eat → ate*, *drink → drank*, *have → had*
N m|*buy → bought*, *take → took*, *make → made*, *get → got*
t I ___ to school yesterday.|went|goed|go|i
t She ___ breakfast at eight yesterday.|had|haved|has|e
t We ___ Tom at the party last night.|saw|seed|see|g
t Geçen hafta bir araba aldı. (Ali)|He bought a car last week.|He buyed a car last week.|He buys a car last week.|m
t They ___ fish last night.|ate|eated|eat|e
t My sister ___ home late yesterday.|came|comed|comes|g
t I ___ up at six yesterday.|got|getted|get|m
t Otobüse bindik.|We took the bus.|We taked the bus.|We takes the bus.|m
g She ___ to work by bus. (go)|went|İşe otobüsle gitti.|g
g I ___ some water. (drink)|drank|Biraz su içtim.|e
g My father ___ dinner. (make)|made|Babam akşam yemeği yaptı.|m
b Dün öğretmenimi gördüm.|I saw my teacher yesterday. / Yesterday I saw my teacher.|see|g
b Geçen yıl Almanya'ya gittik.|We went to Germany last year. / Last year we went to Germany.|go|g
b Yeni bir telefon aldı. (Elif)|She bought a new phone.|buys|m
b Eve geç geldiler.|They came home late.|come|g
c Denize gittim.|I went to the sea. / I went to the beach. / I went to the seaside.|g
c Balık yedik.|We ate fish. / We had fish.|e
l I went to the park.|I walked to the park.|He went to the park.|g
l We had a dog.|We have a dog.|He had a dog.|e
l She made tea.|She makes tea.|She made dinner.|m
e He came home late.|O (erkek) eve geç geldi.|g`,

'a19|Dün ne yaptın?|Geçmişi sormak ve "yapmadım" demek': `
D Emma|Did you see Mert yesterday?|Dün Mert'i gördün mü?
D Elif|No, I didn't. He didn't come to school.|Hayır, görmedim. Okula gelmedi.
D Emma|What did you do after school?|Okuldan sonra ne yaptın?
D Elif|I went home and watched a film.|Eve gittim ve film izledim.
D Emma|Did you like it?|Beğendin mi?
D Elif|Yes, I did. It was very good.|Evet, beğendim. Çok iyiydi.
K Geçmişi sorarken başa *did* gelir, herkes için aynıdır: *Did you…? Did she…?*
K "-medim, -medi" için *didn't* denir: *I didn't work*.
K *Did / didn't* gelince fiil yalın hâline döner: *I went* ama *I didn't go*, *Did you go?*
K *Was / were* cümlelerine *did* girmez: *Were you tired? I wasn't tired.*
X Did they call you?|Seni aradılar mı?
X She didn't eat lunch.|Öğle yemeği yemedi.
X Where did you go?|Nereye gittin?
T I didn't went.|I didn't go.|Geçmiş zaten "did" kelimesinde. Fiil ikinci kez değişmez.
W do, after, lunch, train, find
N d|Geçmişi sorarken başa *did* gelir, kişi fark etmez. Kısa cevapta da *did* tekrarlanır.
N y|*Did / didn't* varsa fiil yalın kalır: go, see, eat.
N n|"-medim, -medi" → *didn't* + yalın fiil.
N q|Sıra: soru kelimesi, *did*, kişi, yalın fiil. What did you do?
N w|Fiil yoksa (yorgun, evde…) *did* değil *was / were* gelir.
t ___ you see Tom yesterday?|Did|Do|Were|d
t She didn't ___ to school.|go|went|goes|y
t Dün çalışmadım.|I didn't work yesterday.|I didn't worked yesterday.|I wasn't work yesterday.|y
t Did you like the film? Yes, I ___.|did|was|do|d
t What ___ they eat last night?|did|do|were|q
t ___ you tired yesterday?|Were|Did|Do|w
t Nereye gittin?|Where did you go?|Where did you went?|Where you went?|q
t He ___ come home last night.|didn't|doesn't|wasn't|n
g I ___ buy the bag.|didn't / did not|Çantayı almadım.|n
g Did she ___ the bus? (take)|take|Otobüse bindi mi?|y
g Where ___ you live last year?|did|Geçen yıl nerede yaşadın?|q
b Dün gece iyi uyumadım.|I didn't sleep well last night. / Last night I didn't sleep well.|slept|n
b Ali'yi gördün mü?|Did you see Ali?|saw|d
b Dün ne yaptın?|What did you do yesterday?|were|q
b Kahve içmediler.|They didn't drink coffee.|drank|y
c Gitmedim.|I didn't go.|n
c Filmi beğendin mi?|Did you like the film? / Did you like the movie?|d
l Did you call her?|Do you call her?|Did you call him?|d
l We didn't see Tom.|We don't see Tom.|We didn't see Emma.|n
l Where did he go?|Where does he go?|Where did she go?|q
e I didn't eat lunch.|Öğle yemeği yemedim.|n`,

'a20|Yarın ne yapacaksın?|Planlarını anlatmak': `
D Can|What are you going to do tomorrow?|Yarın ne yapacaksın?
D Anna|I'm going to visit my sister. We are going to cook together.|Kız kardeşimi ziyaret edeceğim. Birlikte yemek pişireceğiz.
D Can|Is your brother going to be there?|Erkek kardeşin de orada olacak mı?
D Anna|No, he isn't. He is going to work.|Hayır, olmayacak. O çalışacak.
D Can|I'm going to stay at home. It's going to rain!|Ben evde kalacağım. Yağmur yağacak!
D Anna|Then read a good book!|O zaman iyi bir kitap oku!
K Planlar için "-ecek, -acak" → *am / is / are* + *going to* + yalın fiil: *I am going to cook* (yemek pişireceğim).
K Buradaki *going* "gitmek" demek değildir. "Gideceğim" derken fiil ayrıca gelir: *I am going to go home*.
K *Not* ve soru yine *am / is / are* ile: *She isn't going to come. Are you going to eat?*
K *Tomorrow* ve *next week* (gelecek hafta) genelde sona gelir, başlarına *in* ya da *on* almaz.
X We are going to buy a car.|Araba alacağız.
X He isn't going to call.|Aramayacak.
X What are you going to eat?|Ne yiyeceksin?
T I going to cook.|I am going to cook.|"Going to" tek başına yetmez, önünde "am / is / are" olmalı.
W tomorrow, next, summer, Friday, hotel, holiday, travel
N a|Üç parça birden gerekir: *am / is / are* + *going to* + fiil.
N f|*Going to* ardından yalın fiil gelir: going to buy.
N n|"-meyecek" → *am not / isn't / aren't going to*. *Don't* kullanılmaz.
N q|Soruda *am / is / are* kişinin önüne geçer: What are you going to do?
N z|*Next week, tomorrow* başına *in / on* almaz.
t I ___ going to cook.|am|is|do|a
t She is going to ___ a car.|buy|buys|bought|f
t They ___ going to come tomorrow.|aren't|don't|didn't|n
t What are you ___ do?|going to|go to|going|a
t ___ he going to call you?|Is|Does|Did|q
t Yarın çalışmayacağım.|I am not going to work tomorrow.|I don't going to work tomorrow.|I am not going to worked tomorrow.|n
t Ne yiyeceksin?|What are you going to eat?|What you are going to eat?|What do you going to eat?|q
t Gelecek hafta seyahat edeceğiz.|We are going to travel next week.|We are going to travel in next week.|We going to travel next week.|z
g It is going ___ rain.|to|Yağmur yağacak.|a
g We ___ going to stay in a hotel.|are|Otelde kalacağız.|a
g Are you going to ___ Anna? (see)|see|Anna'yı görecek misin?|f
b Yarın denize gideceğiz.|We are going to go to the sea tomorrow. / Tomorrow we are going to go to the sea.|went|f
b Erkek kardeşim doktor olacak.|My brother is going to be a doctor.|was|f
b Et yemeyeceğim.|I am not going to eat meat.|don't|n
b Yarın ne yapacaksın?|What are you going to do tomorrow?|did|q
c Kitap okuyacağım.|I am going to read a book. / I am going to read. / I will read a book.|a
c Yarın gelecek. (Elif)|She is going to come tomorrow. / Tomorrow she is going to come. / She will come tomorrow. / She is coming tomorrow.|a
l I'm going to call Tom.|I'm going to call Emma.|He's going to call Tom.|f
l They are going to play.|They are playing.|We are going to play.|a
l Is she going to cook?|She is going to cook.|Is he going to cook?|q
e We are going to buy a house.|Bir ev alacağız.|a`,

'a21|Onu tanıyor musun?|Beni, onu, bize demek': `
D Emma|Do you know Can?|Can'ı tanıyor musun?
D Tom|Yes, I know him. He works with me.|Evet, onu tanıyorum. Benimle çalışıyor.
D Emma|And his sisters?|Peki kız kardeşleri?
D Tom|I don't know them. Why?|Onları tanımıyorum. Neden?
D Emma|They want us at their party. Can you call him?|Bizi partilerine istiyorlar. Onu arayabilir misin?
D Tom|Of course. Give me your phone!|Tabii. Telefonunu bana ver!
K "Beni, bana" ve "benimle" derken Türkçede ek değişir. İngilizcede hepsi için tek kelime vardır: *me*.
K *I → me*, *he → him*, *she → her*, *we → us*, *they → them*. *You* ve *it* değişmez.
K Bu kelimeler fiilden sonra gelir: *I love her*. *With, to, for* gibi kelimelerden sonra da: *Come with us*.
K İşi yapan kişi hâlâ *I, he, she*: *She loves him* (o, onu seviyor).
X Can you help me?|Bana yardım edebilir misin?
X I saw them yesterday.|Onları dün gördüm.
X This is for her.|Bu onun için.
T I know he.|I know him.|"He" işi yapan kişidir. Fiilden sonra gelince "him" olur.
W know, give, tell, with, love
N s|Fiilden sonra: *me, you, him, her, us, them*.
N k|Erkek için *him*, kadın için *her*.
N c|Tek bir eşya için *it*, birden fazlası için *them*.
N e|*With, to, for* ardından da *me, him, us* gibi kelimeler gelir.
N b|İşi yapan kişi fiilden önce gelir: *I, he, she, we, they*.
t I love ___. (Elif)|her|she|him|k
t Do you know ___? (Ali)|him|he|her|k
t Where are my keys? I can't find ___.|them|they|it|c
t My mother called ___.|me|I|my|s
t ___ are going to come with us.|They|Them|Their|b
t Come with ___!|us|we|our|e
t This phone is new. I like ___.|it|them|he|c
t Bana yardım et.|Help me.|Help I.|Help my.|s
g I saw ___ yesterday. He was in the park.|him|Dün onu gördüm. Parktaydı.|k
g Are they here? I can't see ___.|them|Buradalar mı? Onları göremiyorum.|c
g Can you help ___? We are late.|us|Bize yardım edebilir misin? Geç kaldık.|s
b Onu seviyorum. (Tom)|I love him.|he|k
b Bana kitabı ver.|Give me the book.|my|s
b Bizimle gel.|Come with us.|we|e
b Onları tanımıyorum.|I don't know them.|they|s
c Beni ara.|Call me.|s
c Onu tanıyorum. (Elif)|I know her.|k
l I called him.|I called her.|I call him.|k
l Listen to me.|Listen to them.|Listen to him.|e
l We love it.|We love them.|They love it.|c
e Can you help us?|Bize yardım edebilir misin?|s`,

'a22|Ne alırsınız?|Kibarca istemek, sipariş vermek': `
D Garson|Hello! What would you like?|Merhaba! Ne alırsınız?
D Can|I'd like some soup, please.|Çorba alayım lütfen.
D Garson|Would you like some bread?|Ekmek ister misiniz?
D Can|Yes, please. And can I have a glass of water?|Evet, lütfen. Bir bardak su da alabilir miyim?
D Garson|Of course.|Tabii.
D Can|It was very good. Can I have the bill, please?|Çok güzeldi. Hesabı alabilir miyim lütfen?
K *I want* biraz sert duyulur. Kibarca istemek için *I'd like* denir, uzun hâli *I would like*.
K *I like tea* "çayı severim", *I'd like tea* "çay istiyorum" demektir. Fark küçük bir *'d*.
K İkram ederken *Would you like…?*, bir şey isterken *Can I have…?*
K Fiil gelecekse araya *to* girer: *I'd like to pay*.
K "Bir bardak su" → *a glass of water*, "bir fincan çay" → *a cup of tea*.
X I'd like a coffee, please.|Bir kahve alayım lütfen.
X Would you like some tea?|Çay ister misiniz?
X Can I have the menu?|Menüyü alabilir miyim?
T I like a coffee, please.|I'd like a coffee, please.|"I like" severim demek. Sipariş verirken "I'd like" gerekir.
W restaurant, menu, soup, bill, glass, cup, pay, ready
N l|*I like* severim, *I'd like* istiyorum. *I'd* = I would.
N w|İkram ve kibar soru *would* ile başlar: Would you like…?
N c|Bir şey isterken *Can I have…?* denir.
N o|Miktarla ürün arasına *of* girer: a glass of water.
N t|*Would like* ardından fiil gelecekse *to* gerekir: I'd like to pay.
t Bir kahve alayım lütfen.|I'd like a coffee, please.|I like a coffee, please.|I'd a coffee, please.|l
t ___ you like some tea?|Would|Are|Have|w
t Can I ___ the menu, please?|have|has|to have|c
t I'd like ___ pay, please.|to|for|of|t
t a glass ___ water|of|to|from|o
t Çayı severim.|I like tea.|I'd like tea.|I'd like some tea.|l
t What ___ you like to eat?|would|are|have|w
t Hesabı alabilir miyim?|Can I have the bill?|Can I have the menu?|Am I have the bill?|c
g I ___ like some soup, please.|would / 'd|Çorba alayım lütfen.|l
g Would you like a cup ___ coffee?|of|Bir fincan kahve ister misiniz?|o
g ___ I have a glass of milk?|Can / Could / May|Bir bardak süt alabilir miyim?|c
b Ne içmek istersiniz?|What would you like to drink?|do|t
b Menüyü alabilir miyim lütfen?|Can I have the menu, please? / Can I please have the menu? / Please can I have the menu?|am|c
b Bir fincan çay istiyorum. (kibarca)|I would like a cup of tea.|am|o
b Biraz ekmek ister misiniz?|Would you like some bread?|are|w
c Bir çay istiyorum lütfen. (kibarca)|I'd like a tea, please. / I'd like tea, please. / I'd like some tea, please. / I'd like a cup of tea, please.|l
c Bir bardak su alabilir miyim?|Can I have a glass of water? / Could I have a glass of water? / May I have a glass of water? / Can I get a glass of water?|c
l I'd like some fish.|I like fish.|I'd like some cheese.|l
l Would you like some tea?|Would you like some cheese?|Do you like tea?|w
l Can I have the bill?|Can I have the menu?|Can I have the milk?|c
e I'd like to pay.|Ödemek istiyorum.|t`,

'a23|Hangisi daha ucuz?|İki şeyi karşılaştırmak': `
D Mary|I like this hotel. It is bigger.|Bu oteli beğendim. Daha büyük.
D Ali|Yes, but it is more expensive.|Evet ama daha pahalı.
D Mary|Is the small hotel near the sea?|Küçük otel denize yakın mı?
D Ali|Yes, and it is cheaper than the big hotel.|Evet, hem büyük otelden daha ucuz.
D Mary|Is the food good?|Yemekleri iyi mi?
D Ali|Yes! It is better than my food.|Evet! Benim yemeklerimden daha iyi.
K "Daha" için kısa kelimelere *-er* eklenir: *cheap → cheaper*, *old → older*.
K "-den daha" derken *than* gelir: *Tom is older than Ali* (Tom Ali'den daha büyük).
K Uzun kelimeler ek almaz, önlerine *more* gelir: *more expensive, more beautiful*.
K Yazım: *big → bigger*, *hot → hotter*, *easy → easier*, *happy → happier*.
K İkisi kurala uymaz: *good → better*, *bad → worse*.
X This car is faster.|Bu araba daha hızlı.
X Istanbul is bigger than Ankara.|İstanbul Ankara'dan daha büyük.
X My phone is more expensive.|Benim telefonum daha pahalı.
T This is more cheap.|This is cheaper.|Kısa kelimede "more" kullanılmaz, "-er" eklenir. İkisi bir arada da olmaz.
W than, more, tall, fast, easy, difficult, beautiful, bad, question
N e|Kısa kelime *-er* alır: cheaper, older, colder.
N m|Uzun kelimenin önüne *more* gelir: more expensive.
N t|"-den daha" derken *than* gelir: older than Ali.
N y|Yazım: *big → bigger*, *easy → easier*, *happy → happier*.
N i|*good → better*, *bad → worse*. Bunlar ezberlenir.
t My car is ___ than your car.|faster|more fast|fast|e
t This bag is ___ than that bag.|more expensive|expensiver|expensive|m
t Tom is older ___ Ali.|than|from|that|t
t A bus is ___ than a car.|bigger|biger|more big|y
t My English is ___ than last year.|better|gooder|more good|i
t Elif Anna'dan daha genç.|Elif is younger than Anna.|Elif is young than Anna.|Elif is younger from Anna.|t
t This question is ___ than that question.|easier|easyer|easy|y
t Today the weather is ___ than yesterday.|worse|badder|bad|i
g Winter is ___ than summer. (cold)|colder|Kış yazdan daha soğuk.|e
g This film is ___ beautiful than that film.|more|Bu film o filmden daha güzel.|m
g My brother is taller ___ me.|than|Erkek kardeşim benden daha uzun.|t
b Bu otel daha ucuz.|This hotel is cheaper.|more|e
b İngilizce Almancadan daha kolay.|English is easier than German.|from|t
b Evimiz sizin evinizden daha büyük.|Our house is bigger than your house.|more|y
b Bu kitap daha zor.|This book is more difficult.|than|m
c Tom Ali'den daha uzun.|Tom is taller than Ali.|t
c Bu daha iyi.|This is better. / This one is better. / It is better.|i
l My car is older.|My car is old.|Her car is older.|e
l The train is faster than the bus.|The bus is faster than the train.|The train is as fast as the bus.|t
l It is more expensive.|It is expensive.|It isn't expensive.|m
e She is happier now.|O (kadın) şimdi daha mutlu.|y`,

'a24|Gitmem gerek|Zorunda olmak ve olmamak': `
D Anna|Do you want to watch a film tonight?|Bu akşam film izlemek ister misin?
D Can|I can't. I have to study. I have an exam tomorrow.|İzleyemem. Ders çalışmam gerek. Yarın sınavım var.
D Anna|Does your sister have to study too?|Kız kardeşinin de çalışması gerekiyor mu?
D Can|No, she doesn't have to study. She is on holiday.|Hayır, çalışmak zorunda değil. O tatilde.
D Anna|OK. Good luck with your exam!|Tamam. Sınavında bol şans!
D Can|Thank you! I have to go now.|Teşekkürler! Şimdi gitmem gerek.
K "Gitmem gerek, gitmek zorundayım" → *I have to go*. *Have to* ardından yalın fiil gelir.
K *He, she, it* ile *has to* olur: *She has to work*.
K *Don't have to* "zorunda değilim" demektir, yasak anlamı taşımaz: *You don't have to come* (gelmesen de olur).
K Soru *do / does* ile: *Do you have to go?* Geçmişi *had to*: *I had to wait*.
X I have to get up early.|Erken kalkmam gerek.
X He doesn't have to pay.|Ödemek zorunda değil.
X We had to leave.|Çıkmamız gerekti.
T I have go now.|I have to go now.|"Have" tek başına "sahip olmak" demektir. Gereklilik için "to" şarttır.
W exam, homework, tonight, leave, early
N h|Gereklilik: *have to* + yalın fiil. *To* atlanmaz.
N s|*He, she, it* ile *has to*.
N n|"Zorunda değil" → *don't have to*, *he, she, it* ile *doesn't have to*.
N q|Soru *do / does* ile başlar, *have to* değişmez.
N p|Geçmişte herkes için *had to*.
t I ___ go now.|have to|have|has to|h
t She ___ work on Sunday.|has to|have to|has|s
t You ___ have to come.|don't|aren't|not|n
t ___ he have to get up early?|Does|Is|Has|q
t Ödevimi yapmam gerek.|I have to do my homework.|I have do my homework.|I am have to do my homework.|h
t Yarın çalışmak zorunda değilim.|I don't have to work tomorrow.|I have not work tomorrow.|I'm not have to work tomorrow.|n
t Yesterday I ___ go to the doctor.|had to|have to|has to|p
t We have to ___ early.|leave|leaves|left|h
g My father ___ to work tonight.|has / needs|Babamın bu gece çalışması gerek.|s
g Do you ___ to go?|have / need|Gitmen gerekiyor mu?|q
g He doesn't ___ to pay.|have / need|Ödemek zorunda değil.|n
b Erken kalkmam gerek.|I have to get up early.|am|h
b Beklemek zorunda değilsin.|You don't have to wait.|aren't|n
b Ders çalışması gerek. (Elif)|She has to study.|have|s
b Dün çalışmak zorundaydık.|We had to work yesterday. / Yesterday we had to work.|have|p
c Gitmem gerek.|I have to go. / I need to go. / I must go. / I have got to go.|h
c Beklemek zorunda değiliz.|We don't have to wait. / We don't need to wait.|n
l I have to read this book.|I have this book.|I had to read this book.|h
l She has to go home.|She wants to go home.|He has to go home.|s
l We don't have to cook.|We have to cook.|We don't want to cook.|n
e Do you have to work today?|Bugün çalışman gerekiyor mu?|q`,

'a25|Düz git, sola dön|Yol tarifi, "yap" ve "yapma"': `
D Tom|Excuse me, where is the bank?|Affedersiniz, banka nerede?
D Mary|Go straight and turn left at the corner.|Düz gidin ve köşeden sola dönün.
D Tom|Is it far?|Uzak mı?
D Mary|No, five minutes. Don't cross the bridge!|Hayır, beş dakika. Köprüden geçmeyin!
D Tom|Thank you very much.|Çok teşekkür ederim.
D Mary|You're welcome. Have a nice day!|Rica ederim. İyi günler!
K Birine "yap" derken yalın fiille başlarsın, kişi söylenmez: *Open the door*. "Aç" ve "açın" aynıdır.
K "Yapma" için başa *don't* gelir: *Don't run*.
K Fiil yoksa *be* kullanılır: *Be quiet* (sessiz ol), *Don't be late* (geç kalma).
K "Hadi yapalım" → *Let's* + yalın fiil: *Let's go!*
K Yol: *go straight* düz git, *turn left* sola dön, *turn right* sağa dön, *on the left* solda.
X Wait here, please.|Burada bekle lütfen.
X Don't open the window.|Pencereyi açma.
X The hotel is on the right.|Otel sağda.
T No run!|Don't run!|Birine "yapma" derken "no" ya da "not" değil "don't" kullanılır.
W turn left, go straight, right, far, minute, corner, cross, street, map, forget
N e|"Yap" derken yalın fiille başlanır. Fiil yoksa *be* gelir: Be quiet.
N d|"Yapma" → *don't* + yalın fiil. Fiil yoksa *don't be*.
N y|*Turn left* sola, *turn right* sağa dön, *go straight* düz git. "Solda" *on the left*.
N l|"Hadi …-elim" → *Let's* + yalın fiil.
t ___ the door, please.|Open|Opens|To open|e
t ___ run! It is dangerous.|Don't|Not|No|d
t Sola dön.|Turn left.|Turn right.|Go straight.|y
t Düz git.|Go straight.|Go left.|Turn right.|y
t Hadi denize gidelim!|Let's go to the sea!|Let's to go to the sea!|Let's going to the sea!|l
t Geç kalma!|Don't be late!|Don't late!|Not be late!|d
t ___ quiet, please.|Be|Are|Is|e
t The bank is ___ the left.|on|in|from|y
g Turn ___ at the corner.|right|Köşeden sağa dön.|y
g ___ forget your keys!|Don't / Do not|Anahtarlarını unutma!|d
g ___ watch a film!|Let's / Let us|Hadi film izleyelim!|l
b Burada bekle lütfen.|Wait here, please. / Please wait here.|waits|e
b Pencereyi açma.|Don't open the window.|not|d
b Düz git ve sola dön.|Go straight and turn left.|right|y
b Hadi eve gidelim.|Let's go home.|we|l
c Kapıyı kapat.|Close the door. / Shut the door.|e
c Koşma!|Don't run!|d
l Turn right at the bank.|Turn left at the bank.|Turn right at the park.|y
l Don't wait for me.|Wait for me.|Don't wait for him.|d
l Let's eat.|Let's meet.|Let's read.|l
e Open your book.|Kitabını aç.|e`,

'a26|Ne yapıyordun?|Geçmişte sürmekte olanı anlatmak': `
D Elif|I called you at eight. What were you doing?|Seni sekizde aradım. Ne yapıyordun?
D Tom|I was cooking. My phone was in the other room.|Yemek pişiriyordum. Telefonum öteki odadaydı.
D Elif|And at nine?|Peki dokuzda?
D Tom|I was watching a film when you called.|Sen aradığında film izliyordum.
D Elif|Was your sister watching it too?|Kız kardeşin de izliyor muydu?
D Tom|No, she was sleeping.|Hayır, o uyuyordu.
K "-iyordu" için *was / were* ve fiilin *-ing* hâli gerekir: *I was cooking* (pişiriyordum).
K Uzun süren iş *was / were + -ing*, onun arasına giren kısa iş düz geçmiş zamanla söylenir: *I was sleeping when you called*.
K *When* "-dığında", *while* "-ken" demektir. *While* genelde uzun süren işle gelir: *While I was cooking, he was reading*.
K *Not* ve soru *was / were* ile: *She wasn't sleeping. Were you working?*
X They were waiting for the bus.|Otobüs bekliyorlardı.
X It was raining when I left.|Çıktığımda yağmur yağıyordu.
X What was he doing?|Ne yapıyordu?
T I was sleep when you called.|I was sleeping when you called.|"-iyordu" iki parçadan oluşur: "was" ve "-ing". Biri eksik kalamaz.
W when, while, other, arrive, call, ten
N b|Süren iş: *was / were* + *-ing*. İkisi birden gerekir.
N k|Araya giren kısa iş düz geçmiş zamanla söylenir: when you called.
N w|*When* "-dığında", *while* "-ken".
N n|"-miyordu" → *wasn't / weren't* + *-ing*. *Didn't* kullanılmaz.
N q|Soruda *was / were* kişinin önüne geçer.
t I ___ when you called.|was sleeping|was sleep|sleeping|b
t They ___ waiting for the bus.|were|was|did|b
t What ___ you doing at eight?|were|did|was|q
t I was reading when she ___.|arrived|arrives|arriving|k
t Yağmur yağıyordu.|It was raining.|It is raining.|It was rain.|b
t We ___ sleeping. We were working.|weren't|didn't|wasn't|n
t ___ I was cooking, he was watching TV.|While|For|After|w
t Sen geldiğinde ders çalışıyordum.|I was studying when you came.|I studied when you were coming.|I was study when you came.|k
g She was ___ to music. (listen)|listening|Müzik dinliyordu.|b
g ___ you sleeping at ten?|Were|Onda uyuyor muydun?|q
g I was walking home ___ I saw him.|when|Onu gördüğümde eve yürüyordum.|w
b Dün gece yemek pişiriyorduk.|We were cooking last night. / Last night we were cooking.|was|b
b Beni dinlemiyordun.|You weren't listening to me.|didn't|n
b Ne yapıyordun?|What were you doing?|did|q
b Sen aradığında yemek yiyordum.|I was eating when you called. / When you called I was eating.|eat|k
c Uyuyordum.|I was sleeping. / I was asleep.|b
c Seni bekliyorduk.|We were waiting for you.|b
l I was working.|I am working.|I was walking.|b
l She wasn't sleeping.|She was sleeping.|She isn't sleeping.|n
l Were they playing?|They were playing.|Are they playing?|q
e It was raining when I left.|Çıktığımda yağmur yağıyordu.|k`,

'a27|Hiç gittin mi?|Deneyimlerini anlatmak': `
D Anna|Have you ever been to Canada?|Hiç Kanada'da bulundun mu?
D Can|No, I haven't. But I have been to Germany twice.|Hayır. Ama iki kez Almanya'da bulundum.
D Anna|Have you tried German food?|Alman yemeği denedin mi?
D Can|Yes, I have. I liked the bread!|Evet. Ekmeğini beğendim!
D Anna|When did you go?|Ne zaman gittin?
D Can|I went last summer.|Geçen yaz gittim.
K Zamanını söylemeden "yaptım, gördüm, bulundum" derken *have / has* ve fiilin üçüncü hâli kullanılır: *I have seen this film*.
K *-ed* alan fiillerde üçüncü hâl aynıdır: *tried, worked*. Ötekiler ezberlenir: *see → seen, eat → eaten, take → taken, read → read*.
K "Bir yerde bulundum" → *I have been to Canada*.
K *Ever* soruda "hiç", *never* "hiç, asla" demektir: *Have you ever…? I have never…*
K Zamanı söylersen düz geçmişe dönersin: *I went last summer*.
X She has eaten here before.|Daha önce burada yemek yedi.
X I have never seen the sea.|Denizi hiç görmedim.
X Has he called you?|Seni aradı mı?
T I have seen him yesterday.|I saw him yesterday.|"Yesterday" zamanı belli eder. O zaman "have" değil düz geçmiş gelir.
W ever, never, once, twice, try, food, abroad
N h|*I, you, we, they* → *have*. *He, she, it* → *has*.
N v|*Have / has* ardından üçüncü hâl gelir: been, seen, eaten, taken.
N z|Zaman söylenince (yesterday, last summer) düz geçmiş zaman kullanılır.
N e|*Ever* soruda "hiç". *Never* olumsuzdur, yanına *not* gelmez.
N q|Soruda *have / has* kişinin önüne geçer.
t I ___ to Canada twice.|have been|have went|has been|v
t She ___ seen this film.|has|have|is|h
t Have you ___ eaten this soup?|ever|ago|yesterday|e
t I ___ Tom yesterday.|saw|have seen|seen|z
t Have you tried it? Yes, I ___.|have|did|am|h
t They have never ___ this food.|eaten|ate|eat|v
t Bu filmi hiç görmedim.|I have never seen this film.|I have never saw this film.|I haven't never seen this film.|e
t ___ he ever lived abroad?|Has|Have|Is|q
g I have never ___ a train. (take)|taken|Hiç trene binmedim.|v
g She ___ been to Turkey.|has|Türkiye'de bulundu.|h
g Have you ___ been to Germany?|ever|Hiç Almanya'da bulundun mu?|e
b Denizi hiç görmedi. (Elif)|She has never seen the sea.|have|e
b Hiç Kanada'da bulundun mu?|Have you ever been to Canada?|did|q
b Bu kitabı iki kez okudum.|I have read this book twice.|has|h
b Geçen yaz Almanya'ya gittik.|We went to Germany last summer. / Last summer we went to Germany.|have|z
c Kanada'da hiç bulunmadım.|I have never been to Canada. / I haven't been to Canada. / I haven't ever been to Canada.|e
c Onu iki kez gördüm. (Ali)|I have seen him twice. / I saw him twice. / I have seen him two times. / I saw him two times.|v
l I have been to Canada.|I am going to Canada.|He has been to Canada.|h
l She has eaten.|She was eating.|She hasn't eaten.|v
l Have you tried it?|Did you try it?|Have they tried it?|q
e Have you ever seen the sea?|Denizi hiç gördün mü?|e`,

'a28|Ben hallederim|Söz, teklif ve tahmin': `
D Elif|This box is very heavy!|Bu kutu çok ağır!
D Tom|Wait, I'll help you.|Bekle, sana yardım edeyim.
D Elif|Thanks! Will you be at home tomorrow?|Teşekkürler! Yarın evde olacak mısın?
D Tom|No, I won't. I think I'll be at work.|Hayır. Sanırım işte olacağım.
D Elif|OK, I'll call you in the evening.|Tamam, akşam seni ararım.
D Tom|Good. I promise I won't forget my phone!|Olur. Söz, telefonumu unutmayacağım!
K O anda verdiğin karar, teklif ve sözler için *will* kullanılır: *I'll help you* (yardım edeyim, ederim).
K Tahminlerde de gelir, çoğu zaman *I think* ile: *I think it will rain*.
K *Will* herkesle aynıdır, ardından yalın fiil gelir. Olumsuzu *won't*: *She won't come*.
K Önceden yapılmış plan için *going to* daha uygundur: *I have a ticket. I'm going to travel tomorrow.*
X I'll open the window.|Pencereyi açayım.
X We won't be late.|Geç kalmayız.
X Will you help me?|Bana yardım eder misin?
T I will to help you.|I will help you.|"Will" ardından "to" gelmez, fiil yalındır.
W think, maybe, soon, heavy, forget, promise, worry
N k|O anki karar, teklif, söz ve tahmin: *will*, kısası *'ll*.
N y|*Will* herkesle aynı kalır, ardından yalın fiil gelir.
N n|"-mem, -meyeceğim" → *won't*, uzunu *will not*.
N q|Soruda *will* başa geçer.
N p|Önceden yapılmış plan için *going to*.
t This is heavy. Wait, I ___ help you.|will|am|have|k
t She will ___ you tomorrow.|call|calls|to call|y
t Don't worry, I ___ forget.|won't|am not|not|n
t ___ you help me?|Will|Are|Have|q
t Pencereyi açayım.|I'll open the window.|I'll to open the window.|I'm open the window.|y
t I have a ticket. I ___ travel tomorrow.|am going to|going to|am go to|p
t I think it ___ rain.|will|wills|is|k
t Söz, geç kalmayacağım.|I promise I won't be late.|I promise I don't be late.|I promise I won't late.|n
g I think she will ___ here soon.|be|Sanırım birazdan burada olur.|y
g ___ you be at home tonight?|Will|Bu akşam evde olacak mısın?|q
g I ___ tell him.|won't / will not|Ona söylemem.|n
b Seni yarın ararım.|I will call you tomorrow. / Tomorrow I will call you.|am|k
b Belki yağmur yağar.|Maybe it will rain.|is|k
b Unutmayacağım.|I will not forget.|don't|n
b Bana yardım eder misin?|Will you help me?|are|q
c Sana yardım edeyim.|I will help you. / Let me help you.|k
c Geç kalmayacağım.|I won't be late. / I'm not going to be late.|n
l I'll call you.|I called you.|I'll tell you.|k
l We won't come.|We will come.|We want to come.|n
l She'll help us.|She helps us.|He'll help us.|y
e I think it will be easy.|Bence kolay olacak.|y`,

'a29|Ne yapmalıyım?|Öğüt, kural ve yasak': `
D Can|I don't feel well.|Kendimi iyi hissetmiyorum.
D Mary|You should see a doctor.|Doktora görünmelisin.
D Can|But I have to go to work.|Ama işe gitmem gerek.
D Mary|You shouldn't work today. You should sleep.|Bugün çalışmamalısın. Uyumalısın.
D Can|OK. Can I drink coffee?|Tamam. Kahve içebilir miyim?
D Mary|No! You mustn't drink coffee with this medicine.|Hayır! Bu ilaçla kahve içmemelisin.
K *Should* öğüt verir: *You should sleep* (uyusan iyi olur). Olumsuzu *shouldn't*.
K *Must* daha güçlüdür, kural ya da zorunluluk söyler: *You must stop here*.
K *Mustn't* yasaktır. *Don't have to* ise "zorunda değilsin" demektir. İkisi karıştırılmaz.
K İkisi de herkesle aynı kalır, ardından yalın fiil gelir: *He should go*.
X You should drink more water.|Daha çok su içmelisin.
X We mustn't be late.|Geç kalmamalıyız.
X Should I call her?|Onu arasam mı?
T You should to sleep.|You should sleep.|"Should" ve "must" ardından "to" gelmez.
W should, must, feel, medicine, use, smoke
N o|Öğüt: *should*, olumsuzu *shouldn't*.
N z|Kural ve zorunluluk: *must*.
N y|*Mustn't* yasak, *don't have to* "zorunda değil".
N d|*Should* ve *must* ardından yalın fiil gelir: ne *to* ne *-s*.
N q|Soruda *should* kişinin önüne geçer: What should I do?
t You look tired. You ___ sleep.|should|shouldn't|should to|o
t He should ___ a doctor.|see|sees|to see|d
t You ___ smoke here. It is a hospital.|mustn't|must|don't have to|y
t It is Sunday, no school. You ___ get up early.|don't have to|mustn't|must|y
t What ___ I do?|should|am|have|q
t Daha çok su içmelisin.|You should drink more water.|You should to drink more water.|You are should drink more water.|d
t Sugar is bad for you. You ___ eat it every day.|shouldn't|don't should|should|o
t She ___ be at school at eight. It is a rule.|must|musts|must to|z
g You ___ go to bed late.|shouldn't / should not|Geç yatmasan iyi olur.|o
g ___ I call her?|Should / Shall|Onu arasam mı?|q
g You ___ stop here. It is a rule.|must / have to|Burada durmak zorundasın. Kural böyle.|z
b Doktora görünsen iyi olur.|You should see a doctor.|to|o
b Burada koşmak yasak.|You mustn't run here.|don't|y
b Ne yapmalıyım?|What should I do?|am|q
b Ali daha çok uyumalı.|Ali should sleep more.|sleeps|d
c Uyumalısın.|You should sleep. / You must sleep. / You have to sleep. / You need to sleep.|o
c Geç kalmamalıyız.|We shouldn't be late. / We mustn't be late.|o
l You should go.|You shouldn't go.|He should go.|o
l We must wait.|We must write.|We want to wait.|z
l Should I open it?|I should open it.|Should he open it?|q
e You mustn't use your phone.|Telefonunu kullanman yasak.|y`,

'a30|En iyisi hangisi?|"En" demek': `
D Emma|What is the best city in your country?|Ülkendeki en iyi şehir hangisi?
D Ali|I think Istanbul. It is the biggest city in Turkey.|Bence İstanbul. Türkiye'nin en büyük şehri.
D Emma|Is it the most beautiful too?|En güzeli de o mu?
D Ali|Yes! And it has the best food.|Evet! Hem en iyi yemekler de orada.
D Emma|And what is the worst thing?|Peki en kötü yanı ne?
D Ali|It is the most crowded city too!|En kalabalık şehir de o!
K "En" için kısa kelimeler *-est* alır ve başa *the* gelir: *the oldest, the cheapest*.
K Uzun kelimelerin önüne *the most* gelir: *the most expensive*.
K *good → the best*, *bad → the worst*. Yazım: *big → biggest*, *easy → easiest*.
K "Sınıfın en uzunu" derken *in* kullanılır: *the tallest in the class*. *Than* yalnızca iki şeyi karşılaştırırken gelir.
X This is the oldest house in the street.|Bu, sokaktaki en eski ev.
X She is my best friend.|O benim en iyi arkadaşım.
X It was the most difficult exam.|En zor sınavdı.
T He is most tall in the class.|He is the tallest in the class.|Kısa kelimede "most" değil "-est" kullanılır, başına da "the" gelir.
W best, worst, most, country, class, world, thing, crowded, life
N t|"En" derken başa *the* gelir. *My, your* varsa *the* gerekmez.
N e|Kısa kelime *-est* alır. İki şey karşılaştırılıyorsa *-er* ve *than*.
N m|Uzun kelimenin önüne *the most* gelir.
N y|Yazım: *big → biggest*, *easy → easiest*, *happy → happiest*.
N i|*good → best*, *bad → worst*.
N n|"Sınıfın, şehrin en…" derken *in* gelir, *than* değil.
t This is the ___ hotel in the city.|cheapest|cheaper|most cheap|e
t It is the ___ city in the country.|most beautiful|beautifulest|more beautiful|m
t Can is my ___ friend.|best|goodest|most good|i
t This is ___ street in the city.|the longest|longest|longer|t
t It was the ___ day of my life.|happiest|happyest|happier|y
t Ali is the tallest ___ the class.|in|than|from|n
t En kötü otel buydu.|This was the worst hotel.|This was the baddest hotel.|This was the most bad hotel.|i
t Istanbul is ___ than Ankara.|bigger|the biggest|biggest|e
g Winter is the ___ season. (cold)|coldest|Kış en soğuk mevsimdir.|e
g This is the ___ expensive shirt here.|most|Buradaki en pahalı gömlek bu.|m
g He is ___ youngest student in the class.|the|Sınıftaki en genç öğrenci o.|t
b Bu en kolay soru.|This is the easiest question.|easier|y
b Can benim en iyi arkadaşım.|Can is my best friend. / My best friend is Can.|good|i
b Ülkenin en büyük şehri|the biggest city in the country|than|n
b En zor sınav buydu.|This was the most difficult exam.|more|m
c Sen en iyisin.|You are the best.|i
c Bu en ucuz telefon.|This is the cheapest phone. / This phone is the cheapest.|e
l She is the oldest.|She is older.|He is the oldest.|t
l It is the best restaurant.|It is a good restaurant.|It is the worst restaurant.|i
l the most expensive car|a more expensive car|the most expensive bag|m
e It is the biggest house in the street.|Sokaktaki en büyük ev.|n`,

'a31|Ne zamandır?|Hâlâ süren şeyleri anlatmak': `
D Mary|How long have you lived here?|Ne zamandır burada yaşıyorsun?
D Can|I have lived here for ten years.|On yıldır burada yaşıyorum.
D Mary|And how long have you known Ali?|Peki Ali'yi ne zamandır tanıyorsun?
D Can|I have known him since 2015.|Onu 2015'ten beri tanıyorum.
D Mary|Does he live here too?|O da burada mı yaşıyor?
D Can|Yes. He has worked at the bank since May.|Evet. Mayıstan beri bankada çalışıyor.
K Türkçede "on yıldır yaşıyorum" deriz. İngilizcede geçmişte başlayıp süren şey *have / has* ve üçüncü hâlle söylenir: *I have lived here for ten years*.
K *For* süreyle gelir: *for ten years, for two hours*.
K *Since* başlangıç anıyla gelir: *since 2015, since Monday*.
K "Ne zamandır?" → *How long have you…?* *Know* fiilinin üçüncü hâli *known*, *be* fiilinin *been*.
X She has been sick since Monday.|Pazartesiden beri hasta.
X We have known them for a long time.|Onları uzun zamandır tanıyoruz.
X How long has he worked here?|Ne zamandır burada çalışıyor?
T I live here since 2015.|I have lived here since 2015.|Türkçedeki gibi şimdiki zaman kullanılmaz. Süren durum "have lived" ister.
W since, for, know, hour, month, live, work
N h|Geçmişte başlayıp süren şey: *have / has* + üçüncü hâl.
N f|*For* süreyle gelir: for ten years.
N s|*Since* başlangıçla gelir: since Monday, since 2015.
N q|"Ne zamandır?" → *How long have you…?* *He, she* ile *has*.
t I have lived here ___ ten years.|for|since|from|f
t She has worked here ___ Monday.|since|for|in|s
t We ___ Tom since 2010.|have known|know|are knowing|h
t How long ___ you lived here?|have|do|are|q
t İki saattir bekliyoruz.|We have waited for two hours.|We wait since two hours.|We are wait for two hours.|h
t He ___ been sick since Friday.|has|is|have|h
t I haven't seen her ___ last summer.|since|for|from|s
t They have been here ___ a long time.|for|since|at|f
g I have known him ___ school.|since|Onu okuldan beri tanıyorum.|s
g My sister has lived in Canada ___ two years.|for|Kız kardeşim iki yıldır Kanada'da yaşıyor.|f
g How ___ have you worked here?|long|Ne zamandır burada çalışıyorsun?|q
b Onu on yıldır tanıyorum. (Ali)|I have known him for ten years.|since|f
b Pazartesiden beri hasta. (Elif)|She has been sick since Monday.|for|s
b Ne zamandır buradasın?|How long have you been here?|are|q
b Bir aydır burada çalışıyoruz.|We have worked here for a month.|since|f
c 2015'ten beri burada yaşıyorum.|I have lived here since 2015. / I have been living here since 2015.|s
c On yıldır burada çalışıyorum.|I have worked here for ten years. / I have been working here for ten years. / I have worked here for 10 years. / I have been working here for 10 years.|f
l I have lived here for two years.|I have worked here for two years.|I lived here two years ago.|h
l She has been here since May.|She has been here since Monday.|She was here in May.|s
l How long have you known him?|How long have you known them?|How long has she known him?|q
e We have been friends for a long time.|Uzun zamandır arkadaşız.|f`,

'a32|Eskiden böyle değildi|Artık yapmadığın alışkanlıklar': `
D Emma|You are a good swimmer, Tom!|İyi yüzüyorsun Tom!
D Tom|Thanks! I used to swim every day.|Teşekkürler! Eskiden her gün yüzerdim.
D Emma|Did you use to live near the sea?|Eskiden denize yakın mı yaşardın?
D Tom|Yes, but now I live in the city. And you?|Evet ama şimdi şehirde yaşıyorum. Ya sen?
D Emma|I didn't use to like the sea.|Ben eskiden denizi sevmezdim.
D Tom|Really? You love it now!|Gerçekten mi? Şimdi bayılıyorsun!
K "Eskiden yapardım" (artık yapmıyorum) → *used to* + yalın fiil: *I used to swim*.
K Herkesle aynıdır: *she used to work, they used to live*.
K *Did* gelince *-d* düşer: *I didn't use to like it. Did you use to play?*
K Bir kez olan şeyde kullanılmaz: "dün yüzdüm" → *I swam yesterday*.
X He used to be a teacher.|Eskiden öğretmendi.
X We used to have a dog.|Eskiden köpeğimiz vardı.
X There used to be a park here.|Eskiden burada bir park vardı.
T I used to swimming every day.|I used to swim every day.|"Used to" ardından yalın fiil gelir, "-ing" değil.
W really, village, child, swim, play, easy, different
N u|"Eskiden …-erdim" → *used to* + yalın fiil. Kişiye göre değişmez.
N n|Olumsuz: *didn't use to*. *Did* varken *-d* düşer.
N q|Soru: *Did you use to…?* Burada da *use* yazılır.
N p|Bir kez olmuş şeyde *used to* değil düz geçmiş zaman gelir.
N k|Şimdiki durum geniş zamanla söylenir, kısa hâli *do / does* ile kurulur: *Now he doesn't*.
t I used to ___ in a village.|live|lived|living|u
t She ___ be a nurse.|used to|use to|is used|u
t They didn't ___ like fish.|use to|used to|using to|n
t ___ you use to play in this park?|Did|Were|Have|q
t Eskiden bir kedimiz vardı.|We used to have a cat.|We use to have a cat.|We used to having a cat.|u
t I ___ a film yesterday.|watched|used to watch|use to watch|p
t He used to smoke. Now he ___.|doesn't|didn't|isn't|k
t Eskiden kahve sevmezdim.|I didn't use to like coffee.|I didn't used liking coffee.|I don't use to like coffee.|n
g My father used ___ work in a bank.|to|Babam eskiden bankada çalışırdı.|u
g Did she ___ to live here?|use|Eskiden burada mı yaşardı?|q
g I ___ to walk to school.|used|Eskiden okula yürürdüm.|u
b Eskiden her gün koşardım.|I used to run every day. / Every day I used to run.|running|u
b Eskiden burada bir okul vardı.|There used to be a school here.|was|u
b Eskiden et yemezdi. (Elif)|She didn't use to eat meat.|eats|n
b Eskiden nerede yaşardın?|Where did you use to live?|were|q
c Eskiden öğretmendim.|I used to be a teacher.|u
c Eskiden Almanya'da yaşardık.|We used to live in Germany.|u
l I used to play here.|I like to play here.|He used to play here.|u
l She didn't use to cook.|She used to cook.|She doesn't cook.|n
l Did you use to work here?|Do you work here?|Did he use to work here?|q
e We used to have a big garden.|Eskiden büyük bir bahçemiz vardı.|u`,

'a33|Yağmur yağarsa|Koşul söylemek': `
D Ali|Are we going to go to the park tomorrow?|Yarın parka gidiyor muyuz?
D Anna|Yes, if the weather is good.|Evet, hava güzel olursa.
D Ali|And if it rains?|Ya yağmur yağarsa?
D Anna|If it rains, we'll stay at home and watch a film.|Yağmur yağarsa evde kalıp film izleriz.
D Ali|OK. I'll make soup if you bring the bread.|Tamam. Sen ekmeği getirirsen ben çorba yaparım.
D Anna|If I don't forget it!|Unutmazsam!
K "-se, -sa" için cümlenin başına *if* gelir: *if it rains* (yağmur yağarsa).
K *If* bölümünde gelecekten söz etsen de *will* gelmez, geniş zaman kullanılır. *Will* öteki bölümdedir: *If it rains, we will stay at home*.
K *He, she, it* ile *-s* unutulmaz: *if she comes*. Olumsuzu *don't / doesn't*: *if he doesn't call*.
K İki bölüm yer değiştirebilir: *We'll stay at home if it rains*. *If* başta değilse virgül konmaz.
X If you are tired, go to bed.|Yorgunsan yat.
X I'll call you if I have time.|Vaktim olursa seni ararım.
X What will you do if she doesn't come?|Gelmezse ne yapacaksın?
T If it will rain, we'll stay at home.|If it rains, we'll stay at home.|"If" bölümüne "will" girmez.
W if, bring, miss, weather, late, stay, forget, without, sit down
N p|*If* bölümünde *will* kullanılmaz, geniş zaman gelir.
N w|Sonuç bölümünde *will* ve yalın fiil gelir.
N s|*If* bölümünde *he, she, it* ile fiil *-s* alır.
N n|"-mezse" → *if … don't / doesn't*.
N o|Sıra: *if*, kişi, fiil. İki bölüm yer değiştirebilir.
t If it ___, we'll stay at home.|rains|will rain|raining|p
t If you call me, I ___ help you.|will|am|do|w
t If she ___ late, we'll start without her.|is|will be|be|p
t We ___ miss the bus if we don't hurry.|will|are|have|w
t If he ___ come, I'll be sad.|doesn't|won't|isn't|n
t Vaktim olursa seni ararım.|If I have time, I'll call you.|If I will have time, I call you.|I have time if, I'll call you.|p
t If Ali ___ the bread, I'll make soup.|brings|bring|will bring|s
t Yorgunsan otur.|If you are tired, sit down.|If you will tired, sit down.|You are tired if, sit down.|o
g ___ it is cold, close the window.|If|Hava soğuksa pencereyi kapat.|o
g If you ___ hurry, you'll be late.|don't / do not|Acele etmezsen geç kalırsın.|n
g If she comes, I ___ be very happy.|will / 'll|Gelirse çok mutlu olurum.|w
b Yağmur yağarsa evde kalırız.|If it rains, we will stay at home. / We will stay at home if it rains.|raining|p
b Beni ararsan gelirim.|If you call me, I will come. / I will come if you call me.|am|w
b Yemezsen aç kalırsın.|If you don't eat, you will be hungry. / You will be hungry if you don't eat.|won't|n
b Otobüsü kaçırırsam yürürüm.|If I miss the bus, I will walk. / I will walk if I miss the bus.|missed|p
c Vaktim olursa gelirim.|If I have time, I will come. / I will come if I have time.|p
c Yağmur yağarsa gelmem.|If it rains, I won't come. / I won't come if it rains.|w
l If you call me, I'll come.|If you call him, I'll come.|If you call me, he'll come.|w
l I'll go if she goes.|I'll go if he goes.|I won't go if she goes.|s
l If it's hot, we'll swim.|If it's not hot, we'll swim.|If it's hot, he'll swim.|p
e I will call you if I have time.|Vaktim olursa seni ararım.|o`,

'a34|Çok büyük, yeterince değil|"Fazla" ve "yeterince" demek': `
D Garson|Is everything OK?|Her şey yolunda mı?
D Mary|The soup is too hot. I can't eat it.|Çorba fazla sıcak. İçemiyorum.
D Garson|I'm sorry! And the tea?|Özür dilerim! Peki çay?
D Mary|It isn't hot enough.|Yeterince sıcak değil.
D Garson|Do you have enough bread?|Ekmeğiniz yetiyor mu?
D Mary|Yes! We have too much bread!|Evet! Ekmeğimiz fazla bile!
K *Very* "çok" demektir, sorun yoktur. *Too* "fazla, gereğinden çok" demektir, bir sorun vardır: *too hot to drink*.
K *Enough* "yeterince" demektir. Sıfattan sonra gelir: *big enough*. İsimden önce gelir: *enough money*.
K İsimle: sayılan şeyde *too many people*, sayılmayanda *too much sugar*.
K Ardından fiil gelirse *to* ile bağlanır: *too tired to work, old enough to drive*.
X This bag is too heavy.|Bu çanta fazla ağır.
X He isn't old enough to drive.|Araba kullanacak yaşta değil.
X There are too many cars.|Çok fazla araba var.
T This box isn't enough big.|This box isn't big enough.|"Enough" sıfattan sonra gelir, Türkçedeki "yeterince büyük" sırasının tersi.
W enough, too, heavy, people, hot, expensive, sugar, taxi
N t|*Too* + sıfat: gereğinden fazla, sorun var. *Very* yalnızca "çok".
N e|*Enough* sıfattan sonra gelir: big enough.
N i|*Enough* isimden önce gelir: enough money.
N m|Sayılan şeyle *too many*, sayılmayanla *too much*.
N f|Fiile *to* ile bağlanır: too tired to work.
t The tea is ___ hot. I can't drink it.|too|enough|many|t
t This room isn't ___ for ten people.|big enough|enough big|too enough big|e
t I don't have ___ money for a taxi.|enough|too|many|i
t There are too ___ people here.|many|much|enough|m
t You eat too ___ sugar.|much|many|enough|m
t I am too tired ___ cook.|to|for|and|f
t Bu gömlek bana fazla küçük.|This shirt is too small for me.|This shirt is enough small for me.|This shirt is too much small for me.|t
t Yeterince vaktimiz var.|We have enough time.|We have time too.|We have too enough time.|i
g He is old ___ to drive.|enough|Araba kullanacak yaşta.|e
g It is ___ cold to swim.|too|Yüzmek için hava fazla soğuk.|t
g There is too ___ milk in my coffee.|much|Kahvemde çok fazla süt var.|m
b Bu çanta fazla pahalı.|This bag is too expensive.|enough|t
b Yeterince uzun değilim.|I am not tall enough.|too|e
b Yeterince sandalyemiz yok.|We don't have enough chairs.|much|i
b Yürümek için fazla uzak.|It is too far to walk.|enough|f
c Çorba fazla sıcak.|The soup is too hot.|t
c Yeterince param yok.|I don't have enough money.|i
l It's too big.|It's two bags.|It isn't too big.|t
l She isn't old enough.|She is old enough.|He isn't old enough.|e
l There are too many cars.|There are two cars.|There aren't many cars.|m
e The room is not big enough.|Oda yeterince büyük değil.|e`,

'a35|Yüzmeyi severim|İki fiili yan yana getirmek': `
D Can|What do you enjoy doing at the weekend?|Hafta sonu ne yapmaktan hoşlanırsın?
D Elif|I enjoy cooking. And I want to learn German.|Yemek yapmaktan hoşlanırım. Bir de Almanca öğrenmek istiyorum.
D Can|I'm learning it too! I need to study more.|Ben de öğreniyorum! Daha çok çalışmam gerek.
D Elif|Would you like to study together?|Birlikte çalışmak ister misin?
D Can|Yes! But I must finish reading this book first.|Evet! Ama önce bu kitabı okumayı bitirmeliyim.
D Elif|OK. I hope to see you on Saturday.|Tamam. Umarım cumartesi görüşürüz.
K Türkçede "-mek, -mayı, -maktan" değişir. İngilizcede ikinci fiilin biçimini birinci fiil belirler.
K Şunlardan sonra *to* gelir: *want, need, hope, decide, learn, would like*. *I want to learn*.
K Şunlardan sonra *-ing* gelir: *enjoy, finish, stop, keep*. *I enjoy cooking*.
K *Like, love, start* ikisini de alır: *I like swimming* ya da *I like to swim*.
K *Can, must, should* ardından ne *to* ne *-ing* gelir: *I can swim*.
K *Keep* geçmişte *kept* olur: *He kept working*.
X We decided to stay.|Kalmaya karar verdik.
X She finished working at six.|Altıda çalışmayı bitirdi.
X He loves playing with the dog.|Köpekle oynamaya bayılır.
T I enjoy to cook.|I enjoy cooking.|"Enjoy" ardından her zaman "-ing" gelir.
W enjoy, hope, decide, keep, stop, learn, together, talk
N t|*Want, need, hope, decide, learn, would like* ardından *to* + yalın fiil.
N g|*Enjoy, finish, stop, keep* ardından *-ing*.
N b|*Like, love, start* ikisini de alır.
N m|*Can, must, should* ardından yalın fiil gelir.
t I want ___ German.|to learn|learning|learn|t
t She enjoys ___.|swimming|to swim|swim|g
t We decided ___ at home.|to stay|staying|stay|t
t He finished ___ the book.|reading|to read|read|g
t You should ___ more.|sleep|to sleep|sleeping|m
t They hope ___ us soon.|to see|seeing|see|t
t Konuşmaya devam etti.|He kept talking.|He kept to talk.|He kept talk.|g
t Dans etmeyi severim.|I love dancing.|I love dance to.|I love to dancing.|b
g I need ___ buy some bread.|to|Biraz ekmek almam gerek.|t
g My father enjoys ___. (cook)|cooking|Babam yemek yapmaktan hoşlanır.|g
g Would you like ___ come with us?|to|Bizimle gelmek ister misin?|t
b Bir araba almak istiyoruz.|We want to buy a car.|buying|t
b Müzik dinlemekten hoşlanırım.|I enjoy listening to music.|listen|g
b Gitmeye karar verdi. (Elif)|She decided to go.|going|t
b Beklemek istemiyorum.|I don't want to wait.|waiting|t
c İngilizce öğrenmek istiyorum.|I want to learn English. / I would like to learn English.|t
c Okumaktan hoşlanırım.|I enjoy reading. / I like reading. / I love reading. / I like to read. / I love to read.|g
l I want to go.|I want to know.|He wants to go.|t
l She stopped working.|She started working.|She stopped walking.|g
l We like cooking.|We like cookies.|They like cooking.|b
e I hope to see you soon.|Umarım yakında görüşürüz.|t`,

'a36|Bir köpek, o köpek|"a" ve "the" farkı': `
D Elif|I saw a dog in the garden this morning.|Bu sabah bahçede bir köpek gördüm.
D Tom|Was the dog big?|Köpek büyük müydü?
D Elif|No, it was small. It had a red ball.|Hayır, küçüktü. Kırmızı bir topu vardı.
D Tom|Where is the ball now?|Top şimdi nerede?
D Elif|The dog took it home!|Köpek onu eve götürdü!
D Tom|I love dogs!|Köpeklere bayılırım!
K Bir şeyden ilk kez söz ederken *a* ya da *an* gelir: *I saw a dog*. Hangi köpek olduğu henüz belli değildir.
K İkinci kez söz ederken ya da hangisi olduğu belliyse *the* gelir: *The dog was small*.
K Dünyada tek olan şeylerde de *the* gelir: *the sun, the moon*.
K Genel konuşurken çoğul kelimenin önü boş kalır: *I love dogs* (köpekleri severim, hepsini).
K Meslek söylerken *a / an* gerekir: *She is a doctor*.
X Can you close the door?|Kapıyı kapatır mısın?
X He is an actor.|O bir oyuncu.
X Cats sleep a lot.|Kediler çok uyur.
T She is doctor.|She is a doctor.|Türkçede "doktor" yeter, İngilizcede meslekten önce "a" ya da "an" gelir.
W sun, moon, ball, actor, close, door, black, bird
N a|İlk kez söz edilen, herhangi bir şey: *a / an*.
N t|Hangisi olduğu belli ya da daha önce söylendi: *the*.
N u|Dünyada tek olan şey: *the sun, the moon*.
N g|Genel konuşurken çoğul kelime tek başına durur: I love dogs.
N j|Meslekten önce *a / an* gelir.
t I bought a shirt and a coat. ___ shirt was cheap.|The|A|An|t
t My brother is ___ teacher.|a|the|an|j
t ___ sun is very hot today.|The|A|An|u
t Köpekleri severim. (hepsini)|I like dogs.|I like the dog.|I like a dog.|g
t I have ___ idea! Let's go to the park.|an|the|a|a
t There is a man at the door. ___ man wants to see you.|The|A|An|t
t Kitaplar pahalıdır. (genel olarak)|Books are expensive.|The books are expensive.|A books are expensive.|g
t He is ___ actor.|an|a|the|j
g We have a cat and a dog. ___ cat is black.|The|Bir kedimiz ve bir köpeğimiz var. Kedi siyah.|t
g She is ___ nurse.|a|O bir hemşire.|j
g Look at ___ moon! It is beautiful.|the|Aya bak! Çok güzel.|u
b Babam bir şoför.|My father is a driver.|the|j
b Kediler süt sever.|Cats like milk.|the|g
b Pencereyi kapat lütfen.|Close the window, please. / Please close the window.|a|t
b Dün bir film izledim.|I watched a film yesterday. / Yesterday I watched a film.|an|a
c Ben bir doktorum.|I am a doctor.|j
c Kapıyı aç.|Open the door.|t
l I saw a bird.|I saw the bird.|I saw two birds.|a
l The door is open.|The door is old.|The doors are open.|t
l She is a teacher.|She is the teacher.|She was a teacher.|j
e The sun is hot.|Güneş sıcak.|u`,

'a37|Çünkü, ama, bu yüzden|Cümleleri birbirine bağlamak': `
D Anna|Why didn't you come to the party?|Partiye neden gelmedin?
D Can|I wanted to come, but I was sick.|Gelmek istedim ama hastaydım.
D Anna|Did you see a doctor?|Doktora göründün mü?
D Can|Yes, because my head hurt a lot.|Evet, çünkü başım çok ağrıyordu.
D Anna|Are you OK now?|Şimdi iyi misin?
D Can|Yes. I slept all day, so I feel better.|Evet. Bütün gün uyudum, bu yüzden daha iyiyim.
K *And* "ve", *but* "ama", *or* "ya da" demektir: *tea or coffee?*
K *Because* nedeni söyler: *I stayed at home because I was sick* (hastaydım diye evde kaldım).
K *So* sonucu söyler: *I was sick, so I stayed at home* (hastaydım, bu yüzden evde kaldım).
K *Because* ile *so* aynı cümlede birlikte kullanılmaz, biri yeter.
X I like tea, but I don't like coffee.|Çayı severim ama kahveyi sevmem.
X Do you want soup or salad?|Çorba mı istersin, salata mı?
X It was late, so we went home.|Geç olmuştu, bu yüzden eve gittik.
X I found my keys, so I'm happy.|Anahtarlarımı buldum, bu yüzden mutluyum.
T Because it rained, so we stayed at home.|It rained, so we stayed at home.|Neden "because" ile, sonuç "so" ile söylenir. İkisi bir arada olmaz.
W and, but, or, because, so, why, salad, umbrella
N c|*Because* ardından neden gelir.
N s|*So* ardından sonuç gelir.
N b|*But* zıt iki şeyi bağlar.
N o|*Or* seçenek sunar, *and* ekler.
N x|*Because* ile *so* aynı cümlede birlikte olmaz.
t I was tired, ___ I went to bed.|so|because|but|s
t I went to bed ___ I was tired.|because|so|or|c
t She is rich, ___ she isn't happy.|but|so|or|b
t Do you want tea ___ coffee?|or|but|so|o
t We didn't go out ___ it was cold.|because|so|but|c
t Yağmur yağdı, bu yüzden evde kaldık.|It rained, so we stayed at home.|Because it rained, so we stayed at home.|It rained, because we stayed at home.|x
t I have a sister ___ two brothers.|and|but|or|o
t It is raining, ___ take your umbrella.|so|because|or|s
g I like fish, ___ I don't like meat.|but|Balığı severim ama eti sevmem.|b
g He is happy ___ he found his keys.|because|Mutlu, çünkü anahtarlarını buldu.|c
g I missed the bus, ___ I was late.|so|Otobüsü kaçırdım, bu yüzden geç kaldım.|s
b Açım çünkü kahvaltı yapmadım.|I am hungry because I didn't have breakfast.|so|c
b Küçük ama pahalı.|It is small but expensive.|or|b
b Kalmak mı istersin, gitmek mi?|Do you want to stay or go? / Do you want to go or stay?|but|o
b Hastaydım, bu yüzden evde kaldım.|I was sick, so I stayed at home.|because|s
c Yorgunum ama mutluyum.|I am tired but happy. / I am tired but I am happy.|b
c Çay ya da kahve|tea or coffee|o
l I was late because I missed the bus.|I was late, so I missed the bus.|I was late, but I took the bus.|c
l It's old but good.|It's old and good.|It's cold but good.|b
l It was hot, so we swam.|It was hot, but we swam.|It was hot because we swam.|s
e I stayed at home because it rained.|Evde kaldım çünkü yağmur yağdı.|c`,

'a38|Biri kapıda|Biri, bir şey, hiç kimse': `
D Mary|Did you hear something?|Bir şey duydun mu?
D Ali|No, I didn't hear anything.|Hayır, hiçbir şey duymadım.
D Mary|I think someone is at the door.|Galiba kapıda biri var.
D Ali|There is nobody there. Everyone is asleep.|Orada kimse yok. Herkes uyuyor.
D Mary|Then what is that? Look, something is moving!|O zaman şu ne? Bak, bir şey hareket ediyor!
D Ali|It's nothing. It's only the cat!|Bir şey değil. Sadece kedi!
K *Someone* "biri", *something* "bir şey" demektir.
K Olumsuz cümlede ve çoğu soruda *any* ile başlar: *I didn't see anyone. Do you need anything?*
K *Nobody* "hiç kimse", *nothing* "hiçbir şey" zaten olumsuzdur, yanına *not* gelmez: *Nobody came*.
K *Everyone* "herkes", *everything* "her şey" anlamına gelir ama tekil sayılır: *Everyone is here*.
X Someone called you.|Biri seni aradı.
X I don't know anyone here.|Burada kimseyi tanımıyorum.
X Everything is ready.|Her şey hazır.
T Nobody didn't come.|Nobody came.|Türkçede "kimse gelmedi" deriz. İngilizcede "nobody" olumsuzu tek başına taşır.
W someone, something, anyone, anything, nobody, nothing, everyone, everything
N s|Olumlu cümlede *someone, something*.
N a|Olumsuz cümlede ve soruda *anyone, anything*.
N n|*Nobody, nothing* olumsuzdur, yanına ikinci bir *not* gelmez.
N e|*Everyone, everything* tekil sayılır: Everyone is here.
N k|*-one* ve *-body* kişi, *-thing* eşya içindir.
t ___ called me, but I don't know his name.|Someone|Something|Anything|k
t I'm not hungry. I don't want ___.|anything|nothing|something|a
t Everyone ___ here.|is|are|be|e
t Kimse gelmedi.|Nobody came.|Nobody didn't come.|Anybody came.|n
t I have ___ for you. Open the box!|something|someone|anyone|k
t There is ___ in the box. It is empty.|nothing|anything|nobody|n
t Do you know ___ in this city?|anyone|nobody|everything|a
t She is very kind. ___ loves her.|Everyone|Everything|Anything|k
g I didn't see ___ at school. It was Sunday.|anyone / anybody|Okulda kimseyi görmedim. Pazardı.|a
g There is ___ in my shoe!|something|Ayakkabımda bir şey var!|s
g Don't worry, ___ is ready.|everything|Merak etme, her şey hazır.|e
b Biri telefonumu aldı.|Someone took my phone.|anyone|s
b Hiçbir şey görmedim.|I didn't see anything.|nothing|a
b Herkes mutlu.|Everyone is happy.|are|e
b Evde kimse yok.|There is nobody at home.|not|n
c Kimse bilmiyor.|Nobody knows. / No one knows.|n
c Bir şey yemek istiyorum.|I want to eat something. / I would like to eat something. / I want something to eat. / I would like something to eat.|s
l Someone called you.|Nobody called you.|Someone told you.|s
l Everything is OK.|Everyone is OK.|Nothing is OK.|k
l I don't need anything.|I don't need anyone.|I need everything.|a
e Nobody is at home.|Evde kimse yok.|n`,

'a39|Dikkatli sür|Bir işi nasıl yaptığını söylemek': `
D Elif|Please drive slowly. The road is dangerous.|Lütfen yavaş sür. Yol tehlikeli.
D Tom|Don't worry, I always drive carefully.|Merak etme, hep dikkatli sürerim.
D Elif|You drive well, but too fast!|İyi sürüyorsun ama fazla hızlı!
D Tom|OK, OK. Now speak quietly, the baby is sleeping.|Tamam, tamam. Şimdi sessiz konuş, bebek uyuyor.
D Elif|She sleeps so easily!|Ne kadar kolay uyuyor!
D Tom|Yes, but she wakes up quickly too.|Evet ama çabuk da uyanıyor.
K Bir eşyayı ya da kişiyi anlatan kelime sıfattır: *a slow bus*. İşin nasıl yapıldığını anlatırken çoğuna *-ly* eklenir: *drive slowly*.
K Yazım: *easy → easily*, *happy → happily*. Sondaki *-y*, *-i* olur.
K Bazıları değişmez: *fast → fast*, *hard → hard*. *Good* ise *well* olur: *She sings well*.
K *Be* fiilinden sonra sıfat kalır: *He is quiet*, ama *He speaks quietly*.
X She sings beautifully.|Çok güzel şarkı söyler.
X They worked hard.|Çok çalıştılar.
X He ran fast and found us easily.|Hızlı koştu ve bizi kolayca buldu.
X Read the question carefully.|Soruyu dikkatlice oku.
T She speaks English good.|She speaks English well.|Bir işin nasıl yapıldığını "good" değil "well" anlatır.
W slowly, quickly, careful, quiet, loud, hard, well, road, football
N l|İşin nasıl yapıldığını söylerken *-ly* eklenir: drive slowly.
N y|Yazım: *easy → easily*, *happy → happily*.
N i|*Fast* ve *hard* değişmez.
N w|*Good* sıfattır, işi anlatırken *well* gelir.
N b|*Be* fiilinden sonra sıfat gelir: He is quiet.
t He drives very ___.|slowly|slow|slower|l
t She plays football ___.|well|good|goodly|w
t My father works ___.|hard|hardly|good|i
t The children are ___.|quiet|quietly|more quietly|b
t We found the house ___.|easily|easyly|easy|y
t Yavaş konuş lütfen.|Speak slowly, please.|Speak slow, please.|Slowly speaks, please.|l
t He runs very ___.|fast|fastly|faster|i
t This cake is ___.|good|well|goodly|b
g Please read it ___. (careful)|carefully|Lütfen onu dikkatlice oku.|l
g She sings very ___. (good)|well|Çok iyi şarkı söyler.|w
g They live ___. (happy)|happily|Mutlu yaşıyorlar.|y
b İngilizceyi iyi konuşuyorsun.|You speak English well.|better|w
b Bebek sessizce uyuyor.|The baby is sleeping quietly. / The baby is quietly sleeping.|quiet|l
b Bu otobüs yavaş.|This bus is slow.|slowly|b
b Çok hızlı koştu. (Tom)|He ran very fast.|quick|i
c Dikkatli sür.|Drive carefully.|l
c Çok çalışıyorum.|I work hard. / I work very hard. / I work a lot. / I am working hard. / I study hard. / I study a lot. / I am studying hard.|i
l He speaks quietly.|He speaks quickly.|She speaks quietly.|l
l She cooks well.|She cooks a lot.|He cooks well.|w
l They walked slowly.|They worked slowly.|They walk slowly.|l
e She did it easily.|Bunu kolayca yaptı.|y`,

'a40|Yan evde oturan kadın|İnsanları ve eşyaları tarif etmek': `
D Can|Who is that man?|Şu adam kim?
D Emma|He is the man who lives next door.|Yan evde oturan adam.
D Can|And the woman who is talking to him?|Peki onunla konuşan kadın?
D Emma|She works in the shop that sells flowers.|Çiçek satan dükkânda çalışıyor.
D Can|Is that the place where you bought the roses?|Gülleri aldığın yer orası mı?
D Emma|Yes! It's the best shop in the street.|Evet! Sokaktaki en iyi dükkân.
K Türkçede "yan evde oturan adam" deriz, açıklama önce gelir. İngilizcede önce *the man*, sonra açıklama gelir: *the man who lives next door*.
K Kişi için *who*, eşya için *which* ya da *that* kullanılır: *the shop that sells flowers*. *That* kişi için de olur.
K Yer için *where*: *the place where I work* (çalıştığım yer).
K *Who* ya da *that* işi yapanın yerine geçer, ardından bir de *he, she, it* gelmez.
X I have a friend who lives in Canada.|Kanada'da yaşayan bir arkadaşım var.
X This is the book that I read.|Okuduğum kitap bu.
X This is the school where we met.|Tanıştığımız okul bu.
X That is the city where I was born.|Doğduğum şehir orası.
T the man who he lives next door|the man who lives next door|"Who" zaten "he" yerine geçer, ikisi birlikte olmaz.
W who, which, that, where, man, woman, girl, place, sell, flower
N p|Kişi için *who* (ya da *that*).
N t|Eşya için *which* ya da *that*, *who* değil.
N w|Yer için *where*.
N d|*Who, that* ardından ikinci bir *he, she, it* gelmez.
N o|Önce kişi ya da eşya, sonra açıklaması gelir.
t I know a man ___ makes shoes.|who|which|where|p
t This is the house ___ I was born.|where|who|which|w
t I want a phone ___ is cheap.|that|who|where|t
t Yan evde oturan kadın|the woman who lives next door|the woman who she lives next door|lives next door the woman|d
t The bus ___ goes to the city is late.|which|who|where|t
t Çalıştığım yer|the place where I work|the place who I work|where I work the place|w
t The girl ___ called you is my sister.|who|which|where|p
t Kitap satan dükkân|the shop that sells books|the shop that it sells books|sells books the shop|d
g I have a friend ___ speaks German.|who / that|Almanca konuşan bir arkadaşım var.|p
g It is a shop ___ sells old books.|that / which|Eski kitaplar satan bir dükkân.|t
g This is the park ___ we play football.|where|Futbol oynadığımız park bu.|w
b Beni arayan adam|the man who called me|he|d
b Yemek yediğimiz restoran|the restaurant where we ate|who|w
b Bankada çalışan bir arkadaşım var.|I have a friend who works in a bank.|which|p
b Çiçek satan dükkân nerede?|Where is the shop that sells flowers?|who|t
c Kanada'da yaşayan bir arkadaşım var.|I have a friend who lives in Canada. / I have a friend that lives in Canada. / I have got a friend who lives in Canada.|p
c Çalıştığım yer burası.|This is the place where I work. / This is where I work. / The place where I work is here.|w
l the man who lives here|the man who left here|the men who live here|p
l This is the shop that sells milk.|This is the shop that sells meat.|This is the shop where I buy milk.|t
l This is the place where we met.|This is the place where we ate.|This is the plate that we made.|w
e She is the woman who helped me.|O, bana yardım eden kadın.|o`,

'a41|Az önce bitirdim|Az önce, çoktan, henüz': `
D Anna|Have you finished your homework yet?|Ödevini bitirdin mi?
D Can|Yes, I have already done it.|Evet, çoktan yaptım.
D Anna|And your sister?|Peki kız kardeşin?
D Can|She hasn't started yet. She has just come home.|O daha başlamadı. Eve yeni geldi.
D Anna|Has she eaten?|Yemek yedi mi?
D Can|Not yet. Dinner has just arrived!|Henüz değil. Yemek az önce geldi!
K *Just* "az önce, yeni" demektir: *I have just finished* (az önce bitirdim).
K *Already* "çoktan, bile" demektir: *She has already left* (çıktı bile).
K *Yet* soruda "artık …-di mi", olumsuzda "henüz" anlamı verir ve cümlenin sonuna gelir: *Have you eaten yet? I haven't eaten yet.*
K *Just* ve *already*, *have / has* ile fiilin arasına girer.
K Üçüncü hâller: *do → done, go → gone, come → come, leave → left, lose → lost, pay → paid*.
X He has just gone out.|Az önce dışarı çıktı.
X We have already seen this film.|Bu filmi zaten gördük.
X The bus hasn't come yet.|Otobüs henüz gelmedi.
T I didn't finish yet.|I haven't finished yet.|"Henüz bitirmedim" şu ana bağlıdır, bu yüzden "haven't" ve üçüncü hâl gelir.
W just, already, yet, finish, leave, lose, homework
N j|"Az önce, yeni" → *just*.
N a|"Çoktan, bile, zaten" → *already*.
N y|Soruda ve olumsuzda *yet*, cümlenin sonunda.
N o|*Just* ve *already*, *have / has* ile fiilin arasına girer.
N v|*Have / has* ardından fiilin üçüncü hâli gelir.
t I haven't finished ___.|yet|already|just|y
t She isn't here. She has ___ left.|already|yet|ever|a
t Have you eaten ___?|yet|just|never|y
t Az önce geldim.|I have just come.|I just have come.|I have come yet.|o
t He has just ___ his keys.|lost|lose|losing|v
t Bu kitabı zaten okudum.|I have already read this book.|I have yet read this book.|I already have reading this book.|a
t The film ___ started yet.|hasn't|didn't|isn't|y
t They have already ___ home.|gone|went|go|v
g We have ___ arrived. We are still at the door.|just|Yeni geldik. Hâlâ kapıdayız.|j
g He hasn't called me ___.|yet|Beni henüz aramadı.|y
g I have already ___ my homework. (do)|done|Ödevimi çoktan yaptım.|v
b Otobüs az önce geldi.|The bus has just arrived.|yet|j
b Henüz yemek yemedim.|I haven't eaten yet.|already|y
b O filmi zaten gördük.|We have already seen that film.|yet|a
b Ödevini bitirdin mi?|Have you finished your homework yet?|did|y
c Henüz başlamadım.|I haven't started yet. / I have not begun yet.|y
c Az önce çıktı. (Elif)|She has just left. / She just left. / She has just gone out. / She just went out.|j
l She has just called.|She has just come.|He has just called.|j
l I've already paid.|I've already played.|I haven't paid.|a
l They haven't left yet.|They have already left.|They haven't lost yet.|y
e The train has already left.|Tren çoktan kalktı.|a`,

'a42|Bu ev ne zaman yapıldı?|Edilgen: yapılır, yapıldı': `
D Emma|This bridge is beautiful. When was it built?|Bu köprü çok güzel. Ne zaman yapıldı?
D Ali|It was built in 1973.|1973'te yapıldı.
D Emma|And that old house?|Ya şu eski ev?
D Ali|It was used as a school. Now coffee is sold there.|Okul olarak kullanılırdı. Şimdi orada kahve satılıyor.
D Emma|Is it cleaned every day? It looks great!|Her gün temizleniyor mu? Harika görünüyor!
D Ali|Yes, and the walls were painted last year.|Evet, duvarlar da geçen yıl boyandı.
K Kimin yaptığı önemli değilse ya da bilinmiyorsa "-ıl, -ın" deriz: *yapıldı, satılır*. İngilizcede *be* ve fiilin üçüncü hâli gelir.
K Geniş zaman: *am / is / are* + üçüncü hâl: *Coffee is sold here* (burada kahve satılır).
K Geçmiş zaman: *was / were* + üçüncü hâl: *It was built in 1973*.
K Yapan kişiyi söylemek istersen *by* gelir: *This book was written by my father*.
K Üçüncü hâller: *make → made, build → built, sell → sold, write → written, steal → stolen, speak → spoken*.
X English is spoken here.|Burada İngilizce konuşulur.
X My phone was stolen.|Telefonum çalındı.
X These shoes are made in Turkey.|Bu ayakkabılar Türkiye'de yapılıyor.
T This house built in 1990.|This house was built in 1990.|Ev kendini yapmadı. "Yapıldı" demek için "was" gerekir.
W build, make, steal, clean, paint, bridge, wall, by
N b|Edilgen cümlede *be* şart: *is / are* ya da *was / were*.
N v|*Be* ardından fiilin üçüncü hâli gelir: made, built, sold.
N p|Geçmişte olduysa *was / were*, genelde oluyorsa *is / are*.
N y|Yapan kişi *by* ile söylenir.
N n|Çoğul şeyle *are / were* gelir.
t This bridge ___ built in 1973.|was|is|did|p
t English is ___ in many countries.|spoken|speak|spoke|v
t My bag was ___ yesterday.|stolen|stole|steal|v
t These cars ___ made in Germany.|are|is|do|n
t This book was written ___ my teacher.|by|from|with|y
t Ev geçen yıl satıldı.|The house was sold last year.|The house sold by last year.|The house is sold last year.|p
t The rooms ___ cleaned every day.|are|did|is|n
t Burada kahve satılır.|Coffee is sold here.|Coffee is selling here.|Coffee sells by here.|b
g The windows ___ cleaned yesterday.|were|Pencereler dün temizlendi.|n
g This cake was ___ by my mother. (make)|made|Bu keki annem yaptı.|v
g The letter was written ___ a child.|by|Mektup bir çocuk tarafından yazıldı.|y
b Telefonum çalındı.|My phone was stolen.|did|b
b Bu ayakkabılar Türkiye'de yapılıyor.|These shoes are made in Turkey.|is|n
b Okul ne zaman yapıldı?|When was the school built?|did|p
b Duvarlar geçen yıl boyandı.|The walls were painted last year. / Last year the walls were painted.|was|n
c Burada İngilizce konuşulur.|English is spoken here.|v
c Bu ev 1990'da yapıldı.|This house was built in 1990. / This house was made in 1990.|p
l It was sold.|It was old.|It is sold.|p
l The car was stolen.|The car was sold.|The card was stolen.|v
l They are made in Turkey.|They were made in Turkey.|They are paid in Turkey.|p
e The room is cleaned every day.|Oda her gün temizlenir.|b`,

'a43|Evde olabilir|Belki, kesin, olamaz': `
D Tom|Where is Elif? She isn't answering her phone.|Elif nerede? Telefonuna cevap vermiyor.
D Mary|She might be at work.|İşte olabilir.
D Tom|She can't be at work. It's Sunday!|İşte olamaz. Bugün pazar!
D Mary|Then she must be asleep. She was very tired.|O zaman uyuyordur. Çok yorgundu.
D Tom|Look, her light is on. She must be at home.|Bak, ışığı açık. Kesin evdedir.
D Mary|You may be right. Knock on the door!|Haklı olabilirsin. Kapıyı çal!
K Emin değilsen *might* ya da *may*: *She might be at home* (evde olabilir).
K Neredeyse eminsen *must*: *She must be tired* (yorgun olmalı, kesin yorgundur).
K Olmadığından eminsen *can't*: *It can't be true* (doğru olamaz).
K Hepsinden sonra yalın fiil gelir: *might be, must be, can't be*. "Olmayabilir" → *might not*.
X It might rain tonight.|Bu gece yağmur yağabilir.
X You must be hungry.|Acıkmış olmalısın.
X He might not come.|Gelmeyebilir.
T She mustn't be at home. The lights are off.|She can't be at home. The lights are off.|"Olamaz" derken "mustn't" değil "can't" kullanılır. "Mustn't" yasaktır.
W might, may, must, true, light, answer, asleep, knock
N m|Emin değilsen *might / may*: olabilir.
N k|Neredeyse eminsen *must*: olmalı, kesin öyledir.
N c|Olmadığından eminsen *can't*: olamaz.
N f|Ardından yalın fiil gelir: ne *to* ne *-s*.
N n|"-meyebilir" → *might not / may not*.
t She worked all day. She ___ be tired.|must|can't|might not|k
t Take an umbrella. It ___ rain.|might|can't|must to|m
t That ___ be Tom. He is in Canada now!|can't|must|may|c
t He might ___ late.|be|is|to be|f
t Evde olabilir.|She might be at home.|She might is at home.|She must to be at home.|m
t Bu doğru olamaz.|This can't be true.|This mustn't be true.|This might be true.|c
t I'm not sure. I ___ come tomorrow.|may not|can't be|must|n
t They have three houses. They ___ be rich.|must|can't|may not|k
g You didn't eat lunch. You ___ be hungry.|must|Öğle yemeği yemedin. Acıkmış olmalısın.|k
g I don't know where he is. He ___ be at school.|might / may / could|Nerede bilmiyorum. Okulda olabilir.|m
g It ___ be nine o'clock! It is still dark.|can't / cannot|Saat dokuz olamaz! Hava hâlâ karanlık.|c
b Yarın kar yağabilir.|It might snow tomorrow. / Tomorrow it might snow.|is|m
b Yorgun olmalısın.|You must be tired.|are|k
b Partiye gelmeyebilirim.|I might not come to the party.|don't|n
b O kadın öğretmenimiz olamaz.|That woman can't be our teacher.|mustn't|c
c Evde olabilirler.|They might be at home. / They may be at home. / They could be at home. / Maybe they are at home. / They might be home. / They may be home.|m
c Bu doğru olamaz.|This can't be true. / That can't be true. / It can't be true.|c
l He must be at home.|He might be at home.|He can't be at home.|k
l It might snow.|It might not snow.|It must snow.|m
l She can't be sick.|He can't be sick.|She must be sick.|c
e They must be asleep.|Uyuyor olmalılar.|k`,

'a44|Param olsaydı|Hayal kurmak: olsa, yapardım': `
D Can|What would you do if you had a lot of money?|Çok paran olsa ne yapardın?
D Emma|I would travel around the world.|Dünyayı gezerdim.
D Can|Would you stop working?|Çalışmayı bırakır mıydın?
D Emma|No, I wouldn't. I like my job. And you?|Hayır, bırakmazdım. İşimi seviyorum. Ya sen?
D Can|If I were rich, I would buy a house near the sea.|Zengin olsam denize yakın bir ev alırdım.
D Emma|If I were you, I would start saving now!|Yerinde olsam şimdiden para biriktirmeye başlardım!
K Gerçek olmayan bir şeyi hayal ederken *if* bölümünde geçmiş zaman, öteki bölümde *would* ve yalın fiil gelir: *If I had a car, I would drive to work*.
K Geçmiş zaman kullanılır ama anlam geçmiş değildir, şimdi ya da gelecektir.
K *Be* fiili çoğunlukla herkesle *were* olur: *If I were rich…*
K Öğüt verirken *If I were you* "yerinde olsam" demektir.
K Gerçekten olabilecek şeyde *will* kalır: *If it rains, I will stay at home*.
X If he had time, he would help us.|Vakti olsa bize yardım ederdi.
X If I knew her name, I would tell you.|Adını bilsem sana söylerdim.
X I wouldn't do that.|Ben onu yapmazdım.
X Where would you live if you could choose?|Seçebilsen nerede yaşardın?
T If I would have money, I would buy it.|If I had money, I would buy it.|"If" bölümüne "would" girmez, orada geçmiş zaman gelir.
W would, if, choose, save, travel, money, rich, lottery
N p|Hayal ederken *if* bölümünde geçmiş zaman gelir.
N w|Öteki bölümde *would* ve yalın fiil gelir.
N b|*Be* fiili burada *were* olur: If I were rich.
N y|"Yerinde olsam" → *If I were you*.
N r|Gerçekten olabilecek şeyde geniş zaman ve *will* gelir.
t If I ___ a car, I would drive to work.|had|have|would have|p
t If I were rich, I ___ buy a big house.|would|will|am|w
t If I ___ you, I would see a doctor.|were|am|will be|y
t If he knew the answer, he would ___ us.|tell|told|tells|w
t Vaktim olsa sana yardım ederdim.|If I had time, I would help you.|If I have time, I would help you.|If I would have time, I helped you.|p
t Look at the sky! If it rains, we ___ stay at home.|will|would|did|r
t What would you ___ if you were rich?|do|did|doing|w
t If she ___ here, she would be happy.|were|is|would be|b
g If I had more money, I ___ travel more.|would / 'd|Daha çok param olsa daha çok gezerdim.|w
g If I ___ you, I would wait.|were|Yerinde olsam beklerdim.|y
g If we ___ near the sea, we would swim every day. (live)|lived|Denize yakın yaşasak her gün yüzerdik.|p
b Zengin olsam çalışmazdım.|If I were rich, I wouldn't work. / I wouldn't work if I were rich.|don't|b
b Ne yapardın?|What would you do?|did|w
b Yerinde olsam onu almazdım.|If I were you, I wouldn't buy it. / I wouldn't buy it if I were you.|am|y
b Daha çok uyusa yorgun olmazdı. (Ali)|If he slept more, he wouldn't be tired. / He wouldn't be tired if he slept more.|sleeps|p
c Yerinde olsam giderdim.|If I were you, I would go. / I would go if I were you.|y
c Param olsa bir araba alırdım.|If I had money, I would buy a car. / I would buy a car if I had money. / If I had the money, I would buy a car.|p
l I would help you.|I will help you.|I wouldn't help you.|w
l If I had a dog, I'd be happy.|If I had a dog, I'll be happy.|If I have a dog, I'm happy.|p
l She wouldn't go.|She would go.|She won't go.|w
e If I were you, I would stay.|Yerinde olsam kalırdım.|y`,

'a45|Geleceğini söyledi|Birinin dediğini aktarmak': `
D Mary|Did you talk to Ali?|Ali'yle konuştun mu?
D Tom|Yes. He said that he was busy.|Evet. Meşgul olduğunu söyledi.
D Mary|Is he coming to the party?|Partiye geliyor mu?
D Tom|He told me that he would come later.|Bana daha sonra geleceğini söyledi.
D Mary|Did he ask about me?|Beni sordu mu?
D Tom|Yes, he asked where you were!|Evet, nerede olduğunu sordu!
K Birinin sözünü aktarırken fiil çoğunlukla bir adım geçmişe gider: *"I am busy" → He said that he was busy*.
K *is → was, have → had, will → would, can → could*. Kişi de değişir: *I → he, she*.
K *Say* ardından doğrudan söz gelir, *tell* ardından kime söylendiği: *He said that… He told me that…*
K *That* atılabilir: *He said he was tired*.
K Soruyu aktarırken sıra düz cümle gibidir: *He asked where you were*. Evet ya da hayır sorusunda *if* gelir: *She asked if I was OK*.
X She said she was tired.|Yorgun olduğunu söyledi.
X He told us that he could swim.|Bize yüzebildiğini söyledi.
X They asked if we were ready.|Hazır olup olmadığımızı sordular.
T He said me that he was busy.|He told me that he was busy.|"Said" ardından kişi gelmez. Kişi varsa "told" kullanılır.
W say, tell, ask, busy, later, ready, message
N s|*Said* ardından kişi gelmez.
N t|*Told* ardından kime söylendiği gelir: told me.
N p|Aktarırken fiil geçmişe kayar: am → was, have → had.
N w|*will → would*, *can → could*.
N q|Aktarılan soruda sıra düzdür: where you were. Evet ya da hayır sorusunda *if*.
t He ___ me that he was tired.|told|said|asked to|t
t She ___ that she was hungry.|said|told|told to|s
t "I am sick." He said that he ___ sick.|was|be|were|p
t "I will call you." She said that she ___ call me.|would|will to|was|w
t She asked me where I ___.|lived|do live|did I live|q
t Meşgul olduğunu söyledi. (Tom)|He said that he was busy.|He told that he was busy.|He said me that he was busy.|s
t "I can drive." He said that he ___ drive.|could|can to|would can|w
t Hazır olup olmadığımı sordu. (Elif)|She asked if I was ready.|She asked was I ready if.|She asked that I was ready.|q
g They ___ us that the shop was closed.|told|Bize dükkânın kapalı olduğunu söylediler.|t
g He asked ___ I was OK.|if / whether|İyi olup olmadığımı sordu.|q
g "I have a car." She said that she ___ a car.|had|Arabası olduğunu söyledi.|p
b Bana yorgun olduğunu söyledi. (Elif)|She told me that she was tired.|said|t
b Geç kalacağını söyledi. (Ali)|He said that he would be late.|told|w
b Nerede olduğumuzu sordular.|They asked where we were.|did|q
b Yüzebildiğini söyledi. (Tom)|He said that he could swim.|told|w
c Meşgul olduğunu söyledi. (Tom)|He said that he was busy. / He said he was busy.|p
c Bana geleceğini söyledi. (Elif)|She told me that she would come. / She told me she would come. / She said to me that she would come.|w
l He said he was tired.|He said he was hired.|She said she was tired.|p
l She told me to wait.|She told them to wait.|She told me the way.|t
l They asked if I was ready.|They asked if he was ready.|They asked if I was reading.|q
e She said that she was busy.|Meşgul olduğunu söyledi.|p`,

'a46|Artık alıştım|Alışkın olmak ve alışmak': `
D Emma|You moved to London last year. Do you like it?|Geçen yıl Londra'ya taşındın. Seviyor musun?
D Can|Yes, but I'm not used to the weather yet.|Evet ama havaya henüz alışkın değilim.
D Emma|Are you used to driving on the left?|Soldan araba kullanmaya alışkın mısın?
D Can|I'm getting used to it. It was very strange at first.|Alışıyorum. Başta çok garipti.
D Emma|And the food?|Ya yemekler?
D Can|I used to hate it. Now I like it!|Eskiden nefret ederdim. Şimdi seviyorum!
K *Be used to* "alışkın olmak" demektir: *I am used to the noise* (gürültüye alışkınım).
K Ardından isim ya da *-ing* gelir: *I am used to getting up early*.
K *Get used to* "alışmak" demektir, bir değişimi anlatır: *You will get used to it* (alışırsın).
K *Used to* tek başınaysa "eskiden yapardım" demektir ve yalın fiil alır: *I used to live here*.
X She is used to working at night.|Gece çalışmaya alışkın.
X I can't get used to this phone.|Bu telefona alışamıyorum.
X We used to live in a village.|Eskiden bir köyde yaşardık.
T I am used to get up early.|I am used to getting up early.|"Alışkın olmak" derken "to" ardından "-ing" gelir.
W used to, noise, strange, weather, move, hate, village
N b|"Alışkın olmak" → *be used to*.
N g|"Alışmak" → *get used to*, bir değişimi anlatır.
N i|*Be / get used to* ardından isim ya da *-ing* gelir.
N p|"Eskiden yapardım" → *used to* ve yalın fiil, *be* yok.
N n|Olumsuzda *not*, *be* fiilinden sonra gelir: I'm not used to it.
t I am used to ___ early.|getting up|get up|got up|i
t She ___ used to the noise. She sleeps well.|is|does|has|b
t I used to ___ in a village when I was a child.|live|living|lived|p
t Don't worry, you will ___ used to it.|get|be get|getting|g
t Soğuk havaya alışkınım.|I am used to cold weather.|I used to cold weather.|I use to cold weather.|b
t Eskiden süt içerdim.|I used to drink milk.|I am used to drink milk.|I am used to drinking milk.|p
t He isn't used to ___ alone.|living|live|lives|i
t We ___ used to this city yet.|aren't|don't|didn't|n
g She is used to ___ at night. (work)|working|Gece çalışmaya alışkın.|i
g It was hard, but I am ___ used to it now.|getting|Zordu ama artık alışıyorum.|g
g My father used to ___ a red car. (have)|have|Babamın eskiden kırmızı bir arabası vardı.|p
b Gürültüye alışkınım.|I am used to the noise.|use|b
b Yeni işine alışıyor. (Elif)|She is getting used to her new job.|get|g
b Erken kalkmaya alışkın değiliz.|We are not used to getting up early.|get|n
b Eskiden burada yaşardım.|I used to live here.|am|p
c Buna alışacaksın.|You will get used to it. / You'll get used to this. / You are going to get used to it.|g
c Yalnız yaşamaya alışkınım.|I am used to living alone. / I am used to living on my own.|i
l I'm used to it.|I used it.|I'm using it.|b
l We're getting used to the noise.|We aren't used to the noise.|We're getting used to the nurse.|g
l He used to drive to work.|He's used to driving to work.|He has to drive to work.|p
e She is used to cold weather.|Soğuk havaya alışkın.|b`,

'a47|Biz varınca tren gitmişti|Geçmişten önceki geçmiş': `
D Tom|Did you catch the train yesterday?|Dün trene yetiştin mi?
D Mary|No. When I got to the station, it had already left.|Hayır. İstasyona vardığımda çoktan kalkmıştı.
D Tom|Oh no! Why were you late?|Olamaz! Neden geç kaldın?
D Mary|I had forgotten my ticket, so I went back home.|Biletimi unutmuştum, bu yüzden eve geri döndüm.
D Tom|Had you ever missed a train before?|Daha önce hiç tren kaçırmış mıydın?
D Mary|Never! I had never been late before.|Hiç! Daha önce hiç geç kalmamıştım.
K Geçmişte iki olay varsa, daha önce olanı *had* ve fiilin üçüncü hâliyle söyleriz: *The train had left* (tren gitmişti).
K Sonra olan geçmiş zamanda kalır: *When I arrived, the train had left*.
K *Had* herkesle aynıdır: *I had, she had, they had*. Olumsuzu *hadn't*.
K *Already, never, before* ile çok kullanılır: *I had never seen snow before*.
K Üçüncü hâller: *forget → forgotten, see → seen, eat → eaten, leave → left, meet → met, go → gone*.
X She was sad because she had lost her cat.|Üzgündü çünkü kedisini kaybetmişti.
X We hadn't met before the party.|Partiden önce tanışmamıştık.
X When he called, I had already eaten.|O aradığında ben çoktan yemiştim.
T When I arrived, the film has started.|When I arrived, the film had started.|İki olay da geçmişte. Önce olan için "has" değil "had" gerekir.
W catch, miss, forget, arrive, before, station, ticket
N h|Daha önce olan olay *had* alır.
N v|*Had* ardından fiilin üçüncü hâli gelir.
N s|Sonra olan olay düz geçmiş zamanda kalır.
N n|Olumsuzu *hadn't* ya da *had never*.
N o|*Already* ve *never*, *had* ile fiilin arasına girer.
t When we arrived, the film ___ already started.|had|has|was|h
t I was hungry because I hadn't ___ lunch.|eaten|ate|eat|v
t When she ___ home, everyone had gone.|got|had get|gets|s
t They ___ met before the party.|hadn't|haven't|don't|n
t He had ___ his keys, so he couldn't open the door.|lost|lose|losing|v
t O aradığında çoktan yemiştim. (Tom)|When he called, I had already eaten.|When he had called, I already eat.|When he calls, I have already eaten.|h
t Daha önce hiç kar görmemiştim.|I had never seen snow before.|I had seen never snow before.|I have never saw snow before.|o
t The shop was closed. Everybody had ___ home.|gone|went|go|v
g The bus ___ left when I got to the station.|had|İstasyona vardığımda otobüs gitmişti.|h
g She was late because she had ___ her ticket. (forget)|forgotten|Geç kaldı çünkü biletini unutmuştu.|v
g When he ___, we had already eaten. (arrive)|arrived|O vardığında biz çoktan yemiştik.|s
b Tren çoktan gitmişti.|The train had already left.|has|h
b Daha önce tanışmamıştık.|We had not met before.|have|n
b Telefonumu evde bırakmıştım.|I had left my phone at home.|leave|v
b Film başlamıştı.|The film had started.|has|h
c Onu daha önce görmemiştim. (Tom)|I had not seen him before. / I had never seen him before. / I'd never seen him before. / I'd not seen him before.|n
c Anahtarlarını kaybetmişti. (Elif)|She had lost her keys. / She'd lost her keys.|h
l She had left.|She has left.|She had slept.|h
l We hadn't eaten.|We haven't eaten.|We had eaten.|n
l They had never met.|They have never met.|They had never left.|h
e I had already finished.|Çoktan bitirmiştim.|h`,

'a48|Yağmur yağsa da|Rağmen, ama yine de': `
D Anna|Did you enjoy the picnic?|Piknik hoşuna gitti mi?
D Ali|Yes, although it rained all day.|Evet, bütün gün yağmur yağmasına rağmen.
D Anna|Did you stay there in spite of the rain?|Yağmura rağmen orada mı kaldınız?
D Ali|We did! It was cold. However, everyone was happy.|Kaldık! Hava soğuktu. Ama yine de herkes mutluydu.
D Anna|Although I love picnics, I hate rain.|Pikniği sevsem de yağmurdan nefret ederim.
D Ali|Then come with us in summer!|O zaman yazın bizimle gel!
K *Although* "-e rağmen, -se de" demektir. Ardından tam cümle gelir: *Although it was cold, we went out*.
K *In spite of* ve *despite* aynı anlamdadır ama ardından isim gelir: *in spite of the rain, despite the rain*.
K *Despite* tek başına kullanılır, yanına *of* gelmez.
K *However* "ama, yine de" demektir. Yeni bir cümle başlatır ve ardından virgül gelir: *It was late. However, we didn't stop*.
K Türkçedeki gibi "rağmen" ile "ama"yı birlikte kullanma: *Although* varsa *but* yok.
X Although he is rich, he isn't happy.|Zengin olmasına rağmen mutlu değil.
X We played football in spite of the snow.|Kara rağmen futbol oynadık.
X The hotel was old. However, it was clean.|Otel eskiydi. Yine de temizdi.
T Although it was late, but we stayed.|Although it was late, we stayed.|"Although" varken "but" kullanılmaz, biri yeter.
W although, however, despite, in spite of, enjoy, picnic, rain
N a|*Although* ardından tam cümle gelir: özne ve fiil.
N s|*In spite of* ve *despite* ardından isim gelir.
N h|*However* yeni cümle başlatır, ardından virgül gelir.
N b|*Although* varsa *but* kullanılmaz.
N d|*Despite* yanına *of* almaz.
t ___ it was raining, we went out.|Although|Despite|In spite of|a
t We went out ___ the rain.|in spite of|although|however|s
t The film was long. ___, I liked it.|However|Although|Despite|h
t Although she was tired, ___ to work.|she went|but she went|however she went|b
t He passed the exam ___ his bad English.|despite|despite of|although|d
t Geç olmasına rağmen uyumadık.|Although it was late, we didn't sleep.|Although it was late, but we didn't sleep.|Despite it was late, we didn't sleep.|a
t Soğuğa rağmen yüzdük.|We swam in spite of the cold.|We swam although the cold.|We swam in spite the cold.|s
t ___ he has a car, he walks to work.|Although|However|In spite of|a
g ___ I was hungry, I didn't eat.|although / though / even though|Aç olmama rağmen yemedim.|a
g We played football in ___ of the snow.|spite|Kara rağmen futbol oynadık.|s
g The hotel was small. ___, it was very clean.|however / still / nevertheless|Otel küçüktü. Yine de çok temizdi.|h
b Zengin olmasına rağmen mutlu değil. (Ali)|Although he is rich, he isn't happy. / He isn't happy although he is rich.|but|b
b Yağmura rağmen yürüdük.|We walked despite the rain. / Despite the rain we walked.|of|d
b Yorgun olmama rağmen çalıştım.|Although I was tired, I worked. / I worked although I was tired.|but|a
b Kara rağmen geldiler.|They came in spite of the snow. / In spite of the snow they came.|although|s
c Yağmura rağmen dışarı çıktık.|We went out in spite of the rain. / We went out despite the rain. / In spite of the rain, we went out. / Despite the rain, we went out.|s
c Geç olmasına rağmen kaldım.|Although it was late, I stayed. / I stayed although it was late. / Though it was late, I stayed. / Even though it was late, I stayed. / I stayed even though it was late.|a
l Although it was cold, we swam.|Although it was old, we swam.|Because it was cold, we swam.|a
l We went out despite the rain.|We went out before the rain.|We went out after the rain.|s
l However, she was happy.|However, he was happy.|However, she was hungry.|h
e Although he was tired, he came.|Yorgun olmasına rağmen geldi.|a`,

'a49|O kadar güzeldi ki|Öyle ki: so ve such': `
D Mary|How was your holiday?|Tatilin nasıldı?
D Ali|It was so good that I didn't want to come back!|O kadar güzeldi ki geri dönmek istemedim!
D Mary|Did you like the hotel?|Oteli beğendin mi?
D Ali|Yes, it was such a beautiful hotel.|Evet, öyle güzel bir oteldi ki.
D Mary|Was it expensive?|Pahalı mıydı?
D Ali|No! It was so cheap that we stayed for two weeks.|Hayır! O kadar ucuzdu ki iki hafta kaldık.
K *So* ardından yalnızca sıfat ya da zarf gelir: *so good, so fast* (o kadar iyi, o kadar hızlı).
K *Such* ardından sıfatla birlikte isim gelir: *such a good film* (öyle iyi bir film).
K Tekil isimde *such a / an*, çoğul ya da sayılamayan isimde yalnızca *such*: *such nice people, such bad weather*.
K Sonucu *that* bağlar: *It was so cold that we stayed at home* (o kadar soğuktu ki evde kaldık).
K *Many* ve *much* ile *so* kullanılır: *so many people, so much money*.
X She speaks so fast that I can't understand her.|O kadar hızlı konuşuyor ki onu anlayamıyorum.
X They are such nice people.|Öyle iyi insanlar ki.
X There were so many people at the concert.|Konserde o kadar çok insan vardı ki.
T It was a so good film.|It was such a good film.|İsim varsa "so" değil "such" kullanılır ve "a" sonra gelir.
W so, such, holiday, cheap, expensive, weather, understand
N s|Yalnızca sıfat ya da zarf varsa *so*.
N u|Sıfatın ardında isim varsa *such*.
N a|Tekil isimde *such a / an*: such a nice day.
N p|Çoğul ya da sayılamayan isimde *a* yok: such nice people.
N t|Sonucu *that* bağlar.
N m|*Many* ve *much* ile *so* gelir.
t The film was ___ good that I watched it twice.|so|such|such a|s
t It was ___ good film.|such a|so|so a|a
t They are ___ nice people.|such|so|such a|p
t It was so cold ___ we stayed at home.|that|than|what|t
t There were ___ many people in the shop.|so|such|such a|m
t Öyle güzel bir gün ki.|It is such a beautiful day.|It is so a beautiful day.|It is such beautiful day.|a
t O kadar yorgundum ki erken yattım.|I was so tired that I went to bed early.|I was such tired that I went to bed early.|I was so tired than I went to bed early.|s
t We had ___ bad weather last week.|such|so|such a|p
g He runs ___ fast that nobody can catch him.|so|O kadar hızlı koşuyor ki kimse onu yakalayamıyor.|s
g She has ___ a big house.|such|Öyle büyük bir evi var ki.|u
g It was so hot ___ we couldn't sleep.|that|O kadar sıcaktı ki uyuyamadık.|t
b Öyle iyi bir öğretmen ki. (Elif)|She is such a good teacher.|so|a
b O kadar pahalıydı ki almadım.|It was so expensive that I didn't buy it.|such|s
b O kadar çok insan vardı ki.|There were so many people.|such|m
b Öyle iyi arkadaşlar ki.|They are such good friends.|a|p
c Öyle güzel bir evdi ki.|It was such a beautiful house. / It was such a nice house. / It was such a lovely house. / It was such a good house.|a
c O kadar soğuktu ki evde kaldık.|It was so cold that we stayed at home. / It was so cold we stayed at home. / It was so cold that we stayed home.|t
l It was such a long day.|It was such a long way.|It wasn't a long day.|a
l She was so tired.|She was too tired.|She wasn't tired.|s
l There were so many people.|There weren't many people.|There were so many apples.|m
e It was so easy that everyone finished.|O kadar kolaydı ki herkes bitirdi.|t`,

'a50|Güzel, değil mi?|Cümle sonuna soru eklemek': `
D Tom|It's a lovely day, isn't it?|Güzel bir gün, değil mi?
D Emma|Yes, it is! You're Can's friend, aren't you?|Evet, öyle! Sen Can'ın arkadaşısın, değil mi?
D Tom|I am. We met last summer, didn't we?|Evet. Geçen yaz tanışmıştık, değil mi?
D Emma|That's right! You don't live here, do you?|Doğru! Burada yaşamıyorsun, değil mi?
D Tom|No, I don't. But I can visit, can't I?|Hayır. Ama ziyaret edebilirim, değil mi?
D Emma|Of course you can!|Tabii ki!
K Türkçede her cümleye "değil mi?" ekleriz. İngilizcede ek, cümlenin yardımcı fiiline göre değişir.
K Cümle olumluysa ek olumsuz olur: *It is cold, isn't it?*
K Cümle olumsuzsa ek olumlu olur: *It isn't cold, is it?*
K Yardımcı fiil yoksa *do / does / did* gelir: *You like tea, don't you? She left, didn't she?*
K Ekte isim değil zamir kullanılır: *Ali can swim, can't he?*
X She is a doctor, isn't she?|O bir doktor, değil mi?
X They don't eat meat, do they?|Et yemiyorlar, değil mi?
X You have finished, haven't you?|Bitirdin, değil mi?
T You like coffee, isn't it?|You like coffee, don't you?|Ek cümleye uymalı. Cümlede "like" var, bu yüzden "don't you" gelir.
W lovely, visit, meet, right, meat, friend, swim
N p|Cümle olumluysa ek olumsuz olur.
N m|Cümle olumsuzsa ek olumlu olur.
N d|Yardımcı fiil yoksa *do / does / did* gelir.
N s|Ekte cümledeki yardımcı fiil yinelenir: is → isn't, can → can't, have → haven't.
N z|Ekte isim yerine zamir gelir: Ali → he.
t It's cold today, ___?|isn't it|is it|doesn't it|p
t You like tea, ___?|don't you|aren't you|isn't it|d
t She can't drive, ___?|can she|can't she|does she|m
t They left early, ___?|didn't they|don't they|weren't they|d
t Ali is a teacher, ___?|isn't he|isn't Ali|doesn't he|z
t You have seen this film, ___?|haven't you|don't you|didn't you|s
t You aren't angry, ___?|are you|aren't you|do you|m
t Burada çalışıyor, değil mi? (Elif)|She works here, doesn't she?|She works here, isn't she?|She works here, does she?|d
g You are from Turkey, ___ you?|aren't / are not|Türkiye'densin, değil mi?|p
g He doesn't eat meat, ___ he?|does|Et yemiyor, değil mi?|m
g We can stay here, ___ we?|can't / cannot|Burada kalabiliriz, değil mi?|s
b Güzel bir gün, değil mi?|It's a lovely day, isn't it?|doesn't|p
b Beni hatırlıyorsun, değil mi?|You remember me, don't you?|aren't|d
b Meşgul değilsin, değil mi?|You aren't busy, are you?|do|m
b Dün geldiler, değil mi?|They came yesterday, didn't they?|weren't|d
c O senin kardeşin, değil mi? (erkek)|He is your brother, isn't he?|p
c Kahve seviyorsun, değil mi?|You like coffee, don't you? / You love coffee, don't you?|d
l You're a student, aren't you?|You were a student, weren't you?|You aren't a student, are you?|p
l She likes music, doesn't she?|She doesn't like music, does she?|He likes music, doesn't he?|d
l It isn't far, is it?|It is far, isn't it?|It wasn't far, was it?|m
e You can swim, can't you?|Yüzebiliyorsun, değil mi?|s`,

'a51|Keşke burada olsan|Keşke: wish': `
D Anna|I wish I had more free time.|Keşke daha çok boş zamanım olsa.
D Tom|Why? What would you do?|Neden? Ne yapardın?
D Anna|I would learn to paint. I wish I could draw!|Resim yapmayı öğrenirdim. Keşke çizebilsem!
D Tom|I can teach you. I wish you lived near me.|Sana öğretebilirim. Keşke yakınımda yaşasan.
D Anna|Me too. I wish today were Sunday!|Ben de. Keşke bugün pazar olsa!
D Tom|I wish it were summer!|Keşke yaz olsa!
K *I wish* "keşke" demektir. Şu an için dilerken ardından geçmiş zaman gelir: *I wish I had a car* (keşke arabam olsa).
K Geçmiş zaman kullanılır ama anlam şimdidir.
K *Be* fiili çoğunlukla *were* olur: *I wish I were taller*.
K "-ebilsem" için *could* gelir: *I wish I could swim*.
K Olumsuzda *didn't* ya da *weren't* gelir: *I wish it weren't so cold*.
X I wish I knew the answer.|Keşke cevabı bilsem.
X She wishes she had a sister.|Keşke bir kız kardeşi olsa diyor.
X I wish you were here.|Keşke burada olsan.
T I wish I have a dog.|I wish I had a dog.|"I wish" ardından şu an için bile geçmiş zaman gelir.
W wish, free, draw, near, answer, tall
N p|Şu an için dilerken *wish* ardından geçmiş zaman gelir.
N b|*Be* fiili burada *were* olur.
N c|"-ebilsem" → *could* ve yalın fiil.
N n|Olumsuzda *didn't* ya da *weren't* gelir.
N s|*He / she* ile *wishes* olur, ardından yine geçmiş zaman gelir.
t I wish I ___ a bigger house.|had|have|will have|p
t I wish I ___ swim.|could|can|will|c
t I wish you ___ here.|were|are|will be|b
t I wish it ___ so cold today.|weren't|isn't|doesn't|n
t She ___ she had a brother.|wishes|wish|is wish|s
t Keşke cevabı bilsem.|I wish I knew the answer.|I wish I know the answer.|I wish to knew the answer.|p
t Keşke İngilizce konuşabilsem.|I wish I could speak English.|I wish I can speak English.|I wish I could spoke English.|c
t I wish I ___ have to work tomorrow.|didn't|don't|won't|n
g I wish I ___ more money. (have)|had|Keşke daha çok param olsa.|p
g I wish I ___ fly like a bird.|could|Keşke kuş gibi uçabilsem.|c
g I wish today ___ Sunday.|were / was|Keşke bugün pazar olsa.|b
b Keşke burada olsan.|I wish you were here.|are|b
b Keşke bir köpeğim olsa.|I wish I had a dog.|have|p
b Keşke araba kullanabilsem.|I wish I could drive.|can|c
b Keşke yakınımda yaşasan.|I wish you lived near me.|live|p
c Keşke daha uzun olsam.|I wish I were taller. / I wish I was taller.|b
c Keşke yüzebilsem.|I wish I could swim.|c
l I wish I had a car.|I wish I had a cat.|I wash my car.|p
l I wish I could sing.|I wish I could swim.|I think I could sing.|c
l She wishes she were here.|She wishes he were here.|She wishes she were there.|s
e I wish I knew his name.|Keşke adını bilsem.|p`,

'a52|Saçımı kestirdim|Birine yaptırmak': `
D Mary|You look different! Did you cut your hair?|Farklı görünüyorsun! Saçını mı kestin?
D Emma|I had it cut yesterday.|Dün kestirdim.
D Mary|It looks great! Where do you have your hair cut?|Harika görünüyor! Saçını nerede kestiriyorsun?
D Emma|At a small shop near my office.|Ofisimin yakınındaki küçük bir dükkânda.
D Mary|I must go there too. And your car?|Ben de oraya gitmeliyim. Ya araban?
D Emma|I am having it repaired today.|Bugün onu tamir ettiriyorum.
K İşi kendin değil başkası yapıyorsa Türkçede "-tır, -t" ekleriz: *kestirdim, tamir ettirdim*.
K İngilizcede *have* + şey + fiilin üçüncü hâli gelir: *I had my hair cut* (saçımı kestirdim).
K Zamanı *have* gösterir: *I have it cut, I had it cut, I will have it cut*.
K *I cut my hair* dersen "saçımı kendim kestim" anlamı çıkar.
K Konuşurken *get* de kullanılır: *I got my car washed*.
X We had the house painted last year.|Geçen yıl evi boyattık.
X I need to have my phone repaired.|Telefonumu tamir ettirmem gerekiyor.
X She has her car washed every week.|Arabasını her hafta yıkatır.
T I had cut my hair at the shop.|I had my hair cut at the shop.|Önce şey, sonra üçüncü hâl gelir. "Had cut" "kesmiştim" demektir.
W hair, cut, repair, wash, paint, different, need
N o|Sıra: *have* + şey + üçüncü hâl.
N v|Şeyden sonra fiilin üçüncü hâli gelir: cut, washed, repaired.
N z|Zamanı *have* gösterir: have, had, will have.
N k|İşi kendin yaptıysan *have* gerekmez.
N g|Konuşma dilinde *have* yerine *get* de olur.
t I had my hair ___ yesterday.|cut|cutting|to cut|v
t We had the car ___ last week.|repaired|repair|repairing|v
t Saçımı kestirdim.|I had my hair cut.|I had cut my hair.|I cut to my hair.|o
t Evi boyatacağız.|We will have the house painted.|We will paint the house.|We will have painted the house.|o
t She ___ her car washed every Saturday.|has|is|does|z
t Arabayı kendim yıkadım.|I washed the car.|I had the car washed.|I had washed by the car.|k
t Yesterday he ___ his phone repaired.|had|has|have|z
t I need to ___ my coat cleaned.|get|be|do|g
g He had his car ___. (repair)|repaired|Arabasını tamir ettirdi.|v
g We are going to ___ the walls painted.|have / get|Duvarları boyatacağız.|z
g Where do you have your hair ___?|cut|Saçını nerede kestiriyorsun?|v
b Arabamı yıkattım.|I had my car washed.|wash|o
b Evi geçen yıl boyattık.|We had the house painted last year. / Last year we had the house painted.|paint|o
b Telefonunu tamir ettirdi. (Ali)|He had his phone repaired.|did|o
b Saçımı kestirmem gerekiyor.|I need to have my hair cut.|cutting|o
c Saçımı dün kestirdim.|I had my hair cut yesterday. / I got my hair cut yesterday. / Yesterday I had my hair cut.|o
c Arabamı tamir ettirdim.|I had my car repaired. / I got my car repaired. / I had my car fixed. / I got my car fixed.|o
l I had my car washed.|I washed my car.|I had my cat washed.|o
l She has her hair cut here.|She cuts her hair here.|He has his hair cut here.|o
l We had the house painted.|We painted the house.|We had a painted house.|o
e He had his shoes cleaned.|Ayakkabılarını temizletti.|o`,

'a53|Evde kalmayı tercih ederim|Tercih ve güçlü öğüt': `
D Can|Would you rather go out or stay at home?|Dışarı çıkmayı mı yoksa evde kalmayı mı tercih edersin?
D Mary|I'd rather stay at home. I'm tired.|Evde kalmayı tercih ederim. Yorgunum.
D Can|You'd better go to bed early, then.|O zaman erken yatsan iyi olur.
D Mary|I'd rather watch a film than sleep.|Uyumaktansa film izlemeyi yeğlerim.
D Can|You'd better not be late tomorrow!|Yarın geç kalmasan iyi edersin!
D Mary|You're right. Good night!|Haklısın. İyi geceler!
K *Would rather* "tercih ederim, yeğlerim" demektir. Ardından yalın fiil gelir: *I would rather walk*.
K İki şeyi *than* ile karşılaştırırız: *I'd rather walk than drive*.
K *Had better* "yapsan iyi olur" demektir. Uyarı içerir: *You had better hurry*.
K *Had better* geçmişi anlatmaz, şimdi ya da gelecek içindir. Ardından yalın fiil gelir.
K Olumsuzda *not*, *rather* ya da *better* ardından gelir: *I'd rather not go. You'd better not go.*
X I would rather drink tea than coffee.|Kahve yerine çay içmeyi tercih ederim.
X We had better leave now.|Şimdi çıksak iyi olur.
X I'd rather not talk about it.|Bunu konuşmamayı tercih ederim.
T You had better to go now.|You had better go now.|"Had better" ve "would rather" ardından "to" gelmez.
W rather, better, hurry, stay, early, than, leave
N r|"Tercih ederim" → *would rather*.
N h|"Yapsan iyi olur" → *had better*.
N f|İkisinden sonra da yalın fiil gelir, *to* yok.
N t|İki seçeneği *than* karşılaştırır.
N n|Olumsuzda *not*, *rather* ya da *better* ardından gelir.
t I would rather ___ at home tonight.|stay|to stay|staying|f
t You had ___ see a doctor.|better|rather|good|h
t I'd rather walk ___ take the bus.|than|that|from|t
t You had better ___ late.|not be|don't be|not to be|n
t It's raining. We ___ better take an umbrella.|had|would|have|h
t Çay içmeyi tercih ederim.|I would rather drink tea.|I had better drinking tea.|I would rather to drink tea.|r
t Şimdi çıksak iyi olur.|We had better leave now.|We had better to leave now.|We would better leave now.|h
t Gitmemeyi tercih ederim.|I would rather not go.|I wouldn't rather go.|I would rather don't go.|n
g You had better ___ now. The bus is coming! (hurry)|hurry|Şimdi acele etsen iyi olur. Otobüs geliyor!|f
g I would rather read ___ watch TV.|than|Televizyon izlemektense okumayı yeğlerim.|t
g I would ___ stay here.|rather|Burada kalmayı tercih ederim.|r
b Erken yatsan iyi olur.|You had better go to bed early.|would|h
b Yürümeyi tercih ederim.|I would rather walk.|to|r
b Geç kalmasan iyi olur.|You had better not be late.|don't|n
b Kahve yerine çay içmeyi tercih ederim.|I would rather drink tea than coffee.|from|t
c Evde kalmayı tercih ederim.|I would rather stay at home. / I would rather stay home. / I would prefer to stay at home. / I prefer to stay at home. / I prefer staying at home.|r
c Bir doktora görünsen iyi olur.|You had better see a doctor. / You'd better see a doctor. / You had better go to a doctor. / You'd better go to a doctor.|h
l You'd better go.|You'd better not go.|You never go.|h
l I'd rather not eat.|I'd rather eat.|I'd rather not sleep.|n
l We'd better hurry.|We're in a hurry.|We'd better not hurry.|h
e I would rather go by train.|Trenle gitmeyi tercih ederim.|r`,

'a54|Unutmayayım diye yazdım|Amaç anlatmak: -mek için, -sin diye': `
D Ali|Why are you learning English?|Neden İngilizce öğreniyorsun?
D Anna|To find a better job. And you?|Daha iyi bir iş bulmak için. Ya sen?
D Ali|So that I can talk to people when I travel.|Seyahat ederken insanlarla konuşabileyim diye.
D Anna|I write new words down so that I don't forget them.|Unutmayayım diye yeni kelimeleri yazıyorum.
D Ali|Good idea! I use an app in order to practise every day.|İyi fikir! Her gün pratik yapmak için bir uygulama kullanıyorum.
D Anna|Me too. It is good for learning words.|Ben de. Kelime öğrenmek için iyi.
K "-mek için" → *to* ve yalın fiil: *I went to the shop to buy bread*. Burada *for* kullanılmaz.
K *In order to* aynı anlamdadır, biraz daha resmîdir: *in order to learn*.
K "-sin diye" → *so that* ve tam cümle: *I wrote it down so that I don't forget*.
K *So that* ardından çoğunlukla *can, could, will, would* gelir: *so that she could sleep*.
K *For* ardından isim gelir: *I went out for a coffee*. Bir şeyin ne işe yaradığını *for* + *-ing* anlatır: *a knife for cutting bread*.
X He called me to say sorry.|Özür dilemek için beni aradı.
X Speak slowly so that everyone can understand.|Herkes anlayabilsin diye yavaş konuş.
X We were quiet so that the baby could sleep.|Bebek uyuyabilsin diye sessizdik.
T I came here for learn English.|I came here to learn English.|"-mek için" derken "for" değil "to" ve yalın fiil gelir.
W so that, in order to, practise, idea, forget, bread, quiet
N t|"-mek için" → *to* ve yalın fiil, *for* değil.
N s|"-sin diye" → *so that* ve tam cümle.
N m|*So that* ardından çoğunlukla *can / could / will / would* gelir.
N i|*In order to* ardından yalın fiil gelir.
N f|*For* ardından isim gelir.
t I went to the shop ___ bread.|to buy|for buy|for to buy|t
t Speak slowly ___ everyone can understand.|so that|in order to|for|s
t We went out ___ a coffee.|for|to|so that|f
t She studies hard in order to ___ the exam.|pass|passing|passes|i
t We were quiet so that the baby ___ sleep.|could|to|did|m
t Ekmek almak için çıktı. (Ali)|He went out to buy bread.|He went out for buy bread.|He went out for buying to bread.|t
t Unutmayayım diye yazdım.|I wrote it down so that I don't forget.|I wrote it down to not I forget.|I wrote it down for I don't forget.|s
t ___ find a better job, he is learning English.|In order to|So that|For|i
g I called him ___ say sorry.|to|Özür dilemek için onu aradım.|t
g I'll turn on the light so ___ you can see.|that|Görebilesin diye ışığı açacağım.|s
g He is saving money in ___ to buy a car.|order|Araba almak için para biriktiriyor.|i
b İngilizce öğrenmek için buraya geldim.|I came here to learn English.|for|t
b Herkes anlayabilsin diye yavaş konuş.|Speak slowly so that everyone can understand.|order|s
b Sınavı geçmek için çok çalıştı. (Elif)|She studied hard in order to pass the exam. / In order to pass the exam, she studied hard.|for|i
b Bir kahve için dışarı çıktık.|We went out for a coffee.|to|f
c Seni görmek için geldim.|I came to see you. / I came here to see you. / I came in order to see you.|t
c Araba almak için para biriktiriyorum.|I am saving money to buy a car. / I am saving money in order to buy a car. / I am saving to buy a car.|t
l I came to help you.|I can't help you.|I came to help him.|t
l I wrote it down so that I don't forget.|I wrote it down but I forgot.|I didn't write it down so I forgot.|s
l She went out for a walk.|She went out for work.|He went out for a walk.|f
e He called to say thank you.|Teşekkür etmek için aradı.|t`,

'a55|Bilseydim gelirdim|Olmuş bitmişi farklı hayal etmek': `
D Tom|Why didn't you come to my party?|Partime neden gelmedin?
D Emma|I didn't know about it! If I had known, I would have come.|Haberim yoktu! Bilseydim gelirdim.
D Tom|Oh no! I sent you a message.|Olamaz! Sana mesaj attım.
D Emma|I lost my phone. If I hadn't lost it, I would have seen your message.|Telefonumu kaybettim. Kaybetmeseydim mesajını görürdüm.
D Tom|I should have called you.|Seni aramalıydım.
D Emma|Don't worry. There is always a next time!|Üzülme. Her zaman bir sonraki sefer var!
K Geçmişte olmamış bir şeyi hayal ederken *if* bölümünde *had* + üçüncü hâl gelir: *If I had known…* (bilseydim).
K Öteki bölümde *would have* + üçüncü hâl gelir: *I would have come* (gelirdim).
K Artık değiştiremeyeceğin şeyi anlatır. Şu an için hayal kurarken *If I knew, I would come* deriz.
K "Yapmalıydım" → *should have* + üçüncü hâl: *I should have called you*.
K Olumsuzlar: *If I hadn't gone… I wouldn't have seen…*
X If we had left early, we would have caught the bus.|Erken çıksaydık otobüse yetişirdik.
X If it hadn't rained, we would have gone out.|Yağmur yağmasaydı dışarı çıkardık.
X You should have told me.|Bana söylemeliydin.
T If I would have known, I would have come.|If I had known, I would have come.|"If" bölümüne "would" girmez, orada "had" gelir.
W if, should, send, message, worry, lose
N h|*If* bölümünde *had* ve üçüncü hâl gelir.
N w|Öteki bölümde *would have* ve üçüncü hâl gelir.
N v|*Had* ve *have* ardından üçüncü hâl gelir: known, come, seen.
N s|"Yapmalıydım" → *should have* ve üçüncü hâl.
N n|Olumsuzları *hadn't* ve *wouldn't have*.
t If I ___ known, I would have helped you.|had|have|would have|h
t If you had called me, I would ___ come.|have|had|be|w
t If we had left early, we would have ___ the bus.|caught|catch|catching|v
t I failed the exam. I should ___ studied more.|have|had|be|s
t If it ___ rained, we would have gone out.|hadn't|didn't|wouldn't|n
t Bilseydim gelirdim.|If I had known, I would have come.|If I would have known, I had come.|If I have known, I would come.|h
t Beni aramalıydın.|You should have called me.|You should called me.|You should had call me.|s
t I wouldn't have ___ the message without my phone.|seen|saw|see|v
g If I had ___ you were here, I would have come. (know)|known|Burada olduğunu bilseydim gelirdim.|v
g If she had asked me, I ___ have helped her.|would|Bana sorsaydı ona yardım ederdim.|w
g You should ___ told me.|have|Bana söylemeliydin.|s
b Bana söylemeliydin.|You should have told me.|had|s
b Bilseydim onu almazdım.|If I had known, I wouldn't have bought it. / I wouldn't have bought it if I had known.|didn't|n
b Beni arasaydın gelirdim.|If you had called me, I would have come. / I would have come if you had called me.|did|h
b Daha çok çalışmalıydım.|I should have studied more.|had|s
c Bilseydim gelirdim.|If I had known, I would have come. / I would have come if I had known. / If I'd known, I would have come. / I would have come if I'd known.|h
c Seni aramalıydım.|I should have called you. / I should have phoned you.|s
l I would have come.|I would come.|I wouldn't have come.|w
l You should have called.|You shouldn't have called.|You should call.|s
l If I had seen you, I would have stopped.|If I see you, I will stop.|If I had seen you, I wouldn't have stopped.|h
e If I had had time, I would have gone.|Vaktim olsaydı giderdim.|h`,

'a56|Telefonunu unutmuş olmalı|Geçmiş için tahmin yürütmek': `
D Anna|Tom didn't answer my message last night.|Tom dün gece mesajıma cevap vermedi.
D Can|He must have been asleep.|Uyuyordu herhâlde.
D Anna|He can't have been asleep at eight o'clock!|Saat sekizde uyuyor olamaz!
D Can|Then he might have left his phone at work.|O zaman telefonunu işte bırakmış olabilir.
D Anna|You're right. He must have forgotten it.|Haklısın. Unutmuş olmalı.
D Can|Or he may have lost it again!|Ya da yine kaybetmiş olabilir!
K Geçmişte ne olduğunu tahmin ederken *might, may, must, can't* ardından *have* ve fiilin üçüncü hâli gelir.
K Neredeyse eminsen *must have*: *He must have forgotten* (unutmuş olmalı).
K Emin değilsen *might have* ya da *may have*: *She might have left* (çıkmış olabilir).
K Olmadığından eminsen *can't have*: *They can't have seen us* (bizi görmüş olamazlar).
K *Have* kişiye göre değişmez: *he must have*, *he must has* değil.
X She must have missed the bus.|Otobüsü kaçırmış olmalı.
X I may have made a mistake.|Bir hata yapmış olabilirim.
X He can't have eaten all the cake!|Bütün keki yemiş olamaz!
T He must forgot his keys.|He must have forgotten his keys.|Geçmişe dair tahminde "have" ve üçüncü hâl gerekir.
W might, may, must, asleep, forget, lose, mistake, miss
N m|Neredeyse eminsen *must have*: yapmış olmalı.
N i|Emin değilsen *might / may have*: yapmış olabilir.
N c|Olmadığından eminsen *can't have*: yapmış olamaz.
N h|*Have* herkesle aynı kalır, *has* ya da *had* olmaz.
N v|*Have* ardından fiilin üçüncü hâli gelir.
t The street is wet. It ___ rained last night.|must have|can't have|must|m
t She isn't here yet. She ___ missed the bus.|might have|might|might has|i
t He ___ have seen us. He was at home all day!|can't|must|may|c
t They must have ___ the wrong train.|taken|took|take|v
t Ali must ___ forgotten the meeting.|have|has|had|h
t Çıkmış olabilir. (Elif)|She might have left.|She might left.|She must leave.|i
t Unutmuş olmalı. (Tom)|He must have forgotten.|He must forgot.|He can't have forgotten.|m
t Bizi görmüş olamazlar.|They can't have seen us.|They mustn't have seen us.|They can't have saw us.|c
g I can't find my phone. I must have ___ it at work. (leave)|left|Telefonumu bulamıyorum. İşte bırakmış olmalıyım.|v
g She might ___ gone home.|have|Eve gitmiş olabilir.|h
g He ___ have finished already! He started five minutes ago.|can't / cannot / couldn't|Çoktan bitirmiş olamaz! Beş dakika önce başladı.|c
b Otobüsü kaçırmış olmalı. (Elif)|She must have missed the bus.|has|m
b Bir hata yapmış olabilirim.|I may have made a mistake.|did|i
b Bütün keki yemiş olamaz! (Ali)|He can't have eaten all the cake!|ate|c
b Bizi unutmuş olabilirler.|They might have forgotten us.|had|i
c Telefonunu kaybetmiş olmalı. (Tom)|He must have lost his phone.|m
c Eve gitmiş olabilirler.|They might have gone home. / They may have gone home. / They could have gone home.|i
l He must have known.|He might have known.|He can't have known.|m
l She may have left.|She must have left.|She may leave.|i
l They can't have forgotten.|They must have forgotten.|They haven't forgotten.|c
e She must have been tired.|Yorgundu herhâlde.|m`,

'a57|Yol yapılıyor|Edilgenin öteki zamanları': `
D Ali|Why is the road closed?|Yol neden kapalı?
D Emma|It is being repaired.|Tamir ediliyor.
D Ali|Again? It was being repaired last month too!|Yine mi? Geçen ay da tamir ediliyordu!
D Emma|I know. The bridge has been finished, but the road hasn't.|Biliyorum. Köprü bitirildi ama yol bitirilmedi.
D Ali|When will it be opened?|Ne zaman açılacak?
D Emma|It must be finished before winter.|Kıştan önce bitirilmesi gerekiyor.
K Edilgende her zaman *be* ve fiilin üçüncü hâli vardır. Zamanı *be* gösterir.
K Şu an yapılıyor: *is being* + üçüncü hâl: *The road is being repaired*.
K Yapıldı, sonucu ortada: *has been* + üçüncü hâl: *The bridge has been finished*.
K Yapılacak: *will be* + üçüncü hâl: *It will be opened*.
K *Can, must, should* ile yalın *be* gelir: *It must be finished* (bitirilmeli).
X Dinner is being prepared.|Akşam yemeği hazırlanıyor.
X My car has been stolen!|Arabam çalınmış!
X The letter should be sent today.|Mektup bugün gönderilmeli.
T The road is repairing.|The road is being repaired.|Yol kendisi tamir etmiyor. "Tamir ediliyor" demek için "being" ve üçüncü hâl gerekir.
W road, bridge, repair, prepare, steal, send, open, winter
N b|Şu an yapılıyorsa *is / are being* ve üçüncü hâl gelir.
N p|Yapılmış ve sonucu ortadaysa *has / have been* gelir.
N w|Yapılacaksa *will be* gelir.
N m|*Can, must, should* ardından yalın *be* gelir.
N v|Edilgende hep fiilin üçüncü hâli kullanılır.
t The road is ___ repaired now.|being|been|be|b
t My bag has ___ stolen!|been|being|be|p
t The new school will ___ opened in May.|be|been|being|w
t This letter must ___ sent today.|be|been|to be|m
t Two houses are being ___ here.|built|building|build|v
t Akşam yemeği hazırlanıyor.|Dinner is being prepared.|Dinner is preparing.|Dinner has been prepared.|b
t Köprü bitirildi.|The bridge has been finished.|The bridge has finished been.|The bridge is been finished.|p
t The rooms ___ being cleaned now.|are|have|will|b
g The windows have ___ cleaned.|been|Pencereler temizlendi.|p
g The house is being ___. (paint)|painted|Ev boyanıyor.|v
g The answers ___ be sent tomorrow.|will|Cevaplar yarın gönderilecek.|w
b Arabam tamir ediliyor.|My car is being repaired.|been|b
b Yeni bir hastane yapılacak.|A new hospital will be built.|being|w
b Telefonum çalındı!|My phone has been stolen!|being|p
b Bu bugün bitirilmeli.|This must be finished today.|been|m
c Yol tamir ediliyor.|The road is being repaired. / The road is being fixed.|b
c Mektup gönderildi.|The letter has been sent. / The letter was sent.|p
l It is being cleaned.|It has been cleaned.|It will be cleaned.|b
l It has been sold.|It is being sold.|It will be sold.|p
l It must be finished.|It must have finished.|It might be finished.|m
e The work has been finished.|İş bitirildi.|p`,

'a58|Durdu ve baktı, bakmayı bıraktı|Anlamı değişen fiiller': `
D Mary|Did you remember to lock the door?|Kapıyı kilitlemeyi unutmadın, değil mi?
D Tom|Yes. I remember locking it.|Evet. Kilitlediğimi hatırlıyorum.
D Mary|Good. You look tired. You should stop working so late.|İyi. Yorgun görünüyorsun. Bu kadar geç çalışmayı bırakmalısın.
D Tom|I know. I stopped to have a coffee, but it didn't help.|Biliyorum. Kahve içmek için ara verdim ama işe yaramadı.
D Mary|Have you tried going to bed early?|Erken yatmayı denedin mi?
D Tom|I tried to sleep, but I couldn't!|Uyumaya çalıştım ama uyuyamadım!
K Bazı fiillerin anlamı, ardından *-ing* ya da *to* gelmesine göre değişir.
K *Stop doing* "yapmayı bırakmak", *stop to do* "yapmak için durmak" demektir: *I stopped smoking. I stopped to rest.*
K *Remember doing* "yaptığını hatırlamak", *remember to do* "yapmayı unutmamak" demektir.
K *Forget* aynı kurala uyar: *I'll never forget meeting you. Don't forget to call.*
K *Try doing* "bir de şunu denemek", *try to do* "yapmaya çalışmak" demektir.
X He stopped talking and looked at me.|Konuşmayı kesip bana baktı.
X Remember to send the letter.|Mektubu göndermeyi unutma.
X Try restarting your phone.|Telefonunu yeniden başlatmayı dene.
T It's late. Stop to work!|It's late. Stop working!|"Çalışmayı bırak" demek için "-ing" gelir. "Stop to work" "çalışmak için dur" demektir.
W stop, remember, forget, try, lock, rest, restart, smoke
N s|"Yapmayı bırakmak" → *stop* + *-ing*.
N p|"Yapmak için durmak" → *stop to* + yalın fiil.
N r|"Yaptığını hatırlamak" → *remember* + *-ing*.
N d|"Yapmayı unutmamak" → *remember to / don't forget to*.
N t|"Yapmaya çalışmak" → *try to*.
N e|"Bir de şunu denemek" → *try* + *-ing*.
t Please stop ___. I can't hear the film.|talking|to talk|talk|s
t We were tired, so we stopped ___.|to rest|resting|rest|p
t Don't forget ___ the door when you leave.|to lock|locking|lock|d
t I remember ___ him at a party last year.|meeting|to meet|meet|r
t I tried ___ the box, but it was too heavy.|to lift|lifting to|lift|t
t Your phone is slow? Try ___ it.|restarting|restart to|restarted|e
t Sigarayı bıraktı. (Ali)|He stopped smoking.|He stopped to smoke.|He stopped smoke.|s
t Kapıyı kilitlediğimi hatırlıyorum.|I remember locking the door.|I remember to lock the door.|I remember lock the door.|r
g He stopped ___ and looked at me. (talk)|talking|Konuşmayı kesip bana baktı.|s
g Remember ___ send the letter tomorrow.|to|Yarın mektubu göndermeyi unutma.|d
g I tried ___ sleep, but I couldn't.|to|Uyumaya çalıştım ama uyuyamadım.|t
b Kahve içmek için durduk.|We stopped to have a coffee.|having|p
b Beni aramayı unutma.|Don't forget to call me.|calling|d
b Onunla tanıştığımı hatırlıyorum. (Elif)|I remember meeting her.|to|r
b Erken yatmayı dene.|Try going to bed early.|go|e
c Çalışmayı bıraktım.|I stopped working. / I have stopped working. / I quit working. / I stopped studying.|s
c Kapıyı kilitlemeyi unutma.|Don't forget to lock the door. / Remember to lock the door.|d
l He stopped to eat.|He stopped eating.|He started to eat.|p
l I remember calling her.|I remembered to call her.|I don't remember calling her.|r
l She tried to help me.|She tried helping me.|She cried for help.|t
e I will never forget meeting you.|Seninle tanıştığımı hiç unutmayacağım.|r`,

'a59|Yağmur yağmadıkça|Koşulun başka yolları': `
D Can|Can I use your car tonight?|Bu gece arabanı kullanabilir miyim?
D Emma|Yes, as long as you drive carefully.|Evet, dikkatli kullandığın sürece.
D Can|Thanks! I'll be back at ten unless there is a problem.|Sağ ol! Bir sorun olmazsa onda dönerim.
D Emma|Take my phone number in case you need me.|Bana ihtiyacın olur diye numaramı al.
D Can|Even if I need help, I won't call after midnight!|Yardıma ihtiyacım olsa bile gece yarısından sonra aramam!
D Emma|You can call unless I'm asleep.|Uyumuyorsam arayabilirsin.
K *Unless* "-medikçe, -mezse" demektir ve *if … not* yerine geçer: *Unless it rains, we'll go* (yağmur yağmazsa gideriz).
K *Unless* zaten olumsuzdur, yanına *not* gelmez.
K *As long as* "-diği sürece, şartıyla" demektir: *You can stay as long as you are quiet*.
K *In case* "-ir diye, ne olur ne olmaz" demektir, önceden önlem anlatır: *Take a coat in case it gets cold*.
K *Even if* "-se bile" demektir. Hepsinden sonra gelecek için bile geniş zaman gelir, *will* gelmez.
X I won't go unless you come with me.|Sen gelmedikçe gitmem.
X Take some water in case you get thirsty.|Susarsın diye biraz su al.
X We'll play even if it rains.|Yağmur yağsa bile oynayacağız.
T I won't go unless you don't come.|I won't go unless you come.|"Unless" zaten "-medikçe" demektir, ikinci bir olumsuz gerekmez.
W unless, as long as, in case, even if, careful, umbrella, thirsty, problem
N u|"-medikçe, -mezse" → *unless*.
N n|*Unless* zaten olumsuzdur, yanına *not* gelmez.
N l|"-diği sürece, şartıyla" → *as long as*.
N c|"-ir diye, ne olur ne olmaz" → *in case*.
N e|"-se bile" → *even if*.
N g|Bu bağlaçlardan sonra *will* gelmez, geniş zaman gelir.
t I won't go ___ you come with me.|unless|in case|as long as|u
t Take an umbrella ___ it rains.|in case|unless|even if|c
t You can use my car ___ you drive carefully.|as long as|unless|even if|l
t We don't mind getting wet. We will play ___ it rains.|even if|unless|in case|e
t Unless you ___, you will be late.|hurry|don't hurry|will hurry|n
t I'll take some food in case we ___ hungry.|get|will get|got to|g
t Sessiz olduğun sürece kalabilirsin.|You can stay as long as you are quiet.|You can stay unless you are quiet.|You can stay in case you are quiet.|l
t Yorgun olsam bile gelirim.|I will come even if I am tired.|I will come unless I am tired.|I will come even if I will be tired.|e
g ___ you study, you won't pass the exam.|unless|Çalışmazsan sınavı geçemezsin.|u
g Take a coat in ___ it gets cold.|case|Hava soğur diye bir mont al.|c
g You can go out as ___ as you come back early.|long|Erken dönmen şartıyla dışarı çıkabilirsin.|l
b Sen gelmedikçe gitmem.|I won't go unless you come. / Unless you come, I won't go.|don't|n
b Acıkırız diye biraz ekmek al.|Take some bread in case we get hungry.|will|c
b Yağmur yağsa bile yürüyeceğiz.|We will walk even if it rains. / Even if it rains, we will walk.|unless|e
b Dikkatli olduğun sürece onu kullanabilirsin.|You can use it as long as you are careful. / As long as you are careful, you can use it.|unless|l
c Acele etmezsen geç kalırsın.|Unless you hurry, you will be late. / You will be late unless you hurry. / If you don't hurry, you will be late. / You will be late if you don't hurry.|u
c Yağmur yağsa bile gideceğim.|I will go even if it rains. / Even if it rains, I will go. / I am going to go even if it rains.|e
l I'll go unless it rains.|I'll go even if it rains.|I'll go when it rains.|u
l Take it in case you need it.|Take it if you need it.|Take it because you need it.|c
l You can stay as long as you like.|You can stay if you like.|You can't stay as long as you like.|l
e I won't call unless there is a problem.|Bir sorun olmadıkça aramam.|u`,

'a60|Arabası çalınan adam|İnsanları ve olayları daha ayrıntılı tarif': `
D Anna|Do you know the man whose car was stolen?|Arabası çalınan adamı tanıyor musun?
D Ali|Yes, he is the neighbour who lives upstairs.|Evet, yukarıda oturan komşu.
D Anna|The police found it today, which is great news.|Polis bugün bulmuş, bu da harika bir haber.
D Ali|Really? Mary, who works with him, didn't tell me.|Gerçekten mi? Onunla çalışan Mary bana söylemedi.
D Anna|She has just heard. The person I spoke to was his wife.|O da yeni duydu. Konuştuğum kişi karısıydı.
D Ali|He must be very happy!|Çok mutlu olmalı!
K *Whose* sahipliği anlatır: *the man whose car was stolen* (arabası çalınan adam). Ardından isim gelir, *his* gelmez.
K Virgülden sonraki *which* bütün cümleyi anlatabilir: *He passed, which made us happy* (geçti, bu da bizi mutlu etti).
K Ek bilgi veren bölüm iki virgül arasında yazılır: *Mary, who works with him, is ill*. Burada *that* kullanılmaz.
K *Who, which, that* cümlenin nesnesiyse atılabilir: *the person (who) I spoke to*.
K Edat sonda kalır: *the house I live in* (yaşadığım ev).
X She is the writer whose books I love.|Kitaplarını sevdiğim yazar o.
X It rained all day, which was a pity.|Bütün gün yağmur yağdı, bu da üzücüydü.
X The chair I'm sitting on is broken.|Üzerinde oturduğum sandalye kırık.
T the girl who her brother is my friend|the girl whose brother is my friend|"Kardeşi arkadaşım olan kız" derken sahiplik "whose" ile söylenir, "her" gelmez.
W whose, which, neighbour, police, news, writer, person, broken
N w|Sahiplik → *whose*, ardından isim gelir.
N h|Virgülden sonra bütün cümleyi *which* anlatır.
N x|Virgülle ayrılan ek bilgide *that* kullanılmaz.
N o|Nesneyi gösteren *who, which, that* atılabilir.
N p|Edat sonda kalır: the house I live in.
t That's the man ___ car was stolen.|whose|who|who his|w
t He passed the exam, ___ made us very happy.|which|that|what|h
t My brother, ___ lives in Ankara, is a doctor.|who|that|which|x
t The house I live ___ is very old.|in|at it|in it|p
t The film ___ yesterday was great.|we saw|we saw it|saw we|o
t Kitaplarını sevdiğim yazar o. (kadın)|She is the writer whose books I love.|She is the writer who her books I love.|She is the writer which books I love.|w
t Konuştuğum kişi çok kibardı.|The person I spoke to was very kind.|The person I spoke was very kind.|The person I spoke to him was very kind.|p
t This car, ___ is very old, was my father's.|which|that|who|x
g I met a girl ___ father is a famous writer.|whose|Babası ünlü bir yazar olan bir kızla tanıştım.|w
g It rained all day, ___ was a pity.|which|Bütün gün yağmur yağdı, bu da üzücüydü.|h
g The chair I'm sitting ___ is broken.|on / in|Üzerinde oturduğum sandalye kırık.|p
b Kardeşi arkadaşım olan kızı gördüm.|I saw the girl whose brother is my friend.|her|w
b Dün aldığım telefon kırık.|The phone I bought yesterday is broken.|it|o
b Geç geldi, bu da annemi kızdırdı. (Tom)|He came late, which made my mother angry.|that|h
b Çalıştığım şirket çok büyük.|The company I work for is very big.|it|p
c Bu, arabası çalınan adam.|This is the man whose car was stolen. / He is the man whose car was stolen. / That is the man whose car was stolen.|w
c Yaşadığım ev eski.|The house I live in is old. / The house that I live in is old. / The house which I live in is old. / The house where I live is old.|p
l That's the man whose son I know.|That's the man who I know.|That's the man whose sister I know.|w
l The book I bought was cheap.|The book I brought was cheap.|The books I bought were cheap.|o
l He came, which was great news.|He came with great news.|He came, but it wasn't great news.|h
e The hotel we stayed in was lovely.|Kaldığımız otel çok hoştu.|p`,

'a61|Yarın bu saatte uçuyor olacağım|Gelecekte sürecek ve bitmiş olacak işler': `
D Tom|Can I call you tomorrow at nine?|Yarın dokuzda seni arayabilir miyim?
D Mary|No, I will be driving to work then.|Hayır, o sırada işe gidiyor olacağım.
D Tom|What about ten?|Ya onda?
D Mary|I'll be having a meeting. But I will have finished by eleven.|Toplantıda olacağım. Ama on bire kadar bitirmiş olurum.
D Tom|Great. By then I will have read your report.|Harika. O zamana kadar raporunu okumuş olurum.
D Mary|Perfect. Talk to you at eleven!|Mükemmel. On birde konuşuruz!
K Gelecekte belli bir anda sürüyor olacak iş: *will be* + *-ing*: *At nine I will be driving* (dokuzda araba kullanıyor olacağım).
K Gelecekte belli bir ana kadar bitmiş olacak iş: *will have* + üçüncü hâl: *I will have finished by eleven* (on bire kadar bitirmiş olacağım).
K *By* "-e kadar, en geç" demektir: *by Friday, by 2030*. Sürenin sonuna kadar süren işte *until* kullanılır.
K *By the time* ardından geniş zaman gelir: *By the time you arrive, we will have eaten*.
X This time tomorrow we'll be flying to London.|Yarın bu saatte Londra'ya uçuyor olacağız.
X They will have built the bridge by 2030.|2030'a kadar köprüyü yapmış olacaklar.
X Don't call at eight. We'll be having dinner.|Sekizde arama. Yemek yiyor olacağız.
T By Friday I will finish it already.|By Friday I will have finished it.|"Cumaya kadar bitirmiş olacağım" bitmiş işi anlatır, "will have" ve üçüncü hâl gerekir.
W by, until, meeting, report, finish, arrive, perfect, fly
N s|O anda sürüyor olacaksa *will be* + *-ing*.
N f|O ana kadar bitmiş olacaksa *will have* + üçüncü hâl.
N b|"En geç, -e kadar" → *by*. Süren işte *until*.
N t|*By the time* ardından geniş zaman gelir, *will* gelmez.
N v|*Will have* ardından üçüncü hâl gelir.
t This time tomorrow I will ___ to London.|be flying|have flown|flying|s
t I will have ___ the book by Sunday.|finished|finish|finishing|v
t Please send me the report ___ Friday.|by|until|in|b
t By the time you ___, we will have eaten.|arrive|will arrive|arriving|t
t Don't call at eight. We will be ___ dinner.|having|have|had|s
t On bire kadar bitirmiş olurum.|I will have finished by eleven.|I will be finishing until eleven.|I will finished by eleven.|f
t Yarın bu saatte uyuyor olacağım.|This time tomorrow I will be sleeping.|This time tomorrow I will have slept.|This time tomorrow I am sleep.|s
t We stayed at the party ___ midnight.|until|by|by the time|b
g At nine o'clock I will be ___ to work. (drive)|driving|Saat dokuzda işe gidiyor olacağım.|s
g They will ___ left before we arrive.|have|Biz varmadan çıkmış olacaklar.|f
g I will be home ___ ten at the latest.|by|En geç onda evde olurum.|b
b Cumaya kadar bitirmiş olacağım.|I will have finished by Friday. / By Friday I will have finished.|until|f
b Yarın bu saatte çalışıyor olacağız.|This time tomorrow we will be working. / We will be working this time tomorrow.|have|s
b Sen geldiğinde yemeği yapmış olacağım.|By the time you come, I will have made dinner. / I will have made dinner by the time you come.|until|t
b Raporu yazmış olacak. (Elif)|She will have written the report.|wrote|v
c Seni bekliyor olacağım.|I will be waiting for you.|s
c Yediye kadar bitirmiş olacaklar.|They will have finished by seven. / By seven they will have finished.|f
l I will be working.|I will have worked.|I won't be working.|s
l She will have left by then.|She will be leaving then.|She won't have left by then.|f
l Finish it by Monday.|Finish it on Monday.|Finish it before Monday.|b
e We will have eaten by eight.|Sekize kadar yemiş olacağız.|f`,

'a62|Söylenenlere göre|Kaynağı söylemeden aktarmak': `
D Emma|Is this restaurant really good?|Bu restoran gerçekten iyi mi?
D Ali|It is said to be the best in the city.|Şehrin en iyisi olduğu söyleniyor.
D Emma|And the owner?|Ya sahibi?
D Ali|He is believed to be very rich.|Çok zengin olduğuna inanılıyor.
D Emma|It is said that he used to be a teacher.|Eskiden öğretmen olduğu söyleniyor.
D Ali|Yes, and he is said to have written a book too!|Evet, bir kitap yazdığı da söyleniyor!
K Kimin söylediği belli değilse ya da önemsizse *It is said that…* deriz: *It is said that he is rich* (zengin olduğu söyleniyor).
K Aynı anlam kişiyle de başlar: *He is said to be rich*. Bu kez *to* ve yalın fiil gelir.
K Geçmişte olduysa *to have* ve üçüncü hâl gelir: *He is said to have written a book*.
K *Believe, think, know, expect* de böyle kullanılır: *She is known to be honest. Prices are expected to rise.*
K Günlük konuşmada *People say that…* ve *Apparently…* daha yaygındır.
X It is believed that the house is very old.|Evin çok eski olduğuna inanılıyor.
X She is known to be a good writer.|İyi bir yazar olarak bilinir.
X He is thought to have left the country.|Ülkeden ayrıldığı düşünülüyor.
T He is said that he is rich.|He is said to be rich.|Kişiyle başlarsan "that" değil "to" gelir. "That" için cümle "It is said" diye başlar.
W believe, expect, owner, honest, rise, price, country
N i|*It is said* ardından *that* ve tam cümle gelir.
N p|Kişiyle başlayınca *to* ve yalın fiil gelir: He is said to be.
N h|Geçmişte olduysa *to have* ve üçüncü hâl gelir.
N v|*Said, believed, known, expected*: üçüncü hâl gerekir.
N b|Cümlede *be* şarttır: is said, are expected.
t It is said ___ the house is very old.|that|to|what|i
t He is said ___ very rich.|to be|that is|being|p
t She is known to ___ a good doctor.|be|is|being|p
t He is said to ___ written ten books.|have|has|had|h
t Prices are ___ to rise.|expected|expect|expecting|v
t Çok dürüst olduğu söyleniyor. (Elif)|She is said to be very honest.|She is said that very honest.|She says to be very honest.|p
t Ülkeden ayrıldığı düşünülüyor. (Tom)|He is thought to have left the country.|He is thought to left the country.|He thinks to have left the country.|h
t It ___ believed that he lives alone.|is|does|has|b
g It is ___ that he was a teacher. (say)|said|Öğretmen olduğu söyleniyor.|v
g The film is expected ___ be very good.|to|Filmin çok iyi olması bekleniyor.|p
g They are believed to ___ found the car.|have|Arabayı buldukları sanılıyor.|h
b Şehrin en iyisi olduğu söyleniyor.|It is said to be the best in the city.|that|p
b Çok zengin olduğuna inanılıyor. (Ali)|He is believed to be very rich.|that|p
b Evin çok eski olduğu söyleniyor.|It is said that the house is very old.|to|i
b Fiyatların artması bekleniyor.|Prices are expected to rise.|expect|b
c Zengin olduğu söyleniyor. (Ali)|He is said to be rich. / It is said that he is rich. / People say that he is rich. / People say he is rich. / They say that he is rich. / They say he is rich.|p
c Bir kitap yazdığı söyleniyor. (Elif)|She is said to have written a book. / It is said that she wrote a book. / It is said that she has written a book. / People say that she wrote a book. / People say she wrote a book. / They say that she wrote a book. / They say she wrote a book. / People say that she has written a book. / People say she has written a book.|h
l He is said to be honest.|He said he was honest.|He isn't said to be honest.|p
l She is believed to have left.|She is believed to leave.|She believes he has left.|h
l It is said that he is famous.|It is sad that he is famous.|He said that he is famous.|i
e She is known to be a good teacher.|İyi bir öğretmen olarak bilinir.|p`,

'a63|Yardım etmeyi teklif etti|Söz vermek, önermek, reddetmek': `
D Can|What did Tom say about the broken window?|Tom kırık cam hakkında ne dedi?
D Anna|He admitted breaking it and apologised for not telling us sooner.|Kırdığını kabul etti ve bize daha erken söylemediği için özür diledi.
D Can|Did he offer to pay for it?|Parasını ödemeyi teklif etti mi?
D Anna|Yes, he promised to pay tomorrow.|Evet, yarın ödemeye söz verdi.
D Can|I suggested calling a repair company.|Ben bir tamir şirketini aramayı önerdim.
D Anna|Good. He agreed to call them.|İyi. O da aramayı kabul etti.
K Birinin sözünü tek fiille özetleyebiliriz. Önemli olan, ardından ne geldiğidir.
K *Offer, promise, refuse, agree* ardından *to* gelir: *He offered to help* (yardım etmeyi teklif etti).
K *Suggest, admit, deny* ardından *-ing* gelir: *She suggested going out* (dışarı çıkmayı önerdi).
K *Apologise for* ve *insist on* ardından da *-ing* gelir: *He apologised for being late*.
K *Advise, remind, warn* önce kişiyi, sonra *to* alır: *She reminded me to call* (aramamı hatırlattı).
X She refused to answer the question.|Soruyu cevaplamayı reddetti.
X He denied taking the money.|Parayı aldığını inkâr etti.
X The doctor advised me to rest.|Doktor bana dinlenmemi önerdi.
T She suggested to go out.|She suggested going out.|"Suggest" ardından "to" gelmez, "-ing" gelir.
W offer, promise, refuse, agree, suggest, admit, deny, apologise, remind, advise
N t|*Offer, promise, refuse, agree* ardından *to* gelir.
N g|*Suggest, admit, deny* ardından *-ing* gelir.
N p|Edattan sonra *-ing* gelir: apologise for, insist on.
N o|*Advise, remind, warn* önce kişiyi, sonra *to* alır.
N n|"-memek" derken *not*, *to* ya da *-ing* öncesine gelir.
t He offered ___ me with my bags.|to help|helping|help|t
t She suggested ___ a taxi.|taking|to take|take|g
t He apologised ___ late.|for being|to be|for be|p
t She reminded me ___ the door.|to lock|locking|lock|o
t He denied ___ the window.|breaking|to break|break|g
t I promised ___ late again.|not to be|to not being|don't be|n
t Soruyu cevaplamayı reddetti. (Elif)|She refused to answer the question.|She refused answering to the question.|She refused answer the question.|t
t Doktor bana dinlenmemi önerdi.|The doctor advised me to rest.|The doctor advised to me rest.|The doctor suggested me to rest.|o
g He promised ___ call me every day.|to|Beni her gün aramaya söz verdi.|t
g She suggested ___ to the cinema. (go)|going|Sinemaya gitmeyi önerdi.|g
g He apologised ___ forgetting my name.|for|Adımı unuttuğu için özür diledi.|p
b Bana yardım etmeyi teklif etti. (Ali)|He offered to help me.|helping|t
b Parayı aldığını inkâr etti. (Elif)|She denied taking the money.|to|g
b Sınava çalışmamı hatırlattı. (Tom)|He reminded me to study for the exam.|studying|o
b Geç kaldığı için özür diledi. (Elif)|She apologised for being late.|to|p
c Dışarı çıkmayı önerdi. (Ali)|He suggested going out. / He suggested that we go out. / He suggested we go out.|g
c Ödemeyi kabul etti. (Elif)|She agreed to pay.|t
l He refused to help.|He offered to help.|He agreed to help.|t
l She admitted taking it.|She denied taking it.|She suggested taking it.|g
l He reminded me to call.|He advised me to call.|He reminded her to call.|o
e She promised not to tell anyone.|Kimseye söylememeye söz verdi.|n`,

'a64|Okusaydım şimdi doktordum|Geçmişteki koşul, bugünkü sonuç': `
D Mary|You look tired today.|Bugün yorgun görünüyorsun.
D Ali|If I had gone to bed early, I wouldn't be so tired now.|Erken yatsaydım şimdi bu kadar yorgun olmazdım.
D Mary|Why did you stay up?|Neden geç yattın?
D Ali|To study. If I were better at maths, I would have finished earlier.|Çalışmak için. Matematikte daha iyi olsam daha erken bitirirdim.
D Mary|If you had asked me, you would know the answers now!|Bana sorsaydın şimdi cevapları biliyor olurdun!
D Ali|Next time I will ask you first.|Bir dahaki sefere önce sana sorarım.
K Bazen koşul geçmişte, sonucu bugündedir. O zaman iki kalıp karışır.
K Geçmiş koşul, bugünkü sonuç: *if* + *had* + üçüncü hâl, *would* + yalın fiil: *If I had studied medicine, I would be a doctor now*.
K Genel bir durum, geçmişteki sonuç: *if* + geçmiş zaman, *would have* + üçüncü hâl: *If I were taller, I would have played basketball*.
K İpucu: Cümlede *now* ya da *today* varsa sonuç bugündür ve *have* gerekmez.
X If we had bought that house, we would live near the sea now.|O evi alsaydık şimdi denize yakın yaşardık.
X If he weren't so lazy, he would have passed the exam.|Bu kadar tembel olmasa sınavı geçerdi.
X If you had listened to me, you wouldn't have this problem.|Beni dinleseydin bu sorunun olmazdı.
T If I had slept well, I wouldn't have been tired now.|If I had slept well, I wouldn't be tired now.|Sonuç şimdiki zamanda. "Now" varken "would be" yeter, "have been" geçmişi anlatır.
W medicine, lazy, maths, earlier, listen, near, problem
N c|Koşul geçmişteyse *if* bölümünde *had* ve üçüncü hâl gelir.
N n|Sonuç bugündeyse *would* ve yalın fiil gelir.
N p|Sonuç geçmişteyse *would have* ve üçüncü hâl gelir.
N g|Koşul genel bir durumsa *if* bölümünde geçmiş zaman gelir.
N w|*If* bölümüne *would* girmez.
t If I had studied medicine, I ___ a doctor now.|would be|would have been|had been|n
t If you ___ me, you would know the answer now.|had asked|asked have|would ask|c
t If he weren't so lazy, he would ___ the exam last year.|have passed|pass|passed|p
t If she ___ a car, she would have come yesterday.|had|would have|has|g
t If we had left earlier, we ___ at home now.|would be|would have been|were|n
t Erken yatsaydım şimdi yorgun olmazdım.|If I had gone to bed early, I wouldn't be tired now.|If I went to bed early, I wouldn't have been tired now.|If I would have gone to bed early, I wasn't tired now.|n
t O evi alsaydık şimdi burada yaşardık.|If we had bought that house, we would live here now.|If we bought that house, we would have lived here now.|If we had bought that house, we lived here now.|n
t If I ___ known him, I would be happier now.|had|would have|have|w
g If he had saved money, he ___ be rich now.|would|Para biriktirseydi şimdi zengin olurdu.|n
g If you had ___ to me, you wouldn't have this problem. (listen)|listened|Beni dinleseydin bu sorunun olmazdı.|c
g If I were taller, I would ___ played basketball at school.|have|Daha uzun olsam okulda basketbol oynardım.|p
b Yemek yeseydin şimdi aç olmazdın.|If you had eaten, you wouldn't be hungry now. / You wouldn't be hungry now if you had eaten.|been|n
b Bana sorsaydın şimdi cevabı bilirdin.|If you had asked me, you would know the answer now. / You would know the answer now if you had asked me.|have|c
b Bu kadar tembel olmasa sınavı geçerdi. (Ali)|If he weren't so lazy, he would have passed the exam. / He would have passed the exam if he weren't so lazy.|had|p
b Biletleri alsaydık şimdi orada olurduk.|If we had bought the tickets, we would be there now. / We would be there now if we had bought the tickets.|have|n
c Erken yatsaydım şimdi yorgun olmazdım.|If I had gone to bed early, I wouldn't be tired now. / I wouldn't be tired now if I had gone to bed early. / If I had gone to bed early, I wouldn't be tired. / If I had gone to bed earlier, I wouldn't be tired now.|n
c Beni dinleseydin şimdi burada olmazdık.|If you had listened to me, we wouldn't be here now. / We wouldn't be here now if you had listened to me. / If you had listened to me, we wouldn't be here.|c
l If I had known, I would be there.|If I had known, I would have been there.|If I knew, I would be there.|n
l I wouldn't be so tired.|I wouldn't have been so tired.|I won't be so tired.|n
l She would have come.|She would come.|She wouldn't have come.|p
e If I had studied, I would know this.|Çalışsaydım bunu bilirdim.|c`,

'a65|Bunu yapan oydu|Vurgulamak: asıl söylemek istediğin': `
D Anna|Did Mary break the window?|Camı Mary mi kırdı?
D Can|No, it was Tom who broke it.|Hayır, camı kıran Tom'du.
D Anna|Really? I do hope he is all right.|Gerçekten mi? Umarım iyidir.
D Can|He is fine. What he needs is a new ball!|O iyi. İhtiyacı olan şey yeni bir top!
D Anna|What I don't understand is why he didn't tell us.|Anlamadığım şey neden bize söylemediği.
D Can|He did tell me. It was you that he was afraid of!|Bana söyledi aslında. Korktuğu kişi sendin!
K Bir bölümü öne çıkarmak için *It is / was … who* ya da *that* kullanırız: *It was Tom who broke it* (kıran Tom'du).
K Kişide *who* ya da *that*, öteki şeylerde *that* gelir: *It was in May that we met*.
K "-diğim şey" → *What* ile başlar: *What I need is a holiday* (ihtiyacım olan şey tatil).
K Bir işi yaptığını vurgulamak için *do / does / did* eklenir ve fiil yalın kalır: *I do like it. He did call.*
X It was yesterday that I saw her.|Onu gördüğüm gün dündü.
X What I like about her is her smile.|Onda sevdiğim şey gülüşü.
X She does work hard.|Gerçekten çok çalışıyor.
T He did called me!|He did call me!|"Did" geçmişi zaten taşır. Vurguda da fiil yalın kalır.
W window, break, ball, afraid, smile, hope, really, understand
N i|Öne çıkarmak için *It is / was* ile başlanır.
N w|Kişide *who / that*, öteki şeylerde *that* gelir.
N h|"-diğim şey" → *What* ile başlar, *that* değil.
N d|Vurgu için *do / does / did* eklenir.
N b|*Do / does / did* ardından fiil yalın kalır.
t It was Tom ___ broke the window.|who|which|what|w
t ___ I need is a long holiday.|What|That|Which|h
t He did ___ me yesterday!|call|called|calling|b
t ___ was in London that we met.|It|There|That|i
t She ___ like you. She told me!|does|is|do|d
t İhtiyacım olan şey biraz uyku.|What I need is some sleep.|That I need is some sleep.|What do I need is some sleep.|h
t Camı kıran Mary'ydi.|It was Mary who broke the window.|There was Mary who broke the window.|It was Mary which broke the window.|w
t It was in May ___ we moved here.|that|who|what|w
g ___ I like about him is his smile.|what|Onda sevdiğim şey gülüşü.|h
g I ___ want to help you, believe me!|do / really|Sana yardım etmeyi gerçekten istiyorum, inan!|d
g It ___ my brother who called you.|was|Seni arayan erkek kardeşimdi.|i
b Bunu yapan Ali'ydi.|It was Ali who did this.|what|w
b İstediğim şey bir fincan kahve.|What I want is a cup of coffee.|that|h
b Kapıyı gerçekten kilitledim!|I did lock the door!|locked|b
b Beni arayan Elif'ti.|It was Elif who called me.|there|i
c Seni arayan Tom'du.|It was Tom who called you. / It was Tom that called you. / Tom was the one who called you. / The one who called you was Tom. / The person who called you was Tom.|w
c İhtiyacım olan şey yeni bir telefon.|What I need is a new phone. / The thing I need is a new phone. / The thing that I need is a new phone.|h
l I do like it.|I don't like it.|I'd like it.|d
l It was my sister who came.|It was my sister who called.|It wasn't my sister who came.|i
l What I want is time.|What I want is tea.|What I had was time.|h
e It was you who helped me.|Bana yardım eden sendin.|w`,

'a66|Ne çay ne kahve|Hem… hem, ya… ya, ne… ne': `
D Waiter|Would you like tea or coffee?|Çay mı istersiniz, kahve mi?
D Elif|Neither, thanks. I drink neither tea nor coffee at night.|İkisi de olmasın, teşekkürler. Geceleri ne çay ne kahve içerim.
D Waiter|We have both apple juice and orange juice.|Hem elma suyumuz hem portakal suyumuz var.
D Tom|The apple juice is not only cheap but also very good.|Elma suyu yalnızca ucuz değil, aynı zamanda çok güzel.
D Elif|Then I'll have apple juice.|O zaman elma suyu alayım.
D Tom|Me too. And we can share either a cake or some fruit.|Ben de. Bir de ya kek ya da biraz meyve paylaşabiliriz.
K "Hem… hem" → *both … and*: *both cheap and good*.
K "Ya… ya da" → *either … or*: *either today or tomorrow*.
K "Ne… ne" → *neither … nor*. Bu kalıp zaten olumsuzdur, fiil olumlu kalır: *I drink neither tea nor coffee*.
K "Yalnızca… değil, aynı zamanda" → *not only … but also*: *She is not only clever but also kind*.
X Both my brother and my sister live abroad.|Hem erkek kardeşim hem kız kardeşim yurt dışında yaşıyor.
X You can either stay or leave.|Ya kalabilirsin ya da gidebilirsin.
X The room was neither big nor clean.|Oda ne büyüktü ne temizdi.
T I don't like neither tea nor coffee.|I like neither tea nor coffee.|Türkçede "ne çay ne kahve severim" gibi, fiil olumlu kalır. "Neither" olumsuzluğu tek başına taşır.
W both, either, neither, juice, orange, fruit, share, clever
N h|"Hem… hem" → *both … and*.
N y|"Ya… ya da" → *either … or*.
N n|"Ne… ne" → *neither … nor*.
N o|*Neither* zaten olumsuzdur, fiile *not* eklenmez.
N a|"Yalnızca… değil, aynı zamanda" → *not only … but also*.
t Both Tom ___ Mary speak Turkish.|and|or|nor|h
t We can either walk ___ take a taxi.|or|and|nor|y
t The hotel was neither clean ___ quiet.|nor|or|and|n
t She is not only clever ___ kind.|but also|and also|or also|a
t I like ___ tea nor coffee.|neither|either|both|n
t Ne et ne balık yerim.|I eat neither meat nor fish.|I don't eat neither meat nor fish.|I eat either meat or fish.|o
t Hem ucuz hem güzel.|It is both cheap and good.|It is either cheap or good.|It is both cheap or good.|h
t You can have ___ the red one or the blue one, not both.|either|neither|both|y
g I speak ___ English and German.|both|Hem İngilizce hem Almanca konuşurum.|h
g He is ___ rich nor famous.|neither|Ne zengin ne ünlü.|n
g The film was not only long ___ also boring.|but|Film yalnızca uzun değil, aynı zamanda sıkıcıydı.|a
b Ya bugün ya da yarın gelecek. (Elif)|She will come either today or tomorrow. / She will either come today or tomorrow.|nor|y
b Ne çay ne kahve içerim.|I drink neither tea nor coffee.|don't|o
b Hem annem hem babam öğretmen.|Both my mother and my father are teachers.|or|h
b O yalnızca zeki değil, aynı zamanda kibar. (Elif)|She is not only clever but also kind.|both|a
c Oda ne büyük ne temiz.|The room is neither big nor clean. / The room is neither clean nor big.|n
c Ya kal ya da git.|Either stay or go. / Either stay or leave. / You can either stay or go. / You can either stay or leave.|y
l Both of them came.|Neither of them came.|Both of them can.|h
l I want neither.|I want either.|I went there.|n
l It's either Monday or Friday.|It's neither Monday nor Friday.|It's after Monday and Friday.|y
e It is not only cheap but also good.|Yalnızca ucuz değil, aynı zamanda güzel.|a`,

'a67|Ne kadar erken, o kadar iyi|Karşılaştırmayı güçlendirmek': `
D Can|When should we leave tomorrow?|Yarın ne zaman çıkalım?
D Mary|The earlier we leave, the better.|Ne kadar erken çıkarsak o kadar iyi.
D Can|Is the train faster than the bus?|Tren otobüsten hızlı mı?
D Mary|It is much faster, but it is twice as expensive as the bus.|Çok daha hızlı ama otobüsün iki katı pahalı.
D Can|Tickets are getting more and more expensive.|Biletler gittikçe pahalanıyor.
D Mary|Yes, so the sooner we buy them, the less we pay.|Evet, o yüzden ne kadar erken alırsak o kadar az öderiz.
K "Ne kadar… o kadar" → *the* + karşılaştırma, *the* + karşılaştırma: *The more you read, the more you learn*.
K "Gittikçe" → *more and more expensive*, *better and better*.
K "Çok daha" → *much* ya da *far*: *much faster*. *Very faster* denmez.
K "İki katı" → *twice as … as*: *twice as expensive as the bus*. "Üç katı" *three times as … as* olur.
X The more I sleep, the more tired I feel.|Ne kadar çok uyursam o kadar yorgun hissediyorum.
X Your English is getting better and better.|İngilizcen gittikçe iyileşiyor.
X This room is far bigger than mine.|Bu oda benimkinden çok daha büyük.
T This one is very cheaper.|This one is much cheaper.|"Çok ucuz" very cheap olur ama "çok daha ucuz" derken "very" değil "much" gelir.
W twice, sooner, fast, expensive, learn, practise, far
N k|"Ne kadar… o kadar" → iki yanda da *the* + karşılaştırma.
N s|Cümle sırası: *the more you read*, önce karşılaştırma, sonra kişi ve fiil.
N g|"Gittikçe" → karşılaştırma iki kez: *better and better*.
N m|"Çok daha" → *much* ya da *far*, *very* değil.
N t|"İki katı" → *twice as … as*.
t The more you practise, ___ you get.|the better|better|the best|k
t This bag is ___ cheaper than that one.|much|very|more|m
t It is getting ___.|colder and colder|cold and cold|more cold and cold|g
t Their house is ___ as big as ours.|twice|two|double times|t
t The ___ we leave, the better.|earlier|early|earliest|k
t Ne kadar çok okursan o kadar çok öğrenirsin.|The more you read, the more you learn.|How much you read, that much you learn.|More you read, more you learn.|k
t Çok daha iyi hissediyorum.|I feel much better.|I feel very better.|I feel more better.|m
t The more ___, the more I like her.|I know her|know I her|her I know|s
g The ___ you ask, the more you learn. (much)|more|Ne kadar çok sorarsan o kadar çok öğrenirsin.|k
g Life is getting more and ___ expensive.|more|Hayat gittikçe pahalanıyor.|g
g This phone is twice ___ expensive as mine.|as|Bu telefon benimkinin iki katı pahalı.|t
b Ne kadar erken gelirsen o kadar iyi.|The earlier you come, the better.|very|k
b Hava gittikçe ısınıyor.|The weather is getting hotter and hotter.|more|g
b Bu kitap çok daha ilginç.|This book is much more interesting.|very|m
b Bu oda onun iki katı büyüklükte.|This room is twice as big as that one.|than|t
c Ne kadar çok çalışırsan o kadar çok öğrenirsin.|The more you study, the more you learn. / The more you work, the more you learn. / The harder you work, the more you learn. / The harder you study, the more you learn.|s
c Tren çok daha hızlı.|The train is much faster. / The train is far faster. / The train is a lot faster.|m
l The sooner, the better.|The slower, the better.|The sooner, the bigger.|k
l It's getting better and better.|It's getting bigger and bigger.|It's getting wetter and wetter.|g
l It is twice as long.|It is not as long.|It was much longer.|t
e The more I listen, the more I understand.|Ne kadar çok dinlersem o kadar çok anlıyorum.|s`,

'a68|Arayacaktım ama unuttum|Olacaktı ama olmadı': `
D Anna|Why didn't you call me last night?|Dün gece neden beni aramadın?
D Tom|I was going to call you, but I fell asleep.|Arayacaktım ama uyuyakaldım.
D Anna|You were supposed to bring my book today.|Bugün kitabımı getirmen gerekiyordu.
D Tom|Oh no! I was about to leave when my boss called.|Eyvah! Tam çıkmak üzereydim, patronum aradı.
D Anna|So you forgot it.|Yani unuttun.
D Tom|Yes, sorry. I thought I would remember!|Evet, özür dilerim. Hatırlarım sanmıştım!
K "Yapacaktım" → *was / were going to*: *I was going to call you* (seni arayacaktım). Çoğu zaman yapılmadığını anlatır.
K "Yapmam gerekiyordu, öyle kararlaştırmıştık" → *was / were supposed to*: *You were supposed to be here at six*.
K "Tam yapmak üzereydim" → *was / were about to*: *I was about to leave*.
K Geçmişte düşünülen gelecek → *would*: *I thought it would rain* (yağar sanmıştım).
X We were going to buy that house.|O evi alacaktık.
X The train was supposed to arrive at nine.|Trenin dokuzda gelmesi gerekiyordu.
X I knew you would come.|Geleceğini biliyordum.
T I would call you but I forgot.|I was going to call you but I forgot.|"Arayacaktım" bir plandı. Gerçekleşmeyen planı "was going to" anlatır.
W boss, forget, fall asleep, plan, arrive, remember, supposed to, about to
N p|Gerçekleşmeyen plan → *was / were going to*.
N s|Beklenen, kararlaştırılan iş → *was / were supposed to*.
N a|"Tam … üzereydim" → *was / were about to*.
N w|"Sanmıştım, biliyordum" ardından *would* gelir, *will* değil.
N y|*To* ardından fiil yalın kalır.
t I ___ going to call you, but I forgot.|was|did|would|p
t You were supposed ___ here at six.|to be|being|be|s
t I was ___ to leave when you called.|about|supposing|just|a
t I thought it ___ rain.|would|will|is going|w
t We were going to ___ a car, but it was too expensive.|buy|bought|buying|y
t Seni arayacaktım ama uyuyakaldım.|I was going to call you, but I fell asleep.|I will call you, but I fell asleep.|I called you, but I fell asleep.|p
t Dün gelmen gerekiyordu.|You were supposed to come yesterday.|You are supposed to come yesterday.|You supposed to come yesterday.|s
t Tam uyumak üzereydim.|I was about to sleep.|I was about sleeping.|I am about to sleep.|a
g She was ___ to tell you, but you left. (go)|going|Sana söyleyecekti ama sen gittin.|p
g The bus was ___ to be here at ten. (suppose)|supposed|Otobüsün onda burada olması gerekiyordu.|s
g I knew you ___ help me.|would|Bana yardım edeceğini biliyordum.|w
b Seni arayacaktım.|I was going to call you.|would|p
b Tam çıkmak üzereydik.|We were about to leave.|going|a
b Bu sabah başlamamız gerekiyordu.|We were supposed to start this morning. / This morning we were supposed to start.|suppose|s
b Hatırlarsın sanmıştım.|I thought you would remember.|will|w
c O evi alacaktık.|We were going to buy that house.|p
c Dokuzda gelmesi gerekiyordu. (Tom)|He was supposed to come at nine. / He was supposed to arrive at nine. / He was supposed to be here at nine.|s
l I was about to call you.|I was glad to call you.|I want to call you.|a
l She was going to stay.|She is going to stay.|She was going away.|p
l I thought you would come.|I thought you had come.|I think you will come.|w
e They were going to visit us.|Bizi ziyaret edeceklerdi.|y`,

'a69|Artık gitsek iyi olur|Başkası için keşke: sussa, gelse': `
D Mary|I wish they would stop talking!|Keşke konuşmayı kesseler!
D Ali|They have been talking since the film started.|Film başladığından beri konuşuyorlar.
D Mary|Shall I say something?|Bir şey söyleyeyim mi?
D Ali|I'd rather you didn't. They look angry.|Söylemesen daha iyi. Kızgın görünüyorlar.
D Mary|Then it's time we left. I can't hear anything.|O zaman artık çıksak iyi olur. Hiçbir şey duyamıyorum.
D Ali|OK. I wish the cinema would do something about it.|Tamam. Keşke sinema buna bir çözüm bulsa.
K Başkasının davranışı değişsin istiyorsan *I wish* + kişi + *would*: *I wish you would listen* (keşke dinlesen).
K Kendin için *would* kullanılmaz: *I wish I could swim*, *I wish I had a car*.
K "Artık … vakti geldi" → *It's time* + kişi + geçmiş zaman: *It's time we left*. Anlamı geçmiş değildir, şimdidir.
K "Yapmanı istemem, yapmasan iyi olur" → *I'd rather you didn't*. Burada da geçmiş zaman gelir.
X I wish it would stop raining.|Keşke yağmur dursa.
X It's time you went to bed.|Artık yatsan iyi olur.
X I'd rather you stayed here.|Burada kalmanı tercih ederim.
T It's time we go.|It's time we went.|"It's time" ardından kişi gelirse fiil geçmiş zamanda olur. Kişi yoksa "It's time to go" denir.
W wish, stop, noise, angry, hear, quiet, rather, stay
N w|Başkası değişsin diye *I wish* + kişi + *would* + yalın fiil gelir.
N k|Kendin için *I wish I would* denmez: *could* ya da geçmiş zaman gelir.
N t|*It's time* + kişi + geçmiş zaman.
N o|Kişi yoksa *It's time to* + yalın fiil gelir.
N r|*I'd rather* + başka kişi + geçmiş zaman.
t I wish it ___ raining.|would stop|will stop|stops|w
t It's time you ___ to bed.|went|go|will go|t
t I'd rather you ___ here.|stayed|stay|will stay|r
t I wish I ___ swim.|could|would|can|k
t It's time ___ home.|to go|we go|going|o
t Keşke beni dinlesen.|I wish you would listen to me.|I wish you will listen to me.|I hope you listened to me.|w
t Artık çıksak iyi olur.|It's time we left.|It's time we leave.|It was time we leave.|t
t Onlara söylemesen daha iyi.|I'd rather you didn't tell them.|I'd rather you don't tell them.|I'd rather not you tell them.|r
g I wish they ___ be quiet.|would|Keşke sessiz olsalar.|w
g It's time we ___ dinner. (have)|had|Artık yemek yesek iyi olur.|t
g I'd rather you ___ smoke here.|didn't|Burada sigara içmesen daha iyi.|r
b Keşke yağmur dursa.|I wish it would stop raining.|will|w
b Artık bir iş bulsan iyi olur.|It's time you found a job.|find|t
b Yarın gelmeni tercih ederim.|I'd rather you came tomorrow.|come|r
b Keşke araba kullanabilsem.|I wish I could drive.|would|k
c Keşke bana yardım etse. (Ali)|I wish he would help me. / I wish he helped me.|w
c Eve gitme vakti geldi.|It's time to go home. / It's time to go home now. / It is time we went home.|o
l I wish you would call.|I wish you could call.|I wish you a good call.|w
l It's time we left.|It's time we ate.|It's time to eat.|t
l I'd rather you didn't.|I'd rather you did.|I wouldn't rather.|r
e I wish they would stop.|Keşke dursalar.|w`,

'a70|Eve yürürken|İki cümleyi tek cümlede toplamak': `
D Emma|You look happy. What happened?|Mutlu görünüyorsun. Ne oldu?
D Can|Walking home yesterday, I met an old friend.|Dün eve yürürken eski bir arkadaşıma rastladım.
D Emma|Really? Did you talk?|Gerçekten mi? Konuştunuz mu?
D Can|Yes. Having finished work, we had dinner together.|Evet. İşi bitirip birlikte yemek yedik.
D Emma|Where did you eat?|Nerede yediniz?
D Can|In a small restaurant recommended by his sister.|Kız kardeşinin tavsiye ettiği küçük bir restoranda.
K İki cümlenin kişisi aynıysa ilkini *-ing* ile kısaltabiliriz: *Walking home, I met a friend* (eve yürürken bir arkadaşa rastladım).
K "-diği için" anlamı da verir: *Not knowing the answer, I said nothing* (cevabı bilmediğim için bir şey demedim).
K Önce biten iş → *Having* + üçüncü hâl: *Having finished work, we went out* (işi bitirip çıktık).
K Edilgen anlamda üçüncü hâl tek başına gelir: *a restaurant recommended by his sister*.
K Bu kalıp yazıda daha sıktır. *-ing* ile başlayan bölümün kişisi, ana cümlenin kişisidir.
X Feeling tired, she went to bed early.|Yorgun hissettiği için erken yattı.
X Having read the book, I didn't like the film.|Kitabı okuduğum için filmi beğenmedim.
X The photos taken in Paris are beautiful.|Paris'te çekilen fotoğraflar çok güzel.
T Walking home, the rain started.|While I was walking home, the rain started.|Yürüyen yağmur değil, sensin. Kişiler farklıysa kısaltma yapılmaz, tam cümle kurulur.
W recommend, nothing, feel, together, early, photo, finish
N i|Aynı anda ya da "-diği için" → *-ing* ile başlanır.
N h|Önce biten iş → *Having* + üçüncü hâl.
N o|Olumsuzda *not* başa gelir: *Not knowing*.
N p|"-ilen, -ılan" → üçüncü hâl: *photos taken in Paris*.
N k|*-ing* bölümünün kişisi ana cümleninkiyle aynı olmalıdır.
t ___ home, I saw an accident.|Walking|Walked|I walking|i
t ___ finished her homework, she watched a film.|Having|Has|Had|h
t ___ the answer, he said nothing.|Not knowing|Don't knowing|No know|o
t The car ___ in the street is my father's.|parked|parking by|was park|p
t Walking in the park, ___.|I lost my keys|my keys were lost|the keys fell|k
t Yorgun hissettiği için eve gitti. (Elif)|Feeling tired, she went home.|Felt tired, she went home.|She feeling tired, went home.|i
t Paris'te çekilen fotoğraflar|the photos taken in Paris|the photos taking in Paris|the photos took in Paris|p
t Having ___ the book, I didn't watch the film.|read|reading|to read|h
g ___ a noise, he opened the door. (hear)|hearing|Bir ses duyunca kapıyı açtı.|i
g ___ eaten too much, I couldn't sleep.|having|Çok fazla yediğim için uyuyamadım.|h
g This is a book ___ by a famous doctor. (write)|written|Bu, ünlü bir doktorun yazdığı bir kitap.|p
b Eve yürürken seni gördüm.|Walking home, I saw you.|walked|i
b İşi bitirince dışarı çıktık.|Having finished work, we went out.|had|h
b Ne diyeceğini bilmediği için bekledi. (Ali)|Not knowing what to say, he waited. / He waited, not knowing what to say.|don't|o
b Türkiye'de yapılan arabalar ucuz.|Cars made in Turkey are cheap.|making|p
c Yorgun hissettiğim için erken yattım.|Feeling tired, I went to bed early. / I went to bed early, feeling tired. / Because I felt tired, I went to bed early. / I went to bed early because I felt tired.|i
c Kitabı okuduktan sonra filmi izledim.|Having read the book, I watched the film. / After reading the book, I watched the film. / After I read the book, I watched the film. / I watched the film after reading the book. / I watched the film after I read the book. / After I had read the book, I watched the film. / I watched the film after I had read the book.|h
l Having eaten, we left.|Having left, we ate.|Having slept, we left.|h
l Not feeling well, she stayed home.|Feeling well, she stayed home.|Not feeling well, she left home.|o
l The bread made here is good.|The bread he made is good.|The bed made here is good.|p
e Running for the bus, he fell.|Otobüse koşarken düştü.|i`,

'a71|Nerede oturduğunu biliyor musun?|Dolaylı ve kibar sormak': `
D Anna|Excuse me, could you tell me where the station is?|Affedersiniz, istasyonun nerede olduğunu söyler misiniz?
D Tom|Sure. Go straight and turn left at the bank.|Tabii. Düz gidin, bankadan sola dönün.
D Anna|Do you know if there is a train to Ankara tonight?|Bu akşam Ankara'ya tren olup olmadığını biliyor musunuz?
D Tom|I think so, but I'm not sure what time it leaves.|Sanırım var ama kaçta kalktığından emin değilim.
D Anna|I wonder how much a ticket costs.|Acaba bir bilet ne kadar?
D Tom|You can ask them how much it is at the station.|Ne kadar olduğunu istasyonda sorabilirsiniz.
K Soruyu başka bir cümlenin içine koyunca kibarlaşır: *Where is the bank?* → *Could you tell me where the bank is?*
K İçerideki bölüm artık soru değildir. Önce kişi, sonra fiil gelir: *where he lives*, *where does he live* değil.
K *Do, does, did* düşer: *What does she want?* → *I don't know what she wants*.
K Soru kelimesi yoksa *if* ya da *whether* gelir: *Do you know if he is here?* (burada olup olmadığını biliyor musun?)
X Do you know where she works?|Nerede çalıştığını biliyor musun?
X I don't remember what he said.|Ne dediğini hatırlamıyorum.
X I wonder if they are at home.|Acaba evdeler mi?
T Do you know where is the bank?|Do you know where the bank is?|Soru zaten "Do you know" ile soruldu. İçeride düz cümle sırası gelir.
W wonder, whether, cost, station, sure, straight, tell
N s|İçeride düz sıra: önce kişi, sonra fiil.
N d|İçeride *do, does, did* kullanılmaz.
N e|*Does* düşünce *-s*, *did* düşünce geçmiş hâl fiile döner.
N i|"-ip -mediği" → *if* ya da *whether*.
N w|"Acaba" → *I wonder* ile başlar.
t Do you know where ___?|the bank is|is the bank|does the bank|s
t I don't know what ___.|she wants|does she want|she want|d
t Could you tell me ___ this shop is open today?|if|that|what|i
t I can't remember where I ___ my keys.|put|did put|putting|e
t ___ if he is at home.|I wonder|I ask me|It wonders|w
t Kaçta geldiğini biliyor musun? (Tom)|Do you know what time he came?|Do you know what time did he come?|Do you know what time came he?|e
t İstasyonun nerede olduğunu söyler misiniz?|Could you tell me where the station is?|Could you tell me where is the station?|Could you say me where the station?|s
t Acaba beni seviyor mu? (Elif)|I wonder if she loves me.|I wonder does she love me.|I wonder she loves me if.|w
g Do you know what time it ___? (be)|is|Saatin kaç olduğunu biliyor musun?|s
g I'm not sure ___ he will come.|if / whether|Gelip gelmeyeceğinden emin değilim.|i
g I don't know where she ___. (live)|lives|Nerede oturduğunu bilmiyorum.|e
b Nerede çalıştığını biliyor musun? (Ali)|Do you know where he works?|does|d
b Bunun ne kadar olduğunu söyler misiniz?|Could you tell me how much this is?|does|s
b Evde olup olmadıklarını bilmiyorum.|I don't know if they are at home.|do|i
b Acaba ne istiyor? (Elif)|I wonder what she wants.|does|w
c Nerede olduğunu biliyor musun? (Tom)|Do you know where he is?|s
c Ne dediğini hatırlamıyorum. (Elif)|I don't remember what she said. / I can't remember what she said.|d
l Do you know who he is?|Do you know who she is?|Do you know where he is?|s
l I wonder if it's true.|I wonder if it's two.|I wonder what's true.|w
l I'm not sure if he knows.|I'm sure that he knows.|I'm not sure he's nice.|i
e Can you tell me what happened?|Ne olduğunu bana söyleyebilir misin?|e`,

'a72|Öte yandan|İki düşünceyi karşılaştırmak': `
D Elif|Should I live in the city or in a village?|Şehirde mi yaşasam, köyde mi?
D Can|The city is exciting, whereas a village is quiet.|Şehir heyecanlı, köy ise sessiz.
D Elif|True. On the other hand, there are more jobs in the city.|Doğru. Öte yandan şehirde daha çok iş var.
D Can|You could work from home instead of going to an office.|Ofise gitmek yerine evden çalışabilirsin.
D Elif|I'd rather see people than sit alone all day.|Bütün gün yalnız oturmaktansa insan görmeyi tercih ederim.
D Can|Then the city is better for you. However, visit a village first.|O zaman şehir senin için daha iyi. Yine de önce bir köyü ziyaret et.
K "… ise" diye karşılaştırırken *whereas* ya da *while* kullanılır: *I like tea, whereas she likes coffee*.
K "Öte yandan" → *On the other hand*. Yeni cümlenin başına gelir ve ardından virgül konur.
K "-mek yerine" → *instead of* + *-ing* ya da isim: *instead of going out*.
K *Instead* tek başına cümle sonunda "onun yerine" demektir: *I didn't go out. I stayed home instead.*
X My brother is tall, whereas I am short.|Erkek kardeşim uzun, ben ise kısayım.
X Let's walk instead of taking the bus.|Otobüse binmek yerine yürüyelim.
X There was no tea, so we had coffee instead.|Çay yoktu, onun yerine kahve içtik.
T Instead of go out, I stayed home.|Instead of going out, I stayed home.|"Of" bir edattır, ardından fiil "-ing" alır.
W whereas, instead of, on the other hand, exciting, village, short, however
N w|"… ise" → *whereas* ya da *while*, iki cümleyi bağlar.
N o|"Öte yandan" → *On the other hand*, yeni cümle başlatır.
N g|*Instead of* ardından *-ing* ya da isim gelir.
N s|"Onun yerine" → *instead*, *of* olmadan sonda durur.
N h|*However* yeni cümle başlatır, ardından virgül gelir.
t I love cats, ___ my wife loves dogs.|whereas|instead|because|w
t ___ driving, we took the train.|Instead of|Instead|Whereas|g
t There was no fish, so I had meat ___.|instead|instead of|whereas|s
t The flat is small. On the other ___, it is cheap.|hand|side|way|o
t Let's cook instead of ___ out.|eating|eat|to eat|g
t The hotel was old. ___, it was very clean.|However|Whereas|Instead of|h
t Ben çay severim, o ise kahve sever. (Elif)|I like tea, whereas she likes coffee.|I like tea, instead she likes coffee.|I like tea, however of she likes coffee.|w
t Beklemek yerine onu aradım. (Tom)|I called him instead of waiting.|I called him instead wait.|I called him whereas waiting.|g
g We stayed at home instead ___ going out.|of|Dışarı çıkmak yerine evde kaldık.|g
g On the other ___, it is very expensive.|hand|Öte yandan çok pahalı.|o
g I didn't buy the red one. I bought the blue one ___.|instead|Kırmızısını almadım. Onun yerine mavisini aldım.|s
b Çalışmak yerine uyudu. (Ali)|He slept instead of studying. / Instead of studying, he slept.|study|g
b Erkek kardeşim uzun, ben ise kısayım.|My brother is tall, whereas I am short.|instead|w
b Öte yandan burada iş yok.|On the other hand, there are no jobs here.|side|o
b Onun yerine çay içelim.|Let's drink tea instead.|of|s
c Otobüse binmek yerine yürüdük.|We walked instead of taking the bus. / Instead of taking the bus, we walked. / We walked instead of getting on the bus. / Instead of getting on the bus, we walked. / We walked instead of taking a bus.|g
c Oda küçük. Ancak çok temiz.|The room is small. However, it is very clean.|h
l I'll have tea instead.|I'll have tea and bread.|I'd have tea in bed.|s
l He is rich, whereas she is poor.|He is rich because she is poor.|He is rich, but she is too.|w
l On the other hand, it's close.|On the other hand, it's closed.|On the other side, it's cold.|o
e I read a book instead of watching TV.|Televizyon izlemek yerine kitap okudum.|g`,

'a73|Yapılması gereken işler|"-ilmesi gerek" demek': `
D Mary|Look at this kitchen! It needs cleaning.|Şu mutfağa bak! Temizlenmesi gerek.
D Ali|And the light needs to be fixed.|Işığın da tamir edilmesi gerekiyor.
D Mary|There are a lot of things to be done before the party.|Partiden önce yapılacak çok iş var.
D Ali|I hate being told what to do, but give me a list.|Bana ne yapacağımın söylenmesinden nefret ederim ama bir liste ver.
D Mary|First, the cake must be ordered today.|Önce pastanın bugün sipariş edilmesi gerek.
D Ali|OK. It can be paid for by phone.|Tamam. Telefonla ödenebilir.
K *Must, can, should, will* ardından edilgen → *be* + üçüncü hâl: *It must be ordered today*.
K "-ilmesi gerek" iki türlü söylenir: *The light needs to be fixed* ya da *The light needs fixing*. Anlamları aynıdır.
K "Yapılacak iş" → *things to do* ya da *things to be done*.
K "-ilmek" isim gibi kullanılırsa → *being* + üçüncü hâl: *I hate being told what to do*.
X These windows need washing.|Bu camların yıkanması gerek.
X The report has to be finished by Monday.|Raporun pazartesiye kadar bitirilmesi gerek.
X She likes being asked questions.|Kendisine soru sorulmasını sever.
T The car needs to fix.|The car needs to be fixed.|Araba kendini tamir etmez. "Edilmesi" anlamı için "to be fixed" ya da "fixing" gerekir.
W fix, order, light, wash, list, must, clean, pay
N m|*Must, can, should* ardından *be* + üçüncü hâl.
N t|"-ilmesi gerek" → *needs to be* + üçüncü hâl.
N g|Kısa yolu: *needs* + *-ing*. Edilgen anlam taşır.
N b|"-ilmek" isim gibiyse *being* + üçüncü hâl.
N v|Edilgende üçüncü hâl gerekir.
t The car needs ___.|fixing|fix|fixed|g
t The report must ___ today.|be finished|finish|be finish|m
t I hate ___ what to do.|being told|telling|be told|b
t The door needs to be ___.|painted|paint|painting|v
t This work should ___ before Friday.|be done|do|is done|m
t Işığın tamir edilmesi gerek.|The light needs to be fixed.|The light needs to fix.|The light needs be fixing.|t
t Bu gömleğin yıkanması gerek.|This shirt needs washing.|This shirt needs wash.|This shirt is needing to wash.|g
t Kendisine soru sorulmasını sever. (Elif)|She likes being asked questions.|She likes asking questions.|She likes be asked questions.|b
g The room needs to ___ cleaned.|be|Odanın temizlenmesi gerek.|t
g It can be ___ for by phone. (pay)|paid|Telefonla ödenebilir.|v
g My hair needs ___. (cut)|cutting / to be cut|Saçımın kesilmesi gerek.|g
b Pencerelerin yıkanması gerek.|The windows need to be washed.|wash|t
b Bu bugün yapılmalı.|This must be done today.|do|m
b Kendisine yardım edilmesini sevmez. (Ali)|He doesn't like being helped.|helping|b
b Arabanın temizlenmesi gerek.|The car needs cleaning.|be|g
c Kapının tamir edilmesi gerek.|The door needs to be fixed. / The door needs fixing. / The door needs to be repaired. / The door needs repairing. / The door has to be fixed. / The door has to be repaired. / The door must be fixed. / The door must be repaired.|t
c Bu mektup bugün gönderilmeli.|This letter must be sent today. / This letter should be sent today. / This letter has to be sent today. / This letter needs to be sent today.|v
l It must be cleaned.|It must be clean.|It must be green.|m
l The house needs painting.|The house needs a painting.|The horse needs painting.|g
l I like being asked.|I like asking.|I'd like to ask.|b
e This wall needs to be painted.|Bu duvarın boyanması gerek.|t`,

'a74|Hiç böylesini görmedim|Cümleyi devirerek vurgulamak': `
D Tom|Did you enjoy the concert?|Konseri beğendin mi?
D Anna|Never have I heard such a beautiful voice!|Hiç bu kadar güzel bir ses duymadım!
D Tom|Was it crowded?|Kalabalık mıydı?
D Anna|Very. Not only was it full, but people were also standing outside.|Çok. Yalnızca dolu değildi, dışarıda da insanlar duruyordu.
D Tom|Rarely do singers come to our city.|Şarkıcılar şehrimize nadiren gelir.
D Anna|Only after the concert did I learn that she is from here!|Buralı olduğunu ancak konserden sonra öğrendim!
K Güçlü vurgu için olumsuz ya da sınırlayan kelime başa gelir. Ardından cümle soru sırasına girer: *Never have I seen*.
K Başa gelen kelimeler: *never, rarely, not only, only after, no sooner*.
K Yardımcı fiil yoksa *do, does, did* eklenir ve fiil yalın kalır: *Rarely does he call*.
K Daha çok yazıda ve konuşma yaparken kullanılır. Günlük dilde *I have never seen* yeter.
X Never have I been so tired.|Hiç bu kadar yorgun olmamıştım.
X Not only did he come late, but he also forgot the tickets.|Yalnızca geç gelmedi, biletleri de unuttu.
X Only then did I understand.|Ancak o zaman anladım.
T Never I have seen such a thing.|Never have I seen such a thing.|"Never" başa gelince yardımcı fiil kişinin önüne geçer.
W rarely, voice, concert, singer, crowded, such, outside
N d|Başta *never, rarely* gibi bir kelime varsa yardımcı fiil kişinin önüne geçer.
N e|Yardımcı fiil yoksa *do, does, did* eklenir.
N y|*Do, does, did* ardından fiil yalın kalır.
N n|*Not only* başa gelince de soru sırası gerekir.
N o|"Ancak o zaman" → *Only then*, soru sırası ana cümlede olur.
t Never ___ such a beautiful place.|have I seen|I have seen|I saw|d
t Rarely ___ late.|does she arrive|she arrives|arrives she|e
t Not only ___ late, but he also forgot my book.|did he come|he came|he did come|n
t Only then did I ___ the truth.|understand|understood|understanding|y
t Only after the film ___ his name.|did I learn|I learned|learned I|o
t Hiç bu kadar mutlu olmamıştım.|Never have I been so happy.|Never I have been so happy.|Never I am so happy.|d
t Ancak o zaman anladım.|Only then did I understand.|Only then I did understood.|Then only understood I.|o
t Rarely does he ___ us.|call|calls|called|y
g Never ___ I heard such a story.|have|Hiç böyle bir hikâye duymadım.|d
g Rarely ___ they go out at night.|do|Geceleri nadiren dışarı çıkarlar.|e
g Not only ___ it cheap, but it is also good. (be)|is|Yalnızca ucuz değil, aynı zamanda iyi.|n
b Hiç böyle bir şey görmedim. (Never ile başla)|Never have I seen such a thing.|did|d
b Bizi nadiren ziyaret eder. (Elif, Rarely ile başla)|Rarely does she visit us.|visits|y
b Ancak o zaman gülümsedi. (Tom)|Only then did he smile.|smiled|o
b Yalnızca şarkı söylemedi, dans da etti. (Elif)|Not only did she sing, but she also danced.|sang|n
c Hiç bu kadar yorgun olmamıştım. (Never ile başla)|Never have I been so tired. / Never had I been so tired. / Never have I been this tired.|d
c Nadiren geç gelir. (Ali, Rarely ile başla)|Rarely does he come late. / Rarely does he arrive late. / Rarely is he late.|e
l Never have I been so happy.|Never have I been so hungry.|Never has he been so happy.|d
l Only then did she leave.|Only then did she live.|Only then did he leave.|o
l Rarely do we eat out.|Really, do we eat out?|Rarely do we meet now.|e
e Not only did he win, but he also helped us.|Yalnızca kazanmadı, bize de yardım etti.|n`,

'a75|Sanki her şeyi biliyor|Benzetmek ve izlenim anlatmak': `
D Elif|Tom looks as if he hasn't slept.|Tom hiç uyumamış gibi görünüyor.
D Can|He seems to be worried about something.|Bir şeye üzülüyor gibi.
D Elif|It looks like he has lost his job.|İşini kaybetmiş gibi görünüyor.
D Can|Really? But he talks as if nothing had happened.|Gerçekten mi? Ama hiçbir şey olmamış gibi konuşuyor.
D Elif|He always acts as if he were fine.|Her zaman iyiymiş gibi davranır.
D Can|You sound worried too. Let's call him.|Senin de sesin endişeli geliyor. Onu arayalım.
K "-miş gibi" → *as if* ya da *as though* + tam cümle: *He looks as if he is tired*. Konuşmada *like* da duyulur.
K Gerçek olmadığını biliyorsan geçmiş zaman gelir: *He acts as if he were rich* (zenginmiş gibi davranıyor, ama değil).
K *Look, sound, feel, smell* ardından sıfat gelir: *You sound worried*. İsim gelecekse *like* eklenir: *You look like your mother*.
K "Gibi görünüyor" → *seem to* + yalın fiil: *She seems to know him*.
X It looks as if it is going to rain.|Yağmur yağacak gibi görünüyor.
X She talks as if she knew everything.|Her şeyi biliyormuş gibi konuşur.
X This smells like fish.|Bu balık gibi kokuyor.
T You look like tired.|You look tired.|"Tired" bir sıfat. "Like" yalnızca isimden önce gelir.
W as if, seem, sound, act, worried, smell, everything
N a|"-miş gibi" → *as if* + tam cümle.
N g|Gerçek değilse *as if* ardından geçmiş zaman gelir.
N s|*Look, sound, smell* ardından sıfat tek başına gelir.
N l|İsim gelecekse *like* gerekir.
N e|*Seem* ardından *to* + yalın fiil gelir.
t He looks ___ he is ill.|as if|as|like if|a
t You look ___ today.|tired|like tired|tiredly|s
t She looks ___ her mother.|like|as if|as|l
t They seem ___ the answer.|to know|knowing|know|e
t He acts as if he ___ the boss, but he isn't.|were|is being|be|g
t Sesin endişeli geliyor.|You sound worried.|You sound like worried.|Your sound worried.|s
t Yağmur yağacak gibi görünüyor.|It looks as if it is going to rain.|It looks as it is going to rain.|It looks if it is going to rain.|a
t Onu tanıyor gibi. (Elif)|She seems to know him.|She seems knowing him.|She is seem to know him.|e
g He talks as ___ he knew me.|if / though|Beni tanıyormuş gibi konuşuyor.|a
g This tea smells ___ apples.|like|Bu çay elma gibi kokuyor.|l
g She acts as if she ___ rich, but she is poor. (be)|were / was|Zenginmiş gibi davranıyor ama fakir.|g
b Bugün mutlu görünüyorsun.|You look happy today. / Today you look happy.|like|s
b Bir şey saklıyor gibi görünüyor. (Ali)|He seems to be hiding something.|if|e
b Her şeyi biliyormuş gibi konuşur. (Elif)|She talks as if she knew everything.|like|g
b Babana benziyorsun.|You look like your father.|as|l
c Yorgun görünüyorsun.|You look tired. / You seem tired.|s
c Beni tanıyor gibi görünüyor. (Tom)|He seems to know me. / He looks as if he knows me. / It looks as if he knows me. / It seems that he knows me. / It looks like he knows me. / He looks like he knows me. / It seems he knows me. / It seems like he knows me.|e
l You sound like your brother.|You sound like another.|You found your brother.|l
l It looks as if they left.|It looks as if they laughed.|It looks like the left.|a
l She seems to like it.|She seems to need it.|She seemed to like him.|e
e He acts as if he were a king.|Kralmış gibi davranıyor.|g`,

'a76|Genelde böyle olur|Kesin konuşmadan anlatmak': `
D Emma|Do you think the train will be late?|Sence tren geç kalır mı?
D Ali|It tends to be late in winter.|Kışın genelde geç kalır.
D Emma|So we are likely to miss the meeting.|O zaman toplantıyı büyük ihtimalle kaçırırız.
D Ali|Not necessarily. Meetings are bound to start late too!|Şart değil. Toplantılar da mutlaka geç başlar!
D Emma|To some extent you are right, but I'd rather call them.|Bir ölçüde haklısın ama onları arasam daha iyi.
D Ali|Good idea. They are unlikely to be angry.|İyi fikir. Kızmaları pek olası değil.
K "Genelde öyle olur" → *tend to* + yalın fiil: *It tends to rain in April* (nisanda genelde yağmur yağar).
K "Büyük ihtimalle" → *be likely to*, "pek olası değil" → *be unlikely to*: *He is likely to win*.
K "Mutlaka olur, kaçınılmaz" → *be bound to*: *They are bound to find out* (mutlaka öğrenirler).
K "Bir ölçüde" → *to some extent*. "Şart değil" → *not necessarily*. İkisi de keskin konuşmayı önler.
X Children tend to learn quickly.|Çocuklar genelde çabuk öğrenir.
X She is unlikely to agree.|Kabul etmesi pek olası değil.
X With so little sleep, you are bound to feel tired.|Bu kadar az uykuyla mutlaka yorgun hissedersin.
T He is likely that he will come.|He is likely to come.|Kişiyle başlarsan "to" gelir. "That" ancak "It is likely that he will come" cümlesinde olur.
W tend to, likely, unlikely, bound to, necessarily, extent, win, quickly
N t|"Genelde -er" → *tend to* + yalın fiil.
N l|"Büyük ihtimalle" → *be likely to*, *be* atlanmaz.
N u|"Pek olası değil" → *be unlikely to*, fiile *not* eklenmez.
N b|"Mutlaka, kaçınılmaz" → *be bound to*.
N e|"Bir ölçüde" → *to some extent*, "şart değil" → *not necessarily*.
t Old cars ___ break down more often.|tend to|tend|are tend to|t
t He is likely ___ the race.|to win|that he wins|winning|l
t If you drive so fast, you are ___ to have an accident.|bound|sure that|probably|b
t She is ___ to come. She is ill.|unlikely|not likely that|dislike|u
t You are right to some ___.|extent|side|amount of|e
t Çocuklar genelde çabuk öğrenir.|Children tend to learn quickly.|Children are tend learning quickly.|Children tend learning quickly.|t
t Yarın büyük ihtimalle yağmur yağacak.|It is likely to rain tomorrow.|It likely to rain tomorrow.|It is likely raining that tomorrow.|l
t Cheap food is not ___ bad.|necessarily|necessary|unlikely|e
g Prices are ___ to rise again. Everyone expects it. (like)|likely|Fiyatlar büyük ihtimalle yine artacak. Herkes bunu bekliyor.|l
g He ___ to be late on Mondays. (tend)|tends|Pazartesileri genelde geç kalır.|t
g You are ___ to pass. You have studied so hard!|bound / sure / certain|Mutlaka geçersin. O kadar çok çalıştın ki!|b
b Kabul etmesi pek olası değil. (Elif)|She is unlikely to agree.|not|u
b Kışın genelde erken yatarım.|I tend to go to bed early in winter. / In winter I tend to go to bed early.|am|t
b Bir ölçüde sana katılıyorum.|I agree with you to some extent. / To some extent I agree with you.|side|e
b Mutlaka öğrenecekler.|They are bound to find out.|will|b
c Büyük ihtimalle geç kalacak. (Tom)|He is likely to be late. / It is likely that he will be late. / He will probably be late. / He will likely be late.|l
c Gelmeleri pek olası değil.|They are unlikely to come. / They are not likely to come. / It is unlikely that they will come. / They probably won't come.|u
l He is likely to call.|He is unlikely to call.|He'd like to call.|l
l They tend to agree.|They intend to agree.|They tend to argue.|t
l Not necessarily.|It's necessary.|Not recently.|e
e You are bound to like it.|Mutlaka beğenirsin.|b`,

'a77|Orada olması şart|Resmî istek ve öneri': `
D Mary|What did the doctor say?|Doktor ne dedi?
D Tom|She insisted that my father stay in bed.|Babamın yatakta kalmasında ısrar etti.
D Mary|And the medicine?|Ya ilaç?
D Tom|It is essential that he take it every day.|Her gün alması şart.
D Mary|I suggest that he not drive for a week.|Bir hafta araba kullanmamasını öneririm.
D Tom|The doctor recommended that he be careful, too.|Doktor da dikkatli olmasını tavsiye etti.
K *Suggest, recommend, insist, demand* ardından *that* + kişi + yalın fiil gelebilir: *I suggest that he go*. *-s* eklenmez.
K *It is essential / important / vital that* ardından da böyledir: *It is essential that she be there*.
K *Be* fiili hiç değişmez: *that he be*, *that they be*.
K Olumsuzda *not* yalın fiilin önüne gelir: *that he not drive*. *Don't* ya da *doesn't* kullanılmaz.
K Resmî yazıda sıktır. Günlük dilde *that he should go* da denir.
X They demanded that the shop close early.|Dükkânın erken kapanmasını talep ettiler.
X It is important that everyone be on time.|Herkesin zamanında gelmesi önemli.
X I recommend that she see a doctor.|Doktora görünmesini tavsiye ederim.
T I suggest that he goes home.|I suggest that he go home.|Bu kalıpta fiil yalın kalır, "he" olsa bile "-s" gelmez.
W insist, demand, essential, recommend, suggest, vital, careful, on time
N y|*Suggest, insist, recommend that* + kişi + yalın fiil.
N b|*Be* değişmez: *that he be*.
N n|Olumsuzda yalın fiilin önüne *not* gelir.
N i|*It is essential / important / vital that* + kişi + yalın fiil.
N g|Asıl fiil geçmişte olsa da *that* bölümünde fiil yalın kalır.
t I suggest that he ___ a doctor.|see|sees|to see|y
t It is essential that she ___ there.|be|is|being|b
t They insisted that he ___ alone.|not go|doesn't go|not goes|n
t The boss demanded that Tom ___ the report again.|write|wrote|writes|g
t It is ___ that everyone arrive on time.|vital|suggest|insist|i
t Eve gitmesini öneririm. (Ali)|I suggest that he go home.|I suggest that he goes home.|I suggest him to go home.|y
t Dikkatli olması önemli. (Elif)|It is important that she be careful.|It is important that she is be careful.|It is important that she being careful.|b
t We recommend that she ___ alone at night.|not walk|doesn't walk|not walks|n
g The teacher recommended that he ___ more. (read)|read|Öğretmen onun daha çok okumasını tavsiye etti.|g
g It is vital that the door ___ closed. (be)|be|Kapının kapalı olması çok önemli.|b
g I suggest that she ___ a taxi. (take)|take|Taksiye binmesini öneririm.|y
b Her gün alması şart. (Ali)|It is essential that he take it every day.|takes|i
b Kalmamda ısrar ettiler.|They insisted that I stay.|stayed|g
b Beklememesini öneririm. (Elif)|I suggest that she not wait.|doesn't|n
b Doktora görünmesini tavsiye ederim. (Tom)|I recommend that he see a doctor.|sees|y
c Burada olması şart. (Ali)|It is essential that he be here. / It is vital that he be here. / It is essential for him to be here. / It is vital for him to be here.|b
c Özür dilemesini talep etti. (Elif, Tom için)|She demanded that he apologise. / She demanded that he should apologise. / She demanded that Tom apologise.|g
l I suggest that he go.|I suggested to go.|I suggest that she go.|y
l It is vital that you be there.|It is final that you be there.|It is vital that you eat there.|i
l They insisted that I not pay.|They insisted that I pay.|They insisted on not paying.|n
e It is important that he be on time.|Zamanında gelmesi önemli.|b`,

'a78|Gelmene gerek yoktu|Geçmişe sitem ve pişmanlık': `
D Can|You needn't have cooked. I've brought pizza!|Yemek yapmana gerek yoktu. Pizza getirdim!
D Anna|You could have told me earlier!|Bana daha önce söyleyebilirdin!
D Can|I'm sorry. I should have called.|Özür dilerim. Aramalıydım.
D Anna|You might at least have sent a message.|En azından bir mesaj atabilirdin.
D Can|You're right. I shouldn't have forgotten.|Haklısın. Unutmamalıydım.
D Anna|Well, we needn't worry. We can eat both!|Neyse, dert etmeye gerek yok. İkisini de yeriz!
K Yapıldı ama gereksizdi → *needn't have* + üçüncü hâl: *You needn't have cooked* (yaptın ama gerek yoktu).
K Gerek yoktu, belki de yapılmadı → *didn't need to* + yalın fiil: *I didn't need to work, so I stayed at home*.
K Olabilirdi ama olmadı → *could have* + üçüncü hâl. Çoğu zaman sitem taşır: *You could have told me!*
K *Might have* da sitem olur: *You might have called* (bari arasaydın).
K Yanlış oldu, yapılmamalıydı → *shouldn't have* + üçüncü hâl.
X You needn't have waited for me.|Beni beklemene gerek yoktu.
X We could have died!|Ölebilirdik!
X He shouldn't have said that.|Onu söylememeliydi.
T You needn't buy bread. Now we have too much!|You needn't have bought bread. Now we have too much!|Ekmek alınmış, yani iş yapılmış. Boşa yapılan işi "needn't have" ve üçüncü hâl anlatır.
W needn't, could, message, forget, at least, worry, cook, wait
N g|Yapıldı ama gereksizdi → *needn't have* + üçüncü hâl.
N d|Gerek yoktu, belki de yapılmadı → *didn't need to* + yalın fiil.
N c|Olabilirdi ama olmadı → *could have* + üçüncü hâl.
N s|Yanlıştı → *shouldn't have* + üçüncü hâl.
N v|*Have* ardından üçüncü hâl gelir, *of* yazılmaz.
t You ___ have cooked. We've already eaten.|needn't|mustn't|can't|g
t I didn't need ___, so I stayed in bed.|to get up|have got up|getting up|d
t You ___ me! I waited for two hours.|could have called|can call|could call have|c
t He shouldn't ___ that. It was very rude.|have said|have say|of said|v
t You shouldn't have ___ my letter!|opened|open|opening|v
t Beni beklemene gerek yoktu. (ama bekledin)|You needn't have waited for me.|You mustn't have waited for me.|You needn't wait for me.|g
t Bana söyleyebilirdin!|You could have told me!|You can have told me!|You could told me!|c
t Unutmamalıydım.|I shouldn't have forgotten.|I shouldn't forgot.|I mustn't have forgotten.|s
g You ___ have bought flowers, but thank you!|needn't|Çiçek almana gerek yoktu ama teşekkürler!|g
g We could have ___ the bus. Why did we walk? (take)|taken|Otobüse binebilirdik. Neden yürüdük?|v
g It was Sunday, so I didn't ___ to work.|need / have|Pazardı, o yüzden çalışmam gerekmedi.|d
b Onu söylememeliydin.|You shouldn't have said that.|say|s
b Yardım edebilirdin!|You could have helped!|can|c
b Taksiye binmemize gerek yoktu. (ama bindik)|We needn't have taken a taxi.|didn't|g
b Beklemem gerekmedi.|I didn't need to wait.|needn't|d
c Bana daha önce söyleyebilirdin!|You could have told me earlier! / You could have told me before! / You might have told me earlier! / You could have told me sooner!|c
c Seni aramamalıydım.|I shouldn't have called you. / I should not have called you.|s
l You needn't have come.|You needed to come.|You need to have some.|g
l She could have come.|She couldn't have come.|She could have gone.|c
l I shouldn't have eaten it.|I should have eaten it.|I shouldn't be eating it.|s
e You could have asked me.|Bana sorabilirdin.|c`,

'a79|Bilseydim eğer|"If" kullanmadan koşul': `
D Emma|I'm sorry about yesterday.|Dün için özür dilerim.
D Can|Had you told me, I would have waited.|Bana söyleseydin beklerdim.
D Emma|I know. Were I in your place, I would be angry too.|Biliyorum. Yerinde olsam ben de kızardım.
D Can|It's all right. Should you need help next time, just call me.|Önemli değil. Bir dahaki sefere yardıma ihtiyacın olursa beni araman yeter.
D Emma|Thank you. But for you, I would have lost this job.|Teşekkür ederim. Sen olmasaydın bu işi kaybederdim.
D Can|Don't mention it.|Lafı bile olmaz.
K Resmî dilde *if* atılıp yardımcı fiil başa alınabilir: *If I had known* → *Had I known*.
K *If you should need* → *Should you need*: "olur da ihtiyacın olursa". İş yazılarında çok geçer.
K *If I were* → *Were I*: *Were I rich, I would travel*.
K "… olmasaydı" → *But for* + isim: *But for your help, I would have failed* (yardımın olmasaydı kalırdım).
K Olumsuzda *not* kısaltılmaz: *Had I not seen it*.
X Had we left earlier, we would have caught the train.|Daha erken çıksaydık treni yakalardık.
X Should you have any questions, please write to us.|Sorunuz olursa lütfen bize yazın.
X But for the rain, it would have been a perfect day.|Yağmur olmasaydı mükemmel bir gün olurdu.
T If had I known, I would have come.|Had I known, I would have come.|Ya "If I had known" ya "Had I known" denir. İkisi birlikte kullanılmaz.
W question, fail, catch, travel, perfect, help, but for, place
N h|*If I had* → *Had I* + üçüncü hâl.
N s|*If you should* → *Should you* + yalın fiil.
N w|*If I were* → *Were I*.
N f|"… olmasaydı" → *But for* + isim.
N n|Olumsuzda *not* kişiden sonra, ayrı yazılır.
t ___ I known, I would have come.|Had|If|Have|h
t ___ you need anything, call me.|Should|Would|Had|s
t ___ I rich, I would travel the world.|Were|Was|If|w
t ___ your help, I would have failed.|But for|Unless|Without for|f
t Had I ___ it, I wouldn't have believed it.|not seen|didn't see|not see|n
t Daha erken çıksaydık treni yakalardık.|Had we left earlier, we would have caught the train.|Had we leave earlier, we would have caught the train.|If had we left earlier, we would have caught the train.|h
t Sorunuz olursa lütfen bize yazın.|Should you have any questions, please write to us.|Should you had any questions, please write to us.|Would you have any questions, please write to us.|s
t Sen olmasaydın kaybederdik.|But for you, we would have lost.|But you, we would have lost.|For but you, we would have lost.|f
g ___ I you, I would accept the offer.|were|Yerinde olsam teklifi kabul ederdim.|w
g Had she ___ me, I would have helped. (ask)|asked|Bana sorsaydı yardım ederdim.|h
g ___ you change your mind, let me know.|should|Olur da fikrini değiştirirsen bana haber ver. (if kullanmadan)|s
b Bilseydim gelirdim.|Had I known, I would have come. / I would have come had I known.|did|h
b Yağmur olmasaydı dışarı çıkardık.|But for the rain, we would have gone out. / We would have gone out but for the rain.|unless|f
b Bir şeye ihtiyacın olursa beni ara.|Should you need anything, call me. / Call me should you need anything.|would|s
b Onu görmeseydim inanmazdım.|Had I not seen it, I wouldn't have believed it. / I wouldn't have believed it had I not seen it.|didn't|n
c Bilseydim beklerdim. (Had ile başla)|Had I known, I would have waited.|h
c Zengin olsam bu evi alırdım. (Were ile başla)|Were I rich, I would buy this house.|w
l Had he called, I would have known.|He had called. I should have known.|Had he called, I wouldn't have known.|h
l Should you see her, tell her.|You should see her and tell her.|Should he see her, tell her.|s
l But for Tom, we would be late.|But Tom would be late.|For Tom, we would be late.|f
e Had I not called, he would have left.|Aramasaydım gitmiş olurdu.|n`,

'a80|Geç kalması beni kızdırdı|Bir olayı isim gibi kullanmak': `
D Anna|Why are you so angry with Tom?|Tom'a neden bu kadar kızgınsın?
D Ali|His being late doesn't surprise me any more.|Geç kalması artık beni şaşırtmıyor.
D Anna|Then what is it?|O zaman sorun ne?
D Ali|The fact that he didn't apologise really hurt me.|Özür dilememesi beni gerçekten incitti.
D Anna|Whether he knows that is another question.|Bunu bilip bilmediği ayrı bir soru.
D Ali|You're right. What matters is talking to him.|Haklısın. Önemli olan onunla konuşmak.
K Türkçede "geç kalması" gibi bir olayı isim yaparız. İngilizcede bunun birkaç yolu vardır.
K *The fact that* + tam cümle: *The fact that he lied hurt me* (yalan söylemesi beni incitti).
K *His / my / their* + *-ing*, daha resmî: *His being late doesn't surprise me*.
K "-ip -mediği" cümle başındaysa *Whether* gelir, *If* gelmez: *Whether he knows is not clear*.
K "Önemli olan" → *What matters is*. Bu özneler tekildir, fiil *-s* alır.
X The fact that you came means a lot to me.|Gelmen benim için çok şey ifade ediyor.
X Do you mind my smoking here?|Burada sigara içmemin sakıncası var mı?
X Whether we win doesn't matter.|Kazanıp kazanmamamız önemli değil.
T That he is late it makes me angry.|The fact that he is late makes me angry.|Özne zaten "the fact that he is late". Ardından bir de "it" konmaz.
W fact, matter, surprise, hurt, whether, mind, lie, clear
N f|"-ması" → *The fact that* + tam cümle.
N p|*His, my, their* + *-ing* aynı işi görür.
N w|Cümle başında "-ip -mediği" → *Whether*, *If* değil.
N m|"Önemli olan" → *What matters is*.
N t|Böyle bir özne tekildir ve ardından *it* konmaz.
t ___ that he lied hurt me.|The fact|The thing is|It fact|f
t Do you mind ___ the window?|my opening|I open to|me to open|p
t ___ he will come is not clear.|Whether|If|What|w
t What ___ is your health.|matters|matter|is matter|m
t The fact that they left ___ me.|surprises|it surprises|surprise|t
t Özür dilememesi beni incitti. (Tom)|The fact that he didn't apologise hurt me.|The fact he not apologise hurt me.|That he didn't apologise it hurt me.|f
t Kazanıp kazanmamamız önemli değil.|Whether we win doesn't matter.|If we win or not it doesn't matter.|Whether we win don't matter.|w
t I'm tired of ___ late every day.|his being|he being|him is|p
g The ___ that you came means a lot to me.|fact|Gelmen benim için çok şey ifade ediyor.|f
g ___ matters is that you are safe.|what|Önemli olan güvende olman.|m
g ___ smoking here is a problem for me. (he)|his|Onun burada sigara içmesi benim için bir sorun.|p
b Yalan söylemesi beni kızdırdı. (Elif)|The fact that she lied made me angry.|it|t
b Önemli olan sonuç.|What matters is the result. / The result is what matters.|that|m
b Bunu bilip bilmediği açık değil. (Ali)|Whether he knows this is not clear.|if|w
b Burada oturmamın sakıncası var mı?|Do you mind my sitting here?|I|p
c Geç kalman beni şaşırtmıyor.|The fact that you are late doesn't surprise me. / Your being late doesn't surprise me. / It doesn't surprise me that you are late.|t
c Önemli olan sağlığın.|What matters is your health. / The important thing is your health. / What is important is your health. / Your health is what matters.|m
l The fact that he left hurt me.|The fact is that he hurt me.|The fact that he laughed hurt me.|f
l Whether it's true is not clear.|Whether it's two is not clear.|The weather isn't clear.|w
l What matters is time.|What matter is it this time?|What matters is Tim.|m
e The fact that you called made me happy.|Araman beni mutlu etti.|f`,

'a81|Ne yaparsan yap|Her ne, her kim, ne kadar… olursa olsun': `
D Ali|Whatever I cook, my son says no.|Ne pişirirsem pişireyim oğlum hayır diyor.
D Mary|Whenever my daughter does that, I let her cook.|Kızım bunu ne zaman yapsa yemeği ona yaptırıyorum.
D Ali|However hard I try, he only eats bread.|Ne kadar uğraşırsam uğraşayım yalnızca ekmek yiyor.
D Mary|No matter what you do, don't get angry.|Ne yaparsan yap, kızma.
D Ali|Whoever says children are easy is wrong!|Çocuklar kolaydır diyen her kimse yanılıyor!
D Mary|Bring him to us. He can choose whichever meal he likes.|Onu bize getir. Hangi yemeği beğenirse onu seçsin.
K "Ne yaparsan yap" → *whatever you do*. Aynı şekilde *whoever* (her kim), *wherever* (her nerede), *whenever* (ne zaman -se).
K "Ne kadar … olursa olsun" → *however* + sıfat ya da zarf: *however hard you try*.
K *No matter what / who / how* aynı anlama gelir ve konuşmada daha sıktır.
K Az sayıda seçenek varsa *whichever* kullanılır.
K Bu bölümde *will* kullanılmaz: *whatever you do*, *whatever you will do* değil.
X Wherever you go, I will find you.|Nereye gidersen git seni bulurum.
X However late it is, call me.|Ne kadar geç olursa olsun beni ara.
X No matter how much I eat, I'm always hungry.|Ne kadar yersem yiyeyim hep açım.
T However I try hard, I can't do it.|However hard I try, I can't do it.|"However" ardından önce "hard" gelir, sonra kişi ve fiil.
W whatever, whoever, wherever, whenever, whichever, no matter, hard, try
N w|"Ne … -se" → *whatever*, "nereye … -se" → *wherever*.
N p|"Her kim" → *whoever*.
N h|"Ne kadar … olursa olsun" → *however* + sıfat, sonra kişi ve fiil.
N n|*No matter* ardından soru kelimesi gelir.
N g|Bu bölümde *will* kullanılmaz.
t ___ you do, don't open that door.|Whatever|However|Whoever|w
t ___ hard I study, I can't remember it.|However|Whatever|No matter|h
t ___ broke this must pay for it.|Whoever|Whatever|Whenever|p
t No matter ___ you say, I won't change my mind.|what|that|whatever|n
t Wherever you ___, I will come with you.|go|will go|going to|g
t Ne kadar geç olursa olsun beni ara.|However late it is, call me.|However it is late, call me.|How late is it, call me.|h
t Kim ararsa arasın evde değilim.|Whoever calls, I'm not at home.|Who calls, I'm not at home.|Whatever calls, I'm not at home.|p
t Ne zaman onu görsem gülümser. (Elif)|Whenever I see her, she smiles.|Whenever I will see her, she smiles.|Whatever I see her, she smiles.|g
g ___ you go, take your phone with you.|wherever|Nereye gidersen git telefonunu yanına al.|w
g No ___ how tired I am, I read before bed.|matter|Ne kadar yorgun olursam olayım yatmadan önce okurum.|n
g ___ much it costs, I want it.|however|Ne kadara mal olursa olsun onu istiyorum.|h
b Ne yaparsan yap, geç kalma.|Whatever you do, don't be late. / Don't be late whatever you do.|will|w
b Ne kadar uğraşırsam uğraşayım açamıyorum.|However hard I try, I can't open it. / I can't open it however hard I try.|matter|h
b Kim gelirse gelsin kapıyı açma.|No matter who comes, don't open the door. / Don't open the door no matter who comes.|will|n
b Bunu kim yazdıysa çok zeki.|Whoever wrote this is very clever.|what|p
c Ne yersem yiyeyim kilo almıyorum. (kilo almak: gain weight)|Whatever I eat, I don't gain weight. / No matter what I eat, I don't gain weight. / I don't gain weight whatever I eat. / I don't gain weight no matter what I eat.|g
c Nereye gidersen git beni ara.|Wherever you go, call me. / No matter where you go, call me. / Call me wherever you go. / Call me no matter where you go.|w
l Whoever it is, let them in.|However it is, let them in.|Whoever it is, let him win.|p
l However long it takes, I'll wait.|How long does it take? I'll wait.|However long it takes, I won't.|h
l No matter what, call me.|The matter is, call me.|No matter when, call me.|n
e Whenever I call, he is busy.|Ne zaman arasam meşgul.|g`,

'a82|Umarım öyledir|Aynı sözü yinelememek': `
D Tom|I love this city.|Bu şehri seviyorum.
D Elif|So do I. But I don't like the traffic.|Ben de. Ama trafiği sevmiyorum.
D Tom|Neither do I. Is it going to rain?|Ben de sevmiyorum. Yağmur yağacak mı?
D Elif|I hope not. I left my umbrella at home.|Umarım yağmaz. Şemsiyemi evde bıraktım.
D Tom|Will the shops be open?|Dükkânlar açık olur mu?
D Elif|I think so. If not, we can come back tomorrow.|Sanırım öyle. Değilse yarın yine geliriz.
K "Ben de" (olumlu) → *So* + yardımcı fiil + kişi: *I love it. So do I.* Yardımcı fiil önceki cümleden gelir: *I am tired. So am I.*
K "Ben de" (olumsuz) → *Neither* + yardımcı fiil + kişi: *I can't swim. Neither can I.*
K "Umarım öyledir" → *I hope so*. "Umarım öyle değildir" → *I hope not*.
K "Sanırım öyle" → *I think so*. "Sanmıyorum" → *I don't think so*.
K *If so* "öyleyse", *if not* "değilse" demektir.
X She has finished, and so have I.|O bitirdi, ben de bitirdim.
X We didn't enjoy it, and neither did they.|Biz beğenmedik, onlar da beğenmedi.
X Are you free? If so, call me.|Boş musun? Öyleyse beni ara.
T I hope it.|I hope so.|"Umarım öyledir" derken "it" değil "so" kullanılır.
W hope, neither, so, traffic, free, umbrella, think, enjoy
N s|Olumlu cümleye "ben de" → *So* + yardımcı fiil + kişi.
N n|Olumsuz cümleye "ben de" → *Neither* + yardımcı fiil + kişi.
N y|Yardımcı fiil önceki cümleninkidir: am, do, did, have, can.
N h|"Umarım öyledir" → *I hope so*, tersi → *I hope not*.
N t|"Sanmıyorum" → *I don't think so*, "öyleyse" → *If so*.
t I love coffee. ___|So do I.|So I do love.|Neither do I.|s
t I can't drive. ___|Neither can I.|So can't I.|Neither I can.|n
t I am tired. So ___ I.|am|do|have|y
t Will it rain? I hope ___. I want to go out.|not|no|don't|h
t Is he at home? I don't ___.|think so|think it|so think|t
t Ali geldi, Tom da geldi.|Ali came, and so did Tom.|Ali came, and so came did Tom.|Ali came, and so Tom did come.|y
t Umarım öyledir.|I hope so.|I hope it.|I hope that.|h
t She hasn't eaten, and ___.|neither have I|neither I have|so haven't I|n
g I went home early, and so ___ my sister.|did|Ben eve erken gittim, kız kardeşim de.|y
g I don't like fish. ___ does my husband.|neither / nor|Ben balık sevmem. Kocam da sevmez.|n
g Are you hungry? If ___, let's eat.|so|Aç mısın? Öyleyse yemek yiyelim.|t
b Ben de öğretmenim. (Biri "I'm a teacher" dedi)|So am I.|do|s
b Ben de yüzemem. (Biri "I can't swim" dedi)|Neither can I.|so|n
b Umarım öyle değildir.|I hope not.|so|h
b Sanmıyorum. Evde değil. (Elif)|I don't think so. She is not at home.|it|t
c Sanmıyorum.|I don't think so.|t
c Ben de severim. (Biri "I like tea" dedi)|So do I. / I do too. / Me too. / I like it too. / I like tea too. / I also like it. / I also like tea.|s
l So did she.|So does she.|So did he.|y
l Neither do we.|Neither did we.|Either we do.|n
l I hope not.|I hope so.|I'm hot.|h
e He is tired, and so am I.|O yorgun, ben de.|s`,

'a83|Bu nedenle|Düşünceleri resmî bağlamak': `
D Anna|How is your report going?|Raporun nasıl gidiyor?
D Can|Slowly. Listen: "Due to the bad weather, many flights were late."|Yavaş. Dinle: "Kötü hava nedeniyle birçok uçuş gecikti."
D Anna|Good. And then?|Güzel. Sonra?
D Can|"As a result, the airport was crowded."|"Sonuç olarak havaalanı kalabalıktı."
D Anna|Add this: "Nevertheless, most people were calm."|Şunu da ekle: "Buna rağmen çoğu insan sakindi."
D Can|Great. Therefore, the report is finished!|Harika. Bu nedenle rapor bitti!
K "Nedeniyle" → *due to* ya da *because of* + isim: *due to the rain*. Ardından tam cümle gelmez.
K "Bu nedenle, sonuç olarak" → *Therefore*, *As a result*. Yeni cümle başlatır, ardından virgül gelir.
K "Buna rağmen" → *Nevertheless*. *However* kelimesinden daha resmîdir.
K "Ayrıca, üstelik" → *Furthermore* ya da *In addition*. Yazıda *also* yerine geçer.
X The match was cancelled due to snow.|Maç kar nedeniyle iptal edildi.
X He was ill. Nevertheless, he went to work.|Hastaydı. Buna rağmen işe gitti.
X The flat is small. Furthermore, it is far from the centre.|Daire küçük. Üstelik merkeze uzak.
T Due to it was raining, we stayed home.|Because it was raining, we stayed home.|"Due to" ardından isim gelir: "due to the rain". Tam cümle için "because" kullanılır.
W due to, as a result, therefore, nevertheless, furthermore, weather, cancel, calm
N d|*Due to* ve *because of* ardından isim gelir.
N b|Tam cümle için *because* gerekir.
N r|"Bu nedenle, sonuç olarak" → *Therefore, As a result*.
N n|"Buna rağmen" → *Nevertheless*.
N f|"Üstelik, ayrıca" → *Furthermore*.
t The train was late ___ the snow.|due to|because|therefore|d
t We stayed home ___ it was raining.|because|due to|because of|b
t He didn't study. ___, he failed.|As a result|Nevertheless|Furthermore|r
t She was tired. ___, she kept working.|Nevertheless|Therefore|As a result|n
t The hotel was dirty. ___, it was very expensive.|Furthermore|Due to|Because|f
t Maç kar nedeniyle iptal edildi.|The match was cancelled due to snow.|The match was cancelled because snow.|The match was cancelled due to it snowed.|d
t Hastaydı. Bu nedenle gelmedi. (Elif)|She was ill. Therefore, she didn't come.|She was ill. Nevertheless, she didn't come.|She was ill. Due to, she didn't come.|r
t The road was closed ___ an accident.|because of|because|as a result|d
g The flight was cancelled due ___ bad weather.|to|Uçuş kötü hava nedeniyle iptal edildi.|d
g He forgot his passport. As a ___, he missed the flight.|result / consequence|Pasaportunu unuttu. Sonuç olarak uçağı kaçırdı.|r
g We couldn't sleep ___ our neighbours were noisy.|because / as / since|Uyuyamadık, çünkü komşularımız gürültülüydü.|b
b Yağmur nedeniyle evde kaldık.|We stayed at home due to the rain. / Due to the rain, we stayed at home.|because|d
b Yorgundu. Buna rağmen yardım etti. (Ali)|He was tired. Nevertheless, he helped.|therefore|n
b Oda küçük. Üstelik çok karanlık.|The room is small. Furthermore, it is very dark.|due|f
b Çok çalıştı. Sonuç olarak sınavı geçti. (Elif)|She studied hard. As a result, she passed the exam.|because|r
c Hava kötüydü. Buna rağmen dışarı çıktık.|The weather was bad. Nevertheless, we went out. / The weather was bad. However, we went out. / The weather was bad. Despite this, we went out. / The weather was bad. In spite of this, we went out.|n
c Kar nedeniyle geç kaldım.|I was late due to the snow. / I was late because of the snow. / Due to the snow, I was late. / Because of the snow, I was late. / I was late due to snow. / I was late because of snow.|d
l Therefore, we left.|Before that, we left.|Therefore, we laughed.|r
l It was closed due to snow.|It was closed, so no.|It was close to the snow.|d
l Nevertheless, she smiled.|Never again, she smiled.|Nevertheless, she smoked.|n
e He was late because of the traffic.|Trafik yüzünden geç kaldı.|b`,

'a84|Neredeyse hiç uyumadım|Azlığı ve hemen ardından olanı anlatmak': `
D Mary|You look terrible!|Berbat görünüyorsun!
D Tom|I hardly slept last night.|Dün gece neredeyse hiç uyumadım.
D Mary|Why? Were your neighbours noisy again?|Neden? Komşuların yine gürültü mü yaptı?
D Tom|Yes. Hardly had I closed my eyes when the music started.|Evet. Tam gözlerimi kapatmıştım ki müzik başladı.
D Mary|There is hardly any coffee left, but take it.|Neredeyse hiç kahve kalmamış ama sen al.
D Tom|Thanks. I can barely keep my eyes open.|Sağ ol. Gözlerimi zar zor açık tutuyorum.
K *Hardly* "neredeyse hiç" demektir ve zaten olumsuzdur: *I hardly slept*. Yanına *not* konmaz.
K *Hard* ile karıştırma: *He works hard* (çok çalışır), *He hardly works* (neredeyse hiç çalışmaz).
K "Neredeyse hiç …" (miktar) → *hardly any*, "neredeyse hiçbir zaman" → *hardly ever*.
K "Zar zor" → *barely*: *I could barely hear him*.
K "Tam … -mişti ki" → *Hardly had I … when …*. Başa gelince soru sırası olur.
X We hardly ever eat out.|Neredeyse hiç dışarıda yemeyiz.
X There was hardly any food.|Neredeyse hiç yemek yoktu.
X Hardly had we arrived when it began to rain.|Tam varmıştık ki yağmur başladı.
T I couldn't hardly hear you.|I could hardly hear you.|"Hardly" olumsuzluğu tek başına taşır, "not" ile birlikte kullanılmaz.
W hardly, barely, terrible, eye, noisy, food, hear, any
N h|*Hardly* zaten olumsuzdur, *not* eklenmez.
N d|*Hard* "çok", *hardly* "neredeyse hiç" demektir.
N a|Miktarda *hardly any*, sıklıkta *hardly ever*.
N b|"Zar zor" → *barely*.
N w|"Tam … -mişti ki" → *Hardly had* + kişi + üçüncü hâl, *when*.
t I can ___ hear you. Speak louder!|hardly|hard|not hardly|h
t He works very ___. He never rests.|hard|hardly|barely|d
t There is hardly ___ milk in the fridge.|any|ever|no|a
t We hardly ___ go to the cinema.|ever|any|never|a
t Hardly ___ the door when you called.|had I opened|I had opened|did I opened|w
t Neredeyse hiç uyumadım.|I hardly slept.|I didn't hardly sleep.|I slept hard.|h
t Seni zar zor duyabildim.|I could barely hear you.|I couldn't barely hear you.|I could bare hear you.|b
t Hardly had we left the house ___ it started to rain.|when|than|that|w
g She hardly ___ smiles.|ever|Neredeyse hiç gülümsemez.|a
g He studied ___ and passed the exam. (hard)|hard|Çok çalıştı ve sınavı geçti.|d
g Hardly ___ he left when she called.|had|Tam çıkmıştı ki o aradı.|w
b Neredeyse hiç param yok.|I have hardly any money.|don't|a
b Neredeyse hiç dışarıda yemeyiz.|We hardly ever eat out.|never|a
b Zar zor yürüyebiliyor. (Elif)|She can barely walk.|can't|b
b Tam varmıştık ki yağmur başladı.|Hardly had we arrived when the rain started. / We had hardly arrived when the rain started.|than|w
c Seni neredeyse hiç tanımıyorum.|I hardly know you. / I barely know you.|h
c Neredeyse hiç yemek yoktu.|There was hardly any food. / There was almost no food. / There was barely any food.|a
l He hardly works.|He works hard.|He hardly walks.|d
l I could barely see.|I could clearly see.|I couldn't really see.|b
l There is hardly any time.|There is hardly any tea.|There isn't any time.|a
e I can hardly believe it.|Buna inanmakta zorlanıyorum.|h`,

'a85|İki saatlik yolculuk|Birleşik sıfatlar': `
D Emma|How was your trip?|Yolculuğun nasıldı?
D Can|Long! It was a ten-hour journey.|Uzun! On saatlik bir yolculuktu.
D Emma|Did you travel with your son?|Oğlunla mı gittin?
D Can|Yes. Travelling with a five-year-old boy is not easy!|Evet. Beş yaşında bir oğlanla yolculuk kolay değil!
D Emma|Was the hotel good?|Otel iyi miydi?
D Can|Yes, a small, family-run place with home-made food.|Evet, ev yapımı yemekleri olan, bir ailenin işlettiği küçük bir yer.
K "İki saatlik" → sayı + tekil isim, arada çizgi: *a two-hour film*. Çoğul *-s* gelmez.
K "Beş yaşında" isimden önceyse *a five-year-old boy*. Fiilden sonraysa *He is five years old*.
K İsim ya da zarf + üçüncü hâl: *home-made* (ev yapımı), *well-known* (tanınmış).
K Sıfat ya da isim + *-ing*: *good-looking* (yakışıklı, güzel), *English-speaking* (İngilizce konuşan).
K *-looking, -made, -known* gibi parçalar tek sıfat olur ve isimden önce gelir.
X We had a three-week holiday.|Üç haftalık bir tatil yaptık.
X She is a well-known writer.|O tanınmış bir yazar.
X I'm looking for an English-speaking doctor.|İngilizce konuşan bir doktor arıyorum.
T It was a two-hours film.|It was a two-hour film.|Birleşik sıfatta isim tekil kalır, çoğul "-s" düşer.
W trip, journey, well-known, home-made, good-looking, holiday, hour, week
N s|Sayı + isim birleşince isim tekil kalır.
N y|İsimden önce *five-year-old*, fiilden sonra *five years old*.
N p|"Yapılmış, bilinen" → üçüncü hâl: *home-made, well-known*.
N g|"-en, -an" → *-ing*: *English-speaking, good-looking*.
N o|Birleşik sıfat isimden önce gelir.
t It was a ___ film.|two-hour|two-hours|two hour's|s
t She has a ___ daughter.|six-year-old|six-years-old|six year|y
t His daughter is six ___ old.|years|year|year's|y
t This is ___ bread.|home-made|home-making|made-home|p
t We need an ___ guide.|English-speaking|English-spoken|speaking-English|g
t On dakikalık bir ara verelim. (ara: break)|Let's have a ten-minute break.|Let's have a ten-minutes break.|Let's have a break ten-minute.|s
t Tanınmış bir yazar. (Elif)|She is a well-known writer.|She is a well-knowing writer.|She is a writer well-known.|o
t He is a ___ man.|good-looking|good-looked|well-look|g
g It's a five-___ hotel. (star)|star|Beş yıldızlı bir otel.|s
g I have a three-___-old car. (year)|year|Üç yaşında bir arabam var.|y
g He is a well-___ actor. (know)|known|O tanınmış bir oyuncu.|p
b Üç günlük bir tatil yaptık.|We had a three-day holiday.|days|s
b Beş yaşında bir oğlum var.|I have a five-year-old son.|years|y
b Ev yapımı çorba sever. (Ali)|He likes home-made soup.|making|p
b İngilizce konuşan bir hemşire arıyoruz.|We are looking for an English-speaking nurse.|spoken|g
c İki saatlik bir yolculuktu.|It was a two-hour journey. / It was a two-hour trip.|s
c Yakışıklı bir doktor. (Tom)|He is a good-looking doctor. / Tom is a good-looking doctor. / He is a handsome doctor. / Tom is a handsome doctor.|o
l It's a ten-minute walk.|It's a two-minute walk.|It's ten minutes to work.|s
l He is a well-known singer.|He is an unknown singer.|I know him well. He's a singer.|p
l She has a two-year-old son.|She has two old sons.|She has a new son.|y
e It was a three-hour flight.|Üç saatlik bir uçuştu.|s`,

'a86|Ona yaptırdım|Zorlamak, izin vermek, ikna etmek': `
D Mary|How did you get your son to clean his room?|Oğluna odasını nasıl temizlettin?
D Ali|I didn't make him do it. I let him choose the music.|Onu zorlamadım. Müziği seçmesine izin verdim.
D Mary|Clever! My parents made me clean everything.|Zekice! Annemle babam bana her şeyi temizletirdi.
D Ali|I also had his sister help him.|Kız kardeşine de ona yardım ettirdim.
D Mary|And did he finish?|Peki bitirdi mi?
D Ali|Yes. Then he got me to buy him an ice cream!|Evet. Sonra da bana dondurma aldırdı!
K Zorlamak → *make* + kişi + yalın fiil: *She made me wait* (beni bekletti).
K İzin vermek → *let* + kişi + yalın fiil: *Let him go*.
K Birine rica edip yaptırmak → *have* + kişi + yalın fiil: *I had Tom call them*.
K İkna edip yaptırmak → *get* + kişi + *to* + fiil: *I got him to help*. *To* yalnızca burada gelir.
K *Make* edilgen olunca *to* geri gelir: *I was made to wait* (bekletildim).
X The film made us cry.|Film bizi ağlattı.
X My boss let me leave early.|Patronum erken çıkmama izin verdi.
X We got the children to eat fish.|Çocuklara balık yedirdik.
T She made me to wait.|She made me wait.|"Make" ardından kişi ve yalın fiil gelir, "to" gelmez.
W make, let, get, clean, ice cream, cry, early, parents
N m|*Make* + kişi + yalın fiil: zorlamak ya da sebep olmak.
N l|*Let* + kişi + yalın fiil: izin vermek.
N h|*Have* + kişi + yalın fiil: rica edip yaptırmak.
N g|*Get* + kişi + *to* + fiil: ikna edip yaptırmak.
N p|Edilgende *to* gelir: *was made to wait*.
t The film made me ___.|cry|to cry|crying|m
t I got him ___ me.|to help|help|helped|g
t My parents don't let me ___ out late.|stay|to stay|staying|l
t We were made ___ for two hours.|to wait|wait|waiting|p
t I'll have my son ___ you the letter.|bring|to bring|brought|h
t Beni beklettiler.|They made me wait.|They made me to wait.|They let me to wait.|m
t Erken çıkmama izin verdi. (Elif)|She let me leave early.|She let me to leave early.|She got me leave early.|l
t Ona yemek yaptırdım, ikna ettim. (Tom)|I got him to cook.|I got him cook.|I made him to cook.|g
g The news made him very happy, but it made me ___. (worry)|worry|Haber onu çok mutlu etti ama beni endişelendirdi.|m
g How did you get her ___ agree?|to|Onu kabul etmeye nasıl ikna ettin?|g
g Please ___ me explain.|let|Lütfen açıklamama izin ver.|l
b Çocuklara balık yedirdik.|We got the children to eat fish.|let|g
b Beni bütün gün çalıştırdılar.|They made me work all day.|to|m
b Tom'a onları arattım.|I had Tom call them.|to|h
b Özür dilemek zorunda bırakıldı. (Ali)|He was made to apologise.|let|p
c Arabanı kullanmama izin ver.|Let me drive your car. / Let me use your car.|l
c Beni güldürdü. (Tom)|He made me laugh.|m
l She let him go.|She made him go.|She lets him go.|l
l I got them to stay.|I told them to stay.|I got there to stay.|g
l We were made to leave.|We were glad to leave.|We made them leave.|p
e I had my brother carry the bags.|Çantaları erkek kardeşime taşıttım.|h`,

'a87|Tek istediğim bu|Asıl noktayı öne çıkarmak': `
D Tom|What's wrong? You look tired.|Ne oldu? Yorgun görünüyorsun.
D Anna|All I want is some sleep.|Tek istediğim biraz uyku.
D Tom|What happened?|Ne oldu?
D Anna|What happened was that the baby cried all night.|Olan şu: Bebek bütün gece ağladı.
D Tom|The first thing you should do is take a day off.|Yapman gereken ilk şey bir gün izin almak.
D Anna|The reason why I can't is that my boss is away.|Bunu yapamama nedenim patronumun burada olmaması.
K "Tek …-diğim" → *All* + kişi + fiil + *is*: *All I need is time* (tek ihtiyacım olan zaman).
K "Olan şu ki" → *What happened was (that)* + tam cümle.
K "Nedeni şu ki" → *The reason (why)* + cümle + *is that*: *The reason I called is that I need help*. Yazıda *is because* yerine *is that* yeğlenir.
K "İlk yapman gereken" → *The first thing you should do is* + yalın fiil.
X All I know is his name.|Tek bildiğim adı.
X The only thing that matters is your health.|Önemli olan tek şey sağlığın.
X What he did was call the police.|Yaptığı şey polisi aramaktı.
T All what I want is sleep.|All I want is sleep.|"All" ile "what" birlikte kullanılmaz. Ya "All I want" ya da "What I want" denir.
W all, only, reason, thing, first, day off, health, police
N a|"Tek …-diğim" → *All I …*, *what* eklenmez.
N w|"Olan şu ki, yaptığı şey" → *What happened was*, *What he did was*.
N r|"Nedeni" → *The reason (why) … is that*.
N f|"İlk iş, tek şey" → *The first thing, The only thing*.
N v|*Is / was* ardından yalın fiil gelebilir: *What he did was call*.
t ___ I want is a cup of tea.|All|All what|All which|a
t ___ was that we missed the train.|What happened|That happened|It happened|w
t The ___ why I'm late is that the bus broke down.|reason|because|cause of|r
t The ___ thing you should do is call her.|first|one time|at first|f
t What she did was ___ the door and leave.|open|opened|that opening|v
t Tek bildiğim adı. (Tom)|All I know is his name.|All what I know is his name.|All that is I know his name.|a
t Önemli olan tek şey sağlığın.|The only thing that matters is your health.|The only thing what matters is your health.|Only the thing matters is your health.|f
t The reason I called is ___ I need your help.|that|why|for|r
g All I ___ is a little time. (need)|need|Tek ihtiyacım olan biraz zaman.|a
g What ___ was that he forgot the key. (happen)|happened|Olan şu: Anahtarı unuttu.|w
g The ___ why we left is that it was too noisy.|reason|Çıkma nedenimiz çok gürültülü olmasıydı.|r
b Tek istediğim biraz uyku.|All I want is some sleep.|what|a
b Yapman gereken ilk şey dinlenmek.|The first thing you should do is rest.|resting|f
b Yaptığı şey polisi aramaktı. (Ali)|What he did was call the police.|called|v
b Gelmeme nedenim hasta olmamdı.|The reason I didn't come is that I was ill.|what|r
c Tek ihtiyacım olan sensin.|All I need is you. / The only thing I need is you. / You are all I need.|a
c Önemli olan tek şey bu.|The only thing that matters is this. / This is the only thing that matters. / This is all that matters. / This is the only important thing. / The only important thing is this.|f
l All I have is ten euros.|All I had was ten euros.|I have all ten euros.|a
l What happened was my fault.|What happened wasn't my fault.|What happens is my fault.|w
l The reason is simple.|The reasons are simple.|The season is simple.|r
e The only thing I remember is the music.|Hatırladığım tek şey müzik.|f`,

'a88|Az ama yeterli|a few, few, each, every, none': `
D Emma|Are there many people at the party?|Partide çok insan var mı?
D Can|A few. Enough to have fun.|Birkaç kişi. Eğlenmeye yetecek kadar.
D Emma|Few people like this music, you know.|Bu müziği seven azdır, biliyorsun.
D Can|True. And there is little food left.|Doğru. Yemek de pek kalmadı.
D Emma|I brought a little cheese and two cakes. Each cake is different.|Biraz peynir ve iki pasta getirdim. Her pasta farklı.
D Can|Great, because none of the shops are open now.|Harika, çünkü şu an dükkânların hiçbiri açık değil.
K *A few* "birkaç, yeter", *few* "pek az, yetersiz" demektir. İkisi de sayılanlarla: *a few friends, few friends*.
K *A little* "biraz", *little* "pek az" demektir. Sayılmayanlarla: *a little time, little time*.
K *Each* tek tek, *every* hepsi birden düşünülür. İkisinden sonra da tekil gelir: *every student has a book*.
K "Hiçbiri" → *none of* + çoğul. Fiil olumlu kalır: *None of them came*.
K İki kişi ya da şey varsa *neither of*, *both of* kullanılır.
X I have a few questions.|Birkaç sorum var.
X We have little time, so hurry!|Pek az zamanımız var, acele et!
X None of my friends smoke.|Arkadaşlarımın hiçbiri sigara içmez.
T I have few friends here, so I'm never alone.|I have a few friends here, so I'm never alone.|"Few" yakınma taşır: "pek az, neredeyse yok". "Birkaç tane var" demek için "a few" gerekir.
W few, little, each, every, none, question, alone, enough
N f|"Birkaç, yeter" → *a few*, "pek az" → *few*. Sayılanlarla.
N l|"Biraz" → *a little*, "pek az" → *little*. Sayılmayanlarla.
N e|*Each, every* ardından tekil isim ve tekil fiil gelir.
N n|"Hiçbiri" → *none of*, fiile *not* eklenmez.
N b|İki kişi ya da şey için *both of, neither of*.
t I have ___ questions. Can you help me?|a few|a little|few of|f
t Hurry! We have ___ time.|little|few|a few|l
t Every student ___ a book.|has|have|are having|e
t ___ of my ten friends came. I was alone.|None|Neither|Nobody|n
t I have two brothers. ___ of them lives here.|Neither|None|Nobody|b
t Birkaç arkadaşım var, yalnız değilim.|I have a few friends, so I'm not alone.|I have few friends, so I'm not alone.|I have a little friends, so I'm not alone.|f
t Biraz su ister misin?|Would you like a little water?|Would you like a few water?|Would you like few water?|l
t Her oda farklı.|Each room is different.|Each rooms are different.|Each room are different.|e
g There is a ___ milk in the bottle. It is enough for tea.|little|Şişede biraz süt var. Çaya yeter.|l
g Only a ___ people know this.|few|Bunu yalnızca birkaç kişi biliyor.|f
g ___ of these shops are open on Sunday, not even one.|none|Bu dükkânların hiçbiri pazar günü açık değil, bir tanesi bile.|n
b Bunu pek az insan anlar.|Few people understand this.|little|f
b Hiçbiri gelmedi.|None of them came.|didn't|n
b Her çocuk bir hediye aldı.|Every child got a gift.|children|e
b İkisi de Türkçe konuşmuyor.|Neither of them speaks Turkish.|don't|b
c Birkaç sorum var.|I have a few questions. / I've got a few questions.|f
c Pek az paramız var.|We have little money. / We have very little money.|l
l We have a little time.|We have little time.|We had a little time.|l
l Few people came.|A few people came.|Few people can.|f
l Each of them has a car.|Neither of them has a car.|Each of them has a card.|e
e None of us could sleep.|Hiçbirimiz uyuyamadı.|n`,

'a89|Neyse ki, açıkçası|Cümleye kendi tavrını katmak': `
D Can|Frankly, I didn't like the concert.|Açıkçası konseri beğenmedim.
D Elif|Really? Apparently, all the tickets were sold.|Gerçekten mi? Görünüşe göre bütün biletler satılmış.
D Can|Unfortunately, the singer was ill.|Ne yazık ki şarkıcı hastaydı.
D Elif|Surprisingly, my brother loved it.|Şaşırtıcı biçimde erkek kardeşim bayıldı.
D Can|Luckily, my ticket was free.|Neyse ki biletim bedavaydı.
D Elif|Then you can hardly complain!|O zaman pek şikâyet edemezsin!
K Cümlenin başına gelen bir zarf, senin tavrını gösterir. Ardından virgül gelir.
K "Açıkçası" → *Frankly* ya da *To be honest*. "Neyse ki" → *Luckily* ya da *Fortunately*. "Ne yazık ki" → *Unfortunately*.
K "Görünüşe göre, duyduğuma göre" → *Apparently*. Kendin görmedin, öğrendin.
K "Herhâlde, sanırım" → *Presumably*. Bildiklerinden sonuç çıkarırsın.
K "Şaşırtıcı biçimde" → *Surprisingly*.
X Apparently, they are getting married.|Duyduğuma göre evleniyorlarmış.
X Presumably, he is on his way.|Herhâlde yoldadır.
X Unfortunately, we lost the match.|Ne yazık ki maçı kaybettik.
T It is unfortunately that we lost.|Unfortunately, we lost.|"Unfortunately" bir zarf, cümle başında tek başına durur. "It is" ile kullanılmaz.
W frankly, luckily, unfortunately, apparently, presumably, surprisingly, complain, lose
N f|"Açıkçası" → *Frankly*.
N l|"Neyse ki" → *Luckily*, "ne yazık ki" → *Unfortunately*.
N a|"-miş, duyduğuma göre" → *Apparently*.
N p|"Herhâlde" → *Presumably*, bildiğinden sonuç çıkarmak.
N z|Cümle başında *-ly* ile biten zarf gelir, sıfat değil.
t ___, nobody was hurt in the accident.|Luckily|Unfortunately|Lucky|l
t ___, I think this is a bad idea.|Frankly|Frank|Franker|f
t I heard some news. ___, they are moving to Canada.|Apparently|Luckily for|Appear|a
t His car isn't here. ___, he has gone to work.|Presumably|Surprising|Unluckily for|p
t ___, she passed without studying.|Surprisingly|Surprising|Surprise|z
t Ne yazık ki geç kaldık.|Unfortunately, we were late.|It is unfortunately we were late.|Fortunately, we were late.|l
t Duyduğuma göre evleniyorlarmış.|Apparently, they are getting married.|Frankly, they are getting married.|Appearing, they are getting married.|a
t Açıkçası filmi beğenmedim.|Frankly, I didn't like the film.|Apparently, I didn't like the film.|Frank, I didn't like the film.|f
g ___, I had my umbrella, so I didn't get wet. (lucky)|luckily|Neyse ki şemsiyem vardı, ıslanmadım.|l
g ___, he didn't say goodbye. (surprising)|surprisingly|Şaşırtıcı biçimde hoşça kal demedi.|z
g The lights are off. ___, they are asleep. (presume)|presumably|Işıklar kapalı. Herhâlde uyuyorlar.|p
b Neyse ki yağmur durdu.|Luckily, the rain stopped.|lucky|l
b Açıkçası umurumda değil.|Frankly, I don't care.|frank|f
b Görünüşe göre dükkân kapalı.|Apparently, the shop is closed.|appear|a
b Herhâlde yoldadır. (Elif)|Presumably, she is on her way.|surprisingly|p
c Ne yazık ki maçı kaybettik.|Unfortunately, we lost the match. / Unfortunately, we lost the game.|l
c Açıkçası, çok yorgunum.|Frankly, I'm very tired. / To be honest, I'm very tired. / Honestly, I'm very tired.|f
l Fortunately, he came.|Unfortunately, he came.|Fortunately, he can.|l
l Apparently, she knows.|Apparently, she doesn't.|Obviously, she knows.|a
l Presumably, it's his.|Presumably, it's hers.|Surprisingly, it's his.|p
e Surprisingly, the exam was easy.|Şaşırtıcı biçimde sınav kolaydı.|z`,

'a90|Diyelim ki kazandın|Varsaymak ve olasılık kurmak': `
D Mary|Suppose you won a million euros. What would you do?|Diyelim ki bir milyon avro kazandın. Ne yapardın?
D Tom|I'd buy a house, provided that my family liked it.|Ailemin beğenmesi şartıyla bir ev alırdım.
D Mary|What if they didn't?|Ya beğenmezlerse?
D Tom|Then we would travel. Imagine we lived in Italy!|O zaman gezerdik. İtalya'da yaşadığımızı düşünsene!
D Mary|You'd better buy a ticket first. Otherwise, you can't win.|Önce bir bilet alsan iyi olur. Yoksa kazanamazsın.
D Tom|If only it were that easy!|Keşke o kadar kolay olsa!
K "Diyelim ki" → *Suppose* ya da *Imagine* + cümle. Hayalse geçmiş zaman gelir: *Suppose you won*.
K "Ya … -se?" → *What if* + cümle: *What if it rains?*
K "-mek şartıyla" → *provided (that)* + geniş zaman: *You can go provided that you come back early*.
K "Yoksa, aksi hâlde" → *Otherwise*: *Hurry. Otherwise, we'll be late.*
K "Keşke, bir …-se" → *If only* + geçmiş zaman. *I wish* gibidir ama daha duygulu.
X What if nobody comes?|Ya kimse gelmezse?
X You can borrow it provided that you are careful.|Dikkatli olman şartıyla ödünç alabilirsin.
X If only I had more time!|Keşke daha çok zamanım olsa!
T What if will it rain?|What if it rains?|"What if" ardından düz cümle ve geniş zaman gelir. "Will" ve soru sırası kullanılmaz.
W suppose, imagine, provided that, what if, if only, otherwise, million, borrow
N s|"Diyelim ki" → *Suppose, Imagine*. Hayalse geçmiş zaman gelir.
N w|"Ya … -se?" → *What if* + düz cümle.
N p|"-mek şartıyla" → *provided that*.
N o|"Yoksa" → *Otherwise*.
N i|"Keşke" → *If only* + geçmiş zaman.
t ___ it rains tomorrow?|What if|What does|If only|w
t ___ you were rich. What would you buy?|Suppose|Provided|Otherwise|s
t You can go, ___ you finish your homework.|provided that|what if|otherwise|p
t Take a coat. ___, you'll be cold.|Otherwise|Provided|What if|o
t If only I ___ his number!|knew|know|will know|i
t Ya geç kalırsak?|What if we are late?|What if will we be late?|What we are late if?|w
t Diyelim ki kazandın. Ne yapardın?|Suppose you won. What would you do?|Suppose you win it. What did you do?|Provided you won. What would you do?|s
t Keşke burada olsa! (Elif)|If only she were here!|If only she is here!|Only if she were here!|i
g What ___ he says no?|if|Ya hayır derse?|w
g Leave now. ___, you'll miss the bus.|otherwise|Şimdi çık. Yoksa otobüsü kaçırırsın.|o
g You may stay, ___ that you are quiet. (provide)|provided / providing|Sessiz olman şartıyla kalabilirsin.|p
b Ya kimse gelmezse?|What if nobody comes?|will|w
b Keşke daha çok zamanım olsa!|If only I had more time!|have|i
b Diyelim ki işini kaybettin.|Suppose you lost your job.|otherwise|s
b Geri getirmen şartıyla alabilirsin.|You can take it provided that you bring it back. / Provided that you bring it back, you can take it.|otherwise|p
c Ya yanılıyorsam?|What if I'm wrong? / What if I am wrong?|w
c Acele et, yoksa geç kalacağız.|Hurry, otherwise we will be late. / Hurry. Otherwise, we will be late. / Hurry up, otherwise we will be late. / Hurry or we will be late. / Hurry up or we will be late.|o
l What if she knows?|What does she know?|What if she goes?|w
l If only it were true.|Only if it were true.|If only it were two.|i
l Imagine we lived here.|Imagine we lived near.|Imagine he lived here.|s
e You can go provided that you call me.|Beni araman şartıyla gidebilirsin.|p`,

'a91|Ona güvenirim|Fiil, sıfat ve edatı': `
D Anna|Can I depend on you tomorrow?|Yarın sana güvenebilir miyim?
D Ali|Of course. I'm good at cooking for parties.|Tabii. Partiler için yemek yapmakta iyiyimdir.
D Anna|Last time you were accused of burning the soup!|Geçen sefer çorbayı yakmakla suçlanmıştın!
D Ali|That was Tom! He is responsible for everything bad.|O Tom'du! Bütün kötü şeylerin sorumlusu o.
D Anna|Well, congratulations on your new job, by the way.|Neyse, bu arada yeni işin için tebrikler.
D Ali|Thanks. I finally succeeded in finding one.|Sağ ol. Sonunda bir tane bulmayı başardım.
K Birçok fiil ve sıfat kendi edatıyla gelir. Edat Türkçeden tahmin edilemez, birlikte öğrenilir.
K *On*: *depend on* (güvenmek, bağlı olmak), *congratulate on* (tebrik etmek).
K *Of*: *accuse of* (suçlamak), *afraid of* (korkan), *proud of* (gurur duyan).
K *In / at*: *succeed in* (başarmak), *good at* (-de iyi).
K *From / for*: *prevent from* (engellemek), *responsible for* (sorumlu).
K Edattan sonra fiil *-ing* alır: *good at cooking*.
X It depends on the weather.|Havaya bağlı.
X The rain prevented us from going out.|Yağmur dışarı çıkmamızı engelledi.
X We are proud of you.|Seninle gurur duyuyoruz.
T I'm good in swimming.|I'm good at swimming.|"-de iyi" derken edat "in" değil "at" olur.
W depend, accuse, congratulate, succeed, prevent, responsible, proud, burn
N o|*Depend, congratulate* → *on*.
N f|*Accuse, afraid, proud* → *of*.
N i|*Succeed* → *in*, *good* → *at*.
N p|*Prevent* → *from*, *responsible* → *for*.
N g|Edattan sonra fiil *-ing* alır.
t It depends ___ the price.|on|to|from|o
t She is very good ___ maths.|at|in|on|i
t He was accused ___ stealing the money.|of|for|with|f
t The snow prevented us from ___.|driving|drive|to drive|g
t Who is responsible ___ this mess?|for|of|from|p
t Seninle gurur duyuyorum.|I'm proud of you.|I'm proud with you.|I'm proud on you.|f
t Havaya bağlı.|It depends on the weather.|It depends to the weather.|It is depend on the weather.|o
t Sonunda bir ev bulmayı başardık.|We finally succeeded in finding a house.|We finally succeeded to find a house.|We finally succeeded finding a house.|i
g I'm afraid ___ dogs.|of|Köpeklerden korkarım.|f
g They congratulated her ___ passing the exam.|on / for|Sınavı geçtiği için onu tebrik ettiler.|o
g He is good at ___ people laugh. (make)|making|İnsanları güldürmekte iyidir.|g
b Yağmur gitmemizi engelledi.|The rain prevented us from leaving.|to|p
b Oğlumla gurur duyuyorum.|I am proud of my son.|with|f
b Sana güvenebilir miyim?|Can I depend on you?|to|o
b Yüzmede iyi değilim.|I am not good at swimming.|in|i
c Bundan sen sorumlusun.|You are responsible for this.|p
c Yalan söylemekle suçlandı. (Tom)|He was accused of lying. / Tom was accused of lying.|g
l It depends on you.|It depends on who.|It ends with you.|o
l He is good at cooking.|He is good at looking.|He looks good cooking.|i
l She is afraid of flying.|She is afraid of lying.|She was afraid of flying.|f
e They succeeded in saving the child.|Çocuğu kurtarmayı başardılar.|i`,

'a92|Karar vermek, ara vermek|make, do, take, have': `
D Tom|I have to make a decision today.|Bugün bir karar vermem gerekiyor.
D Elif|Take your time. Let's have a break first.|Acele etme. Önce bir ara verelim.
D Tom|I'm afraid of making a mistake.|Hata yapmaktan korkuyorum.
D Elif|Do your best. That's enough.|Elinden geleni yap. Bu yeter.
D Tom|Could you do me a favour? Have a look at this list.|Bana bir iyilik yapar mısın? Şu listeye bir bak.
D Elif|Sure. But promise me you'll take a photo of our lunch!|Tabii. Ama öğle yemeğimizin fotoğrafını çekeceğine söz ver!
K Türkçedeki "yapmak, vermek, etmek" İngilizcede dört ayrı fiile dağılır. Kalıp olarak öğrenmek gerekir.
K *Make*, ortaya bir şey çıkarır: *make a decision, a mistake, a noise, friends, money*.
K *Do*, iş ve görev: *do homework, the washing-up, business, your best, a favour*.
K *Take*: *take a photo, a break, a taxi, an exam, care, part in*.
K *Have*: *have breakfast, a look, a rest, a shower, a baby, fun*.
X She made a big mistake.|Büyük bir hata yaptı.
X I took a photo of the sea.|Denizin fotoğrafını çektim.
X Can I have a look?|Bir bakabilir miyim?
T I did a mistake.|I made a mistake.|"Hata yapmak" İngilizcede "make" ile kurulur, "do" ile değil.
W decision, mistake, favour, photo, look, homework, break, best
N m|*Make*: decision, mistake, noise, friends, money.
N d|*Do*: homework, business, a favour, your best.
N t|*Take*: a photo, a break, a taxi, an exam.
N h|*Have*: breakfast, a look, a rest, a baby, fun.
N z|Zaman bu fiille gösterilir: made, did, took, had.
t I ___ a mistake yesterday.|made|did|took|m
t Have you ___ your homework?|done|made|taken|d
t Can you ___ a photo of us?|take|make|do|t
t Let's ___ a look at the map.|have|make|do|h
t She ___ a baby last year.|had|has|have|z
t Bana bir iyilik yapar mısın?|Could you do me a favour?|Could you make me a favour?|Could you take me a favour?|d
t Karar vermemiz gerek.|We need to make a decision.|We need to give a decision.|We need to do a decision.|m
t Please don't ___ so much noise!|make|do|have|m
g Just ___ your best.|do / try|Elinden geleni yap yeter.|d
g He ___ a lot of money last year. (make)|made|Geçen yıl çok para kazandı.|z
g We always ___ breakfast at seven.|have / eat|Her zaman yedide kahvaltı ederiz.|h
b Büyük bir karar verdi. (Elif)|She made a big decision.|gave|m
b Yarın bir sınava giriyorum.|I am taking an exam tomorrow. / Tomorrow I am taking an exam.|entering|t
b Şu mektuba bir bak.|Have a look at this letter.|do|h
b Yeni arkadaşlar edindim.|I made some new friends.|did|m
c Hata yaptım.|I made a mistake. / I have made a mistake.|m
c Ödevini yaptı. (Ali)|He did his homework. / He has done his homework.|d
l Let's take a break.|Let's make a cake.|Let's take a bike.|t
l They had a rest.|They had a dress.|They have a rest.|h
l She did her best.|She did the rest.|She does her best.|d
e He took a photo of the old bridge.|Eski köprünün fotoğrafını çekti.|t`,

'a93|Buna katlanamam|Üç parçalı fiiller': `
D Emma|I can't put up with this noise any longer.|Bu gürültüye daha fazla katlanamıyorum.
D Can|I've come up with an idea.|Aklıma bir fikir geldi.
D Emma|I'm looking forward to hearing it!|Duymayı sabırsızlıkla bekliyorum!
D Can|Let's get rid of that old fridge. It makes all the noise.|Şu eski buzdolabından kurtulalım. Bütün gürültüyü o yapıyor.
D Emma|But we've run out of money this month.|Ama bu ay paramız bitti.
D Can|Then we'll have to put it off until May.|O zaman bunu mayısa ertelememiz gerekecek.
K Bazı fiiller iki ek parçayla yeni bir anlam kazanır ve parçalar ayrılmaz.
K *Put up with* katlanmak, *come up with* fikir bulmak, *get rid of* kurtulmak, *run out of* bitirmek, tüketmek.
K *Look forward to* sabırsızlıkla beklemek. Buradaki *to* bir edattır, ardından *-ing* gelir: *I look forward to seeing you*.
K *Put off* (ertelemek) iki parçalıdır. Nesne zamirse araya girer: *put it off*, *put off it* değil.
X We have run out of milk.|Sütümüz bitti.
X I look forward to meeting you.|Sizinle tanışmayı sabırsızlıkla bekliyorum.
X How can I get rid of this smell?|Bu kokudan nasıl kurtulabilirim?
T I look forward to see you.|I look forward to seeing you.|Buradaki "to" bir edat. Ardından fiilin yalın hâli değil "-ing" gelir.
W put up with, come up with, get rid of, run out of, look forward to, put off, noise, idea
N p|"Katlanmak" → *put up with*.
N c|"Fikir bulmak" → *come up with*, "kurtulmak" → *get rid of*.
N r|"Tükenmek, bitmek" → *run out of*.
N l|*Look forward to* ardından isim ya da *-ing* gelir.
N o|*Put off* ile zamir araya girer: *put it off*.
t I can't put up ___ his behaviour.|with|to|of|p
t We've run out ___ sugar.|of|from|with|r
t I look forward to ___ from you.|hearing|hear|heard|l
t She came up ___ a great plan.|with|to|for|c
t The meeting is on Monday. Let's ___.|put it off|put off it|put it of|o
t Bu eski dolaptan kurtulmamız gerek. (dolap: fridge)|We need to get rid of this old fridge.|We need to get rid from this old fridge.|We need to rid of this old fridge.|c
t Seni görmeyi sabırsızlıkla bekliyorum.|I'm looking forward to seeing you.|I'm looking forward to see you.|I'm looking forward seeing you.|l
t Zamanımız bitti.|We have run out of time.|We have run out time.|Our time has run out of.|r
g How do you put ___ with this noise?|up|Bu gürültüye nasıl katlanıyorsun?|p
g I must get ___ of these old shoes.|rid|Bu eski ayakkabılardan kurtulmam gerek.|c
g We are looking forward to ___ you again. (see)|seeing|Seni yeniden görmeyi sabırsızlıkla bekliyoruz.|l
b Kahvemiz bitti.|We have run out of coffee.|from|r
b Buna daha fazla katlanamam.|I can't put up with this any longer.|to|p
b Aklına harika bir fikir geldi. (Elif)|She came up with a great idea.|out|c
b Onu erteleyelim.|Let's put it off.|of|o
c Tatili sabırsızlıkla bekliyorum.|I'm looking forward to the holiday. / I look forward to the holiday. / I can't wait for the holiday.|l
c Paramız bitti.|We have run out of money. / We ran out of money. / We are out of money. / Our money has run out.|r
l They ran out of bread.|They ran out of bed.|They ran out for bread.|r
l I can't put up with it.|I can't come up with it.|I can put up with it.|p
l Get rid of that dog.|Get rid of that dot.|Get out with that dog.|c
e We had to put off the party.|Partiyi ertelemek zorunda kaldık.|o`,

'a94|Kibarca hayır demek|Yumuşak ve resmî konuşmak': `
D Mary|I was wondering if you could help me on Saturday.|Cumartesi bana yardım edebilir misin diye soracaktım.
D Tom|I'm afraid I can't. I'm working.|Korkarım edemem. Çalışıyorum.
D Mary|Would you mind asking your brother, then?|O zaman erkek kardeşine sorabilir misin acaba?
D Tom|Not at all. I'll call him tonight.|Tabii, sorun değil. Bu akşam ararım.
D Mary|I'd appreciate it if you didn't tell him it's heavy work.|Ağır iş olduğunu ona söylemezsen sevinirim.
D Tom|With all due respect, he will notice!|Kusura bakma ama fark eder!
K *I was wondering if you could …* en yumuşak ricalardandır. Zaman geçmiş görünür ama istek şimdidir.
K *Would you mind* + *-ing* "acaba … -ebilir misin?" demektir. Olumlu cevap *Not at all* olur, çünkü "sakıncası var mı?" diye sorulur.
K *I'm afraid* "korkarım, maalesef" demektir ve kötü haberi yumuşatır: *I'm afraid we are closed*.
K *I'd appreciate it if you* + *could* ya da geçmiş zaman: "…-seniz sevinirim".
X I'm afraid there has been a mistake.|Korkarım bir yanlışlık olmuş.
X Would you mind closing the window?|Pencereyi kapatabilir misiniz acaba?
X I'd appreciate it if you could reply soon.|Yakında cevap verirseniz sevinirim.
T Would you mind to open the door?|Would you mind opening the door?|"Mind" ardından "to" değil "-ing" gelir.
W wonder, afraid, mind, appreciate, reply, notice, heavy, not at all
N w|*I was wondering if* + kişi + *could*.
N m|*Would you mind* + *-ing*.
N n|*Would you mind* sorusuna "tabii" → *Not at all*.
N a|Kötü haberi yumuşatmak → *I'm afraid*.
N p|*I'd appreciate it if you* + *could* ya da geçmiş zaman, *it* atlanmaz.
t Would you mind ___ a little?|waiting|to wait|wait|m
t I was wondering ___ you could help me.|if|that|what|w
t "Would you mind helping me?" "___, I'm free."|Not at all|Yes, I would|Of course I mind|n
t I'm ___ we don't have any rooms left.|afraid|scared of|sorry of|a
t I'd appreciate ___ if you could call me back.|it|that you|you|p
t Korkarım bir yanlışlık olmuş.|I'm afraid there has been a mistake.|I'm afraid of there has been a mistake.|I fear of a mistake.|a
t Pencereyi kapatabilir misiniz acaba?|Would you mind closing the window?|Would you mind to close the window?|Do you mind close the window?|m
t Yarın gelebilir misin diye soracaktım.|I was wondering if you could come tomorrow.|I was wondering could you come tomorrow.|I wonder you come if tomorrow.|w
g Would you mind ___ your music down? (turn)|turning|Müziğinin sesini kısar mısın acaba?|m
g I'm ___ I can't come tonight.|afraid|Korkarım bu akşam gelemem.|a
g I'd ___ it if you didn't smoke here.|appreciate|Burada sigara içmezseniz sevinirim.|p
b Korkarım geç kaldınız.|I'm afraid you are late.|of|a
b Bana yardım edebilir misin diye soracaktım.|I was wondering if you could help me.|that|w
b Biraz bekler misiniz acaba?|Would you mind waiting a little?|to|m
b Yakında cevap verirseniz sevinirim.|I'd appreciate it if you could reply soon.|that|p
c Kapıyı açabilir misiniz acaba? (Would you mind ile başla)|Would you mind opening the door?|m
c Korkarım hayır. Dükkân kapalı.|I'm afraid not. The shop is closed.|a
l I'm afraid she's out.|I'm afraid of her.|I'm afraid he's out.|a
l Would you mind moving?|Would you mind the moving?|Do you mind my moving?|m
l I was wondering if you knew.|I was wondering if he knew.|I wonder if you know.|w
e Not at all. Please sit down.|Tabii, sorun değil. Lütfen oturun.|n`,

'a95|Bugün açıklanacak|Resmî planlar ve haber dili': `
D Can|Listen to this. "The minister is to visit our city on Friday."|Şunu dinle. "Bakan cuma günü şehrimizi ziyaret edecek."
D Anna|Really? What else does it say?|Gerçekten mi? Başka ne yazıyor?
D Can|"The new bridge is due to open in May."|"Yeni köprünün mayısta açılması bekleniyor."
D Anna|It was to have opened last year!|Geçen yıl açılacaktı!
D Can|"Ticket prices are set to rise as well."|"Bilet fiyatları da artmak üzere."
D Anna|As always. We are on the verge of moving to the village!|Her zamanki gibi. Köye taşınmanın eşiğindeyiz!
K Resmî plan ve emir → *be to* + yalın fiil: *The minister is to visit Ankara*. *You are to stay here* (burada kalacaksın).
K Tarihi belli iş → *be due to*: *The train is due to arrive at six*.
K Olması kesin görünen gelişme → *be set to*: *Prices are set to rise*. Haberlerde sık geçer.
K "-mek üzere, eşiğinde" → *be on the verge of* + *-ing*.
K Gerçekleşmemiş plan → *was to have* + üçüncü hâl.
X All students are to wear a uniform.|Bütün öğrenciler üniforma giyecek.
X The meeting is due to start at nine.|Toplantı dokuzda başlayacak.
X She was on the verge of crying.|Ağlamak üzereydi.
T The train is due arrive at six.|The train is due to arrive at six.|"Due" ile fiil arasında "to" gerekir.
W minister, uniform, set to, due, verge, announce, wear, as well
N b|Resmî plan ve emir → *be to* + yalın fiil.
N d|Tarihi belli iş → *be due to* + yalın fiil.
N s|Olması beklenen gelişme → *be set to* + yalın fiil.
N v|"Eşiğinde, üzere" → *on the verge of* + *-ing*.
N h|Gerçekleşmemiş plan → *was to have* + üçüncü hâl.
t The minister is ___ Ankara next week.|to visit|visit to|to visiting|b
t The flight is due ___ at ten.|to land|landing|land|d
t Prices are ___ to rise again.|set|put|settled|s
t She was on the verge of ___.|crying|to cry|cry|v
t The road was to ___ opened last year.|have|be have|had|h
t Toplantı dokuzda başlayacak. (tarihi belli)|The meeting is due to start at nine.|The meeting is due start at nine.|The meeting is due for start at nine.|d
t Bütün öğrenciler üniforma giyecek. (kural)|All students are to wear a uniform.|All students are wear a uniform.|All students are to wearing a uniform.|b
t Ağlamak üzereydi. (Ali)|He was on the verge of crying.|He was in the verge to cry.|He was on verge crying.|v
g You are ___ stay in your rooms.|to|Odalarınızda kalacaksınız.|b
g The new school is ___ to open in May.|due / set / expected / scheduled|Yeni okulun mayısta açılması bekleniyor.|d
g They were on the ___ of losing everything.|verge / brink / edge|Her şeyi kaybetmenin eşiğindeydiler.|v
b Uçak altıda inecek. (tarihi belli)|The plane is due to land at six.|landing|d
b Fiyatlar artmak üzere.|Prices are set to rise.|rising|s
b Sonuçlar yarın açıklanacak.|The results are to be announced tomorrow.|being|b
b Geçen yıl açılacaktı. (köprü)|It was to have opened last year.|will|h
c Vazgeçmek üzereydim. (verge ile)|I was on the verge of giving up.|v
c Tren onda varacak. (due ile)|The train is due to arrive at ten. / The train is due at ten.|d
l You are to wait here.|You are too late here.|You want to wait here.|b
l It is set to change.|It is time to change.|It was set to change.|s
l The bus is due at two.|The bus is due at ten.|The bus is new, too.|d
e The president is to speak tonight.|Başkan bu akşam konuşacak.|b`,

'a96|Kapıda bir adam duruyordu|Yeri başa alarak sahne kurmak': `
D Emma|Read me the first lines of your story.|Hikâyenin ilk satırlarını bana oku.
D Ali|"On the hill stood an old house."|"Tepede eski bir ev duruyordu."
D Emma|Nice. I can see it. Go on.|Güzel. Gözümde canlanıyor. Devam et.
D Ali|"In front of the house sat a black cat."|"Evin önünde siyah bir kedi oturuyordu."
D Emma|And then?|Peki sonra?
D Ali|"Suddenly, down the road came a stranger. Gone were the quiet days."|"Birden yoldan aşağı bir yabancı geldi. Sakin günler geride kalmıştı."
K Yer bildiren bölüm başa gelirse fiil kişinin önüne geçebilir: *On the hill stood an old house*. Türkçedeki "Tepede bir ev duruyordu" sırasına benzer.
K Burada *do, does, did* eklenmez: *Here comes the bus*, *Here does come* değil.
K Özne zamirse sıra değişmez: *Here he comes*, *Down the road she ran*.
K "… geride kaldı" → *Gone are the days when …*: *Gone are the days when bread was cheap*.
K Hikâye ve yazı dilidir. Yeni bir şeyi sahneye çıkarır.
X Next to the window sat a little girl.|Pencerenin yanında küçük bir kız oturuyordu.
X Here comes the train!|İşte tren geliyor!
X Gone are the days when we wrote letters.|Mektup yazdığımız günler geride kaldı.
T On the hill did stand an old house.|On the hill stood an old house.|Yer başa gelince fiilin kendisi öne geçer, "did" gerekmez.
W hill, stand, sit, stranger, suddenly, road, letter, window
N v|Yer başa gelince fiil, isim olan öznenin önüne geçer.
N d|Bu kalıpta *do, does, did* eklenmez.
N p|Özne zamirse sıra değişmez: *Here he comes*.
N g|"… günler geride kaldı" → *Gone are the days when*.
N a|Fiil arkadaki özneye uyar: tekil ya da çoğul.
t On the hill ___.|stood an old house|an old house did stand|did an old house stand|v
t Here ___ the bus!|comes|does come|come|d
t Look! Here ___!|he comes|comes he|does he come|p
t ___ the days when milk was cheap.|Gone are|Gone is|Are going|g
t In the corner ___ two old chairs.|were|was|did be|a
t Pencerenin yanında küçük bir kız oturuyordu.|Next to the window sat a little girl.|Next to the window a little girl sat did.|Next to the window did sit a little girl.|v
t İşte geliyorlar!|Here they come!|Here come they!|Here do they come!|p
t Mektup yazdığımız günler geride kaldı.|Gone are the days when we wrote letters.|The days are go when we wrote letters.|Gone the days when did we write letters.|g
g In front of the house ___ a black cat. (sit)|sat|Evin önünde siyah bir kedi oturuyordu.|v
g On the table ___ three letters. (be, geçmiş)|were|Masanın üstünde üç mektup vardı.|a
g Here ___ the train! (come)|comes|İşte tren geliyor!|d
b Kapıda uzun bir adam duruyordu. (At ile başla)|At the door stood a tall man.|did|v
b İşte o geliyor. (Elif)|Here she comes.|does|p
b Ekmeğin ucuz olduğu günler geride kaldı. (Gone ile başla)|Gone are the days when bread was cheap.|is|g
b Duvarda eski bir resim vardı. (On ile başla)|On the wall was an old picture.|did|d
c İşte otobüs geliyor!|Here comes the bus!|v
c Tepede eski bir ev duruyordu. (On the hill ile başla)|On the hill stood an old house. / On the hill was an old house. / On the hill there was an old house.|v
l Here comes your brother.|Here comes your mother.|Where is your brother?|v
l Gone are the quiet days.|Gone are the quiet boys.|Long are the quiet days.|g
l Here it is.|Here he is.|Where is it?|p
e Under the tree sat an old man.|Ağacın altında yaşlı bir adam oturuyordu.|v`,

'a97|Ne kadar yorgun olsa da|Güçlü bir "rağmen" kurmak': `
D Tom|Tired as I was, I finished the report.|Ne kadar yorgun olsam da raporu bitirdim.
D Mary|Much as I admire your work, you need a rest.|Çalışmana ne kadar hayran olsam da dinlenmen gerek.
D Tom|Try as I might, I can't sleep.|Ne kadar uğraşsam da uyuyamıyorum.
D Mary|Strange as it may sound, a cold room helps.|Kulağa tuhaf gelse de soğuk bir oda işe yarar.
D Tom|Really? I'll try it, even though I hate the cold.|Gerçekten mi? Soğuktan nefret etsem de deneyeceğim.
D Mary|Good. Difficult though it is, turn off your phone too.|Güzel. Zor olsa da telefonunu da kapat.
K Sıfat + *as* ya da *though* + kişi + *be*: *Tired as I was* (ne kadar yorgun olsam da). *Although I was very tired* cümlesinden daha güçlüdür.
K Sıfat başa gelir ve yanına *very* konmaz.
K *Much as* + kişi + fiil: *Much as I like her* (onu ne kadar sevsem de).
K *Try as I might* kalıptır: "ne kadar uğraşsam da". Kişi değişir: *try as she might*.
K *Strange as it may sound* "kulağa tuhaf gelse de" demektir.
X Rich as he is, he never helps anyone.|Ne kadar zengin olsa da kimseye yardım etmez.
X Much as I want to stay, I must go.|Kalmayı ne kadar istesem de gitmem gerek.
X Try as they might, they couldn't open the door.|Ne kadar uğraştılarsa da kapıyı açamadılar.
T Although tired as I was, I finished it.|Tired as I was, I finished it.|Bu kalıp "although" anlamını zaten taşır. İkisi birlikte kullanılmaz.
W admire, strange, though, might, much as, rest, rich, sound
N s|Sıfat başa gelir: *Rich as he is*.
N o|*Although* ile birlikte kullanılmaz.
N m|"Ne kadar istesem / sevsem de" → *Much as I want / like*.
N t|"Ne kadar uğraşsa da" → *Try as she might*.
N y|"Kulağa tuhaf gelse de" → *Strange as it may sound*.
t ___ he is, he never helps anyone.|Rich as|As richer|Although rich as|s
t ___ I like you, I can't lend you money.|Much as|Very as|Many as|m
t Try as I ___, I can't remember her name.|might|do it|would like|t
t Strange as it may ___, I enjoy exams.|sound|sounds|sounding|y
t Tired as she ___, she kept working.|was|did|had|s
t Ne kadar yorgun olsam da bitirdim.|Tired as I was, I finished it.|Although tired as I was, I finished it.|As I was tired, I finished it.|o
t Kalmayı ne kadar istesem de gitmeliyim.|Much as I want to stay, I must go.|Much I want to stay as, I must go.|Very much as I want stay, I must go.|m
t Ne kadar uğraştıysa da açamadı. (Elif)|Try as she might, she couldn't open it.|Try she as might, she couldn't open it.|As she might try it, she could open it.|t
g Young ___ she is, she speaks three languages.|as / though|Ne kadar genç olsa da üç dil konuşuyor.|s
g ___ as I admire him, I don't trust him.|much|Ona ne kadar hayran olsam da güvenmiyorum.|m
g Strange as it ___ sound, I miss school.|may / might|Kulağa tuhaf gelse de okulu özlüyorum.|y
b Ne kadar zengin olsa da mutlu değil. (Ali, Rich ile başla)|Rich as he is, he isn't happy.|although|o
b Ne kadar uğraşsam da uyuyamıyorum.|Try as I might, I can't sleep. / I can't sleep, try as I might.|much|t
b Seni ne kadar sevsem de gelemem.|Much as I love you, I can't come.|very|m
b Zor olsa da denemeliyiz.|Difficult as it is, we must try.|very|s
c Ne kadar yorgun olsa da bize yardım etti. (Elif, Tired ile başla)|Tired as she was, she helped us. / Tired though she was, she helped us.|s
c Kulağa tuhaf gelse de onu özlüyorum. (Elif)|Strange as it may sound, I miss her. / Strange as it might sound, I miss her. / Strange though it may sound, I miss her.|y
l Small as it is, I love it.|Small as it was, I loved it.|All as it is, I love it.|s
l Much as I'd like to, I can't.|As much as I like, I can.|Much as I'd like to, I can.|m
l Try as he might, he failed.|Try as she might, she failed.|He tried his might and failed.|t
e Cold as it was, we went swimming.|Hava ne kadar soğuk olsa da yüzmeye gittik.|s`,

'a98|Gerekirse, sorulursa|Fazlalığı atıp kısa söylemek': `
D Boss|Please finish this by Friday, if possible.|Mümkünse bunu cumaya kadar bitir lütfen.
D Elif|Of course. When asked, what should I tell the customers?|Tabii. Sorulduğunda müşterilere ne diyeyim?
D Boss|Tell them everything is ready, as planned.|Planlandığı gibi her şeyin hazır olduğunu söyle.
D Elif|And if they aren't happy?|Ya memnun olmazlarsa?
D Boss|If necessary, call me. While waiting, they can have some tea.|Gerekirse beni ara. Beklerken çay içebilirler.
D Elif|Though small, our office has great tea!|Küçük olsa da ofisimizin çayı harikadır!
K *If, when, while, though, unless, as* ardından kişi ve *be* atılabilir. Anlam bozulmaz, cümle hafifler.
K *If it is necessary* → *if necessary*. *If it is possible* → *if possible*.
K *When I am asked* → *when asked* (sorulduğunda): edilgende üçüncü hâl kalır.
K *While you are waiting* → *while waiting* (beklerken): etken anlamda *-ing* kalır.
K *As it was planned* → *as planned* (planlandığı gibi). *As it was planned* yazmak gerekmez.
K Atılan kişi, ana cümlenin kişisi olmalıdır.
X Unless told otherwise, stay here.|Aksi söylenmedikçe burada kal.
X Though tired, she went on.|Yorgun olsa da devam etti.
X While cooking, I listen to music.|Yemek yaparken müzik dinlerim.
T When asking, he said nothing.|When asked, he said nothing.|Soran o değil, ona soruluyor. Edilgen anlamda üçüncü hâl gerekir.
W necessary, possible, plan, unless, though, while, office, ready
N s|*If / though* ardından sıfat tek başına kalabilir: *if necessary*.
N p|Edilgen anlamda üçüncü hâl kalır: *when asked, as planned*.
N g|Etken anlamda *-ing* kalır: *while waiting*.
N k|Atılan kişi ana cümlenin kişisidir, yoksa tam cümle kurulur.
N u|"Aksi söylenmedikçe" → *unless told otherwise*.
t Call me if ___.|necessary|it necessary|is necessary|s
t When ___, he said nothing.|asked|asking|he asked was|p
t While ___, I listen to music.|cooking|cooked|I cooking|g
t Everything went ___.|as planned|as planning|as it planned|p
t ___ told otherwise, be here at nine.|Unless|Without|If not to|u
t Mümkünse bugün gel.|Come today if possible.|Come today if it possible.|Come today if is possible.|s
t Yorgun olsa da devam etti. (Elif)|Though tired, she went on.|Though she tired, she went on.|Though tiring, she went on.|s
t While waiting for the bus, ___.|I read my book|my book was read|it started to snow|k
g While ___ home, she found a wallet. (walk)|walking|Eve yürürken bir cüzdan buldu.|g
g The cake must be eaten cold, as ___ in the book. (write)|written|Kitapta yazdığı gibi pasta soğuk yenmeli.|p
g If ___, please call me before noon. (Mümkünse)|possible|Mümkünse lütfen öğleden önce beni ara.|s
b Gerekirse taksiye bin.|Take a taxi if necessary. / If necessary, take a taxi.|it|s
b Sorulduğunda gülümsedi. (Tom)|When asked, he smiled. / He smiled when asked.|asking|p
b Yemek yerken konuşma.|Don't talk while eating. / While eating, don't talk.|eaten|g
b Aksi söylenmedikçe bekle.|Wait unless told otherwise. / Unless told otherwise, wait.|telling|u
c Araba kullanırken telefonunu kullanma.|Don't use your phone while driving. / While driving, don't use your phone. / Do not use your phone while driving. / Don't use your phone when driving. / Don't use your phone while you are driving. / Don't use your phone when you are driving.|g
c Planlandığı gibi başladık.|We started as planned. / As planned, we started. / We began as planned.|p
l If necessary, call her.|It's necessary to call her.|If necessary, call him.|s
l When asked, she laughed.|When she asked, we laughed.|When asked, he laughed.|p
l Though old, it works.|The old one works.|Though cold, it works.|s
e While driving, he never talks.|Araba kullanırken hiç konuşmaz.|k`,

'a99|Ağlamanın faydası yok|-ing ile kurulan kalıplar': `
D Anna|I can't help thinking about the exam.|Sınavı düşünmeden edemiyorum.
D Can|It's no use worrying now. It's over.|Şimdi üzülmenin faydası yok. Bitti.
D Anna|There's no point in checking my answers either, I suppose.|Cevaplarımı kontrol etmenin de anlamı yok herhâlde.
D Can|None. This film is worth seeing. Let's go.|Hiç yok. Bu film görülmeye değer. Hadi gidelim.
D Anna|There's no denying that I need some fun.|Biraz eğlenceye ihtiyacım olduğu inkâr edilemez.
D Can|And I feel like eating popcorn!|Benim de canım patlamış mısır yemek istiyor!
K "-menin faydası yok" → *It's no use* + *-ing*: *It's no use crying*.
K "-menin anlamı yok" → *There's no point (in)* + *-ing*.
K "-meden edememek" → *can't help* + *-ing*: *I couldn't help laughing* (gülmeden edemedim).
K "-meye değer" → *be worth* + *-ing*: *This book is worth reading*. Edilgen kurulmaz.
K "Canım … istiyor" → *feel like* + *-ing*. "İnkâr edilemez" → *There's no denying*.
X It's no use waiting. He isn't coming.|Beklemenin faydası yok. Gelmiyor.
X The museum is worth visiting.|Müze gezilmeye değer.
X I don't feel like going out.|Canım dışarı çıkmak istemiyor.
T This book is worth to read.|This book is worth reading.|"Worth" ardından "to" değil "-ing" gelir.
W worth, point, help, feel like, deny, cry, laugh, check
N u|"Faydası yok" → *It's no use* + *-ing*.
N p|"Anlamı yok" → *There's no point in* + *-ing*.
N h|"-meden edememek" → *can't help* + *-ing*.
N w|"-meye değer" → *be worth* + *-ing*, *to* gelmez.
N f|"Canım istiyor" → *feel like* + *-ing*.
t It's no use ___ about it.|crying|to crying|cried|u
t There's no point ___ waiting.|in|to|at|p
t I couldn't help ___.|laughing|to laugh|laughed|h
t This film is worth ___ twice.|seeing|to see|being seen to|w
t I don't feel like ___ tonight.|cooking|to cook|cook|f
t Üzülmenin faydası yok.|It's no use worrying.|It's no use to worrying.|It isn't using to worry.|u
t Müze gezilmeye değer.|The museum is worth visiting.|The museum is worth to visit.|The museum worths visiting.|w
t Onu düşünmeden edemiyorum. (Elif)|I can't help thinking about her.|I can't help to think about her.|I can't think without help her.|h
g It's no ___ asking him. He never answers.|use / good|Ona sormanın faydası yok. Hiç cevap vermez.|u
g There's no ___ in calling now. It's too late.|point / use / sense|Şimdi aramanın anlamı yok. Çok geç.|p
g I feel like ___ for a walk. (go)|going|Canım yürüyüşe çıkmak istiyor.|f
b Beklemenin anlamı yok.|There is no point in waiting.|to|p
b Bu kitap okunmaya değer.|This book is worth reading.|to|w
b Gülümsemeden edemedim.|I couldn't help smiling.|to|h
b Canım pizza yemek istiyor.|I feel like eating pizza.|want|f
c Ağlamanın faydası yok.|It's no use crying. / There's no use crying. / It is no good crying. / There's no point in crying. / There's no point crying.|u
c Bu şehir görülmeye değer.|This city is worth seeing. / This city is worth visiting.|w
l It's no use trying.|It's no use crying.|There's no use for it.|u
l I can't help liking him.|I can't help him.|I can help like him.|h
l It isn't worth fixing.|It isn't working.|It is worth fixing.|w
e There's no point in arguing.|Tartışmanın anlamı yok.|p`,

'a100|Tanışmış olmayı isterdim|Fiil adında geçmişi göstermek': `
D Mary|I'd love to have met your grandfather.|Dedenle tanışmış olmayı çok isterdim.
D Ali|He would like to have met you, too.|O da seninle tanışmış olmayı isterdi.
D Mary|He claims to have sailed around the world, doesn't he? In his book.|Kitabında dünyayı denizden dolaştığını iddia ediyor, değil mi?
D Ali|He does. He never regretted having left his job.|Evet. İşini bırakmış olduğuna hiç pişman olmadı.
D Mary|He seems to have had a wonderful life.|Harika bir hayatı olmuş gibi görünüyor.
D Ali|Having known him, I can say that's true.|Onu tanımış biri olarak bunun doğru olduğunu söyleyebilirim.
K *To* + yalın fiil aynı zamanı, *to have* + üçüncü hâl daha öncesini gösterir: *He seems to be ill* (şimdi hasta), *He seems to have been ill* (hastaymış).
K Gerçekleşmemiş istek → *I'd love / like to have* + üçüncü hâl: *I'd love to have seen it* (görmüş olmayı isterdim).
K *Claim, pretend, seem, appear* ardından da bu kalıp gelir.
K *-ing* biçiminin geçmişi *having* + üçüncü hâldir: *He denied having seen her*.
X She seems to have forgotten me.|Beni unutmuş gibi görünüyor.
X I'd like to have been there.|Orada olmuş olmayı isterdim.
X He regrets having said that.|Onu söylemiş olduğuna pişman.
T He seems to forgot me.|He seems to have forgotten me.|"To" ardından geçmiş zaman gelmez. Öncesini göstermek için "to have" ve üçüncü hâl gerekir.
W claim, pretend, regret, grandfather, wonderful, appear, seem, forget
N h|Daha öncesi → *to have* + üçüncü hâl.
N n|Aynı an → *to* + yalın fiil.
N w|Gerçekleşmemiş istek → *I'd love to have* + üçüncü hâl.
N g|*Regret, deny* ardından *having* + üçüncü hâl.
N v|*Have* ardından üçüncü hâl gelir.
t She seems to ___ her keys. She can't open the door.|have lost|lost|be lose|h
t I'd love ___ your grandfather. What a pity!|to have met|to met|having meet|w
t He denied ___ the letter.|having read|to have read|have read|g
t He claims to have ___ a famous actor.|met|meet|meeting|v
t Shh! The baby seems ___ now.|to be sleeping|to have slept yesterday|sleeping be|n
t Beni unutmuş gibi görünüyor. (Tom)|He seems to have forgotten me.|He seems to forget me yesterday.|He seems to forgot me.|h
t Orada olmuş olmayı isterdim.|I'd like to have been there.|I'd like to was there.|I liked to have be there.|w
t Onu söylemiş olduğuna pişman. (Elif)|She regrets having said that.|She regrets to said that.|She regrets have said that.|g
g They appear to have ___ early. The house is dark. (leave)|left|Erken çıkmışa benziyorlar. Ev karanlık.|v
g He pretended ___ be asleep.|to|Uyuyormuş gibi yaptı.|n
g I regret ___ sold that car.|having|O arabayı satmış olduğuma pişmanım.|g
b Yağmur durmuşa benziyor.|The rain seems to have stopped.|having|h
b Seni görmüş olmayı çok isterdim.|I'd love to have seen you.|saw|w
b Parayı almış olduğunu inkâr etti. (Ali)|He denied having taken the money.|took|g
b Kral olduğunu iddia ediyor. (Tom)|He claims to be a king.|been|n
c Beni unutmuş gibi görünüyorlar.|They seem to have forgotten me. / They appear to have forgotten me. / It seems that they have forgotten me. / It seems they have forgotten me.|h
c Dedenle tanışmış olmayı isterdim.|I'd like to have met your grandfather. / I'd love to have met your grandfather. / I would have liked to meet your grandfather. / I would have loved to meet your grandfather.|w
l She seems to have left.|She seems to be left.|She seems to leave.|h
l I'd love to have come.|I'd love to come.|I'd love to have some.|w
l He regrets having called.|He regrets having cooked.|He regrets having a cold.|g
e She claims to have seen him.|Onu gördüğünü iddia ediyor.|v`,

'a101|Kırk yılda bir|En çok geçen deyimler': `
D Tom|Do you ever eat at that restaurant?|O restoranda hiç yemek yer misin?
D Elif|Once in a blue moon. It costs an arm and a leg.|Kırk yılda bir. Ateş pahası.
D Tom|You hit the nail on the head. By the way, Mary's party is tonight!|Tam üstüne bastın. Bu arada Mary'nin partisi bu akşam!
D Elif|Tom! You've let the cat out of the bag. It was a surprise!|Tom! Ağzından kaçırdın. Sürprizdi!
D Tom|Oh no. Well, it's no use crying over spilt milk.|Eyvah. Neyse, olan oldu, üzülmenin faydası yok.
D Elif|Now you're really in hot water!|Şimdi başın gerçekten dertte!
K Deyimin anlamı tek tek kelimelerden çıkmaz. Bütün olarak öğrenilir ve kelimesi değiştirilmez.
K *Once in a blue moon*: kırk yılda bir. *Cost an arm and a leg*: ateş pahası olmak.
K *Hit the nail on the head*: tam üstüne basmak. *Let the cat out of the bag*: ağzından kaçırmak.
K *Be in hot water*: başı dertte olmak. *Cry over spilt milk*: olup bitene üzülmek.
K Fiil zamana göre değişir: *It cost me an arm and a leg. She let the cat out of the bag.*
X We see him once in a blue moon.|Onu kırk yılda bir görürüz.
X That car must have cost an arm and a leg.|O araba ateş pahası olmalı.
X You're in hot water now.|Şimdi başın dertte.
T I see him once in a black moon.|I see him once in a blue moon.|Deyimde kelime değişmez. "Kırk yılda bir" için ay hep "blue" olur.
W arm, leg, nail, head, moon, bag, blue, spill
N m|"Kırk yılda bir" → *once in a blue moon*.
N a|"Ateş pahası" → *cost an arm and a leg*.
N n|"Tam üstüne basmak" → *hit the nail on the head*.
N c|"Ağzından kaçırmak" → *let the cat out of the bag*.
N w|"Başı dertte" → *in hot water*, "olan oldu" → *spilt milk*.
t We go to the theatre once in a ___ moon.|blue|full|red|m
t This coat cost an arm and a ___.|leg|hand|foot|a
t You've hit the ___ on the head!|nail|cat|ball|n
t Who let the ___ out of the bag?|cat|dog|bird|c
t He lied to the boss. Now he's in ___ water.|hot|cold|deep black|w
t Tam üstüne bastın!|You've hit the nail on the head!|You've hit the head on the nail!|You've stepped on top of it!|n
t Sürprizi ağzından kaçırdı. (Elif)|She let the cat out of the bag.|She let the bag out of the cat.|She put the cat in the bag.|c
t Olan oldu, üzülmenin faydası yok.|It's no use crying over spilt milk.|It's no use crying over cold milk.|It's no use drinking spilt milk.|w
g He visits us once in a blue ___.|moon|Bizi kırk yılda bir ziyaret eder.|m
g The repairs cost us an ___ and a leg.|arm|Tamir bize ateş pahasına mal oldu.|a
g If they find out, we'll be in hot ___.|water|Öğrenirlerse başımız dertte.|w
b Onu kırk yılda bir ararım.|I call him once in a blue moon. / Once in a blue moon I call him.|black|m
b Bu saat ateş pahası.|This watch costs an arm and a leg.|hand|a
b Ağzından kaçırma!|Don't let the cat out of the bag!|dog|c
b Yine tam üstüne bastın.|You hit the nail on the head again.|foot|n
c Kırk yılda bir dışarıda yeriz.|We eat out once in a blue moon. / Once in a blue moon we eat out.|m
c Başım dertte. (hot ile)|I'm in hot water.|w
l It cost me an arm and a leg.|It cost me a car and a leg.|It costs me an arm and a leg.|a
l Don't cry over spilt milk.|Don't try the split milk.|Don't cry over the bill.|w
l She let the cat out.|She let the cat in.|She led the cat out.|c
e You hit the nail on the head.|Tam üstüne bastın.|n`,

'a102|Fena değil|Azaltarak anlatmak, ince alay': `
D Can|How was the food?|Yemek nasıldı?
D Anna|Not bad at all! The service was a bit slow, though.|Hiç fena değildi! Ama servis biraz yavaştı.
D Can|A bit? We waited for two hours!|Biraz mı? İki saat bekledik!
D Anna|All right, it wasn't exactly fast.|Tamam, pek hızlı sayılmazdı.
D Can|I could do with a coffee now.|Şimdi bir kahve hiç fena olmazdı.
D Anna|Me too. Finding this place was no small thing!|Bana da iyi gelirdi. Burayı bulmak az iş değildi!
K İngilizcede duygu çoğu zaman olduğundan küçük söylenir. *Not bad* çoğu zaman "iyi" demektir, *a bit slow* ise "çok yavaş" olabilir.
K *Not exactly* "pek … sayılmaz" demektir, ince bir alay taşır: *He's not exactly friendly*.
K *I could do with* + isim: "… fena olmazdı": *I could do with a rest*.
K İki olumsuz yumuşak bir olumlu yapar: *It's not uncommon* (az rastlanır değil), *not unlike* (benzer).
K *No small* + isim: "az iş değil": *no small problem*.
X She's not exactly happy about it.|Bundan pek memnun sayılmaz.
X We could do with some help.|Biraz yardım fena olmaz.
X It is not uncommon to feel nervous.|Gergin hissetmek az rastlanır bir şey değil.
T It is not common to make mistakes. Everyone does.|It is not uncommon to make mistakes. Everyone does.|"Herkes yapar" diyorsan sık olduğunu söylüyorsun. "Not uncommon" iki olumsuzla "epey sık" demektir.
W exactly, uncommon, service, bit, could do with, nervous, friendly, slow
N b|*Not bad (at all)* çoğu zaman "iyi" demektir.
N e|"Pek … sayılmaz" → *not exactly*.
N d|"… fena olmazdı" → *could do with* + isim.
N u|İki olumsuz → yumuşak olumlu: *not uncommon*.
N s|"Az iş değil" → *no small* + isim.
t I'm so tired. I could ___ a holiday.|do with|make with|do of|d
t He never smiles. He's not ___ friendly.|exactly|exact|at exactly|e
t It's not ___ to see snow here in winter. It happens every year.|uncommon|common|usual|u
t Moving house alone is no ___ job!|small|little of|less|s
t "How was it?" "Not bad ___!"|at all|of all|for all|b
t Bir çay fena olmazdı.|I could do with a cup of tea.|I could make with a cup of tea.|I can't do with a cup of tea.|d
t Pek ucuz sayılmaz.|It's not exactly cheap.|It's exactly not cheap.|It isn't exact cheap.|e
t Hiç fena değil, beğendim.|Not bad at all, I like it.|Not at bad all, I like it.|It isn't good at all, I like it.|b
g We could ___ with some rain.|do|Biraz yağmur fena olmazdı.|d
g He's not ___ a hard worker. He sleeps all day. (exact)|exactly|Pek çalışkan sayılmaz. Bütün gün uyuyor.|e
g Winning this race was ___ small achievement.|no|Bu yarışı kazanmak az başarı değildi.|s
b Biraz uyku fena olmazdı.|I could do with some sleep.|make|d
b Bundan pek memnun sayılmaz. (Elif)|She is not exactly happy about it.|at|e
b Burada az rastlanır bir şey değil.|It is not uncommon here. / Here it is not uncommon.|small|u
b Az sorun değildi.|It was no small problem.|not|s
c Biraz yardım fena olmazdı.|I could do with some help. / We could do with some help. / I could do with a little help. / We could do with a little help. / I could use some help. / We could use some help.|d
c Hiç fena değil!|Not bad at all! / It's not bad at all! / That's not bad at all!|b
l It wasn't exactly easy.|It was exactly easy.|It wasn't actually easy.|e
l I could do with a drink.|I couldn't do with a drink.|I could do it with a drink.|d
l It's not uncommon.|It's not common.|It's an uncle's comb.|u
e That was no small mistake.|O az hata değildi.|s`,

'a103|Bırak koşmayı|let alone, if anything, so much so': `
D Emma|How is your knee? Can you run?|Dizin nasıl? Koşabiliyor musun?
D Tom|I can't walk, let alone run.|Bırak koşmayı, yürüyemiyorum bile.
D Emma|Didn't the medicine help?|İlaç işe yaramadı mı?
D Tom|No. If anything, it got worse. So much so that I called the doctor.|Hayır. Aksine daha kötü oldu. Öyle ki doktoru aradım.
D Emma|And what did he say?|Peki ne dedi?
D Tom|To rest. As for work, I'm staying at home this week.|Dinlenmemi. İşe gelince, bu hafta evdeyim.
K "Bırak …-meyi, … bile" → olumsuz cümle + *let alone* + ikinci iş. Zor olan sona gelir: *I can't walk, let alone run*.
K Sıra Türkçenin tersidir: Türkçede zor olan başta, İngilizcede sondadır.
K "Aksine, bir değişiklik varsa o da" → *If anything*: *It isn't cheaper. If anything, it's more expensive.*
K "Öyle ki" → *So much so that* + cümle.
K "… gelince" → *As for* + isim ya da zamir: *As for me, I'm staying*.
X He can't boil an egg, let alone cook dinner.|Bırak yemek pişirmeyi, yumurta bile haşlayamaz.
X She isn't angry. If anything, she is pleased.|Kızgın değil. Aksine memnun.
X As for the money, don't worry.|Paraya gelince, dert etme.
T I can't run, let alone walk.|I can't walk, let alone run.|Kolay olan önce, zor olan "let alone" ardından gelir. Türkçedeki sıranın tersi.
W let alone, if anything, as for, knee, worse, boil, pleased, dinner
N l|"Bırak …-meyi" → *let alone*, olumsuz cümleden sonra.
N s|Kolay olan önce, zor olan *let alone* ardından gelir.
N i|"Aksine" → *If anything*.
N m|"Öyle ki" → *So much so that*.
N f|"… gelince" → *As for*.
t I can't afford a bike, ___ a car.|let alone|leave alone of|if anything|l
t The baby can't walk, let alone ___.|run|sit|sleep|s
t He isn't lazy. ___, he works too much.|If anything|Let alone|As for|i
t I was tired, so much ___ that I fell asleep on the bus.|so|as|such|m
t ___ me, I'll have tea.|As for|If for|As from|f
t Bırak koşmayı, yürüyemiyorum bile.|I can't walk, let alone run.|I can't run, let alone walk.|I can walk, let alone run.|s
t Paraya gelince, dert etme.|As for the money, don't worry.|So much so the money, don't worry.|Let alone the money, don't worry.|f
t Daha ucuz değil. Aksine daha pahalı.|It isn't cheaper. If anything, it's more expensive.|It isn't cheaper. As for, it's more expensive.|It isn't cheaper. Let alone, it's more expensive.|i
g She can't speak English, let ___ Chinese.|alone|Bırak Çinceyi, İngilizce bile konuşamaz.|l
g It isn't better. If ___, it's worse.|anything|Daha iyi değil. Aksine daha kötü.|i
g ___ for the children, they are fine.|as|Çocuklara gelince, onlar iyi.|f
b Bırak yemek pişirmeyi, yumurta bile haşlayamaz. (Ali)|He can't boil an egg, let alone cook dinner.|leave|l
b Aksine çok memnun. (Elif)|If anything, she is very pleased.|alone|i
b Bana gelince, ben kalıyorum.|As for me, I am staying.|so|f
b Çok soğuktu, öyle ki evde kaldık.|It was very cold, so much so that we stayed at home.|such|m
c Bırak arabayı, bisikletim bile yok.|I don't have a bicycle, let alone a car. / I don't have a bike, let alone a car. / I haven't got a bike, let alone a car. / I don't even have a bike, let alone a car. / I don't even have a bicycle, let alone a car.|s
c İşe gelince, iyi gidiyor.|As for work, it's going well. / As for my job, it's going well. / As for the job, it's going well.|f
l I don't know him, let alone like him.|I don't know him. Leave him alone.|I don't know her, let alone like her.|l
l If anything, it's too small.|If anyone, it's too small.|Is anything too small?|i
l As for the tickets, I have them.|Ask for the tickets. I have them.|As for the biscuits, I have them.|f
e I can't read it, let alone write it.|Bırak yazmayı, okuyamıyorum bile.|l`,

'a104|Meğer|Sonradan anlaşılanı anlatmak': `
D Ali|Do you remember our old neighbour?|Eski komşumuzu hatırlıyor musun?
D Mary|The quiet one? Of course.|Şu sessiz olanı mı? Tabii.
D Ali|He turned out to be a famous writer!|Meğer ünlü bir yazarmış!
D Mary|Little did we know! And we asked him to be quiet once.|Hiç haberimiz yokmuş! Bir de ondan sessiz olmasını istemiştik.
D Ali|I ran to his door yesterday, only to find that he had moved.|Dün kapısına koştum ama bir de baktım taşınmış.
D Mary|What a pity. He was to become our city's most famous man.|Ne yazık. Meğer şehrimizin en ünlü insanı olacakmış.
K "Meğer …-miş" → *turn out to be* + isim ya da sıfat: *He turned out to be a doctor*. Cümleyle: *It turned out that he was a doctor*.
K "Hiç haberim yoktu, nereden bilecektim" → *Little did I know (that)*. Soru sırası gelir ama anlam olumsuzdur.
K "Bir de baktım ki" (kötü sürpriz) → *only to find*: *I ran to the station, only to find that the train had left*.
K Geçmişten bakınca sonradan olacak iş → *was to* ya da *would*: *She was to become famous* (ünlü olacaktı).
X It turned out that we were cousins.|Meğer kuzenmişiz.
X Little did he know that they were watching him.|Onu izlediklerinden hiç haberi yoktu.
X He would never see her again.|Onu bir daha hiç görmeyecekti.
T Little I knew that she was ill.|Little did I know that she was ill.|"Little" başa gelince soru sırası gerekir: "did I know".
W turn out, cousin, neighbour, station, become, famous, again, find
N t|"Meğer" → *turn out to be*, kişiyle başlar.
N i|"Meğer" → *It turned out that* + tam cümle.
N l|"Hiç haberim yoktu" → *Little did I know*, soru sırasıyla.
N o|"Bir de baktım ki" → *only to find*.
N w|Geçmişten bakınca sonrası → *was to, would* + yalın fiil.
t He turned out ___ a famous writer.|to be|being|that he|t
t Little ___ that she was watching me.|did I know|I knew|I did know|l
t I ran home, only ___ that the door was locked.|to find|finding out of|found|o
t It turned out ___ we were cousins.|that|to be|what|i
t She was ___ become a great singer.|to|be|for|w
t Meğer doktormuş. (Tom)|He turned out to be a doctor.|He turned to be a doctor.|He was turned out a doctor.|t
t Hasta olduğundan hiç haberim yoktu. (Elif)|Little did I know that she was ill.|Little I know that she was ill.|Little knew I that she was ill.|l
t Meğer kuzenmişiz.|It turned out that we were cousins.|It turned out to we were cousins.|It was turned that we were cousins.|i
g The film ___ out to be very good. (turn)|turned|Meğer film çok iyiymiş.|t
g Little ___ they know that he was a police officer.|did|Polis olduğundan hiç haberleri yoktu.|l
g We walked for hours, ___ to find that the hotel was closed.|only|Saatlerce yürüdük, bir de baktık otel kapalı.|o
b Meğer kolaymış. (sınav)|The exam turned out to be easy.|that|t
b Meğer evliymiş. (Ali)|It turned out that he was married.|be|i
b Onu bir daha hiç görmeyecekti. (Elif, Tom'u)|She would never see him again.|will|w
b İstasyona koştum, bir de baktım tren gitmiş.|I ran to the station, only to find that the train had left.|found|o
c Meğer haklıymışsın.|You turned out to be right. / It turned out that you were right. / It turned out you were right.|i
c Hiç haberim yoktu. (Little ile başla)|Little did I know.|l
l It turned out well.|It turned out bad.|He turned around well.|t
l Little did we know.|Little did he know.|We knew a little.|l
l He was to become king.|He wants to become king.|He was to become kind.|w
e It turned out that he was my teacher.|Meğer öğretmenimmiş.|i`,

'a105|Ucuz mu, hesaplı mı?|Kelimenin duygusunu seçmek': `
D Elif|Is this right? "My boss is very stubborn and nosy."|Bu doğru mu? "Patronum çok inatçı ve meraklı."
D Mary|Do you want to say something good about him?|Onun hakkında iyi bir şey mi söylemek istiyorsun?
D Elif|Yes! It's for his birthday card.|Evet! Doğum günü kartı için.
D Mary|Then say determined and curious. Nosy people ask about your private life!|O zaman "determined" ve "curious" de. "Nosy" insanlar özel hayatını sorar!
D Elif|Oh! And "his cheap restaurant"?|Ay! Peki "his cheap restaurant"?
D Mary|Make it "affordable". Cheap can also mean bad quality.|Onu "affordable" yap. "Cheap" kalitesiz anlamına da gelebilir.
K Aynı şeyi anlatan iki kelimeden biri övgü, öteki eleştiri taşıyabilir. Anlam kadar duyguyu da seçersin.
K İnat: *determined* (kararlı, iyi), *stubborn* (inatçı, kötü).
K Merak: *curious* (öğrenmek isteyen), *nosy* (başkasının işine karışan).
K Ucuzluk: *affordable* (hesaplı), *cheap* (ucuz, bazen kalitesiz).
K Zayıflık: *slim* (ince, hoş), *skinny* (sıska). Ün: *famous* (ünlü), *notorious* (kötü ünlü).
K Tutumluluk: *thrifty* (tutumlu), *stingy* (cimri).
X She was determined to win.|Kazanmaya kararlıydı.
X Our nosy neighbour reads our letters.|Meraklı komşumuz mektuplarımızı okur.
X The street is notorious for its traffic.|Cadde trafiğiyle kötü ün salmıştır.
T She is notorious for her kindness.|She is famous for her kindness.|"Notorious" kötü bir şeyle ünlü demektir. İyilik için "famous" ya da "known" gerekir.
W determined, stubborn, nosy, curious, affordable, slim, skinny, notorious, thrifty, stingy
N d|Övgü *determined*, eleştiri *stubborn*.
N c|Övgü *curious*, eleştiri *nosy*.
N a|Övgü *affordable, thrifty*, eleştiri *cheap, stingy*.
N s|Hoş *slim*, kırıcı *skinny*.
N n|İyi ün *famous*, kötü ün *notorious*.
t He reads my messages. He is so ___!|nosy|curious|determined|c
t She never gave up. She was ___ to win.|determined|stubborn|nosy|d
t The city is ___ for its crime.|notorious|thrifty|slim|n
t He is rich, but he never buys anyone a coffee. He is ___.|stingy|thrifty|affordable|a
t You look great! You are so ___.|slim|skinny|cheap|s
t Güzel ve hesaplı bir otel bulduk.|We found a nice, affordable hotel.|We found a nice, stingy hotel.|We found a nice, notorious hotel.|a
t Çocuklar doğal olarak meraklıdır. (övgü)|Children are naturally curious.|Children are naturally nosy.|Children are naturally stingy.|c
t Yanıldığını biliyor ama kabul etmiyor. Çok inatçı! (Tom)|He is so stubborn!|He is so determined!|He is so curious!|d
g My grandmother is ___. She saves money and wastes nothing. (tutumlu)|thrifty / frugal|Büyükannem tutumludur. Para biriktirir, hiçbir şeyi boşa harcamaz.|a
g He was a ___ thief, known by every police officer. (kötü ünlü)|notorious|Her polisin tanıdığı, kötü ünlü bir hırsızdı.|n
g The poor dog was hungry and ___. (sıska)|skinny|Zavallı köpek aç ve sıskaydı.|s
b Öğrenmeye kararlı. (Elif)|She is determined to learn.|stubborn|d
b Meraklı komşumuz her şeyi görür. (eleştiri)|Our nosy neighbour sees everything.|curious|c
b Hesaplı bir daire arıyoruz.|We are looking for an affordable flat.|stingy|a
b Bu yol kazalarıyla kötü ün salmış.|This road is notorious for its accidents.|famous|n
c Cimri olma!|Don't be stingy! / Do not be stingy!|a
c Kazanmaya kararlıyım.|I'm determined to win.|d
l He is a curious child.|He is a serious child.|He is a furious child.|c
l She is slim and tall.|She is slim and small.|She is skinny and tall.|s
l It is a notorious place.|It is a glorious place.|It is a famous place.|n
e They are thrifty, not stingy.|Onlar cimri değil, tutumlu.|a`
}).map(([head, text]) => {
  const [id, title, goal] = head.split('|');
  const l = { id, title, goal, talk: [], rule: [], samples: [], traps: [], words: [], notes: {}, asks: [] };
  for (const line of text.trim().split('\n')) {
    const p = line.slice(2).split('|'), k = line[0];
    const add = q => { const n = l.asks.length; l.asks.push({ id: id + '-' + n, type: k, note: p[p.length - 1], ...q }); };
    if (k === 'D') l.talk.push({ who: p[0], en: p[1], tr: p[2] });
    else if (k === 'K') l.rule.push(p[0]);
    else if (k === 'X') l.samples.push({ en: p[0], tr: p[1] });
    else if (k === 'T') l.traps.push({ bad: p[0], good: p[1], why: p[2] });
    else if (k === 'W') l.words = p[0].split(', ');
    else if (k === 'N') l.notes[p[0]] = p[1];
    else if (k === 't') add({ q: p[0], right: p[1], opts: p.slice(1, 4) });
    else if (k === 'g') add({ q: p[0], accept: p[1].split(' / '), tr: p[2] });
    else if (k === 'b') add({ tr: p[0], accept: p[1].split(' / '), extra: p[2] });
    else if (k === 'c') add({ tr: p[0], accept: p[1].split(' / ') });
    else if (k === 'l') add({ right: p[0], opts: p.slice(0, 3) });
    else if (k === 'e') add({ accept: [p[0]], tr: p[1] });
  }
  return l;
});

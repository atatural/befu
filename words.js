// Hazır kelimeler. Satır biçimi: kelime|tür|anlam|örnek cümle  (cümlede kelime yalın hâliyle geçmeli)
var WORDS = Object.entries({
A1: `
eat|v|yemek yemek|We eat breakfast at eight.
drink|v|içmek|I drink two glasses of water every morning.
sleep|v|uyumak|Babies sleep for many hours a day.
buy|v|satın almak|I want to buy a new phone.
open|v|açmak|Please open the window, it's hot.
write|v|yazmak|Please write your name on this paper.
read|v|okumak|I read a book before bed.
wait|v|beklemek|We wait for the bus here every day.
help|v|yardım etmek|Can you help me with my homework?
learn|v|öğrenmek|I want to learn English.
work|v|çalışmak|My parents work in a hospital.
walk|v|yürümek|I walk to school with my brother.
big|adj|büyük|They live in a big house with ten rooms.
small|adj|küçük|This shirt is too small for me.
cold|adj|soğuk|It is very cold in winter.
happy|adj|mutlu|She is happy because it is her birthday.
tired|adj|yorgun|I am tired, so I am going to bed.
beautiful|adj|güzel|What a beautiful flower!
old|adj|yaşlı, eski|My grandfather is very old.
easy|adj|kolay|The exam was easy, I knew every answer.
water|n|su|Can I have a glass of water?
bread|n|ekmek|I buy fresh bread from the bakery.
friend|n|arkadaş|Ali is my best friend from school.
family|n|aile|There are five people in my family.
money|n|para|I don't have enough money for a taxi.
house|n|ev|Their house has a red door.
morning|n|sabah|I drink coffee every morning at seven.
street|n|sokak, cadde|Look both ways before you cross the street.
always|adv|her zaman|He is always late, every single day.
never|adv|asla, hiçbir zaman|I never eat meat, I am a vegetarian.
run|v|koşmak|I run in the park every Sunday.
speak|v|konuşmak|Do you speak English?
listen|v|dinlemek|I listen to music on the bus.
play|v|oynamak, (müzik aleti) çalmak|The children play in the garden.
cook|v|yemek pişirmek|My parents cook dinner together.
sit|v|oturmak|Please sit here next to me.
stand|v|ayakta durmak|We stand in line at the bakery.
close|v|kapatmak|Please close the door behind you.
start|v|başlamak|We start work at nine.
finish|v|bitirmek|I finish school at three o'clock.
ask|v|sormak|Can I ask you a question?
answer|v|cevap vermek|Please answer my question.
love|v|sevmek, âşık olmak|I love my little sister.
live|v|yaşamak|They live in a small village.
swim|v|yüzmek|Can you swim in the sea?
hot|adj|sıcak|Be careful, the soup is very hot.
new|adj|yeni|She has a new bicycle.
young|adj|genç|Our teacher is very young.
good|adj|iyi|This is a good restaurant.
bad|adj|kötü|I have some bad news.
fast|adj|hızlı|He has a fast car.
long|adj|uzun|She has long black hair.
difficult|adj|zor|This question is too difficult for me.
clean|adj|temiz|The room is clean now.
sad|adj|üzgün|Why are you so sad today?
school|n|okul|My school is near our house.
teacher|n|öğretmen|Our teacher is from Canada.
child|n|çocuk|The child is playing with a ball.
door|n|kapı|Someone is at the door.
window|n|pencere|There is a bird at the window.
table|n|masa|Your keys are on the table.
chair|n|sandalye|This chair is not comfortable.
food|n|yemek, yiyecek|The food here is very good.
milk|n|süt|I put milk in my coffee.
apple|n|elma|She eats an apple every day.
city|n|şehir|Istanbul is a very big city.
night|n|gece|I read a book last night.
week|n|hafta|There are seven days in a week.
year|n|yıl|We go to Spain every year.
name|n|isim, ad|What is your name?
today|adv|bugün|It is very warm today.
tomorrow|adv|yarın|See you tomorrow at the office.
often|adv|sık sık|We often eat fish on Fridays.
sometimes|adv|bazen|I sometimes go to work by bus.
here|adv|burada|My brother works here.
student|n|öğrenci|Every student has a book.
doctor|n|doktor|The doctor is in the hospital.
nurse|n|hemşire|My sister is a nurse.
car|n|araba|Our car is very old.
Turkish|adj|Türk, Türkçe|Turkish coffee is very strong.
German|adj|Alman, Almanca|German cars are very expensive.
English|adj|İngiliz, İngilizce|I read an English book.
Turkey|n|Türkiye|Ankara is a city in Turkey.
Germany|n|Almanya|Berlin is a city in Germany.
Canada|n|Kanada|It is very cold in Canada.
book|n|kitap|This book is very good.
phone|n|telefon|Where is my phone?
key|n|anahtar|I can't find my car key.
bag|n|çanta|My bag is on the chair.
egg|n|yumurta|I eat an egg for breakfast.
umbrella|n|şemsiye|Take an umbrella, it is raining.
mother|n|anne|My mother is a teacher.
father|n|baba|His father works in a bank.
sister|n|kız kardeş, abla|My sister is six years old.
brother|n|erkek kardeş, ağabey|My brother is a student.
son|n|oğul|Their son is a doctor.
daughter|n|kız evlat|Their daughter goes to school.
wife|n|karı, kadın eş|His wife is a teacher.
husband|n|koca, erkek eş|Her husband is from Canada.
go|v|gitmek|We go to the sea every summer.
breakfast|n|kahvaltı|I eat breakfast at seven.
coffee|n|kahve|I drink coffee in the morning.
tea|n|çay|Would you like a cup of tea?
hospital|n|hastane|She works in a hospital.
bank|n|banka|The bank is closed on Sunday.
study|v|ders çalışmak, okumak|I study in the library.
watch|v|izlemek|We watch a film every Friday.
evening|n|akşam|I read in the evening.
like|v|beğenmek, hoşlanmak|I like your new shoes.
want|v|istemek|I want a glass of water.
fish|n|balık|We eat fish on Fridays.
meat|n|et|She doesn't eat meat.
cheese|n|peynir|I eat bread and cheese.
music|n|müzik|I listen to music in the car.
Monday|n|pazartesi|The week starts on Monday.
Sunday|n|pazar günü|We sleep late on Sunday.
winter|n|kış|It is cold in winter.
afternoon|n|öğleden sonra|See you in the afternoon.
dog|n|köpek|The dog is in the garden.
cat|n|kedi|The cat is under the table.
pet|n|evcil hayvan|A cat is a good pet.
garden|n|bahçe|There are apple trees in the garden.
park|n|park|The children are in the park.
bicycle|n|bisiklet|I go to work by bicycle.
time|n|zaman, vakit|I don't have time today.
sing|v|şarkı söylemek|I sing in the bathroom every morning.
dance|v|dans etmek|They dance at every party.
drive|v|araba kullanmak, sürmek|My mother can drive a bus.
room|n|oda|There are three rooms, but my room is small.
bed|n|yatak|The cat sleeps on my bed.
bathroom|n|banyo|The bathroom is next to the kitchen.
picture|n|resim|There is a picture on the wall.
shop|n|dükkân|The shop opens at nine.
under|prep|altında|The dog is under the table.
behind|prep|arkasında|The garden is behind the house.
next to|prep|yanında|The bank is next to the school.
in front of|prep|önünde|There is a car in front of the house.
near|prep|yakınında|We live near the sea.
box|n|kutu|What is in this box?
now|adv|şimdi, şu an|I am working now.
rain|v|yağmur yağmak|It can rain a lot in winter.
tomato|n|domates|I want a tomato and some cheese.
rice|n|pirinç, pilav|We eat rice with fish.
sugar|n|şeker|I drink my tea with sugar.
shirt|n|gömlek|He has a new white shirt.
shoe|n|ayakkabı|I can't find my other shoe.
euro|n|euro|This coffee is one euro.
need|v|ihtiyacı olmak|I need a new bag.
yesterday|adv|dün|It was very cold yesterday.
party|n|parti|There is a party at my house tonight.
film|n|film|This film is two hours long.
great|adj|harika|We had a great day at the sea.
weekend|n|hafta sonu|I don't work at the weekend.
Saturday|n|cumartesi|We play football on Saturday.
stay|v|kalmak|I want to stay at home today.
call|v|aramak, telefon etmek|I call my mother every evening.
dinner|n|akşam yemeği|We eat dinner at seven.
last|adj|geçen, son|We went to Canada last year.
ago|adv|önce|I started school ten years ago.
see|v|görmek|I can see the sea from my window.
come|v|gelmek|Can you come to my house?
take|v|almak, binmek|I take the bus to work.
make|v|yapmak, hazırlamak|I make tea every morning.
bus|n|otobüs|The bus is very late today.
sea|n|deniz|The sea is cold in winter.
do|v|yapmak, etmek|What do you do in the evening?
after|prep|sonra|I am always tired after work.
lunch|n|öğle yemeği|We eat lunch at one o'clock.
train|n|tren|The train leaves at six.
find|v|bulmak|I can't find my phone.
next|adj|gelecek, sonraki|See you next week.
summer|n|yaz|It is very hot in summer.
Friday|n|cuma|I finish work early on Friday.
hotel|n|otel|Our hotel is near the sea.
know|v|bilmek, tanımak|I know your brother from school.
give|v|vermek|Please give me your phone number.
tell|v|söylemek, anlatmak|Please tell me your name.
with|prep|ile, birlikte|I live with my family.
restaurant|n|restoran|This restaurant has very good fish.
menu|n|menü|Can I see the menu, please?
soup|n|çorba|The soup is very hot.
bill|n|hesap, fatura|Can we have the bill, please?
glass|n|bardak|There is a glass of milk on the table.
cup|n|fincan|I drink a cup of coffee every morning.
than|prep|-den, -dan (karşılaştırmada)|My sister is older than me.
more|adv|daha, daha çok|This bag is more expensive.
tall|adj|uzun boylu|My brother is very tall.
exam|n|sınav|I have an English exam tomorrow.
homework|n|ödev|I do my homework after dinner.
tonight|adv|bu gece, bu akşam|We are going to eat fish tonight.
leave|v|ayrılmak, çıkmak|I leave home at eight every morning.
right|adj|sağ, doğru|The bank is on the right side of the street.
far|adj|uzak|The school is not far from my house.
minute|n|dakika|Wait a minute, please.
because|adv|çünkü|I'm happy because it's Friday.
cake|n|kek, pasta|My mother made a chocolate cake.
cinema|n|sinema|We go to the cinema on Fridays.
coat|n|palto|Take your coat, it's cold outside.
hate|v|nefret etmek|I hate getting up early.
juice|n|meyve suyu|I drink orange juice at breakfast.
left|adj|sol|Raise your left hand, please.
lesson|n|ders|Our English lesson is at ten.
museum|n|müze|The museum is closed on Mondays.
parents|n|anne ve baba|My parents live in Bursa.
sandwich|n|sandviç|I'd like a cheese sandwich, please.
sorry|adj|üzgün, özür dileyen|I'm sorry, I'm late.
station|n|istasyon|The train leaves the station at nine.
supermarket|n|süpermarket|We buy our food at the supermarket.
there|adv|orada, oraya|Put your bag over there.
turn|v|dönmek|At the bank, turn left.
wear|v|giymek|I wear a suit to work.
well|adv|iyi, iyi şekilde|She speaks English very well.
which|adv|hangi|I don't know which bag is mine.
these|adj|bunlar, bu (çoğul)|These apples are very good.
children|n|çocuklar|The children are playing in the garden.
eight|adj|sekiz|I get up at eight every day.
ten|adj|on (10)|There are ten people in the room.
question|n|soru|Can I ask a question?
sit down|v|yerine oturmak|Please sit down and wait here.
taxi|n|taksi|We need a taxi to the station.
talk|v|konuşmak, sohbet etmek|They talk on the phone every night.
say|v|söylemek, demek|What did he say to you?
paint|v|boyamak, resim yapmak|We are going to paint the walls white.
black|adj|siyah|He always wears a black coat.
bird|n|kuş|There is a bird in the garden.
football|n|futbol|We play football after school.
girl|n|kız|That girl is my sister.
by|prep|tarafından, ile|This book was written by my teacher.
true|adj|doğru, gerçek|Is this story true?
later|adv|daha sonra|I will call you later.
message|n|mesaj|I got a message from my sister.
before|prep|önce|Wash your hands before dinner.
understand|v|anlamak|I don't understand this question.
hair|n|saç|She has long hair.
better|adj|daha iyi|This phone is better than that one.
wrong|adj|yanlış|You have the wrong number.
problem|n|sorun, problem|We have a small problem.
person|n|kişi|He is a very kind person.
basketball|n|basketbol|He plays basketball at school.
orange|n|portakal, turuncu|I eat an orange every morning.
fruit|n|meyve|Fruit is good for you.
photo|n|fotoğraf|This photo is very old.
short|adj|kısa|She has short hair.
story|n|hikâye|Tell me a story.
pizza|n|pizza|We had pizza for dinner.
interesting|adj|ilginç|This book is very interesting.
eye|n|göz|She has something in her eye.
any|adv|hiç|We don't have any milk.
boy|n|erkek çocuk, oğlan|The boy is playing in the garden.
foot|n|ayak|I hurt my foot yesterday.
get|v|almak, elde etmek, olmak|I need to get some sleep.
ice cream|n|dondurma|The children want ice cream.
all|adv|bütün, hepsi|All my friends are here.
only|adv|yalnızca, sadece|I only have five minutes.
first|adv|ilk, önce|First, wash your hands.
little|adj|küçük, pek az|We have little time.
every|adj|her|I run every morning.
married|adj|evli|My brother is married.
shower|n|duş|I have a shower every morning.
language|n|dil|English is a useful language.
goodbye|n|hoşça kal|She left without saying goodbye.
tree|n|ağaç|There is a tree in the garden.
bike|n|bisiklet|I go to work by bike.
grandfather|n|dede|My grandfather was a sailor.
arm|n|kol|He broke his arm.
leg|n|bacak|My leg hurts.
head|n|baş|My head hurts.
blue|adj|mavi|She has blue eyes.
Chinese|adj|Çince, Çinli|We love Chinese food.
again|adv|yeniden, bir daha|Please say it again.
grandmother|n|büyükanne|My grandmother makes great soup.
animal|n|hayvan|What is your favourite animal?
clock|n|saat (duvar ya da masa saati)|The clock on the wall is wrong.
number|n|sayı, numara|What is your phone number?
warm|adj|ılık, sıcak|It is warm today.
television|n|televizyon|We watch television in the evening.
uncle|n|amca, dayı|My uncle lives in Ankara.
aunt|n|teyze, hala|My aunt is a teacher.
guitar|n|gitar|He plays the guitar very well.
piano|n|piyano|She can play the piano.
radio|n|radyo|I listen to the radio in the car.
one|adj|bir (sayı)|I have one brother.
two|adj|iki|She has two cats.
three|adj|üç|There are three chairs.
four|adj|dört|We have four rooms.
five|adj|beş|It is five o'clock.
six|adj|altı|The shop closes at six.
seven|adj|yedi|A week has seven days.
nine|adj|dokuz|School starts at nine.
eleven|adj|on bir|I go to bed at eleven.
twelve|adj|on iki|There are twelve eggs in the box.
twenty|adj|yirmi|He is twenty years old.
hundred|adj|yüz (sayı)|It costs one hundred euros.
second|adj|ikinci|This is my second coffee today.
third|adj|üçüncü|Our flat is on the third floor.
half|n|yarım, yarı|Do you want half of my sandwich?
Tuesday|n|salı|The lesson is on Tuesday.
Wednesday|n|çarşamba|I don't work on Wednesday.
Thursday|n|perşembe|See you on Thursday!
January|n|ocak (ay)|It is cold in January.
February|n|şubat|February is a short month.
March|n|mart|Her birthday is in March.
April|n|nisan|It often rains in April.
June|n|haziran|School finishes in June.
July|n|temmuz|We go to the sea in July.
August|n|ağustos|August is very hot here.
September|n|eylül|School starts in September.
October|n|ekim (ay)|The trees are beautiful in October.
November|n|kasım (ay)|November is cold and wet.
December|n|aralık (ay)|It snows in December.
spring|n|ilkbahar|There are many flowers in spring.
autumn|n|sonbahar|In autumn the leaves are brown.
birthday|n|doğum günü|Happy birthday, Emma!
date|n|tarih|What is the date today?
red|adj|kırmızı|She has a red bag.
green|adj|yeşil|The door is green.
yellow|adj|sarı|I like your yellow dress.
white|adj|beyaz|He is wearing a white shirt.
brown|adj|kahverengi|She has brown eyes.
grey|adj|gri|The sky is grey today.
pink|adj|pembe|The baby has a pink hat.
purple|adj|mor|I want the purple one.
hand|n|el|Give me your hand.
face|n|yüz (surat)|Wash your face, please.
nose|n|burun|My nose is cold.
mouth|n|ağız|Open your mouth, please.
ear|n|kulak|My left ear hurts.
tooth|n|diş|I have a bad tooth.
finger|n|parmak|I cut my finger.
back|n|sırt|My back hurts.
body|n|vücut|Swimming is good for your body.
banana|n|muz|I eat a banana every morning.
potato|n|patates|Do you want one more potato?
onion|n|soğan|I don't like onion in my salad.
carrot|n|havuç|The rabbit is eating a carrot.
chicken|n|tavuk|We are having chicken for dinner.
butter|n|tereyağı|I like bread and butter.
salt|n|tuz|Can I have the salt, please?
vegetable|n|sebze|What is your favourite vegetable?
chocolate|n|çikolata|Children love chocolate.
spoon|n|kaşık|I need a spoon for my soup.
fork|n|çatal|There is no fork on the table.
knife|n|bıçak|Be careful with that knife!
plate|n|tabak|Put the cake on a plate.
clothes|n|giysiler|I need new clothes.
dress|n|elbise|That is a beautiful dress.
trousers|n|pantolon|These trousers are too long.
skirt|n|etek|She is wearing a black skirt.
jacket|n|ceket|Where is my jacket?
hat|n|şapka|Take your hat, it's hot.
jeans|n|kot pantolon|He wears jeans every day.
T-shirt|n|tişört|This T-shirt is five euros.
bedroom|n|yatak odası|There are two beds in the bedroom.
living room|n|oturma odası|We watch TV in the living room.
sofa|n|kanepe|The cat is sleeping on the sofa.
desk|n|çalışma masası|There is a lamp on my desk.
toilet|n|tuvalet|Where is the toilet, please?
toy|n|oyuncak|The baby wants her toy.
horse|n|at|He can ride a horse.
cow|n|inek|The cow gives us milk.
sheep|n|koyun|There is one black sheep.
mouse|n|fare|The cat is looking at the mouse.
rabbit|n|tavşan|My daughter has a white rabbit.
lion|n|aslan|The lion is a big animal.
monkey|n|maymun|The monkey is eating a banana.
river|n|nehir|There is a bridge over the river.
beach|n|plaj, sahil|We play football on the beach.
sunny|adj|güneşli|It is sunny today.
windy|adj|rüzgârlı|It is very windy near the sea.
university|n|üniversite|My sister goes to university.
police station|n|karakol|Where is the police station?
post office|n|postane|The post office opens at nine.
boat|n|tekne|We went to the island by boat.
pen|n|tükenmez kalem|Can I use your pen?
pencil|n|kurşun kalem|Write your name with a pencil.
paper|n|kâğıt|I need some paper.
page|n|sayfa|Open your books at page ten.
word|n|sözcük, kelime|What does this word mean?
computer|n|bilgisayar|I work on a computer.
classroom|n|sınıf (oda)|Our classroom is upstairs.
driver|n|şoför, sürücü|My uncle is a bus driver.
waiter|n|garson|The waiter is bringing our food.
farmer|n|çiftçi|The farmer gets up at five.
tennis|n|tenis|We play tennis on Sunday.
song|n|şarkı|I love this song!
newspaper|n|gazete|My father reads the newspaper.
colour|n|renk|What colour is your car?
favourite|adj|en sevdiğim, favori|Blue is my favourite colour.
strong|adj|güçlü|He is very strong.
thin|adj|ince, zayıf|The book is very thin.
fat|adj|şişman|Our cat is a little fat.
high|adj|yüksek|That is a high mountain.
same|adj|aynı|We are in the same class.
funny|adj|komik|Your brother is so funny!
ugly|adj|çirkin|That is an ugly building.
nice|adj|hoş, güzel|Have a nice day!
very|adv|çok|I am very happy.
also|adv|ayrıca, de/da|She speaks English and also German.
jump|v|zıplamak|The children jump on the bed.
climb|v|tırmanmak|My cat can climb trees.
show|v|göstermek|Show me your photos!
put|v|koymak|Put your bag on the chair.
count|v|saymak|Count from one to ten.
spell|v|harf harf söylemek|How do you spell your name?
ride|v|(ata ya da bisiklete) binmek|I ride my bike to school.
please|adv|lütfen|Two teas, please.
thank you|ph|teşekkür ederim|Thank you for your help.
welcome|ph|hoş geldin|Welcome to our home!
first name|n|ad, ön ad|What is your first name?
surname|n|soyadı|My surname is Kaya.
`,
A2: `
borrow|v|ödünç almak|Can I borrow your pen for a minute?
lend|v|ödünç vermek|Could you lend me some money until Friday?
arrive|v|varmak, ulaşmak|What time does the train arrive?
forget|v|unutmak|Don't forget to lock the door.
choose|v|seçmek|You can choose any colour you like.
carry|v|taşımak|I can't carry this heavy bag.
spend|v|harcamak|We spend a lot of money on food.
invite|v|davet etmek|Let's invite our neighbours to dinner.
explain|v|açıklamak|Can you explain this rule again?
decide|v|karar vermek|I can't decide what to wear.
agree|v|aynı fikirde olmak|I agree with you about the price.
follow|v|takip etmek|Please follow the signs to the exit.
cheap|adj|ucuz|This restaurant is cheap but very good.
crowded|adj|kalabalık|The bus was so crowded that we had to stand.
dangerous|adj|tehlikeli|It is dangerous to swim here.
empty|adj|boş|The fridge is empty, so let's go shopping.
quiet|adj|sessiz|The library is a quiet place to study.
hungry|adj|aç|I'm hungry because I missed lunch.
angry|adj|kızgın|My boss was angry about the mistake.
early|adv|erken|I get up early on weekdays.
kitchen|n|mutfak|She is cooking in the kitchen.
weather|n|hava, hava durumu|The weather is lovely today.
neighbour|n|komşu|Our neighbour has two dogs.
journey|n|yolculuk|The journey took about six hours.
ticket|n|bilet|I bought a ticket for the concert.
remember|v|hatırlamak|I can't remember his phone number.
break|v|kırmak|Be careful, don't break the glass.
teach|v|öğretmek|My aunt can teach you to swim.
win|v|kazanmak|I hope our team will win the match.
lose|v|kaybetmek|Don't lose your keys again.
travel|v|seyahat etmek|They travel to a different country every summer.
wake up|v|uyanmak|I usually wake up at seven o'clock.
look for|v|aramak|Can you help me look for my glasses?
turn off|v|(ışığı) kapatmak, söndürmek|Please turn off the lights before you leave.
grow up|v|büyümek|Children grow up so fast.
try on|v|üstünde denemek|You should try on the shoes before you buy them.
heavy|adj|ağır|This box is too heavy to lift.
dirty|adj|kirli|Take off your dirty shoes.
bored|adj|canı sıkılmış|The children were bored because there was nothing to do.
famous|adj|ünlü|She became a famous singer.
polite|adj|kibar|It is polite to say thank you.
lazy|adj|tembel|He is too lazy to clean his room.
dry|adj|kuru|Bring the clothes in, they are dry now.
strange|adj|tuhaf|I heard a strange noise last night.
helpful|adj|yardımsever|The staff were very helpful and answered all our questions.
bridge|n|köprü|We crossed the river by the bridge.
health|n|sağlık|Smoking is bad for your health.
luggage|n|bagaj|You can leave your luggage at the hotel.
receipt|n|fiş, makbuz|Keep the receipt in case you want to return it.
meal|n|öğün|Breakfast is my favourite meal of the day.
holiday|n|tatil|We went to Spain on holiday.
exercise|n|egzersiz|Doctors say we need more exercise.
corner|n|köşe|The bank is on the corner of this street.
mistake|n|hata|I made a spelling mistake in the first line.
usually|adv|genellikle|I usually go to work by bus.
quickly|adv|hızlıca|She quickly put on her coat and ran out.
together|adv|birlikte|Let's have lunch together tomorrow.
believe|v|inanmak|I can't believe this story.
build|v|inşa etmek|They want to build a new hospital.
change|v|değiştirmek|I need to change my shirt.
clean up|v|ortalığı toplamak|Let's clean up before they come home.
cross|v|karşıya geçmek|Look both ways before you cross the road.
draw|v|çizmek|My daughter can draw beautiful horses.
enjoy|v|keyif almak|I enjoy walking by the sea.
fall|v|düşmek|Be careful, don't fall on the ice.
feel|v|hissetmek|I feel much better today.
fix|v|tamir etmek|Can you fix my bike?
hope|v|ummak|I hope you have a great trip.
hurry|v|acele etmek|We must hurry or we will be late.
laugh|v|gülmek|His jokes always make me laugh.
meet|v|buluşmak, tanışmak|Let's meet in front of the cinema.
move|v|taşınmak, hareket etmek|We want to move to a bigger flat.
pay|v|ödemek|Can I pay by card?
promise|v|söz vermek|I promise to call you tonight.
save|v|biriktirmek, kurtarmak|She wants to save money for a car.
sell|v|satmak|They sell fresh fruit at the market.
send|v|göndermek|Please send me the photos.
smile|v|gülümsemek|Please smile at the camera.
try|v|denemek|You should try this cake.
turn on|v|(ışığı) açmak, çalıştırmak|Could you turn on the light?
put on|v|üstüne giymek|Put on your coat, it's cold.
get up|v|yataktan kalkmak|I get up at six every morning.
visit|v|ziyaret etmek|We visit my grandmother every weekend.
wash|v|yıkamak|You should wash your hands first.
worry|v|endişelenmek|Don't worry, everything will be fine.
bright|adj|parlak|The sun is very bright today.
busy|adj|meşgul|I'm too busy to talk right now.
comfortable|adj|rahat|These shoes are very comfortable.
different|adj|farklı|My sister and I are very different.
expensive|adj|pahalı|That watch is too expensive for me.
friendly|adj|arkadaş canlısı|Our new neighbours are very friendly.
important|adj|önemli|Sleep is important for your health.
kind|adj|nazik, iyi kalpli|It was kind of you to help.
noisy|adj|gürültülü|The street is noisy at night.
ready|adj|hazır|Dinner is ready, come and eat.
safe|adj|güvenli|This is a safe place for children.
sick|adj|hasta|He stayed at home because he was sick.
thirsty|adj|susamış|I'm thirsty, can I have some water?
wet|adj|ıslak|My shoes are wet from the rain.
age|n|yaş|She started school at the age of six.
building|n|bina|Our office is in that tall building.
cloud|n|bulut|There isn't a cloud in the sky.
dream|n|rüya, hayal|I had a strange dream last night.
floor|n|kat, zemin|We live on the third floor.
gift|n|hediye|I bought a gift for my mother.
job|n|iş, meslek|He is looking for a new job.
library|n|kütüphane|I study at the library after school.
map|n|harita|Can you show me on the map?
medicine|n|ilaç|Take this medicine after meals.
news|n|haber|Did you hear the news this morning?
noise|n|gürültü|What is that noise outside?
pocket|n|cep|He has a phone in his pocket.
road|n|yol|This road goes to the airport.
season|n|mevsim|Spring is my favourite season.
size|n|beden, boyut|Do you have this in a bigger size?
village|n|köy|My grandparents live in a mountain village.
almost|adv|neredeyse|It's almost midnight, let's go home.
already|adv|zaten, çoktan|I have already finished my homework.
outside|adv|dışarıda|The kids are playing outside.
slowly|adv|yavaşça|Please speak more slowly.
when|adv|ne zaman, -dığında|I was very happy when you called.
while|adv|-ken, sırasında|I listen to music while I cook.
other|adj|öteki, diğer|My other bag is bigger.
ever|adv|hiç (soruda)|Have you ever eaten Turkish food?
once|adv|bir kez|I have been to Canada once.
twice|adv|iki kez|We eat fish twice a week.
think|v|düşünmek, sanmak|I think he is at home.
maybe|adv|belki|Maybe she is at work now.
soon|adv|birazdan, yakında|The bus will come soon.
should|v|-meli, -se iyi olur|You should sleep more.
must|v|-meli, zorunda olmak|You must be at school at eight.
use|v|kullanmak|Can I use your phone?
smoke|v|sigara içmek|You can't smoke in this room.
best|adj|en iyi|This is the best film of the year.
worst|adj|en kötü|It was the worst day of my life.
most|adv|en, en çok|This is the most expensive hotel in the city.
country|n|ülke|Which country are you from?
class|n|sınıf, ders|There are twenty students in my class.
world|n|dünya|She wants to travel around the world.
thing|n|şey|I have many things to do, but one thing is important.
since|prep|-den beri|I have lived here since May.
for|prep|için, boyunca|We waited for two hours.
hour|n|saat (süre)|The film starts in an hour.
month|n|ay (takvim)|I start my new job next month.
really|adv|gerçekten|The food here is really good.
if|adv|eğer, -se|I will call you if I have time.
bring|v|getirmek|Can you bring me a glass of water?
miss|v|kaçırmak, özlemek|Run, or we will miss the bus!
late|adj|geç|I'm sorry, I am late.
enough|adv|yeterince|This room is not big enough.
too|adv|fazla, de|This coffee is too hot.
people|n|insanlar|There are many people in the park.
keep|v|sürdürmek, tutmak|Keep walking, we are almost there.
stop|v|durmak, bırakmak|The bus doesn't stop here.
life|n|hayat, yaşam|Life in a big city is expensive.
without|prep|-sız, olmadan|I can't read without my glasses.
sun|n|güneş|The sun is very hot today.
moon|n|ay (gökyüzünde)|The moon is beautiful tonight.
ball|n|top|The children are playing with a red ball.
actor|n|oyuncu, aktör|My favourite actor is in this film.
and|adv|ve|I have a brother and a sister.
but|adv|ama, fakat|I like tea, but I don't like coffee.
or|adv|ya da, veya|Do you want tea or coffee?
so|adv|bu yüzden, o kadar|I was tired, so I went to bed.
why|adv|neden, niçin|Why are you sad today?
salad|n|salata|I eat a salad with my dinner.
someone|n|biri|There is someone at the door.
something|n|bir şey|I want to tell you something.
anyone|n|kimse, biri|I don't know anyone in this city.
anything|n|hiçbir şey, bir şey|I didn't eat anything today.
nobody|n|hiç kimse|There is nobody at home now.
nothing|n|hiçbir şey|There is nothing in the box.
everyone|n|herkes|Does everyone in your family speak English?
everything|n|her şey|Is everything ready for the party?
careful|adj|dikkatli|Be careful, the road is dangerous.
loud|adj|gürültülü, yüksek sesli|The music is too loud.
hard|adv|çok, sıkı; zor|They work hard every day.
who|adv|kim, -en kişi|I have a friend who lives in Canada.
that|adj|şu, o; -en şey|Who is that man at the door?
where|adv|nerede, -dığı yer|This is the place where I work.
man|n|adam, erkek|That man is my English teacher.
woman|n|kadın|The woman next to me is my mother.
place|n|yer|This is a good place for a picnic.
flower|n|çiçek|She has a flower in her hand.
idea|n|fikir|That is a very good idea.
baby|n|bebek|The baby is sleeping now.
rich|adj|zengin|He is rich, but he isn't happy.
hear|v|duymak|I can't hear you, speak louder.
healthy|adj|sağlıklı|She eats healthy food every day.
accident|n|kaza|He was hurt in a car accident.
difference|n|fark|What is the difference between these two?
future|n|gelecek|Nobody knows what the future will bring.
reason|n|sebep|Give me one good reason to stay.
just|adv|az önce, sadece|I have just finished my homework.
yet|adv|henüz, daha|The bus hasn't come yet.
wall|n|duvar|There is a picture on the wall.
might|v|-ebilir (belki)|It might rain tonight.
may|v|-ebilir (belki)|She may be at home now.
asleep|adj|uykuda|The baby is asleep.
light|n|ışık|There is a light in the window.
would|v|-erdi, -ardı|I would buy a house if I had money.
sky|n|gökyüzü|The sky is very blue today.
dark|adj|karanlık|It is dark outside.
snow|v|kar yağmak|It might snow tomorrow.
catch|v|yakalamak, yetişmek|Run, or we won't catch the bus!
picnic|n|piknik|We had a picnic by the lake.
lovely|adj|çok hoş, sevimli|What a lovely garden!
alone|adv|yalnız|He lives alone in a big house.
free|adj|boş, ücretsiz|I have no free time today.
cut|v|kesmek|Can you cut the bread?
practise|v|pratik yapmak|I practise English every day.
fly|v|uçmak|Birds can fly.
prepare|v|hazırlamak|I need to prepare dinner.
lock|v|kilitlemek|Don't forget to lock the door.
rest|v|dinlenmek|You should rest today.
lift|v|kaldırmak|I can't lift this box.
slow|adj|yavaş|My phone is very slow.
whose|adj|kimin, -i olan|Whose bag is this?
police|n|polis|The police found my car.
writer|n|yazar|She is a famous writer.
broken|adj|kırık, bozuk|This chair is broken.
midnight|n|gece yarısı|We came home at midnight.
until|prep|-e kadar|We waited until midnight.
perfect|adj|mükemmel|The weather is perfect today.
price|n|fiyat|The price is too high.
maths|n|matematik|Maths is my favourite subject.
afraid|adj|korkan|I am afraid of dogs.
earlier|adv|daha erken|You should come earlier tomorrow.
both|adv|her ikisi de|Both of my sisters are nurses.
clever|adj|zeki|She is a clever girl.
plan|n|plan|We have a plan for tomorrow.
cost|v|tutmak, fiyatı olmak|How much does it cost?
sure|adj|emin|Are you sure about that?
straight|adv|düz, doğruca|Go straight and turn left.
exciting|adj|heyecan verici|The game was very exciting.
order|v|sipariş etmek|We want to order a pizza.
list|n|liste|There is a shopping list on the table.
voice|n|ses (insan)|He has a beautiful voice.
concert|n|konser|The concert starts at eight.
singer|n|şarkıcı|She is a famous singer.
worried|adj|endişeli|My mother is worried about me.
boring|adj|sıkıcı|The film was long and boring.
letter|n|mektup, harf|I got a letter from my friend.
poor|adj|fakir|They were poor but happy.
king|n|kral|The king lives in a big house.
on time|ph|zamanında|The train arrived on time.
could|v|-ebilirdi, -ebilir|You could take a taxi.
surprise|v|şaşırtmak|The news will surprise everyone.
hurt|v|incitmek, acımak|My feet hurt after the walk.
clear|adj|açık, net|Your answer was very clear.
terrible|adj|berbat, korkunç|The food was terrible.
trip|n|gezi, yolculuk|We had a great trip to Italy.
match|n|maç|The match starts at eight.
flat|n|daire|They live in a small flat.
fridge|n|buzdolabı|The milk is in the fridge.
star|n|yıldız|I can see a star in the sky.
guide|n|rehber|Our guide was very kind.
let|v|izin vermek|Let me help you.
cry|v|ağlamak|Please don't cry.
few|adj|pek az (sayılan)|Few people know this place.
each|adj|her, her biri|Each child got a book.
million|n|milyon|The house costs a million euros.
look|n|bakış|Have a look at this.
reply|v|cevap vermek|Please reply soon.
uniform|n|üniforma|All nurses wear a uniform.
as well|ph|de, da|I speak German as well.
plane|n|uçak|Our plane is late.
bottle|n|şişe|There is a bottle on the table.
theatre|n|tiyatro|We went to the theatre.
simple|adj|basit|The answer is simple.
hill|n|tepe|There is a castle on the hill.
possible|adj|mümkün|Is it possible to change the date?
wallet|n|cüzdan|I lost my wallet on the bus.
check|v|kontrol etmek|Please check your answers.
popcorn|n|patlamış mısır|We ate popcorn at the cinema.
wonderful|adj|harika|We had a wonderful day.
service|n|hizmet, servis|The service was very slow.
bit|n|parça, biraz|I'm a bit tired today.
knee|n|diz|My knee hurts when I run.
worse|adj|daha kötü|The weather is worse today.
pleased|adj|memnun|I'm pleased to meet you.
cousin|n|kuzen|My cousin lives in Germany.
become|v|olmak|She wants to become a doctor.
card|n|kart|I wrote a birthday card for her.
mountain|n|dağ|There is snow on the mountain.
town|n|kasaba|They live in a small town.
upstairs|adv|üst katta, yukarıya|The bathroom is upstairs.
downstairs|adv|alt katta, aşağıya|He is waiting downstairs.
stairs|n|merdiven|Be careful on the stairs.
lamp|n|lamba|Turn on the lamp, please.
lucky|adj|şanslı|You are very lucky!
part|n|parça, bölüm|This is the best part of the film.
wedding|n|düğün|Their wedding is in June.
elephant|n|fil|An elephant never forgets.
thousand|adj|bin (sayı)|Two thousand people live here.
zero|n|sıfır|It is zero degrees outside.
calendar|n|takvim|I wrote it on the calendar.
during|prep|sırasında, esnasında|Don't talk during the film.
neck|n|boyun|I have a pain in my neck.
stomach|n|karın, mide|My stomach is empty.
heart|n|kalp|My heart was beating fast.
shoulder|n|omuz|He carried the bag on his shoulder.
skin|n|cilt, deri|The sun is bad for your skin.
blood|n|kan|There was blood on his shirt.
toe|n|ayak parmağı|I hurt my toe on the door.
bone|n|kemik|The dog is eating a bone.
brain|n|beyin|Sleep is good for your brain.
lip|n|dudak|She bit her lip.
tongue|n|dil (organ)|The soup burned my tongue.
pepper|n|biber, karabiber|Would you like some pepper on it?
oil|n|sıvı yağ, petrol|Heat the oil in a pan.
grape|n|üzüm (tanesi)|There is only one grape left in the bowl.
lemon|n|limon|I drink tea with lemon.
strawberry|n|çilek|I'd like a strawberry ice cream.
biscuit|n|bisküvi|Have a biscuit with your tea.
honey|n|bal|I put honey in my milk.
jam|n|reçel|My grandmother makes strawberry jam.
sauce|n|sos|This sauce is too spicy.
snack|n|atıştırmalık|Let's have a snack before the film.
dessert|n|tatlı|What would you like for dessert?
wine|n|şarap|They ordered a bottle of wine.
bowl|n|kâse|Put the salad in a big bowl.
pan|n|tava|The eggs are in the pan.
recipe|n|yemek tarifi|Can you give me the recipe?
dish|n|yemek çeşidi, tabak|This dish is famous in Italy.
mushroom|n|mantar|I'd like a mushroom pizza.
sock|n|çorap|I can't find my other sock.
sweater|n|kazak|Put on a sweater, it's cold.
glove|n|eldiven|I lost a glove on the bus.
boot|n|bot, çizme|There is snow in my boot.
scarf|n|atkı, eşarp|She gave me a warm scarf.
suit|n|takım elbise|He wears a suit to work.
tie|n|kravat|Do I have to wear a tie?
belt|n|kemer|These jeans need a belt.
ring|n|yüzük|He gave her a gold ring.
shelf|n|raf|The books are on the top shelf.
mirror|n|ayna|Look in the mirror!
towel|n|havlu|Don't forget your towel.
soap|n|sabun|Wash your hands with soap.
roof|n|çatı|The cat is on the roof.
carpet|n|halı|I spilled coffee on the carpet.
cupboard|n|dolap|The cups are in the cupboard.
oven|n|fırın (mutfaktaki)|The cake is in the oven.
washing machine|n|çamaşır makinesi|The washing machine is very old.
pillow|n|yastık|I can't sleep without my pillow.
candle|n|mum|There was a candle on every table.
ceiling|n|tavan|The room has a high ceiling.
wardrobe|n|gardırop|Your coat is in the wardrobe.
rubbish|n|çöp|Please take out the rubbish.
pig|n|domuz|The farmer has one pig.
snake|n|yılan|There is a snake in the grass!
tiger|n|kaplan|The tiger is a beautiful animal.
bear|n|ayı|We saw a bear in the forest.
wolf|n|kurt|A wolf looks like a big dog.
duck|n|ördek|A duck is swimming in the lake.
spider|n|örümcek|There is a spider in the bath.
insect|n|böcek|What kind of insect is this?
bee|n|arı|A bee is sitting on the flower.
butterfly|n|kelebek|The butterfly has blue wings.
wing|n|kanat|The bird has a broken wing.
tail|n|kuyruk|The dog has a short tail.
lake|n|göl|We swam in the lake.
island|n|ada|They live on a small island.
forest|n|orman|We walked in the forest for hours.
rock|n|kaya, taş|He sat on a big rock.
sand|n|kum|The sand is very hot.
grass|n|çimen, ot|Don't walk on the grass.
leaf|n|yaprak|A yellow leaf fell from the tree.
wind|n|rüzgâr|The wind is strong today.
storm|n|fırtına|There was a storm last night.
fire|n|ateş, yangın|We sat around the fire.
air|n|hava (soluduğumuz)|The air is clean in the mountains.
earth|n|dünya, toprak|The earth goes round the sun.
desert|n|çöl|It is cold in the desert at night.
ocean|n|okyanus|They crossed the ocean in a small boat.
field|n|tarla, alan|The cows are in the field.
coast|n|kıyı, sahil şeridi|We drove along the coast.
ice|n|buz|I'd like some ice in my drink.
fog|n|sis|I can't see the road in this fog.
temperature|n|sıcaklık, hava sıcaklığı|What is the temperature today?
nature|n|doğa|I love being in nature.
planet|n|gezegen|Which planet is the biggest?
cloudy|adj|bulutlu|It will be cloudy tomorrow.
swimming pool|n|yüzme havuzu|The hotel has a swimming pool.
traffic lights|n|trafik ışıkları|Turn left at the traffic lights.
car park|n|otopark|The car park is behind the bank.
factory|n|fabrika|He works in a car factory.
market|n|pazar, çarşı|We buy fruit at the market.
bakery|n|fırın (dükkân)|The bakery sells fresh bread.
pharmacy|n|eczane|Is there a pharmacy near here?
church|n|kilise|The church is two hundred years old.
mosque|n|cami|The Blue Mosque is in Istanbul.
stadium|n|stadyum|The stadium was full.
bookshop|n|kitapçı|I bought it at the bookshop.
farm|n|çiftlik|My grandparents live on a farm.
zoo|n|hayvanat bahçesi|We saw a lion at the zoo.
castle|n|kale, şato|The castle is on a hill.
square|n|meydan, kare|There is a café in the square.
centre|n|merkez|I live in the city centre.
capital|n|başkent|Ankara is the capital of Turkey.
entrance|n|giriş|Wait for me at the entrance.
exit|n|çıkış|Where is the exit?
ship|n|gemi|The ship leaves at noon.
motorbike|n|motosiklet|He came by motorbike.
wheel|n|tekerlek, direksiyon|My bike needs a new wheel.
petrol|n|benzin|We need petrol.
board|n|tahta, pano|Look at the board, please.
dictionary|n|sözlük|Look it up in a dictionary.
scissors|n|makas|Can I borrow your scissors?
notebook|n|defter|I write new words in my notebook.
science|n|bilim, fen|Science is my favourite subject.
history|n|tarih (bilim)|I love reading about history.
geography|n|coğrafya|We have geography on Monday.
art|n|sanat|She studies art in Paris.
test|n|test, sınav|We have a test tomorrow.
sentence|n|cümle|Write one sentence about your family.
engineer|n|mühendis|My son wants to be an engineer.
lawyer|n|avukat|You should talk to a lawyer.
soldier|n|asker|His father was a soldier.
artist|n|sanatçı, ressam|The artist painted this in 1920.
musician|n|müzisyen|He is a street musician.
pilot|n|pilot|The pilot said hello to us.
dentist|n|diş hekimi|I'm afraid of the dentist.
chef|n|şef aşçı|The chef made us a special dish.
hairdresser|n|kuaför|I go to the hairdresser once a month.
manager|n|müdür, yönetici|Can I speak to the manager?
cleaner|n|temizlikçi|The cleaner comes on Friday.
model|n|model, manken|This phone is an old model.
adult|n|yetişkin|A ticket for one adult, please.
guest|n|misafir, konuk|We have a guest tonight.
visitor|n|ziyaretçi|Every visitor gets a map.
teenager|n|ergen, genç|I had long hair as a teenager.
couple|n|çift|A young couple lives next door.
partner|n|eş, ortak|Work with a partner.
boyfriend|n|erkek arkadaş, sevgili|Her boyfriend is from Spain.
girlfriend|n|kız arkadaş, sevgili|He bought flowers for his girlfriend.
twin|n|ikiz|I have a twin sister.
weak|adj|zayıf, güçsüz|He felt weak after the illness.
pretty|adj|güzel, hoş|What a pretty garden!
shy|adj|utangaç|She is shy with new people.
cute|adj|sevimli, tatlı|Your dog is so cute!
soft|adj|yumuşak|This pillow is very soft.
deep|adj|derin|The lake is very deep.
wide|adj|geniş|The river is wide here.
low|adj|alçak, düşük|The table is too low.
full|adj|dolu, tok|The bus is full.
fresh|adj|taze|I bought some fresh fish.
sweet|adj|tatlı (tadı)|This tea is too sweet.
sour|adj|ekşi|The lemon is sour.
spicy|adj|acılı, baharatlı|I love spicy food.
salty|adj|tuzlu|The soup is a little salty.
delicious|adj|lezzetli|This cake is delicious!
cool|adj|serin, havalı|It is cool in the evening.
dead|adj|ölü|The plant is dead.
special|adj|özel|Today is a special day.
normal|adj|normal, olağan|It is normal to feel tired.
popular|adj|sevilen, popüler|Football is a popular sport.
modern|adj|modern, çağdaş|They live in a modern house.
huge|adj|kocaman|They have a huge garden.
real|adj|gerçek|Is this a real diamond?
surprised|adj|şaşkın, şaşırmış|I was surprised to see him.
excited|adj|heyecanlı|The children are excited about the trip.
ill|adj|hasta|She is ill today.
single|adj|tek, bekâr|I'd like a single room.
amazing|adj|inanılmaz, harika|The view is amazing!
awful|adj|berbat|The weather was awful.
round|adj|yuvarlak|We sat at a round table.
another|adj|başka bir, bir tane daha|Can I have another coffee?
between|prep|arasında (iki şeyin)|The bank is between the café and the school.
through|prep|içinden, arasından|We walked through the park.
above|prep|üstünde, yukarısında|There is a mirror above the sofa.
inside|adv|içeride, içeriye|It's raining, let's go inside.
everywhere|adv|her yerde|I looked everywhere for my keys.
somewhere|adv|bir yerde|I put it somewhere safe.
finally|adv|sonunda|The bus finally came.
even|adv|bile, hatta|He works even on Sunday.
quite|adv|oldukça|The film was quite good.
add|v|eklemek|Add some salt to the soup.
hold|v|tutmak|Can you hold my bag?
push|v|itmek|Push the door, don't pull it.
pull|v|çekmek|Don't pull my hair!
throw|v|atmak, fırlatmak|Throw the ball to me!
kick|v|tekme atmak|Don't kick the door.
hit|v|vurmak, çarpmak|Don't hit your brother!
shout|v|bağırmak|You don't have to shout.
kiss|v|öpmek|Kiss your grandmother goodbye.
hug|v|sarılmak|I want to hug you!
touch|v|dokunmak|Please don't touch the paintings.
taste|v|tadına bakmak|Taste this soup!
guess|v|tahmin etmek|Guess who I saw today!
mean|v|anlamına gelmek, kastetmek|What do you mean?
fight|v|kavga etmek, savaşmak|My brothers fight all the time.
die|v|ölmek|Plants die without water.
marry|v|evlenmek|Will you marry me?
get dressed|ph|giyinmek|I get dressed after breakfast.
brush|v|fırçalamak|Brush your teeth before bed.
fill|v|doldurmak|Can you fill this bottle?
feed|v|beslemek|I feed the cat twice a day.
grow|v|büyümek, yetiştirmek|We grow tomatoes in the garden.
pick|v|seçmek, toplamak|Pick a number from one to ten.
collect|v|toplamak, biriktirmek|I collect old coins.
join|v|katılmak|Would you like to join us?
return|v|geri dönmek, geri vermek|I have to return this book.
pass|v|geçmek, uzatmak|Can you pass the salt?
type|v|klavyede yazmak|Type your name here.
click|v|tıklamak|Click on the picture.
download|v|indirmek (dosya)|You can download the app for free.
delete|v|silmek|Don't delete that photo!
relax|v|rahatlamak, dinlenmek|I want to relax this weekend.
rent|v|kiralamak|We want to rent a car.
drop|v|düşürmek|Don't drop the glass!
pack|v|bavul hazırlamak, paketlemek|I need to pack for the trip.
bite|v|ısırmak|Does your dog bite?
translate|v|çevirmek (dil)|Can you translate this for me?
repeat|v|tekrarlamak|Can you repeat that, please?
copy|v|kopyalamak|Copy the words into your notebook.
plant|n|bitki|This plant needs water.
headache|n|baş ağrısı|I have a headache.
toothache|n|diş ağrısı|He went home with a toothache.
fever|n|ateş (hastalık)|The baby has a fever.
cough|n|öksürük|I've had a cough for a week.
pain|n|ağrı, acı|I have a pain in my leg.
pill|n|hap|Take one pill every morning.
ambulance|n|ambulans|Call an ambulance!
flu|n|grip|Half of the class has the flu.
laptop|n|dizüstü bilgisayar|I left my laptop on the train.
screen|n|ekran|The screen is broken.
keyboard|n|klavye|I need a new keyboard.
internet|n|internet|The internet is very slow today.
website|n|internet sitesi|Look at our website.
email|n|e-posta|I sent you an email.
password|n|şifre, parola|I forgot my password.
camera|n|fotoğraf makinesi, kamera|This camera takes great photos.
video game|n|video oyunu|He got a new video game.
printer|n|yazıcı|The printer has no paper.
battery|n|pil, batarya|My battery is low.
file|n|dosya|I can't open the file.
button|n|düğme|Press the red button.
player|n|oyuncu (spor)|She is the best player in the team.
team|n|takım, ekip|Which team won?
coach|n|antrenör|The coach was angry with us.
volleyball|n|voleybol|We play volleyball on the beach.
gym|n|spor salonu|I go to the gym after work.
winner|n|kazanan|The winner gets a free holiday.
coin|n|madenî para|I found an old coin.
cash|n|nakit|Can I pay in cash?
credit card|n|kredi kartı|Can I pay by credit card?
bank account|n|banka hesabı|I opened a bank account.
band|n|müzik grubu, bant|My brother plays in a band.
festival|n|festival, şenlik|The film festival starts today.
hobby|n|hobi|My hobby is painting.
camping|n|kamp yapma|We went camping in the mountains.
cartoon|n|çizgi film, karikatür|The kids are watching a cartoon.
comedy|n|komedi|Let's watch a comedy.
painting|n|tablo, resim|There is a painting on the wall.
programme|n|program|It's my favourite TV programme.
magazine|n|dergi|I read it in a magazine.
joke|n|şaka, fıkra|He told us a funny joke.
way|n|yol, yöntem|Is this the right way?
side|n|yan, taraf|Our house is on the other side of the street.
end|n|son, uç|I cried at the end of the film.
beginning|n|başlangıç|The beginning of the book is slow.
middle|n|orta|He stood in the middle of the room.
top|n|tepe, üst|We walked to the top of the hill.
line|n|çizgi, satır|Draw a line under the title.
circle|n|daire, çember|The children sat in a circle.
shape|n|şekil, biçim|The cake has the shape of a heart.
piece|n|parça, dilim|Would you like a piece of cake?
pair|n|çift (eşya)|I bought a pair of shoes.
group|n|grup|A group of tourists came in.
example|n|örnek|Can you give me an example?
information|n|bilgi|I need some information about trains.
rule|n|kural|The first rule is: be on time.
war|n|savaş|My grandfather was in the war.
wood|n|odun, ahşap|The table is made of wood.
plastic|n|plastik|These cups are made of plastic.
gold|n|altın|Her ring is made of gold.
silver|n|gümüş|I bought silver earrings.
stone|n|taş|He threw a stone into the lake.
congratulations|ph|tebrikler|Congratulations on your new job!
`,
B1: `
achieve|v|başarmak, elde etmek|You can achieve your goals with practice.
avoid|v|kaçınmak|Try to avoid sugar before bed.
improve|v|geliştirmek, iyileştirmek|I want to improve my English this year.
suggest|v|önermek|Can you suggest a good hotel?
complain|v|şikâyet etmek|The guests complain about the noise every night.
manage|v|yönetmek, üstesinden gelmek|She has to manage a team of ten people.
recognize|v|tanımak|I didn't recognize you with short hair.
prevent|v|önlemek|Washing your hands can prevent illness.
encourage|v|teşvik etmek|Good teachers encourage their students.
reduce|v|azaltmak|We need to reduce our costs.
require|v|gerektirmek|Most jobs require some experience.
consider|v|dikkate almak, düşünmek|Please consider my offer carefully.
refuse|v|reddetmek|They may refuse to pay the bill.
available|adj|müsait, mevcut|Are you available on Monday morning?
reliable|adj|güvenilir|I need a reliable car for work.
confident|adj|özgüvenli|She feels confident before an interview.
curious|adj|meraklı|Children are curious about everything.
exhausted|adj|bitkin, çok yorgun|I was exhausted after the long flight.
necessary|adj|gerekli|It is not necessary to book a table.
suddenly|adv|aniden|Suddenly, all the lights went out.
advice|n|tavsiye, öğüt|Let me give you some advice.
opportunity|n|fırsat|This job is a great opportunity for me.
experience|n|deneyim, tecrübe|Do you have any experience with children?
behaviour|n|davranış|His behaviour at the party was strange.
environment|n|çevre, ortam|Plastic is bad for the environment.
customer|n|müşteri|The customer asked for a refund.
appointment|n|randevu|I have an appointment with the dentist.
purpose|n|amaç|What is the purpose of your visit?
attempt|n|deneme, girişim|He passed the test on his second attempt.
realize|v|farkına varmak|I didn't realize how late it was.
compare|v|karşılaştırmak|Always compare prices before you buy.
share|v|paylaşmak|I share a flat with two friends.
warn|v|uyarmak|I did warn you about the icy road.
solve|v|çözmek|We need to solve this problem quickly.
increase|v|artırmak, artmak|They plan to increase ticket prices next year.
expect|v|beklemek, ummak|I didn't expect to see you here.
earn|v|para kazanmak|Nurses should earn more money.
repair|v|tamir etmek|He can repair old bicycles.
give up|v|vazgeçmek, pes etmek|Don't give up, you are almost there.
find out|v|öğrenmek, ortaya çıkarmak|I need to find out what time the film starts.
get along|v|iyi geçinmek|Do you get along with your sister?
run out of|v|(bir şeyi) bitirmek, -siz kalmak|We often run out of milk by Friday.
put off|v|ertelemek|Don't put off your homework until Sunday.
look after|v|bakmak, ilgilenmek|Could you look after my cat this weekend?
carry on|v|devam etmek|Please carry on with your work.
generous|adj|cömert|It was generous of him to pay for everyone.
embarrassed|adj|utanmış|I was so embarrassed when I forgot her name.
stubborn|adj|inatçı|He is too stubborn to admit he was wrong.
honest|adj|dürüst|To be honest, I didn't like the film.
similar|adj|benzer|Your bag is similar to mine.
proud|adj|gururlu|Her parents are proud of her success.
responsible|adj|sorumlu|Who is responsible for this project?
convenient|adj|elverişli, uygun|Online shopping is convenient for busy people.
disappointed|adj|hayal kırıklığına uğramış|We were disappointed with the poor service.
knowledge|n|bilgi|His knowledge of history is amazing.
habit|n|alışkanlık|Biting your nails is a bad habit.
relationship|n|ilişki|She has a good relationship with her boss.
choice|n|seçim|You have no choice, you must go.
damage|n|hasar|The storm caused serious damage to the roof.
traffic|n|trafik|We were late because of the heavy traffic.
delay|n|gecikme|There is a two-hour delay because of the snow.
skill|n|beceri|Cooking is a useful skill for everyone.
salary|n|maaş|He gets his salary at the end of the month.
goal|n|hedef, amaç|My goal is to speak English fluently.
probably|adv|muhtemelen|It will probably rain, so take an umbrella.
recently|adv|son zamanlarda|Have you seen any good films recently?
instead|adv|onun yerine|There was no tea, so I had coffee instead.
fortunately|adv|neyse ki|Fortunately, nobody was hurt in the accident.
exactly|adv|tam olarak|That is exactly what I wanted to say.
admit|v|itiraf etmek|He had to admit that he was wrong.
afford|v|parası yetmek|We can't afford a new car this year.
allow|v|izin vermek|They don't allow dogs in this park.
argue|v|tartışmak|My brothers argue about everything.
arrange|v|ayarlamak, düzenlemek|Can you arrange a meeting for Monday?
attend|v|katılmak|I have to attend a meeting tomorrow.
belong|v|ait olmak|Does this umbrella belong to you?
blame|v|suçlamak|Don't blame me for your mistakes.
cause|v|neden olmak|Smoking can cause serious illness.
celebrate|v|kutlamak|How do you celebrate your birthday?
communicate|v|iletişim kurmak|We communicate mostly by email.
concentrate|v|odaklanmak|I can't concentrate with this noise.
connect|v|bağlamak|This bridge will connect the two cities.
create|v|yaratmak, oluşturmak|They want to create more jobs.
depend|v|bağlı olmak|Prices depend on the season.
describe|v|tarif etmek|Can you describe the man you saw?
develop|v|geliştirmek|You can develop this skill with practice.
disagree|v|aynı fikirde olmamak|I disagree with you on this point.
discover|v|keşfetmek|You can discover new places on foot.
divide|v|bölmek|Let's divide the cake into six pieces.
escape|v|kaçmak|The bird tried to escape from its cage.
exist|v|var olmak|Do you think ghosts really exist?
hide|v|saklamak, gizlemek|Where did you hide the presents?
imagine|v|hayal etmek|I can't imagine life without music.
include|v|içermek|Does the price include breakfast?
influence|v|etkilemek|Friends can influence our decisions.
mention|v|bahsetmek|Did she mention my name?
notice|v|fark etmek|Did you notice his new haircut?
organize|v|organize etmek|We need to organize a party for Ali.
prefer|v|tercih etmek|I prefer tea to coffee.
protect|v|korumak|Sunglasses protect your eyes from the sun.
provide|v|sağlamak|The hotel will provide clean towels.
receive|v|almak, teslim almak|You will receive an email tomorrow.
regret|v|pişman olmak|You will regret this decision.
remind|v|hatırlatmak|Please remind me to call the doctor.
replace|v|(yenisiyle) değiştirmek|We need to replace the old batteries.
respect|v|saygı duymak|I respect people who tell the truth.
search|v|aramak, araştırmak|They will search the whole building.
succeed|v|başarılı olmak|You will succeed if you work hard.
support|v|desteklemek|My family will always support me.
trust|v|güvenmek|You can trust him with your secret.
break down|v|bozulmak|Old cars often break down in winter.
call off|v|iptal etmek|They had to call off the match.
figure out|v|çözmek, anlamak|I can't figure out this puzzle.
set up|v|kurmak|She wants to set up her own business.
show up|v|ortaya çıkmak, gelmek|He didn't show up for the meeting.
take care of|v|ilgilenmek, bakmak|Who will take care of the cat?
annoying|adj|sinir bozucu|That noise is really annoying.
brave|adj|cesur|It was brave of you to speak.
calm|adj|sakin|Try to stay calm during the exam.
common|adj|yaygın|This is a common mistake.
complete|adj|tam, eksiksiz|I need a complete list of names.
fair|adj|adil|That is not a fair decision.
familiar|adj|tanıdık|Your face looks familiar to me.
flexible|adj|esnek|My working hours are flexible.
grateful|adj|minnettar|I'm grateful for all your help.
independent|adj|bağımsız|My daughter is very independent.
jealous|adj|kıskanç|He was jealous of his brother's success.
nervous|adj|gergin|I'm always nervous before an exam.
patient|adj|sabırlı|You have to be patient with children.
rude|adj|kaba|It is rude to point at people.
serious|adj|ciddi|This is a serious problem.
suitable|adj|uygun|This film is not suitable for children.
useful|adj|faydalı|Thank you, that was useful advice.
valuable|adj|değerli|This painting is very valuable.
audience|n|seyirci, izleyici|The audience clapped for ten minutes.
benefit|n|fayda, yarar|What is the main benefit of this plan?
challenge|n|zorluk, meydan okuma|Learning a language is a real challenge.
crime|n|suç|The police solved the crime in a week.
culture|n|kültür|I want to learn about Japanese culture.
decision|n|karar|It was the best decision of my life.
education|n|eğitim|Good education is important for everyone.
effort|n|çaba|You need to make more effort.
government|n|hükümet|The government changed the law last year.
memory|n|hafıza, anı|My grandfather has a very good memory.
opinion|n|görüş, fikir|In my opinion, this book is better.
population|n|nüfus|The population of the town is growing.
result|n|sonuç|I'm waiting for my exam result.
society|n|toplum|Every society has its own rules.
solution|n|çözüm|We need to find a quick solution.
tradition|n|gelenek|This dance is an old local tradition.
actually|adv|aslında|He looks angry, but actually he is shy.
especially|adv|özellikle|I love fruit, especially cherries.
immediately|adv|hemen, derhâl|Call me immediately if something happens.
rarely|adv|nadiren|We rarely eat out during the week.
steal|v|çalmak|Someone tried to steal my bag.
knock|v|kapıyı çalmak|Please knock before you come in.
lottery|n|piyango|He bought a lottery ticket.
used to|v|eskiden -erdi, -ardı|I used to live in a small town.
although|adv|-e rağmen, -se de|Although it was cold, we went out.
however|adv|ancak, yine de|It was late. However, we didn't stop.
despite|prep|-e rağmen|We went out despite the rain.
in spite of|prep|-e rağmen|They came in spite of the snow.
such|adj|öyle, böylesine|It was such a nice day.
everybody|n|herkes|Everybody was at the party.
wish|v|dilemek, keşke demek|I wish I had a dog.
rather|adv|tercihen, oldukça|I would rather stay at home.
so that|ph|-sin diye|Speak slowly so that I can understand.
in order to|ph|-mek için|He works hard in order to save money.
restart|v|yeniden başlatmak|Restart your computer and try again.
unless|adv|-medikçe, -mezse|I won't go unless you come.
as long as|ph|-diği sürece|You can stay as long as you are quiet.
in case|ph|ne olur ne olmaz diye|Take a coat in case it gets cold.
even if|ph|-se bile|I will go even if it rains.
pity|n|yazık, üzücü şey|It is a pity that you can't come.
report|n|rapor|I need to finish this report today.
owner|n|sahip|The owner of the shop is very kind.
rise|v|artmak, yükselmek|Prices rise every year.
offer|v|sunmak, teklif etmek|They offer free coffee here.
apologise|v|özür dilemek|You should apologise to her.
advise|v|öğüt vermek, önermek|I advise you to see a doctor.
either|adv|ya (… ya da)|You can have either tea or coffee.
neither|adv|(ikisinden) hiçbiri|Neither answer is right.
sooner|adv|daha erken|You should come sooner next time.
fall asleep|v|uyuyakalmak|I always fall asleep on the bus.
supposed to|ph|-mesi gereken|You are supposed to be at school.
about to|ph|-mek üzere|The film is about to start.
recommend|v|tavsiye etmek|Can you recommend a good hotel?
wonder|v|merak etmek|I wonder where he is.
whether|adv|-ip -mediğini|I don't know whether he is at home.
instead of|prep|yerine|Drink water instead of juice.
on the other hand|ph|öte yandan|It is small. On the other hand, it is cheap.
seem|v|gibi görünmek|You seem very happy today.
sound|v|kulağa … gelmek|You sound tired today.
act|v|davranmak|Please don't act like a child.
smell|v|kokmak|The flowers smell very good.
truth|n|gerçek, doğru|Please tell me the truth.
likely|adj|olası, muhtemel|It is likely to snow tonight.
unlikely|adj|pek olası olmayan|She is unlikely to come.
needn't|v|-mesine gerek yok|You needn't wait for me.
fail|v|başarısız olmak|I don't want to fail the exam.
fact|n|gerçek, olgu|This is a well-known fact.
matter|v|önemli olmak|It doesn't matter to me.
mind|v|sakıncası olmak|Do you mind if I sit here?
lie|v|yalan söylemek|Don't lie to me.
whatever|adv|her ne, ne -se|You can eat whatever you want.
whoever|adv|her kim|Whoever wants to come can come.
wherever|adv|her nereye|Sit wherever you like.
whenever|adv|her ne zaman|Call me whenever you want.
due to|prep|nedeniyle|The game was stopped due to rain.
as a result|ph|sonuç olarak|He was ill. As a result, he stayed home.
cancel|v|iptal etmek|We had to cancel the picnic.
well-known|adj|tanınmış|He is a well-known actor.
home-made|adj|ev yapımı|I love home-made bread.
good-looking|adj|yakışıklı, güzel|Her brother is very good-looking.
accept|v|kabul etmek|I accept your offer.
weight|n|kilo, ağırlık|He wants to lose weight.
gain|v|kazanmak, almak|I don't want to gain weight.
race|n|yarış|Who won the race?
none|n|hiçbiri|None of them came.
luckily|adv|neyse ki|Luckily, nobody was hurt.
unfortunately|adv|ne yazık ki|Unfortunately, we lost the match.
suppose|v|varsaymak, sanmak|I suppose you are right.
what if|ph|ya … -se|What if it rains?
congratulate|v|tebrik etmek|I want to congratulate you on your new job.
burn|v|yakmak, yanmak|Don't burn the soup.
favour|n|iyilik|Could you do me a favour?
not at all|ph|hiç de değil, rica ederim|“Do you mind if I sit here?” “Not at all.”
minister|n|bakan|The minister will speak tonight.
announce|v|duyurmak|They will announce the results today.
president|n|cumhurbaşkanı, başkan|The president lives here.
fault|n|suç, kabahat|It wasn't your fault.
mess|n|dağınıklık|Who made this mess?
land|v|inmek (uçak)|The plane will land soon.
stranger|n|yabancı, tanınmayan kişi|A stranger came to our door.
admire|v|hayran olmak|I admire her courage.
though|adv|-se de, ama|It was cold, though sunny.
noon|n|öğle vakti|Let's meet at noon.
worth|adj|-meye değer|This museum is worth visiting.
point|n|anlam, amaç|What is the point of this?
feel like|v|canı istemek|I feel like eating pizza.
pretend|v|-miş gibi yapmak|Don't pretend to be asleep.
appear|v|görünmek|You appear to be tired.
sail|v|yelkenliyle gitmek|They want to sail around the world.
nail|n|çivi, tırnak|There is a nail in the wall.
boil|v|kaynatmak, haşlamak|Boil the eggs for ten minutes.
private|adj|özel|This is a private road.
quality|n|kalite|The quality is very good.
slim|adj|ince, zarif|She is tall and slim.
thief|n|hırsız|The thief ran away.
waste|v|boşa harcamak|Don't waste water.
silence|n|sessizlik|There was a long silence after his answer.
guard|n|bekçi, güvenlik görevlisi|The guard closed the gate at six.
throw away|v|çöpe atmak|Don't throw away that box.
impossible|adj|imkânsız|It is impossible to sleep here.
several|adj|birkaç, birkaç tane|I have seen that film several times.
moment|n|an|Wait a moment, please.
subject|n|konu, okul dersi|Let's change the subject.
tower|n|kule|You can see the tower from here.
curtain|n|perde|Close the curtain, the sun is in my eyes.
local|adj|yerel, yöresel|We bought fruit at the local market.
prison|n|hapishane|He spent two years in prison.
adventure|n|macera|Our trip was a real adventure.
excuse|n|bahane, mazeret|That is not a good excuse.
gate|n|bahçe kapısı, büyük kapı|Please shut the gate behind you.
invitation|n|davetiye, davet|Thank you for the invitation.
century|n|yüzyıl|The bridge was built in the last century.
record|n|rekor, kayıt|She broke the world record.
chest|n|göğüs|He has a pain in his chest.
bandage|n|sargı bezi|The nurse put a bandage on my arm.
operation|n|ameliyat, işlem|He had an operation on his knee.
injury|n|yaralanma, sakatlık|She can't play because of an injury.
virus|n|virüs|The virus spread quickly.
nephew|n|erkek yeğen|My nephew is five years old.
niece|n|kız yeğen|My niece starts school this year.
crowd|n|kalabalık (insan)|He disappeared into the crowd.
member|n|üye|Are you a member of the club?
enemy|n|düşman|The cat thinks the dog is its enemy.
hero|n|kahraman|The firefighter was a real hero.
journalist|n|gazeteci|A journalist asked her a question.
scientist|n|bilim insanı|The scientist won a prize.
firefighter|n|itfaiyeci|A firefighter saved the cat.
photographer|n|fotoğrafçı|She works as a photographer.
author|n|yazar|Who is the author of this book?
secretary|n|sekreter|Leave a message with my secretary.
builder|n|inşaat işçisi|The builder repaired our roof.
narrow|adj|dar|The street is too narrow for a bus.
sharp|adj|keskin|Be careful, the knife is sharp.
smooth|adj|pürüzsüz|The stone was smooth and cold.
bitter|adj|acı (tadı)|Coffee without sugar is too bitter for me.
alive|adj|canlı, hayatta|Is your grandmother still alive?
useless|adj|işe yaramaz|This map is useless.
usual|adj|her zamanki, olağan|I'll have my usual coffee.
ancient|adj|çok eski, antik|We visited an ancient city.
tiny|adj|minicik|They live in a tiny flat.
cruel|adj|acımasız|Don't be cruel to animals.
pregnant|adj|hamile|My sister is pregnant.
foreign|adj|yabancı (dil ya da ülke)|Do you speak any foreign languages?
main|adj|ana, başlıca|What is the main idea of the text?
whole|adj|bütün, tüm|I ate the whole pizza.
extra|adj|fazladan, ek|Do you have an extra pen?
thick|adj|kalın|She was reading a thick book.
loose|adj|bol, gevşek|These trousers are too loose.
tight|adj|dar, sıkı|My shoes are too tight.
blind|adj|kör, görme engelli|The dog helps a blind man.
deaf|adj|sağır, işitme engelli|He is deaf in one ear.
whisper|v|fısıldamak|You don't need to whisper.
mix|v|karıştırmak|Mix the eggs and the sugar.
pour|v|dökmek, (içecek) koymak|Pour the milk into a glass.
bake|v|fırında pişirmek|I bake bread on Sundays.
fry|v|kızartmak|Fry the onions for five minutes.
discuss|v|tartışmak, görüşmek|We need to discuss the plan.
own|v|sahip olmak|They own two houses.
measure|v|ölçmek|Measure the table before you buy it.
weigh|v|tartmak, ağırlığında olmak|How much do you weigh?
hang|v|asmak, asılı durmak|Hang your coat behind the door.
organise|v|düzenlemek|We want to organise a party.
pronounce|v|telaffuz etmek|How do you pronounce this word?
shake|v|sallamak, titremek|Shake the bottle before you open it.
blow|v|esmek, üflemek|Blow on your soup, it's hot.
dig|v|kazmak|The dog likes to dig in the garden.
fold|v|katlamak|Fold the paper in half.
wrap|v|sarmak, paketlemek|Can you wrap it as a gift?
lead|v|yol göstermek, yönetmek|She will lead the team.
stretch|v|esnemek, germek|Always stretch before you run.
swallow|v|yutmak|It hurts when I swallow.
breathe|v|nefes almak|I can't breathe in here!
kill|v|öldürmek|Smoking can kill you.
vote|v|oy vermek|You can vote at eighteen.
print|v|yazdırmak, basmak|Can you print this page?
upload|v|yüklemek (dosya)|I'll upload the photos tonight.
software|n|yazılım|You need new software for that.
headphones|n|kulaklık|I can't hear you with my headphones on.
champion|n|şampiyon|She is the world champion.
competition|n|yarışma, rekabet|He won a singing competition.
sale|n|indirim, satış|I bought these shoes in the sale.
discount|n|indirim|Students get a ten per cent discount.
wage|n|ücret, maaş|The wage is low, but I like the job.
tax|n|vergi|We pay tax on everything.
exhibition|n|sergi|There is a new exhibition at the museum.
advertisement|n|reklam, ilan|I saw your advertisement online.
channel|n|kanal|What channel is the match on?
puzzle|n|bulmaca, yapboz|I can't finish this puzzle.
law|n|yasa, hukuk|It is against the law.
peace|n|barış, huzur|We all want peace.
religion|n|din|We don't talk about religion at work.
election|n|seçim (oy verilen)|Who won the election?
freedom|n|özgürlük|They fought for their freedom.
pollution|n|kirlilik|Air pollution is a big problem here.
climate|n|iklim|The climate is changing.
energy|n|enerji|I have no energy today.
electricity|n|elektrik|The electricity went off last night.
metal|n|metal|The door is made of metal.
cotton|n|pamuk|This shirt is one hundred per cent cotton.
leather|n|deri (malzeme)|He bought a leather jacket.
brick|n|tuğla|They live in a small brick house.
rope|n|halat, ip|Tie the boat with a rope.
valley|n|vadi|A river runs through the valley.
wave|n|dalga|A big wave hit the boat.
pavement|n|kaldırım|Don't park on the pavement.
motorway|n|otoyol|There is a lot of traffic on the motorway.
engine|n|motor|The engine makes a strange noise.
pupil|n|öğrenci (okulda)|Every pupil has a locker.
grammar|n|dil bilgisi|English grammar is not so hard.
against|prep|karşı, -e karşı|Everyone was against the idea.
towards|prep|-e doğru|She walked towards the door.
among|prep|arasında (çok şeyin)|I found the letter among my books.
within|prep|içinde (süre)|We will answer within two days.
certainly|adv|kesinlikle, elbette|She will certainly come.
perhaps|adv|belki|Perhaps he is at home.
easily|adv|kolayca|You can easily find it.
`,
B2: `
acknowledge|v|kabul etmek, onaylamak|He refused to acknowledge his mistake.
assume|v|varsaymak|I assume you have already eaten.
emphasize|v|vurgulamak|I must emphasize how important this is.
acquire|v|edinmek, kazanmak|Children acquire language very quickly.
maintain|v|sürdürmek, korumak|It is hard to maintain a healthy diet.
persuade|v|ikna etmek|She tried to persuade him to stay.
hesitate|v|tereddüt etmek|Don't hesitate to call me if you need help.
postpone|v|ertelemek|We had to postpone the meeting until May.
reveal|v|açığa çıkarmak|The report will reveal the real cause.
overcome|v|üstesinden gelmek, aşmak|She worked hard to overcome her fear.
struggle|v|zorlanmak, mücadele etmek|Many students struggle with grammar.
anticipate|v|öngörmek, beklemek|We don't anticipate any problems.
contribute|v|katkıda bulunmak|Everyone should contribute to the discussion.
distinguish|v|ayırt etmek|It is hard to distinguish the twins.
abandon|v|terk etmek|They had to abandon the sinking ship.
accurate|adj|doğru, kesin|The weather forecast was not accurate.
efficient|adj|verimli|The new system is faster and more efficient.
reluctant|adj|isteksiz|He was reluctant to talk about his past.
significant|adj|önemli, kayda değer|There was a significant rise in sales.
obvious|adj|açık, belli|It was obvious that she was lying.
vulnerable|adj|savunmasız|Old computers are vulnerable to attacks.
adequate|adj|yeterli|The room has adequate space for two people.
eventually|adv|sonunda, nihayetinde|We got lost but eventually found the hotel.
nevertheless|adv|yine de, buna rağmen|It was raining; nevertheless, we went out.
approximately|adv|yaklaşık olarak|The flight takes approximately three hours.
consequence|n|sonuç, netice|Losing the client was a consequence of poor service.
evidence|n|kanıt|The police found no evidence at the scene.
deadline|n|son teslim tarihi|The deadline for the project is Friday.
approach|n|yaklaşım|We need a new approach to this problem.
shortage|n|kıtlık, eksiklik|There is a shortage of nurses in the city.
justify|v|haklı çıkarmak|How can you justify spending so much on a car?
neglect|v|ihmal etmek|Don't neglect your health because of work.
investigate|v|soruşturmak, araştırmak|Police will investigate the cause of the fire.
imply|v|ima etmek|Did you mean to imply that I was lying?
restrict|v|kısıtlamak|The new law will restrict smoking in public places.
enhance|v|geliştirmek, zenginleştirmek|Fresh herbs enhance the flavour of the dish.
pursue|v|peşinden gitmek|She left her job to pursue a career in music.
compensate|v|telafi etmek|Nothing can compensate for the loss of a friend.
deny|v|inkâr etmek|He continues to deny that he stole the money.
convince|v|ikna etmek|I tried to convince her to stay.
come up with|v|bulmak, akıl etmek|We need to come up with a better idea.
turn down|v|reddetmek, geri çevirmek|It was hard to turn down such a good job offer.
look into|v|incelemek, araştırmak|We will look into your complaint immediately.
deal with|v|başa çıkmak, ilgilenmek|I have a lot of problems to deal with today.
put up with|v|katlanmak|I can't put up with this noise any longer.
ambitious|adj|hırslı|She is ambitious and wants to run the company one day.
controversial|adj|tartışmalı|Building a road through the forest is a controversial plan.
genuine|adj|gerçek, içten|Her smile was warm and genuine.
sophisticated|adj|gelişmiş, sofistike|The factory uses sophisticated technology.
widespread|adj|yaygın|There is widespread support for the new law.
beneficial|adj|yararlı|Regular exercise is beneficial to your heart.
crucial|adj|hayati, çok önemli|Good communication is crucial in a team.
rural|adj|kırsal|Life in rural areas is quieter than in cities.
temporary|adj|geçici|This is only a temporary solution until next month.
awareness|n|farkındalık|The campaign raised awareness of climate change.
burden|n|yük|He didn't want to be a burden on his family.
commitment|n|bağlılık, taahhüt|Learning a language requires time and commitment.
obstacle|n|engel|Lack of money is the main obstacle to our plan.
perspective|n|bakış açısı|Try to see the problem from a different perspective.
priority|n|öncelik|Safety is our top priority.
revenue|n|gelir|The company's annual revenue grew by ten percent.
barely|adv|zar zor|I could barely hear him because of the music.
gradually|adv|yavaş yavaş, giderek|The weather is gradually getting warmer.
deliberately|adv|kasten|He deliberately broke the window because he was angry.
furthermore|adv|ayrıca, üstelik|The flat is cheap; furthermore, it is close to work.
adapt|v|uyum sağlamak|It takes time to adapt to a new country.
adjust|v|ayarlamak|You can adjust the height of the chair.
analyse|v|analiz etmek|We need to analyse the results carefully.
appreciate|v|takdir etmek|I really appreciate your support.
approve|v|onaylamak|The manager must approve every payment.
assess|v|değerlendirmek|Doctors will assess the patient tomorrow.
attract|v|çekmek, cezbetmek|Bright colours attract young children.
clarify|v|netleştirmek|Could you clarify your last point?
collapse|v|çökmek|The old roof could collapse at any time.
conduct|v|yürütmek|They will conduct a survey next month.
criticize|v|eleştirmek|It is easy to criticize other people.
decline|v|azalmak, reddetmek|Sales usually decline in the winter.
demonstrate|v|göstermek, kanıtlamak|Let me demonstrate how it works.
eliminate|v|ortadan kaldırmak|We can't eliminate every risk.
ensure|v|sağlamak, emin olmak|Please ensure that all windows are shut.
establish|v|kurmak, tesis etmek|They plan to establish a new company.
evaluate|v|değer biçmek, değerlendirmek|Teachers evaluate students twice a year.
expand|v|genişlemek, genişletmek|The company wants to expand into Asia.
expose|v|maruz bırakmak, ifşa etmek|Don't expose your skin to strong sun.
generate|v|üretmek|Wind can generate cheap electricity.
indicate|v|işaret etmek, belirtmek|The results indicate a serious problem.
invest|v|yatırım yapmak|They want to invest in green energy.
negotiate|v|müzakere etmek|We managed to negotiate a better price.
object to|v|itiraz etmek|Nobody will object to this plan.
obtain|v|elde etmek|You must obtain a visa before you travel.
occur|v|meydana gelmek|Most accidents occur at home.
participate|v|yer almak, katılmak|Everyone can participate in the discussion.
perceive|v|algılamak|People perceive colours in different ways.
predict|v|tahmin etmek|Nobody can predict the future.
preserve|v|muhafaza etmek|We must preserve these old buildings.
reject|v|geri çevirmek, reddetmek|The bank may reject your application.
rely|v|bel bağlamak, güvenmek|You can rely on me.
resist|v|karşı koymak, direnmek|I can't resist chocolate cake.
respond|v|yanıt vermek|She didn't respond to my message.
sacrifice|v|feda etmek|He had to sacrifice his free time.
threaten|v|tehdit etmek|Rising seas threaten many islands.
transform|v|dönüştürmek|The internet will transform education.
back up|v|yedeklemek, arka çıkmak|Remember to back up your files.
bring up|v|gündeme getirmek|Don't bring up politics at dinner.
fall apart|v|parçalanmak, dağılmak|These old shoes will soon fall apart.
get rid of|v|kurtulmak|I want to get rid of this old sofa.
go through|v|yaşamak, atlatmak|Nobody should go through this alone.
point out|v|dikkat çekmek|I must point out a small mistake.
rule out|v|ihtimal dışı bırakmak|Doctors could not rule out an infection.
appropriate|adj|yerinde, uygun|Jeans are not appropriate for the wedding.
aware|adj|farkında|Are you aware of the risks?
capable|adj|yetenekli, muktedir|She is capable of doing better.
complex|adj|karmaşık|The human brain is very complex.
concerned|adj|kaygılı|We are concerned about your health.
consistent|adj|tutarlı|His story was not consistent.
enthusiastic|adj|hevesli|The students were enthusiastic about the trip.
essential|adj|zorunlu, temel|Water is essential for life.
fragile|adj|kırılgan|Be careful, that glass is fragile.
harsh|adj|sert, acımasız|The winters here are long and harsh.
inevitably|adv|kaçınılmaz olarak|Costs will inevitably rise next year.
intense|adj|yoğun, şiddetli|The heat was intense in August.
mature|adj|olgun|He is very mature for his age.
permanent|adj|kalıcı|She is looking for a permanent job.
precise|adj|kesin, net|Can you give me a precise number?
relevant|adj|ilgili, alakalı|Please send all the relevant documents.
severe|adj|ağır, ciddi|The storm caused severe damage.
stable|adj|istikrarlı|The patient is in a stable condition.
tremendous|adj|muazzam|It was a tremendous success.
visible|adj|görünür|The star is visible at night.
ability|n|yetenek, beceri|He has the ability to learn quickly.
achievement|n|başarı|Finishing the race was a great achievement.
assumption|n|varsayım|Your plan is based on a wrong assumption.
capacity|n|kapasite|The hall has a capacity of 500.
circumstance|n|koşul, durum|We must consider every circumstance.
conflict|n|çatışma|The conflict lasted for ten years.
demand|n|talep|There is a high demand for nurses.
drought|n|kuraklık|The drought destroyed most of the crops.
expectation|n|beklenti|There is an expectation that prices will fall.
flaw|n|kusur|There is a flaw in your argument.
impact|n|etki|Plastic has a terrible impact on the sea.
income|n|gelir|Their monthly income is quite low.
insight|n|içgörü, kavrayış|The book gives a new insight into history.
issue|n|sorun, mesele|Safety is the most important issue here.
poverty|n|yoksulluk|Many families there live in poverty.
proof|n|kanıt|Do you have any proof of that?
reputation|n|itibar|The hotel has a good reputation.
source|n|kaynak|The sun is our main source of energy.
strength|n|güç, kuvvet|He doesn't have the strength to walk.
threat|n|tehdit|Pollution is a threat to wildlife.
constantly|adv|sürekli|My phone is constantly ringing.
frequently|adv|sıklıkla|This bus is frequently late.
hardly|adv|hemen hemen hiç|I could hardly sleep last night.
merely|adv|yalnızca, sadece|It was merely a suggestion.
otherwise|adv|aksi hâlde|Leave now, otherwise you will miss it.
therefore|adv|bu yüzden|It was raining; therefore, we stayed home.
whereas|adv|oysa, … ise|He is tall, whereas his brother is short.
as if|adv|sanki, -miş gibi|He talks as if he knew me.
tend to|v|genelde -mek, eğiliminde olmak|I tend to wake up early.
necessarily|adv|zorunlu olarak|Expensive does not necessarily mean good.
extent|n|ölçü, derece|I agree with you to some extent.
insist|v|ısrar etmek|They insist on paying for dinner.
vital|adj|hayati, çok önemli|Sleep is vital for your health.
whichever|adv|hangisi -se|Take whichever book you like.
no matter|ph|ne … olursa olsun|I will help you no matter what happens.
frankly|adv|açıkçası|Frankly, I don't like it.
apparently|adv|görünüşe göre|Apparently, the shop is closed.
surprisingly|adv|şaşırtıcı biçimde|Surprisingly, it was easy.
provided that|ph|-mek şartıyla|You can go provided that you call me.
if only|ph|keşke|If only I had more time!
accuse|v|suçlamak|They accuse him of lying.
due|adj|beklenen, zamanı gelen|The train is due at six.
claim|v|iddia etmek|They claim that it is safe.
spill|v|dökmek|Don't spill your coffee.
uncommon|adj|az rastlanan|Snow is uncommon here.
as for|ph|-e gelince|As for me, I'm staying.
turn out|v|sonuçlanmak, … çıkmak|These things often turn out well.
determined|adj|kararlı|She is determined to win.
affordable|adj|hesaplı|We found an affordable flat.
skinny|adj|sıska|The dog was hungry and skinny.
stingy|adj|cimri|Don't be so stingy with your money.
naturally|adv|doğal olarak|Children are naturally curious.
laboratory|n|laboratuvar|The samples were sent to a laboratory.
discovery|n|keşif, buluş|It was an important discovery.
architect|n|mimar|The architect showed us the plans.
judge|n|yargıç, jüri üyesi|The judge asked him one question.
abandoned|adj|terk edilmiş|They found an abandoned house in the forest.
expert|n|uzman|Ask an expert before you decide.
athlete|n|sporcu, atlet|An athlete needs a lot of sleep.
belief|n|inanç|It is a common belief that cats hate water.
`,
C1: `
alleviate|v|hafifletmek|This medicine should alleviate the pain.
undermine|v|zayıflatmak, baltalamak|Constant criticism can undermine a child's confidence.
scrutinize|v|didik didik incelemek|Lawyers will scrutinize every line of the contract.
mitigate|v|etkisini azaltmak|Trees help to mitigate the effects of heat.
advocate|v|savunmak, desteklemek|Many doctors advocate a plant-based diet.
elicit|v|(tepki) almak, ortaya çıkarmak|The question failed to elicit a response.
exacerbate|v|kötüleştirmek|Stress can exacerbate the symptoms.
reconcile|v|uzlaştırmak, bağdaştırmak|It is hard to reconcile work with family life.
jeopardize|v|tehlikeye atmak|One mistake could jeopardize the whole deal.
convey|v|iletmek, aktarmak|Colours can convey strong emotions.
ambiguous|adj|belirsiz, çok anlamlı|The wording of the law is ambiguous.
meticulous|adj|titiz|She keeps meticulous records of every sale.
inevitable|adj|kaçınılmaz|Change is inevitable in any company.
plausible|adj|makul, akla yatkın|He gave a plausible excuse for being late.
resilient|adj|dirençli, çabuk toparlanan|Small firms can be surprisingly resilient.
redundant|adj|gereksiz, fazlalık|The second paragraph is redundant.
profound|adj|derin|The book had a profound effect on me.
ubiquitous|adj|her yerde bulunan|Smartphones are now ubiquitous.
notorious|adj|kötü şöhretli|The area is notorious for its traffic.
scarce|adj|az bulunan|Clean water is scarce in this region.
inherently|adv|doğası gereği|Flying is not inherently dangerous.
allegedly|adv|iddiaya göre|He allegedly stole the documents.
discrepancy|n|tutarsızlık|There is a discrepancy between the two reports.
incentive|n|teşvik, özendirici şey|The bonus is an incentive to work harder.
drawback|n|dezavantaj, sakınca|The main drawback of the plan is its cost.
repercussion|n|olumsuz yansıma|Every repercussion of the decision was discussed.
threshold|n|eşik|Her income is below the tax threshold.
outcome|n|nihai sonuç|Nobody can predict the outcome of the election.
setback|n|aksilik|The injury was a serious setback for the team.
consensus|n|görüş birliği|The committee finally reached a consensus.
refute|v|çürütmek|The scientist found new data to refute the theory.
hinder|v|engellemek|Bad weather may hinder the rescue work.
allocate|v|tahsis etmek|We need to allocate more money to education.
foster|v|teşvik etmek, geliştirmek|Group projects foster a sense of teamwork.
deteriorate|v|kötüleşmek|His health began to deteriorate after the operation.
curtail|v|kısmak, azaltmak|The company had to curtail its spending.
endorse|v|desteklemek, onaylamak|Several experts endorse this treatment.
circumvent|v|etrafından dolaşmak|They found a way to circumvent the rules.
bolster|v|güçlendirmek|Good results will bolster her confidence.
disseminate|v|yaymak|The internet helps us disseminate information quickly.
phase out|v|aşamalı olarak kaldırmak|The government will phase out petrol cars by 2035.
boil down to|v|özü şuna dayanmak|It will all boil down to money in the end.
tedious|adj|sıkıcı, bıktırıcı|Filling in all these forms is tedious work.
feasible|adj|yapılabilir|The plan is technically feasible, but expensive.
eloquent|adj|güzel konuşan, etkili|She gave an eloquent speech that moved everyone.
negligible|adj|ihmal edilebilir|The difference in price is negligible, only a few cents.
arbitrary|adj|keyfî, rastgele|The decision seemed arbitrary, with no clear reason.
pragmatic|adj|gerçekçi, pragmatik|We need a pragmatic solution, not a perfect one.
detrimental|adj|zararlı|Lack of sleep is detrimental to your health.
unprecedented|adj|benzeri görülmemiş|The city saw an unprecedented rise in visitors.
candid|adj|açık sözlü|Thank you for being so candid about your mistakes.
versatile|adj|çok yönlü|He is a versatile actor who can play any role.
scrutiny|n|inceleme|The minister's spending is under public scrutiny.
hindsight|n|sonradan anlama|In hindsight, I should have taken the job.
loophole|n|yasal boşluk|The company used a loophole to avoid paying tax.
bias|n|ön yargı|The report shows a clear bias against women.
prerequisite|n|ön koşul|A driving licence is a prerequisite for this job.
connotation|n|çağrışım|The word has a negative connotation in English.
seldom|adv|nadiren|He seldom speaks about his childhood.
presumably|adv|herhâlde, galiba|She is not here, so presumably she has gone home.
accumulate|v|birikmek, biriktirmek|Dust will accumulate under the bed.
adhere|v|bağlı kalmak, uymak|All members must adhere to the rules.
amend|v|değişiklik yapmak, düzeltmek|Parliament voted to amend the law.
ascertain|v|saptamak|Police are trying to ascertain the facts.
coerce|v|zorlamak|You cannot coerce people into agreeing.
compel|v|mecbur bırakmak|Nobody can compel you to sign this.
comprise|v|oluşmak, kapsamak|The course will comprise ten lessons.
concede|v|kabullenmek|He refused to concede defeat.
condone|v|göz yummak|We cannot condone this behaviour.
contemplate|v|enine boyuna düşünmek|She needs time to contemplate her future.
deduce|v|sonuç çıkarmak|What can we deduce from this evidence?
depict|v|betimlemek|His paintings depict village life.
deter|v|caydırmak|High prices may deter some buyers.
devise|v|tasarlamak, bulmak|We must devise a better plan.
diminish|v|azalmak, azaltmak|The pain will diminish over time.
discern|v|ayırt etmek|It was hard to discern the truth.
embark|v|girişmek, başlamak|They will embark on a new project.
entail|v|gerektirmek|This job will entail a lot of travel.
evoke|v|uyandırmak, çağrıştırmak|Old songs evoke happy memories.
fluctuate|v|dalgalanmak|Oil prices fluctuate every day.
impede|v|engel olmak|Heavy snow may impede our progress.
incur|v|maruz kalmak, uğramak|You may incur extra costs.
infer|v|çıkarım yapmak|We can infer his mood from his voice.
instigate|v|kışkırtmak, başlatmak|He tried to instigate a fight.
lament|v|yakınmak, ağıt yakmak|Many people lament the loss of the forest.
linger|v|oyalanmak, uzun süre kalmak|The smell of smoke may linger for days.
nurture|v|büyütüp geliştirmek|Good teachers nurture young talent.
perpetuate|v|sürdürmek, kalıcı kılmak|Such films perpetuate old stereotypes.
plummet|v|çakılmak, hızla düşmek|Temperatures will plummet tonight.
procrastinate|v|işi sürekli ertelemek|I always procrastinate before exams.
relinquish|v|vazgeçmek, bırakmak|He refused to relinquish control.
retain|v|elde tutmak|The company wants to retain its best staff.
substantiate|v|kanıtlarla desteklemek|Can you substantiate your claims?
thrive|v|gelişip serpilmek|These plants thrive in warm weather.
trigger|v|tetiklemek|Stress can trigger a headache.
warrant|v|haklı kılmak|This problem does not warrant panic.
wield|v|elinde bulundurmak, kullanmak|A few families wield great power.
brush aside|v|önemsememek|You can't just brush aside her concerns.
crack down on|v|sıkı önlem almak|Police will crack down on illegal parking.
iron out|v|pürüzleri gidermek|We still need to iron out some details.
abundant|adj|bol|Fish are abundant in this lake.
adamant|adj|kararlı, inatla ısrarcı|She was adamant that he was innocent.
astute|adj|kurnaz, zeki|He is an astute businessman.
coherent|adj|tutarlı, anlaşılır|I couldn't give a coherent answer.
compelling|adj|sürükleyici, ikna edici|It is a compelling story about freedom.
conspicuous|adj|göze çarpan|His red hat was very conspicuous.
cumbersome|adj|hantal|The old system was slow and cumbersome.
daunting|adj|göz korkutucu|Moving abroad is a daunting task.
diligent|adj|çalışkan|She is a diligent student.
elusive|adj|yakalaması zor|The snow leopard is an elusive animal.
futile|adj|beyhude, boşuna|All our efforts were futile.
imminent|adj|eli kulağında, çok yakın|Dark clouds showed that rain was imminent.
intricate|adj|girift, ince ayrıntılı|The carpet has an intricate pattern.
lucrative|adj|kazançlı|He left a lucrative career in banking.
mundane|adj|sıradan|I'm tired of mundane office work.
obsolete|adj|artık kullanılmayan, miadı dolmuş|Fax machines are almost obsolete now.
obscure|adj|pek bilinmeyen, belirsiz|He quoted an obscure French poet.
ruthless|adj|acımasız|The dictator was completely ruthless.
subtle|adj|ince, zor fark edilen|There is a subtle difference in colour.
superficial|adj|yüzeysel|He has only a superficial knowledge of art.
tangible|adj|somut|We need tangible results by June.
volatile|adj|değişken, patlamaya hazır|The situation at the border is volatile.
aftermath|n|sonrası, ardından gelen dönem|Thousands were homeless in the aftermath.
anomaly|n|anormallik, sapma|Scientists found an anomaly in the data.
backlash|n|sert tepki|The new tax caused a public backlash.
caveat|n|uyarı, şerh|There is one important caveat here.
dilemma|n|ikilem|She faced a difficult dilemma.
disparity|n|eşitsizlik|There is a huge disparity in wages.
endeavour|n|gayret, girişim|Good luck in your new endeavour.
facet|n|yön, boyut|Music is an important facet of his life.
hallmark|n|ayırt edici özellik|Simplicity is the hallmark of her style.
impediment|n|mâni, engel|Lack of money is an impediment to growth.
integrity|n|dürüstlük|He is a man of great integrity.
misconception|n|yanlış kanı|That is a common misconception.
nuance|n|nüans|A translator must understand every nuance.
paradox|n|çelişki, paradoks|It is a paradox that less can be more.
pitfall|n|tuzak, gizli tehlike|Buying too fast is a common pitfall.
plight|n|içler acısı durum|The film shows the plight of refugees.
precedent|n|emsal|This case will set a precedent.
ramification|n|dolaylı sonuç|Consider every ramification of your choice.
stigma|n|damga, utanç lekesi|There is still a stigma around divorce.
surge|n|ani artış|There was a sudden surge in demand.
upheaval|n|altüst oluş|The war caused great social upheaval.
arguably|adv|tartışılsa da denebilir ki|She is arguably the best player today.
conversely|adv|tersine|Some gain weight; conversely, others lose it.
ostensibly|adv|görünüşte|He came ostensibly to help us.
strikingly|adv|çarpıcı biçimde|The twins are strikingly similar.
bound to|ph|mutlaka -ecek|He is bound to win.
but for|ph|olmasaydı|But for the rain, we would have gone out.
set to|ph|-mesi bekleniyor|Prices are set to rise.
verge|n|eşik, kıyı|She was on the verge of crying.
much as|ph|ne kadar -se de|Much as I like him, I can't agree.
could do with|ph|… fena olmazdı|I could do with a coffee.
let alone|ph|bırak … -meyi|I can't walk, let alone run.
if anything|ph|aksine|If anything, it is worse now.
nosy|adj|başkasının işine karışan|Our nosy neighbour saw everything.
thrifty|adj|tutumlu|My thrifty aunt saves everything.
`,
C2: `
turn a blind eye|ph|görmezden gelmek|We can't turn a blind eye to this.
bite the bullet|ph|dişini sıkmak|You have to bite the bullet and tell her.
beat around the bush|ph|lafı dolandırmak|Don't beat around the bush.
the last straw|ph|bardağı taşıran son damla|His lie was the last straw.
read between the lines|ph|satır arasını okumak|You must learn to read between the lines.
quintessential|adj|en tipik örneği olan|It is the quintessential English village.
ephemeral|adj|gelip geçici|Fame is often ephemeral.
exquisite|adj|enfes, çok zarif|The food was exquisite.
serendipity|n|güzel tesadüf|We met by pure serendipity.
ineffable|adj|kelimelerle anlatılamaz|She felt an ineffable joy.
fastidious|adj|titiz|He is fastidious about his clothes.
idiosyncrasy|n|kendine özgü huy|Everyone has an idiosyncrasy or two.
magnanimous|adj|yüce gönüllü|She was magnanimous in victory.
sycophant|n|dalkavuk|The boss likes every sycophant in the office.
vicarious|adj|başkası üzerinden yaşanan|I get vicarious pleasure from her travels.
cacophony|n|kulak tırmalayan gürültü|A cacophony of horns woke me up.
equivocal|adj|iki anlama çekilebilen|His answer was equivocal.
acumen|n|keskin kavrayış|She has great business acumen.
zenith|n|doruk|The empire was at its zenith.
laconic|adj|az ve öz, az konuşan|He gave a laconic reply.
gregarious|adj|sokulgan, girişken|She is gregarious and loves parties.
capricious|adj|kaprisli, değişken|The weather here is capricious.
juxtapose|v|yan yana koymak|The artist likes to juxtapose old and new.
vindicate|v|haklı çıkarmak|The results will vindicate her.
ameliorate|v|iyileştirmek|We must ameliorate working conditions.
repudiate|v|reddetmek|He will repudiate the claim.
obfuscate|v|bilerek anlaşılmaz kılmak|Lawyers sometimes obfuscate the facts.
perfunctory|adj|baştan savma|He gave me a perfunctory nod.
taciturn|adj|az konuşan, suskun|My taciturn uncle rarely joined in.
garrulous|adj|geveze|A garrulous passenger kept me awake.
inveterate|adj|iflah olmaz|He is an inveterate gambler.
insidious|adj|sinsi|Damp is an insidious enemy of old houses.
pernicious|adj|çok zararlı|Gossip has a pernicious effect on trust.
innocuous|adj|zararsız|It seemed an innocuous question.
spurious|adj|sahte, asılsız|The article made spurious claims.
specious|adj|doğru gibi görünen ama yanlış|That is a specious argument.
tenuous|adj|zayıf, ince (bağ)|There is only a tenuous link between them.
tacit|adj|söylenmeden anlaşılan|We had a tacit agreement.
implacable|adj|yumuşamaz, amansız|He was an implacable enemy.
intransigent|adj|uzlaşmaz|Both sides remained intransigent.
obsequious|adj|yaltakçı|The waiter was polite but never obsequious.
supercilious|adj|tepeden bakan|She gave him a supercilious smile.
sanguine|adj|umutlu, iyimser|I am not sanguine about our chances.
lugubrious|adj|kasvetli|He spoke in a lugubrious voice.
petulant|adj|küsüp huysuzlanan|Stop behaving like a petulant child.
unscathed|adj|yara almadan|The driver escaped unscathed.
untenable|adj|savunulamaz|His position became untenable.
unwitting|adj|farkında olmadan yapan|She was an unwitting accomplice.
burgeoning|adj|hızla büyüyen|The city has a burgeoning music scene.
incongruous|adj|ortama uymayan|The glass tower looks incongruous among the old houses.
inexorable|adj|durdurulamaz|We watched the inexorable rise of the water.
recalcitrant|adj|söz dinlemez|The teacher dealt calmly with a recalcitrant pupil.
sporadic|adj|ara sıra olan|There was sporadic rain all day.
trite|adj|basmakalıp|The ending of the film was trite.
verbose|adj|sözü uzatan|His reports are verbose and dull.
vociferous|adj|sesini yükselten|She is a vociferous critic of the plan.
abate|v|dinmek, hafiflemek|We waited for the storm to abate.
abhor|v|tiksinmek|I abhor cruelty to animals.
assuage|v|yatıştırmak|Nothing could assuage her guilt.
castigate|v|sertçe eleştirmek|The press will castigate him for this.
corroborate|v|doğrulamak, desteklemek|Two witnesses can corroborate his story.
debunk|v|yanlışlığını göstermek|The book tries to debunk old myths.
eschew|v|bilerek uzak durmak|They eschew all forms of violence.
espouse|v|benimsemek (görüş)|Few politicians espouse this idea today.
exonerate|v|suçsuzluğunu göstermek|The new evidence should exonerate her.
extol|v|övüp yüceltmek|Guidebooks extol the beauty of the coast.
flout|v|açıkça çiğnemek (kural)|Drivers who flout the law will be fined.
galvanize|v|harekete geçirmek|The speech may galvanize young voters.
languish|v|zor durumda bekleyip durmak|Many prisoners languish without trial.
placate|v|gönlünü almak|He tried to placate the angry customers.
relish|v|büyük zevk almak|I relish the chance to work with her.
squander|v|çarçur etmek|Don't squander your savings.
supplant|v|yerini almak|Will robots supplant human workers?
thwart|v|engellemek, boşa çıkarmak|Bad weather could thwart our plans.
vilify|v|karalamak|It is easy to vilify those we don't know.
conundrum|n|içinden çıkılmaz soru|How to pay for it remains a conundrum.
dearth|n|kıtlık, yokluk|There is a dearth of good teachers here.
deluge|n|sel, yağmur gibi gelen şey|We received a deluge of complaints.
epitome|n|ta kendisi, en iyi örneği|She is the epitome of good taste.
fallacy|n|yaygın yanlış düşünce|It is a fallacy that money brings happiness.
hubris|n|aşırı kibir|His hubris led to his fall.
largesse|n|cömertçe verilen para|The museum depends on the largesse of a few families.
panacea|n|her derde deva|Technology is not a panacea.
plethora|n|bolluk, fazlalık|There is a plethora of diets to choose from.
quagmire|n|bataklık, çıkmaz|The talks turned into a legal quagmire.
semblance|n|az çok benzeri, görünüm|Life returned to some semblance of order.
vestige|n|kalıntı, iz|This wall is the last vestige of the old city.
throw in the towel|ph|pes etmek|We are not ready to throw in the towel.
toe the line|ph|kurallara uymak, hizaya gelmek|You must toe the line or leave.
steal the show|ph|bütün ilgiyi toplamak|The children always steal the show.
`
}).flatMap(([level, text]) => text.trim().split('\n').map(line => {
  const [en, pos, tr, ex] = line.split('|');
  return { en, pos, tr, ex, level };
}));

// Konu paketleri. Satır biçimi: seviye|kelime|tür|anlam|örnek cümle  (ph: kalıp söz)
var PACKS = Object.entries({
'Seyahat': `
A2|airport|n|havalimanı|We arrived at the airport two hours early.
A2|flight|n|uçuş|Our flight leaves at noon.
A2|passport|n|pasaport|May I see your passport, please?
A2|suitcase|n|bavul|My suitcase is too heavy.
A2|platform|n|peron|The train leaves from platform four.
A2|passenger|n|yolcu|Every passenger must wear a seat belt.
A2|abroad|adv|yurt dışında|Have you ever lived abroad?
A2|double room|n|çift kişilik oda|I'd like a double room for two nights.
A2|one-way ticket|n|tek yön bilet|A one-way ticket to London, please.
A2|turn left|v|sola dönmek|Turn left at the traffic lights.
A2|go straight|v|düz gitmek|Go straight and you will see the museum.
A2|seat|n|koltuk|Is this seat free?
B1|aisle|n|koltuk arası koridor|I would like an aisle seat, please.
B1|boarding pass|n|biniş kartı|Please show your boarding pass at the gate.
B1|make a reservation|v|rezervasyon yapmak|I'd like to make a reservation for four.
B1|check in|v|giriş işlemi yapmak|You can check in online the day before.
B1|check out|v|otelden çıkış yapmak|We have to check out before eleven.
B1|customs|n|gümrük|It took an hour to go through customs.
B1|departure|n|kalkış|Our departure was delayed by fog.
B1|destination|n|varış noktası|What is your final destination?
B1|exchange rate|n|döviz kuru|What is the exchange rate today?
B1|fare|n|yol ücreti|How much is the bus fare?
B1|fully booked|adj|tamamen dolu|Sorry, the hotel is fully booked tonight.
B1|hand luggage|n|el bagajı|Is this bag OK as hand luggage?
B1|landmark|n|simge yapı|The tower is a famous landmark.
B1|layover|n|aktarma beklemesi|We have a three-hour layover in Rome.
B1|souvenir|n|hatıra eşyası|I bought a small souvenir for my mum.
B1|take off|v|havalanmak, çıkarmak|The plane will take off in ten minutes.
B1|touch down|v|iniş yapmak|We will touch down in about twenty minutes.
B1|vacancy|n|boş oda, açık kadro|Do you have a vacancy for tonight?
B1|jet lag|n|saat farkı yorgunluğu|I always have jet lag after long flights.
B1|sightseeing|n|gezip görme|We spent the whole day sightseeing.
B1|set off|v|yola çıkmak|We should set off before sunrise.
B2|itinerary|n|gezi planı|The guide gave us a detailed itinerary.
B2|accommodation|n|konaklama|The price includes flights and accommodation.
B2|get around|v|bir yerde dolaşmak|It is easy to get around by metro.
`,
'İş': `
A2|meeting|n|toplantı|The meeting starts at ten.
A2|office|n|ofis|I work in a small office.
A2|boss|n|patron|My boss is on holiday this week.
A2|company|n|şirket|She works for a big company.
B1|application|n|başvuru|I sent my application last week.
B1|apply for|v|başvurmak|I want to apply for this job.
B1|colleague|n|iş arkadaşı|A colleague of mine speaks Italian.
B1|employee|n|çalışan|Every employee gets a free lunch.
B1|employer|n|işveren|My employer pays for the course.
B1|invoice|n|fatura|Please send the invoice by Friday.
B1|job interview|n|iş görüşmesi|I have a job interview tomorrow morning.
B1|budget|n|bütçe|The project is already over budget.
B1|contract|n|sözleşme|Read the contract before you sign it.
B1|agenda|n|gündem|What is on the agenda today?
B1|attachment|n|e-posta eki|You will find the file in the attachment.
B1|day off|n|izin günü|I'm taking a day off on Friday.
B1|hire|v|işe almak|They want to hire two more people.
B1|resign|v|istifa etmek|He decided to resign from his job.
B1|promotion|n|terfi|She got a promotion after two years.
B1|overtime|n|fazla mesai|We all worked overtime last month.
B1|shift|n|vardiya|My shift ends at midnight.
B1|department|n|bölüm, departman|She works in the sales department.
B1|get back to|v|geri dönüş yapmak|I will get back to you tomorrow.
B1|fill in|v|formu doldurmak|Please fill in this form.
B2|lay off|v|işten çıkarmak|The factory will lay off fifty workers.
B2|follow up|v|takibini yapmak|I will follow up with an email.
B2|draft|n|taslak|This is only the first draft.
B2|feedback|n|geri bildirim|Thank you for your honest feedback.
B2|supplier|n|tedarikçi|Our supplier raised its prices again.
B2|profit|n|kâr|The shop made a small profit this year.
B2|quarter|n|çeyrek, üç aylık dönem|Sales went up in the last quarter.
B2|workload|n|iş yükü|My workload is too heavy this month.
B2|reschedule|v|başka zamana almak|Can we reschedule our meeting?
B2|delegate|v|görev devretmek|A good manager knows how to delegate.
B2|stakeholder|n|paydaş|Every stakeholder agreed with the plan.
B2|in charge of|adj|sorumlu|Who is in charge of this project?
B1|client|n|müşteri|We have a new client in Berlin.
A2|project|n|proje|The project will take six months.
A2|part-time|adj|yarı zamanlı|She has a part-time job at a café.
A2|full-time|adj|tam zamanlı|It is a full-time job with good pay.
A2|receptionist|n|resepsiyonist|The receptionist gave me a visitor pass.
A2|business card|n|kartvizit|Here is my business card.
A2|business trip|n|iş gezisi|I'm going on a business trip to London.
A2|work from home|v|evden çalışmak|I work from home on Fridays.
A2|sign|v|imzalamak|Please sign here.
B1|to-do list|n|yapılacaklar listesi|There are ten things on my to-do list.
B1|staff|n|personel|All the staff got a small bonus.
B1|CV|n|özgeçmiş|Please send us your CV by email.
B1|career|n|kariyer|She started her career as a teacher.
B1|position|n|pozisyon, görev|He applied for the position of manager.
B1|trainee|n|stajyer|The trainee learns very fast.
B1|training|n|eğitim (iş için)|New staff get two weeks of training.
B1|retire|v|emekli olmak|My father will retire next year.
B1|unemployed|adj|işsiz|He was unemployed for six months.
B1|sick leave|n|hastalık izni|Emma is on sick leave this week.
B1|annual leave|n|yıllık izin|I have five days of annual leave left.
B1|customer service|n|müşteri hizmetleri|I called customer service about my bill.
B1|human resources|n|insan kaynakları|Human resources will contact you soon.
B1|head office|n|genel merkez|Our head office is in Ankara.
B1|presentation|n|sunum|Her presentation was short and clear.
B1|slide|n|slayt|Can you go back to the last slide?
B1|chart|n|grafik, çizelge|This chart shows our sales.
B1|sales|n|satışlar|Sales are better than last year.
B1|payment|n|ödeme|We received your payment yesterday.
B1|deliver|v|teslim etmek|They will deliver the goods on Monday.
B1|delivery|n|teslimat|Delivery takes three working days.
B1|refund|n|para iadesi|I would like a refund, please.
B1|complaint|n|şikâyet|We had a complaint from a customer.
B1|schedule|n|program, takvim|We are two weeks behind schedule.
B1|confirm|v|teyit etmek|Could you confirm the date, please?
B1|attach|v|eklemek (dosya)|I forgot to attach the file.
B1|signature|n|imza|The contract needs your signature.
B1|task|n|iş, görev|This task will take about an hour.
B1|in advance|adv|önceden|Please book the room in advance.
B1|hand in|v|teslim etmek (ödev, rapor)|You must hand in the report by Friday.
B1|brand|n|marka|It is a well-known sports brand.
B1|conference|n|konferans|Over 300 people came to the conference.
B2|candidate|n|aday|She is the best candidate for the job.
B2|recruit|v|işe eleman almak|We need to recruit more engineers.
B2|proposal|n|teklif, öneri|They accepted our proposal.
B2|quote|n|fiyat teklifi|Could you send us a quote for fifty chairs?
B2|deal|n|anlaşma|We closed the deal last night.
B2|competitor|n|rakip firma|Our main competitor has cut its prices.
B2|launch|v|piyasaya sürmek|They will launch the new phone in May.
B2|strategy|n|strateji|We need a new sales strategy.
B2|target|n|hedef|We reached our sales target in June.
B2|estimate|v|tahmin etmek|We estimate that it will cost 5,000 euros.
B2|expense|n|gider, masraf|Travel is our biggest expense.
B2|loss|n|zarar|The company made a loss last year.
B2|loan|n|kredi|They took out a loan to buy the shop.
B2|turnover|n|ciro|The company has an annual turnover of two million pounds.
B2|cash flow|n|nakit akışı|Late payments hurt our cash flow.
B2|investor|n|yatırımcı|The startup is looking for an investor.
B2|warehouse|n|depo|The goods are still in the warehouse.
B2|take over|v|devralmak|Sara will take over the project next month.
B2|carry out|v|yürütmek, gerçekleştirmek|We will carry out a survey in March.
B2|on behalf of|prep|adına|I'm calling on behalf of Ms Grant.
B2|outsource|v|dışarıya yaptırmak|Many firms outsource their cleaning.
B2|guideline|n|yönerge|This guideline explains how to deal with complaints.
`,
'Günlük konuşma': `
A1|of course|ph|tabii ki|Yes, of course you can come.
A1|excuse me|ph|affedersiniz|Excuse me, where is the bus stop?
A1|see you later|ph|sonra görüşürüz|I have to go, see you later.
A1|no problem|ph|sorun değil|No problem, I can wait.
A1|you're welcome|ph|rica ederim|You're welcome, it was a pleasure.
A2|never mind|ph|boş ver|Never mind, I found my keys.
A2|good luck|ph|bol şans|Good luck with your exam tomorrow.
A2|what a pity|ph|ne yazık|What a pity you can't come!
A2|well done|ph|aferin|Well done, you passed the test!
A2|take your time|ph|acele etme|Take your time, we are not late.
A2|hang out|v|takılmak, vakit geçirmek|We hang out at this café after work.
A2|right now|adv|şu anda, hemen şimdi|I can't talk right now.
A2|by the way|adv|bu arada|By the way, did you call your mum?
A2|at least|adv|en azından|At least we arrived on time.
A2|have fun|v|eğlenmek|I hope you have fun at the party.
B1|as soon as possible|adv|en kısa zamanda|Please call me as soon as possible.
B1|it depends|ph|duruma göre değişir|I may come, but it depends on the weather.
B1|to be honest|ph|dürüst olmak gerekirse|To be honest, I didn't like the film.
B1|I'm on my way|ph|yoldayım, geliyorum|I'm on my way, wait for me.
B1|make sense|v|mantıklı olmak|Your explanation doesn't make sense.
B1|make up your mind|v|kararını vermek|You need to make up your mind soon.
B1|keep in touch|v|haberleşmeye devam etmek|Let's keep in touch after the course.
B1|look forward to|v|dört gözle beklemek|I look forward to seeing you.
B1|change your mind|v|fikrini değiştirmek|Call me if you change your mind.
B1|catch up|v|arayı kapatmak, hasret gidermek|Let's have a coffee and catch up.
B1|fed up with|adj|bıkmış|I'm fed up with this weather.
B1|on purpose|adv|bilerek, kasten|I'm sorry, I didn't do it on purpose.
B1|in a hurry|adv|aceleyle, acelesi olan|He left the house in a hurry.
B1|would you mind|ph|zahmet olmazsa, sakıncası var mı|Would you mind closing the door?
B1|I can't stand|ph|katlanamıyorum|I can't stand people who lie.
B1|that's up to you|ph|sana kalmış|Stay or leave, that's up to you.
B1|cheer up|v|neşelenmek|Cheer up, tomorrow will be better.
B2|out of the blue|adv|durup dururken, ansızın|She called me out of the blue.
B2|once in a while|adv|arada bir|We go to the theatre once in a while.
B2|piece of cake|n|çocuk oyuncağı, çok kolay iş|The exam was a piece of cake.
B2|under the weather|adj|keyifsiz, hafif hasta|I'm feeling a bit under the weather today.
B2|get over|v|üstesinden gelmek, atlatmak|It took months to get over the flu.
B2|let someone down|v|birini hayal kırıklığına uğratmak|I would never let someone down like that.
`,
// Burada iki alan daha var: açılımı ve okunuşu (boşsa harf harf, = ise yazıldığı gibi okunur).
'Kısaltmalar': `
A2|btw|abbr|bu arada|Btw, did you call your mum?|by the way
A2|brb|abbr|hemen dönerim|Someone is at the door, brb!|be right back
A2|tbh|abbr|açıkçası, dürüst olmak gerekirse|Tbh, I didn't like the film.|to be honest
A2|lol|abbr|sesli güldüm, çok komik|Lol, that photo is so funny!|laughing out loud|=
A2|omg|abbr|aman Tanrım|Omg, I passed the exam!|oh my God
A2|idk|abbr|bilmiyorum|Idk where he is.|I don't know
A2|thx|abbr|teşekkürler, sağ ol|Thx for your help today.|thanks|thanks
A2|ty|abbr|teşekkür ederim|Ty, you are very kind.|thank you
A2|tysm|abbr|çok teşekkür ederim|Tysm for the lovely gift!|thank you so much
A2|yw|abbr|rica ederim, bir şey değil|Yw, it was easy.|you're welcome
A2|np|abbr|sorun değil, ne demek|Np, I can wait for you.|no problem
A2|pls|abbr|lütfen|Pls call me when you are home.|please|please
A2|sry|abbr|üzgünüm, kusura bakma|Sry, I am a bit late.|sorry|sorry
A2|omw|abbr|yoldayım, geliyorum|I'm omw, wait for me!|on my way
A2|asap|abbr|en kısa zamanda, bir an önce|Please answer this email asap.|as soon as possible
A2|u|abbr|sen, siz|Are u coming tonight?|you|you
A2|ur|abbr|senin|Is this ur bag?|your (bazen "you're")|your
A2|r|abbr|-sin, -siniz (olmak fiili)|Where r you now?|are|are
A2|k|abbr|tamam, olur|K, see you at seven.|OK|kay
A2|b4|abbr|önce, -den önce|Call me b4 you leave.|before|before
A2|gr8|abbr|harika, süper|That is a gr8 idea!|great|great
A2|l8r|abbr|sonra, daha sonra|I am busy now, talk l8r.|later|later
A2|cu|abbr|görüşürüz|Cu at school tomorrow!|see you
A2|tmrw|abbr|yarın|Are we meeting tmrw?|tomorrow|tomorrow
A2|gn|abbr|iyi geceler|I'm going to bed, gn!|good night
A2|gm|abbr|günaydın|Gm! Did you sleep well?|good morning
A2|hbd|abbr|doğum günün kutlu olsun|Hbd, my friend! Have a great day.|happy birthday
A2|ppl|abbr|insanlar|There were many ppl at the concert.|people|people
A2|msg|abbr|mesaj|Send me a msg when you arrive.|message|message
A2|pic|abbr|fotoğraf, resim|Can you send me a pic of the house?|picture|=
A2|bf|abbr|erkek arkadaş, sevgili|Her bf lives in London.|boyfriend
A2|gf|abbr|kız arkadaş, sevgili|His gf is a doctor.|girlfriend
A2|bff|abbr|en iyi arkadaş, kanka|She has been my bff since school.|best friend forever
A2|ily|abbr|seni seviyorum|Good night mum, ily!|I love you
A2|xoxo|abbr|öpüyorum, sarılıyorum|See you soon, xoxo.|hugs and kisses
A2|a.m.|abbr|sabah, gece yarısından öğlene kadar|The shop opens at 9 a.m. every day.|ante meridiem (öğleden önce)|A M
A2|p.m.|abbr|akşam, öğleden gece yarısına kadar|The film starts at 8 p.m. tonight.|post meridiem (öğleden sonra)|P M
A2|etc.|abbr|vesaire, ve benzeri|We bought apples, bananas, etc. at the market.|et cetera|et cetera
A2|vs|abbr|karşı|Who won the Turkey vs Italy match?|versus|versus
A2|gonna|abbr|-ecek, -acak|I'm gonna call you later.|going to|=
A2|wanna|abbr|istemek|I wanna go home now.|want to|=
A2|gotta|abbr|-meli, -mek zorunda|I gotta go, it is late.|have got to|=
B1|gtg|abbr|gitmem lazım, çıkmam gerek|Gtg, my bus is here.|got to go
B1|g2g|abbr|kaçtım ben, gitmem gerek|G2g, talk to you tomorrow!|got to go|G T G
B1|ttyl|abbr|sonra konuşuruz|I have a meeting now, ttyl.|talk to you later
B1|ttys|abbr|yakında konuşuruz|Have a nice trip, ttys!|talk to you soon
B1|cya|abbr|hadi görüşürüz, bay bay|I'm leaving now, cya!|see ya|see ya
B1|nvm|abbr|boş ver, önemi yok|Nvm, I found my keys.|never mind
B1|idc|abbr|umurumda değil|Idc what they say about me.|I don't care
B1|lmk|abbr|bana haber ver|Lmk if you need any help.|let me know
B1|hmu|abbr|bana yaz, bana ulaş|Hmu when you are in town.|hit me up
B1|rn|abbr|şu anda, hemen şimdi|I can't talk rn.|right now
B1|atm|abbr|şu sıralar, şu an için|I'm very busy atm.|at the moment
B1|afk|abbr|bilgisayar başında değil|I was afk for ten minutes.|away from keyboard
B1|imo|abbr|bence, bana göre|Imo, the book is better than the film.|in my opinion
B1|imho|abbr|naçizane fikrimce|Imho, we should wait a little.|in my humble opinion
B1|fyi|abbr|bilgin olsun|Fyi, the shop is closed on Sundays.|for your information
B1|jk|abbr|şaka yapıyorum|I ate your cake. Jk, it is in the kitchen!|just kidding
B1|ikr|abbr|değil mi ama, aynen öyle|Ikr! It is so hot today.|I know, right?
B1|wbu|abbr|ya sen, senden naber|I'm fine, wbu?|what about you?
B1|hbu|abbr|sen nasılsın, peki ya sen|I'm good, hbu?|how about you?
B1|wyd|abbr|ne yapıyorsun|Hey, wyd tonight?|what (are) you doing?
B1|wya|abbr|neredesin|I'm at the station, wya?|where (are) you at?
B1|sup|abbr|naber, ne var ne yok|Hey, sup? Long time no see!|what's up?|=
B1|dm|abbr|özel mesaj|Send me a dm on Instagram.|direct message
B1|irl|abbr|gerçek hayatta|We are friends online, but we never met irl.|in real life
B1|eta|abbr|tahmini varış saati|We are on the road. Our eta is six o'clock.|estimated time of arrival
B1|tgif|abbr|çok şükür bugün cuma|Tgif! Let's go out tonight.|thank God it's Friday
B1|rofl|abbr|gülmekten yerlere yattım|Rofl, this video is so funny!|rolling on the floor laughing|roffle
B1|ofc|abbr|tabii ki, elbette|Ofc you can come with us.|of course
B1|obv|abbr|belli ki, besbelli|Obv he forgot my birthday again.|obviously|obviously
B1|def|abbr|kesinlikle|I will def be there.|definitely|=
B1|prob|abbr|muhtemelen, herhâlde|I'll prob stay at home tonight.|probably|probably
B1|bc|abbr|çünkü|I stayed home bc it was raining.|because|because
B1|cuz|abbr|çünkü (konuşma dili)|I'm tired cuz I worked all day.|because|=
B1|tho|abbr|yine de, ama|It was expensive. I like it tho.|though|=
B1|w/|abbr|ile, -li|I'd like a coffee w/ milk.|with|with
B1|w/o|abbr|-siz, olmadan|I drink my tea w/o sugar.|without|without
B1|n/a|abbr|geçerli değil, yok|If you don't have a car, write n/a here.|not applicable / not available|N A
B1|e.g.|abbr|örneğin, mesela|Eat more fruit, e.g. apples and oranges.|for example (Latince: exempli gratia)|E G
B1|aka|abbr|diğer adıyla, namıdiğer|This is Robert, aka Bob.|also known as
B1|faq|abbr|sıkça sorulan sorular|Read the faq before you write to us.|frequently asked questions
B1|diy|abbr|kendin yap|I love diy projects at the weekend.|do it yourself
B1|p.s.|abbr|not, unutmadan (mektup sonunda)|See you soon! P.s. Don't forget the cake.|postscript|P S
B1|bday|abbr|doğum günü|Are you coming to my bday party?|birthday|birthday
B1|fave|abbr|en sevdiğim, favori|This is my fave song.|favourite|=
B1|bro|abbr|kardeşim, kanka (erkeğe)|Hey bro, are you ready?|brother|=
B1|sis|abbr|kız kardeş, bacım|My sis is coming tonight.|sister|=
B1|kinda|abbr|biraz, bir nevi|I'm kinda tired today.|kind of|=
B1|dunno|abbr|bilmem|I dunno what to say.|don't know|=
B1|lemme|abbr|bana izin ver, bırak da|Lemme help you with that bag.|let me|=
B1|gimme|abbr|bana ver|Gimme five minutes, please.|give me|=
B1|c'mon|abbr|hadi, haydi|C'mon, we are going to be late!|come on|=
B1|y'all|abbr|hepiniz, sizler|Are y'all hungry?|you all|=
B2|ngl|abbr|yalan yok, yalan söylemeyeceğim|Ngl, I was a bit scared.|not gonna lie
B2|afaik|abbr|bildiğim kadarıyla|Afaik, the meeting is still on Monday.|as far as I know
B2|iirc|abbr|yanlış hatırlamıyorsam|Iirc, we met at Anna's wedding.|if I remember correctly
B2|smh|abbr|hayret bir şey, pes doğrusu|He forgot his keys again, smh.|shaking my head
B2|tmi|abbr|fazla detay, bu kadarını bilmesem de olurdu|That was tmi, I'm eating!|too much information
B2|fr|abbr|cidden, gerçekten|That exam was hard, fr.|for real
B2|icymi|abbr|gözünden kaçtıysa|Icymi, the new video is online.|in case you missed it
B2|tl;dr|abbr|kısacası, uzun lafın kısası|Tl;dr: we are moving to a new office.|too long; didn't read|T L D R
B2|fomo|abbr|bir şeyleri kaçırma korkusu|I went to the party because I had fomo.|fear of missing out|=
B2|yolo|abbr|hayata bir kez geliyoruz|I bought the ticket, yolo!|you only live once|=
B2|goat|abbr|gelmiş geçmiş en iyisi|For me, Messi is the goat.|greatest of all time|=
B2|lmao|abbr|gülmekten öldüm (biraz kaba)|Lmao, look at his face!|laughing my a** off
B2|wtf|abbr|bu ne be, ne oluyor ya (kaba)|Wtf is this noise?|what the f***
B2|rsvp|abbr|lütfen geleceğini bildir|Please rsvp before Friday.|répondez s'il vous plaît
B2|tba|abbr|daha sonra duyurulacak|The date of the concert is tba.|to be announced
B2|tbd|abbr|henüz belli değil, kararlaştırılacak|The place is still tbd.|to be determined
B2|tbc|abbr|teyit edilecek|The time of the meeting is tbc.|to be confirmed
B2|wfh|abbr|evden çalışmak|I wfh on Mondays and Fridays.|work from home
B2|ooo|abbr|ofis dışında, izinde|I will be ooo until Monday.|out of office
B2|eod|abbr|gün sonu, mesai bitimi|Please send me the report by eod.|end of day
B2|i.e.|abbr|yani, başka bir deyişle|We meet at the weekend, i.e. on Saturday.|that is (Latince: id est)|I E
`,
'Kalıplar': `
B2|break the ice|ph|havayı yumuşatmak|He told a joke to break the ice.
B1|by accident|ph|kazara, yanlışlıkla|I deleted the photo by accident.
B1|run into|v|rastlamak|I often run into old friends here.
B1|take it easy|ph|sakin ol, kendini yorma|Take it easy, we have time.
B2|call it a day|ph|bugünlük bitirmek|I'm tired. Let's call it a day.
B2|give in|v|pes etmek, boyun eğmek|Don't give in too quickly.
B2|look up to|v|örnek almak, saygı duymak|I look up to my older sister.
B2|look down on|v|küçümsemek|Never look down on other people.
A2|make sure|ph|emin olmak, kontrol etmek|Make sure the door is locked.
B1|get in touch|ph|iletişime geçmek|You can get in touch by email.
B1|get used to|v|alışmak|You will get used to the noise.
B1|take place|ph|gerçekleşmek, yapılmak|The meeting will take place on Monday.
B1|take part in|v|katılmak|Everyone can take part in the game.
B2|take advantage of|v|yararlanmak, (birini) kullanmak|Take advantage of the good weather.
B1|take turns|ph|sırayla yapmak|We take turns to cook.
A2|pay attention|ph|dikkat etmek|Please pay attention in class.
A2|at the same time|ph|aynı anda|Don't talk at the same time.
A2|at first|ph|ilk başta|At first I didn't like him.
A2|at last|ph|sonunda, nihayet|At last we found the hotel.
B1|so far|ph|şimdiye kadar|So far everything is fine.
B1|from now on|ph|bundan sonra|From now on I will get up early.
B1|sooner or later|ph|er ya da geç|Sooner or later he will find out.
B1|more or less|ph|aşağı yukarı|The work is more or less finished.
A2|little by little|ph|azar azar|Little by little, my English got better.
B1|all of a sudden|ph|birdenbire|All of a sudden the lights went out.
B2|no wonder|ph|şaşmamalı|You didn't sleep? No wonder you are tired.
A2|what's the matter|ph|sorun ne|You look sad. What's the matter?
A2|I have no idea|ph|hiçbir fikrim yok|I have no idea where he is.
A2|good for you|ph|aferin, ne güzel|You passed? Good for you!
B1|it's worth it|ph|buna değer|The ticket is expensive, but it's worth it.
B1|mind your own business|ph|kendi işine bak|Please mind your own business.
B1|keep an eye on|v|göz kulak olmak|Can you keep an eye on my bag?
B2|lose your temper|ph|öfkesine yenilmek|Try not to lose your temper.
B2|get on my nerves|ph|sinirime dokunmak|These noises get on my nerves.
B2|pull someone's leg|ph|birine takılmak, şaka yapmak|It's fun to pull someone's leg now and then.
B2|in the long run|ph|uzun vadede|It is cheaper in the long run.
B1|at the last minute|ph|son dakikada|She always packs at the last minute.
B2|come across|v|rastlamak, karşısına çıkmak|You may come across this word again.
A2|go on|v|devam etmek|Please go on, I'm listening.
B1|hang on|v|bir dakika beklemek|Hang on, I'm coming.
B1|drop by|v|uğramak|Drop by for a coffee this evening.
B1|sort out|v|halletmek, çözmek|We need to sort out this problem.
B1|hold on|v|beklemek, sıkı tutunmak|Hold on, please. I'll check.
A1|see you tomorrow|ph|yarın görüşürüz|Good night, see you tomorrow!
A2|how have you been|ph|görüşmeyeli nasılsın|How have you been? I missed you.
`,
}).map(([name, text]) => {
  const words = text.trim().split('\n').map(line => {
    const [level, en, pos, tr, ex, full, voice] = line.split('|');
    const w = { en, pos, tr, ex, level, pack: name };
    if (full) { w.full = full; w.say = voice === '=' ? en : voice || en.toUpperCase().split('').join(' '); }
    return w;
  });
  WORDS.push(...words);
  return { name, words };
});

// Düzeltilen satırların eski hâli: kelime|eski anlam|eski cümle, değişmeyen yer boş kalır.
// Kelimeyi daha önce ekleyenlerde bu metin yenisiyle değişir, kişinin kendi yazdığına dokunulmaz.
var OLD_WORDS = `
aisle|koridor|
all|hepsi, tek|All I want is some sleep.
anomaly|aykırılık|
as for|… gelince|
boy|oğlan|
brb||The door is ringing, brb!
castigate|sertçe azarlamak|
circumstance||I would not lie under any circumstance.
credit card||Do you take credit card?
diminish|azaltmak, eksilmek|
drive|araba kullanmak|
during|sırasında, boyunca|
each|her biri|
elicit|ortaya çıkarmak, sağlamak|
enemy||He has no enemy in the world.
ensure|garantiye almak|
expand|genişletmek|
expectation||The film was better than my expectation.
favourite|en sevilen, favori|
food|yiyecek|
foreign|yabancı (dil)|
German||My friend speaks German at home.
get|almak, olmak, ikna etmek|
grape|üzüm|This grape is very sweet.
hang on|beklemek|
inside|içeride|
laconic|az ve öz konuşan|
maths||Maths is my favourite lesson.
neither|ne (… ne de)|
not at all||Not at all, please come in.
obsolete|modası geçmiş|
obv|belli ki, tabii belli|
offer|teklif etmek|
only|yalnızca, tek|This is the only key.
oven|fırın (ocak)|
plastic||These cups are plastic.
play|oynamak|
president|başkan|
pretty|hoş, sevimli|
pull someone's leg||He likes to pull someone's leg.
put off||Stop trying to put off your homework until Sunday.
put on|giymek|
replace|yerine koymak|
restart||Try to restart your computer.
run out of|tükenmek, bitirmek|
semblance|benzer görüntü|
several|birkaç, birçok|
stranger|yabancı|
take advantage of|yararlanmak, faydalanmak|
temperature|sıcaklık, ısı derecesi|
than|-den daha|
therefore||It was raining, therefore we stayed home.
toe the line|kurala uymak zorunda kalmak|
turn off|kapatmak|
turn on|açmak, çalıştırmak|
turn out|meğer … çıkmak|
used to|eskiden yapardı|
video game|bilgisayar oyunu|
weather|hava durumu|
wfh|evden çalışma|
`.trim().split('\n').map(line => { const [en, tr, ex] = line.split('|'); return { en, tr, ex }; });

// Seviye sınavının soruları. Satır: soru|doğru|yanlış|yanlış|yanlış
// Kayıtlı sınavlar soruları sırasıyla tanır: yeni soruyu seviyenin SONUNA ekle, sırayı değiştirme.
var QUESTIONS = (function () {
  const grammar = `
A1
My sister ___ a doctor.|is|are|am|be
___ you like coffee?|Do|Are|Does|Is
There ___ two chairs in the room.|are|is|be|has
He ___ to work every day.|goes|go|going|is go
This is Tom and that is ___ car.|his|he|him|she
I ___ got any money.|haven't|don't|am not|hasn't
She can ___ three languages.|speak|speaks|to speak|speaking
We have lunch ___ one o'clock.|at|on|in|to
___ is your birthday? It's in May.|When|Where|Who|Which
I don't have ___ brothers.|any|some|a|no
Look! It ___.|is raining|rains|rain|raining
My parents ___ at home yesterday.|were|was|are|be
A2
I ___ a great film last night.|saw|see|have seen|seen
My bag is ___ than yours.|heavier|heavy|more heavy|heaviest
We ___ visit my aunt next weekend.|are going to|going to|are go to|will to
This is the ___ restaurant in town.|best|better|good|most good
You ___ smoke in the hospital. It's not allowed.|mustn't|don't have to|needn't|couldn't
I was cooking when the phone ___.|rang|rings|was ringing|has rung
How ___ water do you drink every day?|much|many|few|often
She has ___ finished her homework. You can talk to her now.|already|yet|ago|still
I enjoy ___ in the sea.|swimming|swim|to swim|swam
If it rains, we ___ at home.|will stay|stayed|would stay|staying
He drives very ___.|carefully|careful|care|more careful
I went to the shop ___ some milk.|to buy|for buy|buy|bought
B1
I have lived here ___ 2015.|since|for|from|in
If I ___ more time, I would learn the piano.|had|have|would have|will have
The bridge ___ in 1890.|was built|built|has built|is built
He told me that he ___ tired.|was|be|being|were being
The woman ___ lives next door is a nurse.|who|which|whose|what
I'm not used to ___ up so early.|getting|get|got|gets
She ___ play tennis a lot, but now she has no time.|used to|is used to|use to|was used to
You ___ be tired after such a long journey.|must|can't|mustn't|ought
By the time we arrived, the film ___.|had started|has started|starts|was start
He asked me where ___.|I lived|did I live|do I live|lived I
I'd rather ___ at home tonight.|stay|to stay|staying|stayed
___ it was raining, we went for a walk.|Although|Despite|Because of|However
B2
If I had known, I ___ you.|would have called|had called|will call|have called
She denied ___ the money.|taking|to take|take|to have take
By next June, I ___ here for ten years.|will have worked|have worked|work|am working
I wish I ___ harder when I was at school.|had studied|have studied|study|would study
We had our kitchen ___ last year.|painted|paint|painting|to paint
He is said ___ a millionaire.|to be|being|is|that he is
Not only ___ late, but he also forgot the documents.|was he|he was|he were|did he
The man ___ car was stolen called the police.|whose|who|whom|which
You ___ have told me earlier. Why didn't you?|should|must|can|will
___ of the two answers is correct. Both are wrong.|Neither|None|Either|Both
He apologised ___ being late.|for|of|with|to
The train was cancelled, ___ meant we had to drive.|which|that|what|who
C1
Hardly ___ the house when it started to rain.|had we left|we had left|did we left|we left
Had I known about the traffic, I ___ earlier.|would have left|will leave|had left|left
The manager insisted that he ___ present at the meeting.|be|being|to be|been
___ the weather, the match will go ahead.|Regardless of|Although|Even though|In spite
No sooner had she sat down ___ the doorbell rang.|than|as|then|that
Little ___ that his life was about to change.|did he know|he knew|knew he|he did know
It was the noise ___ kept me awake, not the light.|that|what|it|who
___ by the news, she sat down in silence.|Shocked|Shocking|Having shocked|To shock
The report, ___ were published last week, is worrying.|the findings of which|which findings|of which findings|that the findings
He can't have seen us. Otherwise he ___ hello.|would have said|will have said|had said|says
Under no circumstances ___ this door.|should you open|you should open|you open|should open you
I'd sooner you ___ this to anyone.|didn't mention|not to mention|haven't mentioned|to mention
C2
Not until the guests had left ___ how late it was.|did we realise|we realised|we did realise|had realised we
So ___ was the damage that the house had to be pulled down.|extensive|extensively|much extensive|extension
She would rather ___ consulted before the decision was made.|have been|had been|be having|being
___ it not for her savings, she would have to sell the house.|Were|If|Had|Should
Such ___ his anger that nobody dared to speak.|was|did|had|it was
On the wall ___ a portrait of her grandfather.|hung|it hung|did hang|was hang
Try as ___, he couldn't persuade them.|he might|might he|he may be|did he
The suspect is believed ___ the country last week.|to have left|to leave|having left|that he left
He can barely swim, ___ dive.|let alone|leave alone|much more|as well as
Be that as it ___, we still have to pay.|may|is|will|does
Much ___ I admire her, I can't support this plan.|as|though that|like|so
The house, ___ in 1820, has never been restored.|built|building|was built|having built`;

  // Satır: okunacak metin|soru|doğru|yanlış|yanlış|yanlış
  const listening = `
A1
Hello, my name is Anna. I'm from Spain and I'm a teacher.|Anna ne iş yapıyor?|Öğretmen|Doktor|Öğrenci|Aşçı
The shop opens at nine o'clock and closes at six.|Dükkân saat kaçta kapanıyor?|Altıda|Dokuzda|Yedide|Beşte
I have two brothers and one sister.|Kaç erkek kardeşi var?|İki|Bir|Üç|Dört
Can I have a glass of water, please?|Kişi ne istiyor?|Su|Çay|Süt|Meyve suyu
My keys are on the table, next to the phone.|Anahtarlar nerede?|Masanın üstünde|Çantanın içinde|Sandalyenin altında|Kapının yanında
It's cold today. Take your coat.|Hava nasıl?|Soğuk|Sıcak|Yağmurlu|Rüzgârlı
I go to work by bus, but my wife goes by car.|Konuşan kişi işe nasıl gidiyor?|Otobüsle|Arabayla|Yürüyerek|Trenle
This red shirt is fifteen pounds.|Gömlek kaç pound?|On beş|Elli|Beş|On üç
A2
Turn left at the bank, then go straight on. The museum is on your right.|Müze nerede?|Düz gidince sağda|Bankanın içinde|Düz gidince solda|Bankanın karşısında
I wanted to play football on Saturday, but I had to help my father in the garden.|Cumartesi ne yaptı?|Babasına yardım etti|Futbol oynadı|Evde dinlendi|Maç izledi
The train to London is twenty minutes late. It will leave from platform four.|Trenle ilgili hangisi doğru?|Gecikmeli kalkacak|İptal edildi|Erken kalkacak|Yirminci perondan kalkacak
We stayed in a small hotel near the beach. The room was clean, but the food was terrible.|Otelde neyi beğenmediler?|Yemekleri|Odayı|Konumu|Personeli
You should take this medicine twice a day, after meals.|İlaç nasıl alınmalı?|Günde iki kez, yemekten sonra|Günde iki kez, yemekten önce|Günde bir kez, yemekten sonra|Günde üç kez, yatmadan önce
I'm calling about the flat. Is it still free, and does it have a balcony?|Kişi neden arıyor?|Kiralık bir daire için|Otel rezervasyonu için|İş ilanı için|Bozuk bir eşya için
Tom is taller than Jack, but Ben is the tallest in the class.|En uzun kim?|Ben|Tom|Jack|Tom ve Jack
Don't forget your umbrella. It's sunny now, but it's going to rain this afternoon.|Öğleden sonra hava nasıl olacak?|Yağmurlu|Güneşli|Karlı|Sisli
B1
I used to drive to the office, but since they opened the new metro line, I leave the car at home. It's cheaper, and I can read on the way.|Why does the speaker take the metro now?|It costs less and leaves time to read|The car has broken down|The office has moved|There is nowhere to park
Thanks for inviting me on Friday. I'd love to come, but I've already promised to look after my sister's children. Maybe next time?|What is the speaker doing?|Refusing an invitation|Accepting an invitation|Asking for help|Changing the date of a party
The film got great reviews, so I was expecting something special. To be honest, I nearly fell asleep in the middle.|What did the speaker think of the film?|It was boring|It was frightening|It was better than expected|It was too short
If you've lost your card, call the bank immediately. They'll block it and send you a new one within five days.|What should you do first?|Contact the bank|Go to the police|Wait five days|Order a new card online
I didn't get the job, but they said my interview was good and that I should apply again next year when I have more experience.|Why didn't the speaker get the job?|Not enough experience|A bad interview|Applying too late|Asking for too much money
We were supposed to land at eight, but because of the fog we had to go to another airport and take a bus from there.|What happened?|The plane landed somewhere else|The flight was cancelled|They missed the plane|The bus was late
I've been learning the guitar for six months. My fingers don't hurt any more, but I still can't change chords quickly enough.|What is still difficult for the speaker?|Changing chords fast|Pain in the fingers|Finding time to practise|Reading music
Could you turn the music down a bit? I don't mind it, but the baby has just fallen asleep.|Why does the speaker want less noise?|A child is sleeping|The music is bad|The neighbours complained|It is hard to work
B2
The council promised that the new cycle lanes would cut traffic. A year on, there are certainly more bikes, but the queues of cars are as long as ever.|What is the speaker's point?|The lanes have only partly worked|The lanes were never built|Traffic has fallen sharply|Fewer people are cycling
I wouldn't say I regret moving to the country. I just wish someone had warned me how quiet the winters would be.|How does the speaker feel about the move?|Mostly fine, with one reservation|Completely sorry about it|Delighted in every way|Angry with the neighbours
Sales went up in the first quarter, but that was largely because of a single order. Take it away and we'd actually be down on last year.|What does the speaker suggest about sales?|The good result is misleading|They are rising steadily|They have stopped completely|They are the best ever
She didn't exactly turn the offer down. She said she'd think it over, which, knowing her, means no.|What does the speaker believe?|She will refuse|She will accept|She has already accepted|She never got the offer
You can bring your own lunch if you like, but you'd be missing out. The canteen here is one of the reasons people stay.|What does the speaker recommend?|Eating at the canteen|Bringing food from home|Going to a restaurant|Skipping lunch
By the time the engineers found the fault, the problem had more or less solved itself, though nobody could explain why.|What is true about the fault?|It disappeared without a clear reason|The engineers repaired it quickly|It got worse|It was never found
I'd have been happy to pay more if the service had matched the price they were already charging.|What is the speaker's complaint?|The service was poor for the money|The price was going to rise|The bill was wrong|Payment was refused
Most people assume the desert is empty. In fact, if you sit still for ten minutes, you start noticing that almost everything around you is alive.|What does the speaker say about the desert?|It has more life than people think|It is dangerous to sit there|It is completely empty|It takes ten minutes to cross
C1
The minister was at pains to stress that no decision had been taken, which is generally what ministers say shortly after one has.|What is the speaker implying?|A decision has probably been made|No decision will ever be made|The minister was in poor health|The minister spoke too soon
It's not that the book is badly written. If anything, it's too polished. You come away admiring the sentences and forgetting the story.|What is the criticism of the book?|Style overshadows the story|The writing is careless|The story is too complicated|The sentences are too long
We could cut the training budget, and on paper we'd save a fortune. We'd also spend the following two years paying for it.|What is the speaker's view of the cut?|It would cost more in the long run|It is the best way to save|It should happen in two years|It would make no difference
He's what you might call a selective listener. Raise the subject of holidays and he's all ears. Mention deadlines and the line goes dead.|What is said about him?|He ignores what doesn't suit him|He has a hearing problem|His phone often fails|He never takes holidays
Far from settling the argument, the new evidence has merely given both sides something fresh to disagree about.|What effect did the evidence have?|It kept the dispute going|It ended the dispute|It proved one side right|It was ignored by everyone
I'd be the last person to defend the old system, but at least you knew whom to blame when it went wrong.|What does the speaker say about the old system?|It was flawed but had clear responsibility|It should be brought back in full|It never went wrong|It was better in every respect
The company has weathered worse storms than this, though rarely with so little in reserve.|What worries the speaker?|The company has few resources left|The weather has damaged the offices|The company has never had problems|The company is growing too fast
They billed it as a consultation, but by the time we were asked, the only thing left to choose was the colour of the doors.|What is the speaker complaining about?|Being asked when it was too late to matter|Having too many choices|Paying too much for the doors|Not liking the colours
C2
I won't say the lecture dragged, but at one point I caught myself counting the ceiling tiles. Twice.|What did the speaker think of the lecture?|It was dull|It was too noisy|It was surprisingly good|It ended too early
He has never missed a chance to remind us that he doesn't care for praise.|What is the speaker hinting at?|He does want to be admired|He is truly modest|He rarely speaks to them|He dislikes the speaker
Had the bridge been inspected when the first cracks were reported, we'd be discussing paint today, not funerals.|What does the speaker believe?|The disaster could have been avoided|The bridge needs new paint|The cracks were never reported|The inspection caused the accident
The critics were unanimous, which in my experience is less a sign of quality than of critics having lunch together.|What does the speaker think of the critics?|They influence one another|They are always right|They never agree|They did not see the work
I'd take his apology more seriously if it hadn't been drafted by three lawyers and read out by a fourth.|Why does the speaker doubt the apology?|It did not seem sincere|It came too late|It was hard to hear|It was sent to the wrong person
It would be churlish to complain about a free meal, so let me just say that the bread was excellent.|What does the speaker suggest?|Most of the meal was poor|The meal cost too much|Everything tasted wonderful|There was no bread
She was given a completely free hand, provided, of course, that she did exactly what they had in mind.|How much freedom did she really have?|Hardly any|As much as she wanted|More than she expected|A little more each day
We've reached the stage where the plan to save time is taking up most of ours.|What is the problem with the plan?|It wastes the time it was meant to save|It has not started yet|Nobody has heard of it|It saves too little money`;

  // "# " ile başlayan satır metindir, altındaki iki satır onun soruları.
  const reading = `
A1
# Hi Mehmet, I am at the supermarket. We have bread and cheese, but we don't have any eggs. Do we need milk? Please call me. Elif
Elif nerede?|Markette|Evde|İşte|Okulda
Evde ne yok?|Yumurta|Ekmek|Peynir|Çay
# My name is Leo. I get up at seven and have breakfast with my family. I walk to school because it is near my house. After school I play basketball with my friends.
Leo okula nasıl gidiyor?|Yürüyerek|Otobüsle|Arabayla|Bisikletle
Okuldan sonra ne yapıyor?|Basketbol oynuyor|Ders çalışıyor|Kahvaltı yapıyor|Televizyon izliyor
# ROOM FOR RENT. Small room in a quiet street. Bed, desk and chair. No pets, please. 300 euros a month. Call Maria after 5 p.m.
Bu yazı ne hakkında?|Kiralık oda|Satılık ev|Kayıp hayvan|İş ilanı
Maria ne zaman aranmalı?|Akşam beşten sonra|Sabah beşte|Öğleden önce|Hafta sonu
# The café is open every day from 8 to 5. On Sundays it opens at 10. Coffee is 3 euros. Children's drinks are free on Mondays.
Pazar günü kafe kaçta açılıyor?|Onda|Sekizde|Beşte|Üçte
Pazartesi ne ücretsiz?|Çocuk içecekleri|Kahve|Bütün yemekler|Tatlılar
A2
# Last summer we went camping by a lake. On the first night it rained so hard that water came into our tent. We slept in the car. The next day was sunny and we stayed for a week. We want to go back next year.
İlk gece nerede uyudular?|Arabada|Çadırda|Otelde|Göl kenarında
Tatil hakkında ne düşünüyorlar?|Yine gitmek istiyorlar|Bir daha gitmeyecekler|Çok kısa buldular|Pahalı buldular
# Dear guests, the lift is not working today. Please use the stairs next to reception. If you need help with your bags, call 9. The lift will be ready tomorrow morning.
Bugün ne çalışmıyor?|Asansör|Telefon|Resepsiyon|Kapı
Bavulu ağır olan biri ne yapmalı?|9'u aramalı|Yarını beklemeli|Asansöre binmeli|Başka otele gitmeli
# Ana started working as a nurse three years ago. She likes helping people, but she doesn't like working at night because she can't sleep well during the day. Next month she is starting a new job at a school.
Ana gece çalışmayı neden sevmiyor?|Gündüz iyi uyuyamıyor|Gece yolculuk etmek zor|Hastalar daha az|Maaşı düşük
Gelecek ay ne değişecek?|Bir okulda çalışacak|Hemşireliğe başlayacak|Gece çalışacak|Tatile çıkacak
# Our town had only one cinema, and it closed in 2010. Two years later, a group of friends bought the building. They cleaned it, painted it and opened it again. Now it shows old films every Friday, and tickets are cheap.
Arkadaşlar binayı ne zaman satın aldı?|2012'de|2010'da|2002'de|Geçen cuma
Bugün sinemada ne oluyor?|Cumaları eski filmler gösteriliyor|Her gün yeni filmler gösteriliyor|Bina satılıyor|Bina boyanıyor
B1
# When Sofia moved to Norway, she thought the cold would be the hardest part. In fact, she got used to the snow in a few weeks. What she missed was talking to strangers. At home, people chat at bus stops, but in Oslo everyone stood in silence. Then she joined a choir, and within a month she had more friends than she had time for.
What did Sofia find most difficult at first?|People didn't talk to strangers|The cold weather|Learning to sing|Using the buses
What changed things for her?|Joining a choir|Moving back home|The end of winter|Finding a new job
# Many people believe you should drink eight glasses of water a day. However, scientists say there is little evidence for this number. We also get water from food, tea and even coffee. For most healthy people, the best advice is simple: drink when you are thirsty, and drink more when it is hot or when you exercise.
What does the text say about the 'eight glasses' rule?|There isn't much proof for it|Scientists invented it|It is only for athletes|It is too little water
According to the text, coffee|gives the body some water|makes you thirsty|should be avoided in hot weather|is better than tea
# I bought these headphones two months ago. The sound is excellent and they are very comfortable. The battery lasts about ten hours, not twenty as the box says. When I wrote to the company, they answered the same day and offered me my money back. I decided to keep them.
What is wrong with the headphones?|The battery life is shorter than promised|The sound is poor|They hurt after a while|They arrived late
What did the writer do in the end?|Kept the headphones|Got the money back|Bought another pair|Never contacted the company
# The library is trying something new. From next month, visitors can borrow not only books but also tools, tents and musical instruments. You need a library card, and you can keep each item for two weeks. The manager says people often buy things they use only once, and she hopes this will save them money.
What is new at the library?|You can borrow objects as well as books|You can buy used books|You can take music lessons|You can keep books for longer
Why did the manager start this?|To help people spend less|To earn money for the library|To make space for books|To attract more tourists
B2
# Working from home was supposed to give us more free time. For some it has, but surveys suggest that many people simply work longer. Without a journey home to mark the end of the day, the laptop stays open 'just for a minute'. Some companies now switch off their email systems at night. Critics call this childish; supporters reply that adults have clearly not managed on their own.
Why do many home workers work longer?|Nothing clearly ends their working day|Their companies demand it|Their journeys take more time|They are paid by the hour
What do supporters of switching off email believe?|People fail to set limits themselves|Employees behave like children|Email is no longer useful|Companies should trust their staff
# When wolves returned to the valley, farmers feared the worst. Some sheep were indeed lost. Yet the deer, which had been eating every young tree, began to keep moving, and the forest slowly recovered. Birds came back, and the river banks, held by new roots, stopped collapsing. The farmers are still paid for lost animals, and few of them would call themselves wolf lovers, but fewer now want them gone.
How did the wolves help the forest?|They changed the behaviour of the deer|They ate the young trees|They drove the farmers away|They protected the sheep
How have the farmers' views changed?|They have become more accepting|They now love wolves|They are more afraid than before|They have not changed at all
# The painting hung in a school corridor for forty years before anyone looked at it closely. A visiting parent, who happened to restore art for a living, noticed the signature under a layer of dirt. It turned out to be worth more than the building. The school sold it, repaired the roof, and hung a copy in the same place. Pupils, the head teacher admits, haven't noticed the difference.
How was the painting's value discovered?|By chance, by a parent with expert knowledge|By a pupil who cleaned it|During repairs to the roof|By the head teacher
What does the last sentence suggest about the pupils?|They still pay it little attention|They prefer the original|They are angry about the sale|They know a lot about art
# Learning a language as an adult is often described as a lost cause. Children, we are told, absorb languages like sponges. But put an adult and a child in a classroom for the same number of hours and the adult usually learns faster. Children win in the long run because they are surrounded by the language all day and are not embarrassed by mistakes. The advantage, in other words, may have less to do with age than with circumstances.
What does the writer say about adults in classrooms?|They often progress faster than children|They cannot really learn languages|They need fewer mistakes|They learn exactly like children
What is the main idea of the text?|Conditions may matter more than age|Children should not study in classrooms|Adults should stop trying|Mistakes slow down learning
C1
# Nostalgia was once classed as a disease. Seventeenth-century doctors, observing homesick Swiss soldiers, prescribed leeches and, failing that, a return to the Alps. Today it is more likely to be prescribed than cured: advertisers have discovered that a customer steeped in fond memories is a customer less attentive to the price. That the past being evoked often never quite existed is, commercially speaking, beside the point.
What does the writer suggest about advertisers?|They exploit nostalgia to make buyers less careful|They try to cure homesickness|They give an accurate picture of the past|They are losing interest in nostalgia
What does 'beside the point' mean here?|Of no importance to sales|The main reason for success|A serious legal problem|Close to the truth
# It is tempting to read the collapse of the bridge as a failure of engineering. The inquiry found nothing of the sort. The design was sound, the steel was good, and the cracks had been reported three times. What failed was the journey of a piece of paper from one desk to another. Organisations, unlike bridges, seldom make a noise before they give way.
According to the inquiry, what caused the collapse?|Warnings were not acted upon|The steel was of poor quality|The design contained an error|The cracks were never noticed
What is the point of the last sentence?|Institutional failures are hard to notice|Bridges should be quieter|Organisations are stronger than bridges|Engineers rarely complain
# Her early novels were praised for their restraint, a word critics reach for when they suspect they are bored but fear they are missing something. The later books abandoned restraint altogether, and the same critics discovered, with visible relief, that they had preferred it all along. She is said to have kept both sets of reviews in the same drawer.
What does the writer imply about the critics?|They were not honest about their opinions|They understood her work perfectly|They always preferred the later books|They refused to review her
Why is the detail about the drawer included?|To hint that she saw how inconsistent they were|To show that she was untidy|To prove that the reviews were lost|To suggest she never read them
# Proponents of the four-day week point to trials in which output held steady. Sceptics note that the firms taking part had volunteered, and that a company confident enough to volunteer is hardly typical. Both are right, which is awkward for anyone hoping to settle the matter with data. The trials tell us that it can work; they are silent on whether it would.
What is the sceptics' objection?|The firms in the trials were not representative|Output fell during the trials|Workers did not want the change|The trials were too expensive
What is the writer's conclusion?|The evidence shows possibility, not general success|The four-day week should be adopted now|The trials were dishonest|The data has settled the debate
C2
# It is tempting to regard the diaries as a window on the age, and publishers have marketed them as such. Yet their author wrote with one eye firmly on posterity. Quarrels are smoothed over, debts go unmentioned, and rivals are praised with suspicious warmth. What the diaries offer is less a window than a portrait, commissioned and approved by the sitter.
What is the writer's main point about the diaries?|They show the author as he wished to be seen|They were written by someone else|They give an exact picture of the period|They should never have been published
Why is the praise of rivals called "suspicious"?|It was probably not honest|It was added by the publisher|The rivals did not exist|It is too short to be useful
# Economists are fond of saying that there is no such thing as a free lunch. The phrase has done sterling service, chiefly in the mouths of those who have already eaten. When a subsidy goes to a shipyard it is called investment. When it goes to a family it becomes, by some alchemy, dependence.
Who is the writer criticising?|People who judge help by who receives it|Families who depend on others|Workers in the shipyards|Restaurants that give food away
What does "by some alchemy" suggest here?|The change of name has no good reason|The process is scientific|The money turns into gold|The writer admires economists
# My grandmother held that a letter should be left overnight before it was posted. Half of hers, she claimed, never survived until morning. I think of this whenever I watch a message leave my phone in anger, two blue ticks appearing beside it like a pair of raised eyebrows. We have gained a great deal by abolishing the night between writing and sending. I am only no longer sure that it was wasted.
Why did half of the grandmother's letters not "survive until morning"?|She decided not to send them|They were lost in the post|Someone else destroyed them|She could not finish them
What does the writer feel about sending messages instantly?|Something useful may have been lost|It is better in every way|It should be forbidden|It is slower than people think
# The restoration has been called controversial, a word that lets everybody off the hook. To its defenders, the bright colours are what the painter intended, freed from centuries of candle smoke. To its detractors, the cleaners removed not only the dirt but the final layer of shading. Since neither camp can consult the painter, both have taken to quoting him instead.
What do the opponents of the restoration claim?|Part of the original work was lost|The colours are still too dark|The smoke damaged the painter's health|The work took too many centuries
What is the writer's attitude to the two sides?|Slightly mocking towards both|Fully behind the defenders|Fully behind the opponents|Angry with the painter`;

  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], out = { g: {}, l: {}, r: {} };
  const ask = ([q, ...opts]) => ({ q, opts });
  for (const [skill, text] of [['g', grammar], ['l', listening], ['r', reading]]) {
    let level = '';
    for (const line of text.trim().split('\n')) {
      if (LEVELS.includes(line)) { level = line; out[skill][level] = []; continue; }
      const list = out[skill][level], id = skill + level + '-' + list.length;
      if (skill === 'r') { if (line.startsWith('# ')) list.push({ id, text: line.slice(2), asks: [] }); else list[list.length - 1].asks.push(ask(line.split('|'))); continue; }
      const f = line.split('|');
      list.push(skill === 'l' ? { id, text: f[0], asks: [ask(f.slice(1))] } : { id, text: '', asks: [ask(f)] });
    }
  }
  return out;
})();

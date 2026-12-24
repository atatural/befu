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
weather|n|hava durumu|The weather is lovely today.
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
turn off|v|kapatmak|Please turn off the lights before you leave.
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
`,
B1: `
achieve|v|başarmak, elde etmek|You can achieve your goals with practice.
avoid|v|kaçınmak|Try to avoid sugar before bed.
improve|v|geliştirmek, iyileştirmek|I want to improve my English this year.
suggest|v|önermek|Can you suggest a good hotel?
complain|v|şikâyet etmek|The guests complain about the noise every night.
apologize|v|özür dilemek|I would like to apologize for being late.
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
run out of|v|tükenmek, bitirmek|We often run out of milk by Friday.
put off|v|ertelemek|Stop trying to put off your homework until Sunday.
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
`,
C1: `
alleviate|v|hafifletmek|This medicine should alleviate the pain.
undermine|v|zayıflatmak, baltalamak|Constant criticism can undermine a child's confidence.
scrutinize|v|didik didik incelemek|Lawyers will scrutinize every line of the contract.
mitigate|v|etkisini azaltmak|Trees help to mitigate the effects of heat.
advocate|v|savunmak, desteklemek|Many doctors advocate a plant-based diet.
elicit|v|ortaya çıkarmak, sağlamak|The question failed to elicit a response.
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
`
}).flatMap(([level, text]) => text.trim().split('\n').map(line => {
  const [en, pos, tr, ex] = line.split('|');
  return { en, pos, tr, ex, level };
}));

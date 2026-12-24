// Hazır kelimeler. Satır biçimi: kelime|tür|anlam|örnek cümle  (cümlede kelime yalın hâliyle geçmeli)
var WORDS = Object.entries({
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
`
}).flatMap(([level, text]) => text.trim().split('\n').map(line => {
  const [en, pos, tr, ex] = line.split('|');
  return { en, pos, tr, ex, level };
}));

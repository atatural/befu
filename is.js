// İş İngilizcesi: her konuda kalıplar (r10x), konuşma (d10x, sıra sende: k10x) ya da e-postalar (r11x).
// Kalıp: İngilizce|Türkçe   Soru: durum|doğru|yanlış|yanlış   Konuşma: kişi|İngilizce|Türkçe, ikinci konuşan öğrencidir.
// Kimlikler kayıtlarda durur, değiştirilmez.
var WORK = [
  { n: 101, title: 'Telefonda', about: 'Aramak, bağlatmak, mesaj bırakmak', phrases: `
Good morning, this is Deniz from Arden Travel.|Günaydın, ben Arden Travel'dan Deniz.
Could I speak to Ms Grant, please?|Grant Hanım'la görüşebilir miyim lütfen?
I'm calling about our order.|Siparişimiz için arıyorum.
Could you hold on a moment, please?|Bir dakika bekler misiniz lütfen?
I'm afraid she's in a meeting.|Maalesef şu an toplantıda.
Can I take a message?|Mesajınızı alabilir miyim?
Sorry, could you repeat that, please?|Affedersiniz, tekrar eder misiniz?
I'll call you back this afternoon.|Sizi öğleden sonra geri ararım.`, asks: `
Kendini tanıtarak telefona başlıyorsun. Ne dersin?|Hello, this is Deniz from Arden Travel.|Hello, here is Deniz from Arden Travel.|Hello, I am calling Deniz from Arden Travel.
Aranan kişi toplantıda. Arayana ne dersin?|I'm afraid he's in a meeting. Can I take a message?|He can't talk. Call later.|He has meeting now. What do you want?
Karşındakini duyamadın. Ne dersin?|Sorry, could you repeat that, please?|What? Say again.|Sorry, could you remember that, please?
Arayanı biraz bekletmen gerekiyor. Ne dersin?|Could you hold on a moment, please?|Could you hold me a moment, please?|Wait. I'm busy.
Sonra yeniden arayacağını söylüyorsun. Ne dersin?|I'll call you back this afternoon.|I'll call back you this afternoon.|I call you again back this afternoon.`,
    talkTitle: 'Yanlış tarih', talk: `
Emma|Good morning, Fennick Office Supplies. How can I help you?|Günaydın, Fennick Ofis Malzemeleri. Nasıl yardımcı olabilirim?
Deniz|Good morning. This is Deniz from Arden Travel. Could I speak to Mr Cole, please?|Günaydın. Ben Arden Travel'dan Deniz. Bay Cole ile görüşebilir miyim lütfen?
Emma|I'm afraid he's out of the office today. Can I help?|Maalesef bugün ofis dışında. Ben yardımcı olabilir miyim?
Deniz|I hope so. I'm calling about our order. It was supposed to arrive on Monday.|Umarım. Siparişimiz için arıyorum. Pazartesi gelmesi gerekiyordu.
Emma|Let me check. I'm sorry, we had the wrong date. It will be with you tomorrow morning.|Bakayım. Özür dilerim, tarihi yanlış yazmışız. Yarın sabah elinizde olur.
Deniz|Tomorrow is fine. Could you send me an email to confirm that, please?|Yarın olur. Bunu doğrulayan bir e-posta gönderir misiniz lütfen?
Emma|Of course. I'll do it right away.|Elbette. Hemen gönderiyorum.
Deniz|Thank you for your help. Have a nice day.|Yardımınız için teşekkürler. İyi günler.`, talkAsks: `
Deniz neden arıyor?|Siparişi gelmediği için|Yeni bir sipariş vermek için|Siparişini iptal etmek için
Sorun neymiş?|Tarih yanlış yazılmış|Sipariş kaybolmuş|Ödeme yapılmamış
Deniz ne istiyor?|Teslimatı doğrulayan bir e-posta|Bay Cole'un cep telefonu|Parasının geri verilmesini` },
  { n: 102, title: 'Toplantıda', about: 'Söz almak, fikir belirtmek, karşı çıkmak', phrases: `
Shall we get started?|Başlayalım mı?
The aim of today's meeting is to agree on a budget.|Bugünkü toplantının amacı bütçe üzerinde anlaşmak.
Could I add something here?|Burada bir şey ekleyebilir miyim?
I see your point, but I'm not sure it's possible.|Demek istediğinizi anlıyorum ama mümkün olduğundan emin değilim.
What do you think, Sara?|Sen ne düşünüyorsun Sara?
Let's move on to the next point.|Sonraki maddeye geçelim.
Could you clarify what you mean by that?|Bununla ne demek istediğinizi açar mısınız?
So, to sum up, we need two more weeks.|Kısacası, iki haftaya daha ihtiyacımız var.`, asks: `
Biri konuşurken kibarca araya girmek istiyorsun. Ne dersin?|Could I add something here?|Stop, I have something.|I want add something here.
Bir fikre katılmıyorsun ama kırıcı olmak istemiyorsun. Ne dersin?|I see your point, but I'm not sure it's possible.|You are wrong. It's not possible.|I am not agree with you.
Gündemde sıradaki konuya geçiyorsun. Ne dersin?|Let's move on to the next point.|Let's move out to the next point.|Let's to pass the next point.
Söylenen şey sana belirsiz geldi. Ne dersin?|Could you clarify what you mean by that?|Could you clarify what do you mean by that?|I don't understand you. Speak clearly.
Toplantıyı özetliyorsun. Nasıl başlarsın?|So, to sum up, we need two more weeks.|So, in the end point, we need two more weeks.|So, for a summary up, we need two more weeks.`,
    talkTitle: 'Süre yetmiyor', talk: `
Sara|Right, shall we get started? The first point is the new website.|Evet, başlayalım mı? İlk madde yeni web sitesi.
Kerem|Could I add something before we begin? The designer is ill this week.|Başlamadan bir şey ekleyebilir miyim? Tasarımcı bu hafta hasta.
Sara|I see. Can we still finish by the end of the month?|Anladım. Yine de ay sonuna kadar bitirebilir miyiz?
Kerem|To be honest, I don't think so. We need at least two more weeks.|Açıkçası sanmıyorum. En az iki haftaya daha ihtiyacımız var.
Sara|That's a problem. The client expects it on the thirtieth.|Bu bir sorun. Müşteri ayın otuzunda bekliyor.
Kerem|I see your point, but we could deliver the main pages first and the rest later.|Demek istediğini anlıyorum ama önce ana sayfaları, kalanını sonra teslim edebiliriz.
Sara|That sounds reasonable. Can you write to the client today?|Mantıklı geliyor. Bugün müşteriye yazabilir misin?
Kerem|Sure. I'll send you a draft before lunch.|Tabii. Öğleden önce sana bir taslak gönderirim.`, talkAsks: `
İş neden gecikiyor?|Tasarımcı hasta olduğu için|Müşteri fikrini değiştirdiği için|Bütçe yetmediği için
Kerem ne öneriyor?|Önce ana sayfaları teslim etmeyi|Başka bir tasarımcı bulmayı|Projeyi iptal etmeyi
Kerem öğleden önce ne yapacak?|Sara'ya bir taslak gönderecek|Müşteriyle buluşacak|Web sitesini bitirecek` },
  { n: 103, title: 'E-posta yazmak', about: 'Resmî ve samimi e-postalar', phrases: `
Dear Ms Grant,|Sayın Grant,
I'm writing to ask about your prices.|Fiyatlarınızı sormak için yazıyorum.
Please find the report attached.|Raporu ekte bulabilirsiniz.
Could you let me know by Friday?|Cumaya kadar bana haber verebilir misiniz?
I'm sorry for the delay in replying.|Geç yanıt verdiğim için özür dilerim.
Just a quick reminder about tomorrow's meeting.|Yarınki toplantı için kısa bir hatırlatma.
I look forward to hearing from you.|Yanıtınızı bekliyorum.
Kind regards,|Saygılarımla,`, asks: `
Tanımadığın bir müdüre yazıyorsun: Helen Grant. Nasıl başlarsın?|Dear Ms Grant,|Dear Ms Helen,|Hey Helen!
E-postaya bir rapor ekledin. Ne yazarsın?|Please find the report attached.|Please find the attached in report.|I put a file, look at it.
Cumaya kadar cevap istiyorsun. Ne yazarsın?|Could you let me know by Friday?|Could you let me know until Friday?|Tell me on Friday the latest.
E-postanın son cümlesi hangisi olabilir?|I look forward to hearing from you.|I look forward to hear from you.|I wait your answer.
Geç yanıt verdin. Nasıl başlarsın?|I'm sorry for the delay in replying.|I'm sorry for reply late.|Sorry, I was busy, you know.` },
  { n: 104, title: 'Tanışma ve sohbet', about: 'El sıkışmak, havadan sudan konuşmak', phrases: `
Nice to meet you. I'm Deniz.|Tanıştığımıza memnun oldum. Ben Deniz.
What do you do?|Ne iş yapıyorsunuz?
I work in marketing.|Pazarlamada çalışıyorum.
I'm in charge of the Ankara office.|Ankara ofisinden ben sorumluyum.
How was your flight?|Yolculuğunuz nasıldı?
Is this your first time in Istanbul?|İstanbul'a ilk gelişiniz mi?
Here's my card.|Buyurun, kartım.
It was great talking to you.|Sizinle konuşmak çok güzeldi.`, asks: `
Tanıştığın kişinin mesleğini soruyorsun. Ne dersin?|What do you do?|What are you doing?|What is your work do?
Bir bölümden sorumlu olduğunu söylüyorsun. Ne dersin?|I'm in charge of the Ankara office.|I'm responsible from the Ankara office.|I'm the charge of the Ankara office.
Havaalanından gelen konuğunla sohbet açıyorsun. Ne dersin?|How was your flight?|How much money do you make?|How did you your flight?
Hangi alanda çalıştığını söylüyorsun. Ne dersin?|I work in marketing.|I work at the marketing sector field.|I am working marketing.
Sohbeti kibarca bitiriyorsun. Ne dersin?|It was great talking to you.|Okay, I'm going. Bye.|It was great to talking you.`,
    talkTitle: 'Fuarda', talk: `
Paul|Hello, is this seat free?|Merhaba, burası boş mu?
Deniz|Yes, please sit down. I'm Deniz, from Arden Travel.|Evet, buyurun oturun. Ben Deniz, Arden Travel'dan.
Paul|Nice to meet you, Deniz. Paul Reed. I run a small hotel in Scotland.|Memnun oldum Deniz. Paul Reed. İskoçya'da küçük bir otel işletiyorum.
Deniz|Really? That sounds interesting. Is this your first time in Istanbul?|Gerçekten mi? İlginçmiş. İstanbul'a ilk gelişiniz mi?
Paul|No, my third, but I've never had time to see the city.|Hayır, üçüncü ama şehri gezmeye hiç vaktim olmadı.
Deniz|You should stay for the weekend. I can recommend a few places.|Hafta sonu kalmalısınız. Birkaç yer önerebilirim.
Paul|That's very kind. So, what do you do at Arden?|Çok naziksiniz. Peki siz Arden'da ne iş yapıyorsunuz?
Deniz|I'm in charge of group tours. Actually, we're looking for hotels in Scotland. Here's my card.|Grup turlarından sorumluyum. Aslında biz de İskoçya'da otel arıyoruz. Buyurun, kartım.`, talkAsks: `
Paul ne iş yapıyor?|Küçük bir otel işletiyor|Tur rehberliği yapıyor|Seyahat dergisinde yazıyor
Paul İstanbul'u gezmiş mi?|Hayır, vakti olmamış|Evet, üç kez gezmiş|Hayır, ilk kez geliyor
Deniz neden kartını veriyor?|Şirketi İskoçya'da otel aradığı için|Paul ona iş teklif ettiği için|Paul turlarına katılmak istediği için` },
  { n: 105, title: 'Sunum yapmak', about: 'Açılış, geçiş, soru almak', phrases: `
Thank you all for coming.|Hepinize geldiğiniz için teşekkürler.
Today I'd like to talk about our new product.|Bugün yeni ürünümüzden söz etmek istiyorum.
I've divided my talk into three parts.|Konuşmamı üç bölüme ayırdım.
As you can see on this slide, sales have doubled.|Bu slaytta gördüğünüz gibi satışlar iki katına çıktı.
This brings me to my next point.|Bu da beni sonraki konuya getiriyor.
Feel free to ask questions at any time.|İstediğiniz zaman soru sorabilirsiniz.
That's a good question. Let me check and get back to you.|Güzel soru. Kontrol edip size döneyim.
Thank you for listening.|Dinlediğiniz için teşekkürler.`, asks: `
Sunumun konusunu söylüyorsun. Ne dersin?|Today I'd like to talk about our new product.|Today I'd like to talk our new product.|Today I will tell you our new product.
Dinleyicinin dikkatini slayta çekiyorsun. Ne dersin?|As you can see on this slide, sales have doubled.|As you see it in this slide, sales are double.|Look here. Sales doubled.
Cevabını bilmediğin bir soru geldi. Ne dersin?|That's a good question. Let me check and get back to you.|I don't know. Next question.|That's a good question. Let me check and turn back to you.
Konuşmanın bölümlerini anlatıyorsun. Ne dersin?|I've divided my talk into three parts.|I've divided my talk to three part.|My talk is having three parts.
Sunumu bitiriyorsun. Ne dersin?|Thank you for listening.|Thank you for listen.|Thank you for your listening me.`,
    talkTitle: 'Zor bir soru', talk: `
Emma|Thanks for the presentation. Could I ask a question about the price?|Sunum için teşekkürler. Fiyatla ilgili bir soru sorabilir miyim?
Kerem|Of course. Please go ahead.|Elbette. Buyurun.
Emma|You said the new model is cheaper to run. How much cheaper, exactly?|Yeni modelin kullanımının daha ucuz olduğunu söylediniz. Tam olarak ne kadar?
Kerem|As you can see on this slide, it uses about thirty per cent less energy.|Bu slaytta gördüğünüz gibi, yaklaşık yüzde otuz daha az enerji harcıyor.
Emma|And is that in all countries, or only in Turkey?|Peki bu bütün ülkelerde mi, yoksa yalnızca Türkiye'de mi böyle?
Kerem|That's a good question. I only have the figures for Turkey with me. Let me check and get back to you.|Güzel soru. Yanımda yalnızca Türkiye'nin rakamları var. Kontrol edip size döneyim.
Emma|Great. Could you email them to me?|Harika. Bana e-postayla gönderebilir misiniz?
Kerem|Certainly. You'll have them by the end of the day.|Tabii. Gün sonuna kadar elinizde olur.`, talkAsks: `
Emma neyi soruyor?|Yeni modelin ne kadar tasarruf ettiğini|Yeni modelin ne zaman satışa çıkacağını|Yeni modelin kaç renginin olduğunu
Kerem ikinci soruya neden hemen cevap veremiyor?|Yanında yalnızca Türkiye'nin rakamları olduğu için|Soruyu anlamadığı için|Rakamlar gizli olduğu için
Kerem ne zaman yanıt verecek?|Gün bitmeden|Gelecek hafta|Sunumun sonunda` },
  { n: 106, title: 'İş görüşmesi', about: 'Kendini anlatmak, soru sormak', phrases: `
I have five years of experience in sales.|Satışta beş yıllık deneyimim var.
I'm currently working for a software company.|Şu an bir yazılım şirketinde çalışıyorum.
I'm responsible for a team of six.|Altı kişilik bir ekipten sorumluyum.
One of my strengths is staying calm under pressure.|Güçlü yanlarımdan biri baskı altında sakin kalmak.
I'm still working on my public speaking.|Topluluk önünde konuşmamı hâlâ geliştiriyorum.
I'd like to work in an international team.|Uluslararası bir ekipte çalışmak isterim.
What would a typical day look like?|Sıradan bir gün nasıl geçer?
When can I expect to hear from you?|Sizden ne zaman haber alabilirim?`, asks: `
Deneyimini anlatıyorsun. Ne dersin?|I have five years of experience in sales.|I have five years experiences on sales.|I am five years in the sales experience.
Zayıf yanını soruyorlar. Hangisi iyi bir cevap?|I'm still working on my public speaking.|I have no weaknesses.|I'm always late, sorry.
Sorumluluğunu anlatıyorsun. Ne dersin?|I'm responsible for a team of six.|I'm responsible from a team of six.|I'm responsible a team of six.
Görüşmenin sonunda sonucu soruyorsun. Ne dersin?|When can I expect to hear from you?|So, did I get the job or not?|When can I expect hearing you?
Şu anki işini anlatıyorsun. Ne dersin?|I'm currently working for a software company.|I'm actually working for a software company since 2022.|I'm currently work for a software company.`,
    talkTitle: 'Kendinden söz et', talk: `
Ms Grant|Thank you for coming in. Could you tell me a little about yourself?|Geldiğiniz için teşekkürler. Bana biraz kendinizden söz eder misiniz?
Elif|Of course. I have five years of experience in sales, and I'm currently working for a software company.|Elbette. Satışta beş yıllık deneyimim var ve şu an bir yazılım şirketinde çalışıyorum.
Ms Grant|Why would you like to leave your job?|İşinizden neden ayrılmak istiyorsunuz?
Elif|I've learned a lot there, but I'd like to work in an international team.|Orada çok şey öğrendim ama uluslararası bir ekipte çalışmak isterim.
Ms Grant|I see. And how do you deal with difficult customers?|Anlıyorum. Peki zor müşterilerle nasıl başa çıkıyorsunuz?
Elif|I listen first. Most people calm down when they feel that somebody understands the problem.|Önce dinlerim. Çoğu insan, birinin sorunu anladığını hissedince sakinleşir.
Ms Grant|Good answer. Do you have any questions for me?|Güzel cevap. Bana sormak istediğiniz bir şey var mı?
Elif|Yes. What would a typical day look like in this job?|Evet. Bu işte sıradan bir gün nasıl geçer?`, talkAsks: `
Elif neden iş değiştirmek istiyor?|Uluslararası bir ekipte çalışmak için|Daha az çalışmak için|Müdürüyle anlaşamadığı için
Elif zor müşterilere önce ne yapıyor?|Onları dinliyor|Müdürüne gönderiyor|İndirim öneriyor
Elif sonunda ne soruyor?|İşte sıradan bir günün nasıl geçtiğini|Maaşın ne kadar olduğunu|Ne zaman başlayacağını` }
];
// E-postalar üçüncü konudadır. Satır: İngilizce|Türkçe, boş satır yeni paragraf.
var WORK_MAILS = [
  { id: 'r111', title: 'Fiyat isteyen resmî e-posta', words: ['price', 'hotel', 'group', 'breakfast'], text: `
Dear Mr Reed,|Sayın Reed,

It was a pleasure to meet you in Istanbul last week.|Geçen hafta İstanbul'da sizinle tanışmak bir zevkti.
I'm writing to ask about prices for a group of eighteen people.|On sekiz kişilik bir grup için fiyatları sormak üzere yazıyorum.
We would like to stay at your hotel for three nights in May.|Mayısta otelinizde üç gece kalmak istiyoruz.

Could you tell me whether breakfast is included?|Kahvaltının dahil olup olmadığını söyler misiniz?
Two of our guests also need rooms on the ground floor.|Konuklarımızdan ikisinin de zemin katta odaya ihtiyacı var.
We need to decide by 10 March, so I would be grateful for an early reply.|10 Mart'a kadar karar vermemiz gerekiyor, bu yüzden erken yanıtlarsanız sevinirim.

Kind regards,|Saygılarımla,
Deniz Kaya|Deniz Kaya`, asks: `
Deniz neden yazıyor?|Grup için fiyat öğrenmek için|Rezervasyonunu iptal etmek için|Paul'u İstanbul'a çağırmak için
İki konuğun özel isteği ne?|Zemin katta oda|Sessiz bir oda|Kahvaltısız fiyat
10 Mart'ın önemi ne?|Karar vermeleri gereken son gün|Otele varacakları gün|Paul ile tanıştıkları gün` },
  { id: 'r112', title: 'İş arkadaşına kısa e-posta', words: ['meeting', 'office', 'mistake', 'report'], text: `
Hi Sara,|Selam Sara,

Just a quick reminder about tomorrow's meeting.|Yarınki toplantı için kısa bir hatırlatma.
We've moved it from ten to half past eleven because the client's train doesn't arrive until eleven.|Müşterinin treni ancak on birde geleceği için saati ondan on bir buçuğa aldık.
It's still in the small meeting room.|Yine küçük toplantı odasında.

I've attached the report, but the figures on page four aren't final yet.|Raporu ekledim ama dördüncü sayfadaki rakamlar henüz kesin değil.
Could you check them before you leave the office today?|Bugün ofisten çıkmadan onlara bakabilir misin?
If you find a mistake, just change it and let me know.|Bir hata bulursan düzelt, bana da haber ver.

Thanks a lot,|Çok teşekkürler,
Kerem|Kerem`, asks: `
Toplantıda ne değişti?|Saati|Yeri|Günü
Kerem Sara'dan ne istiyor?|Dördüncü sayfadaki rakamlara bakmasını|Müşteriyi istasyondan almasını|Raporu müşteriye göndermesini
Sara hata bulursa ne yapmalı?|Düzeltip Kerem'e haber vermeli|Raporu baştan yazmalı|Toplantıyı ertelemeli` }
];
(function () {
  const rows = s => s.trim().split('\n').map(l => l.split('|'));
  const asks = s => rows(s).map(([q, ...opts]) => ({ q, opts }));
  for (const w of WORK) {
    w.set = { id: 'r' + w.n, title: w.title, phrases: true, paras: rows(w.phrases).map(([en, tr]) => [{ en, tr }]), asks: asks(w.asks) };
    w.talk = w.talk ? { id: 'd' + w.n, title: w.talkTitle, paras: rows(w.talk).map(([who, en, tr]) => [{ who, en, tr }]), asks: asks(w.talkAsks) } : null;
  }
  for (const m of WORK_MAILS) {
    m.paras = m.text.trim().split('\n\n').map(p => rows(p).map(([en, tr]) => ({ en, tr }))); m.asks = asks(m.asks);
  }
})();

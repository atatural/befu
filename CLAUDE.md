# Befu

İngilizce öğrenme uygulaması (PWA), derleme adımı ve kütüphane yok. `main` dalına giden her şey GitHub Pages ile https://befu.tr adresinde yayına girer. Depo herkese açıktır: gizli anahtar, SQL ya da kişisel bilgi eklenmez.

- Bir dosya değişince `sw.js` içindeki `VERSION` artırılır, yoksa telefonlar yeni sürümü almaz.
- `app.js` ekranlar, `engine.js` kelime adımları, `canli.css` ve `canli.js` hareket, kutlama ve bölüm renkleri, `ders.js` ders kuralları, `dersler.js` ders içeriği (biçimi dosyanın başında), `okuma.js` ünitelerin okuma parçaları, `dinleme.js` dinleme ve konuşma diyalogları, `konusma.js` konuşma testi, günün konuşması ve 0-10 puanlar, `sahne.js` ders sonundaki iki replikli sahneler, `ielts.js` IELTS tarzı alıştırmalar, `is.js` iş İngilizcesi, `telaffuz.js` karışan sesler (`l…`), `yazma.js` yazma görevleri ve hata denetimi, `sohbet.js` yapay zekâ ile sohbet, sesli sohbet modu, sohbetlerin gelişim kaydı (`c…`, serbest sohbette Jack'in hatırlayacağı tek cümlelik `recall` notu da burada), anlaşılmayan sözlerin kulak çalışması (`Echo`, `j…`) ve sohbetle seviye tespiti (sunucu işlevi gizli `befu-ozel` deposunda), `ses.js` kesintisiz sesli sohbette mikrofon, sözün bittiğini anlama ve cevabı çalma, `eksik.js` kişinin eksikleri, ona özel üç adımlı çalışma, ana ekrandaki hatalardan dersler (`Gap.courses`) ve gerekçeli kelime önerileri (konu kimlikleri sunucudaki `GAPS` ile aynı olmalı), `hafta.js` haftalık özet, `profil.js` profilin yalnızca sahibine görünen kısmı (`b1`), `sinav.js` ve `sorular.js` seviye sınavı, `sync.js` eşitleme, `api.js` Supabase.
- Giriş yapmayan kişi önce `gate()` ekranını görür. Google düğmesi, Supabase'de Google açıksa kendiliğinden çıkar.
- `words.js` içinde bir anlam ya da örnek cümle değişince eski hâli `OLD_WORDS` listesine eklenir, yoksa kelimeyi önceden ekleyenler düzeltmeyi görmez.
- Yeni soru yalnızca dersin sonuna eklenir, çünkü kimliği sırasıdır. Derste geçen kelimeler `words.js` içinde olmalıdır.
- Her işin tek bir yeri vardır: Dersler (kurallar), Kelimeler (liste ve ekleme), Pratik (`work()`: konuşma, dinleme, okuma, yazma, hatalar, iş), Testler (ölçme), Profil (gelişim, notlar, arkadaşlar). Ana ekranda yalnızca günün planı, bölüm kartları (`areas()`) ve bekleyenler durur. Yeni özellik bir bölümdeki `area()` kutusuna girer.

## Kontrol

- `node araclar/ders-kontrol.js` ders içeriğini ve akışını denetler. Ders değişince çalıştırılır.
- `node araclar/testler.js` bütün testleri çalıştırır, tek test için `node araclar/testler.js ders`. Kod ya da içerik değişince çalıştırılır. Node olmayan macOS'ta aynı işi `sh tests/run.sh` yapar.
- `node araclar/sahte-sunucu.js 8790` uygulamayı bellekteki taklit hesap sunucusuyla açar. Hesap akışları gerçek Supabase yerine bununla denenir.

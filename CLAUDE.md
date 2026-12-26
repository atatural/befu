# Befu

İngilizce öğrenme uygulaması (PWA), derleme adımı ve kütüphane yok. `main` dalına giden her şey GitHub Pages ile https://befu.tr adresinde yayına girer. Depo herkese açıktır: gizli anahtar, SQL ya da kişisel bilgi eklenmez.

- Bir dosya değişince `sw.js` içindeki `VERSION` artırılır, yoksa telefonlar yeni sürümü almaz.
- `app.js` ekranlar, `engine.js` kelime adımları, `ders.js` ders kuralları, `dersler.js` ders içeriği (biçimi dosyanın başında), `sinav.js` ve `sorular.js` seviye sınavı, `sync.js` eşitleme, `api.js` Supabase.
- Giriş yapmayan kişi önce `gate()` ekranını görür. Google düğmesi, Supabase'de Google açıksa kendiliğinden çıkar.
- Yeni soru yalnızca dersin sonuna eklenir, çünkü kimliği sırasıdır. Derste geçen kelimeler `words.js` içinde olmalıdır.

## Kontrol

- `node araclar/ders-kontrol.js` ders içeriğini ve akışını denetler. Ders değişince çalıştırılır.
- `sh tests/run.sh` bütün testleri çalıştırır (yalnız macOS, sistemin kendi JavaScript motoruyla, kurulum istemez). Tek test: `jsc tests/ders.test.js`, `jsc` yolu `run.sh` içinde. Kod ya da içerik değişince çalıştırılır.
- `node araclar/sahte-sunucu.js 8790` uygulamayı bellekteki taklit hesap sunucusuyla açar. Hesap akışları gerçek Supabase yerine bununla denenir.

#!/bin/sh
# macOS'un kendi JavaScript motoruyla çalışır, kurulum gerekmez.
cd "$(dirname "$0")/.." || exit 1
J=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
"$J" tests/engine.test.js && "$J" tests/sync.test.js && "$J" tests/sozluk.test.js && "$J" tests/sinav.test.js && "$J" tests/ders.test.js && "$J" tests/okuma.test.js && "$J" tests/dinleme.test.js && "$J" tests/konusma.test.js && "$J" tests/sahne.test.js && "$J" tests/ielts.test.js && "$J" tests/is.test.js && "$J" tests/telaffuz.test.js && "$J" tests/yazma.test.js && "$J" tests/sohbet.test.js && "$J" tests/ses.test.js && "$J" tests/eksik.test.js && "$J" tests/hafta.test.js && "$J" tests/profil.test.js

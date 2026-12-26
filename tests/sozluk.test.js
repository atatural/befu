// Çalıştırmak için: tests/run.sh
load('engine.js'); load('sozluk.js');
let failed = 0, passed = 0;
function eq(name, got, want) {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  if (g === w) passed++; else { failed++; print('HATA  ' + name + '\n  gelen: ' + g + '\n  beklenen: ' + w); }
}
const text = l => l.map(x => x.text);
const happy = `==English==
===Adjective===
{{en-adj}}
# Having a feeling of [[joy]].
====Translations====
{{trans-top-see|contented, joyous|content}}
* Swedish: {{t+|sv|glad}}
* Turkish: {{t+|tr|mutlu}}, {{t|tr|[[mesut]]}}
*: Ottoman Turkish: {{t|ota|سرخوش|tr=sarhoş}}
{{trans-bottom}}
{{trans-top|id=x|fortunate, lucky}}
* Turkish: {{tt+|tr|şanslı}}
{{trans-bottom}}
{{checktrans-top}}
* Turkish: {{t|tr|yanlış}}
{{trans-bottom}}

==Swedish==
# [[x]]`;
let r = Sozluk.read('happy', happy, '', '');
eq('her anlamın ilki önce, denetlenmemişler dışarıda', text(r.toTr), ['mutlu', 'şanslı', 'mesut']);
eq('tür ve açıklama', [r.toTr[0].kind, r.toTr[1].hint], ['sıfat', 'fortunate, lucky']);
eq('İngilizce', [r.english, r.turkish], [true, false]);

r = Sozluk.read('kazmak', '==Turkish==\n===Verb===\n# {{lb|tr|transitive}} to [[dig]] (a hole)\n#: {{ux|tr|örnek}}\n# {{infl of|tr|kaz}}', '',
  '==Türkçe==\n===Eylem===\n# [[toprak|toprağı]] oymak\n====Çeviriler====\n{{Üst|tip=çeviriler}}\n*İngilizce: {{ç|en|dig}}, {{ç|en|excavate}}\n*Rusça: {{ç|ru|рыть}}\n{{Alt}}');
eq('Türkçeden İngilizceye, tekrar yok', text(r.toEn), ['to dig', 'excavate']);
eq('Türkçe', [r.english, r.turkish], [false, true]);

r = Sozluk.read('recieve', '==English==\n===Verb===\n# {{misspelling of|en|receive}}', '', '');
eq('bilinen yanlış yazım', [r.english, r.wrong, r.toTr], [false, 'receive', []]);
eq('çekimli hâl', Sozluk.points('# {{infl of|en|go||past}}'), { base: 'go' });
eq('çoğul', Sozluk.points('# {{plural of|en|city}}'), { base: 'city' });
r = Sozluk.read('try on', '', '', '==İngilizce==\n===Eylem===\n# [[denemek]], [[prova etmek]]');
eq('Türkçe Vikisözlük tanımı', text(r.toTr), ['denemek', 'prova etmek']);
r = Sozluk.read('yok', '', '', '');
eq('hiçbir yerde yok', [r.english, r.turkish, r.toTr, r.toEn], [false, false, [], []]);
eq('harf farkı', [Sozluk.distance('recieve', 'receive'), Sozluk.distance('borow', 'borrow'), Sozluk.distance('a', 'a')], [1, 1, 0]);
print(`sözlük: ${passed} geçti, ${failed} hata`);
if (failed) quit(1);

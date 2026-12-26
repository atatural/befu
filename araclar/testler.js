// tests/ klasöründeki testleri Node ile çalıştırır (Windows, macOS, Linux). macOS'ta tests/run.sh de aynı testleri çalıştırır.
// Kullanım: node araclar/testler.js          hepsi
//           node araclar/testler.js ders     yalnız tests/ders.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), dir = path.join(root, 'tests');
const only = process.argv[2], files = fs.readdirSync(dir).filter(f => f.endsWith('.test.js') && (!only || f === only + '.test.js'));
if (!files.length) { console.log('Test bulunamadı'); process.exit(1); }
class Quit extends Error {}
let bad = 0;
for (const f of files) {
  const read = p => fs.readFileSync(path.resolve(root, p), 'utf8');
  // Testlerin beklediği jsc işlevleri
  const ctx = vm.createContext({ print: (...a) => console.log(...a), readFile: read, read, quit: code => { throw new Quit(String(code || 0)); } });
  ctx.load = p => vm.runInContext(read(p), ctx, { filename: p });
  try { ctx.load('tests/' + f); }
  catch (e) { if (!(e instanceof Quit)) { console.log(f, 'çöktü:', e && e.stack || e); bad++; } else if (e.message !== '0') bad++; }
}
process.exit(bad ? 1 : 0);

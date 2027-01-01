// Kesintisiz sesli sohbet: sözün başını ve sonunu bulma, WAV yazma
load('ses.js');
let passed = 0, failed = 0;
function eq(name, got, want) { if (JSON.stringify(got) === JSON.stringify(want)) passed++; else { failed++; print('HATA  ' + name + '  ' + JSON.stringify(got) + '  beklenen ' + JSON.stringify(want)); } }
const F = 85, run = (v, ...parts) => { const out = []; for (const [level, ms] of parts) for (let t = 0; t < ms; t += F) { const w = v.push(level, F); if (w && w !== 'in') out.push(w); } return out; };
eq('sessizlik söz değil', run(Ses.Vad(), [.002, 20000]), []);
eq('söz biter', run(Ses.Vad(), [.002, 1000], [.08, 2000], [.002, 2000]), ['on', 'end']);
eq('düşünürken kesmez', run(Ses.Vad(), [.002, 1000], [.08, 1000], [.002, 1200], [.08, 1000], [.002, 2000]), ['on', 'end']);
eq('kısa tıkırtı', run(Ses.Vad(), [.002, 1000], [.2, 85], [.002, 2000]), []);
eq('öksürük söz sayılmaz', run(Ses.Vad(), [.002, 1000], [.2, 250], [.002, 2000]), ['on', 'drop']);
eq('kısa cevap duyulur', run(Ses.Vad(), [.002, 1000], [.06, 425], [.002, 2000]), ['on', 'end']);
eq('gürültülü oda', run(Ses.Vad(), [.01, 5000], [.013, 5000], [.1, 1500], [.012, 2000]), ['on', 'end']);
eq('hiç susmayan ses sonunda biter', run(Ses.Vad(), [.002, 1000], [.08, 29000]).slice(0, 2), ['on', 'end']);
{ const v = Ses.Vad(); run(v, [.002, 1000], [.08, 1000]); v.reset(); eq('sıfırlama', run(v, [.002, 3000]), []); }
const w = Ses.wav([new Float32Array(48000).fill(.5), new Float32Array(48000).fill(-2)], 48000), d = new DataView(w.buffer), str = (a, n) => String.fromCharCode(...w.subarray(a, a + n));
eq('wav başlığı', [str(0, 4), str(8, 8), d.getUint32(24, true), d.getUint32(40, true), w.length], ['RIFF', 'WAVEfmt ', 16000, 64000, 64044]);
eq('wav sesi', [d.getInt16(44, true), d.getInt16(w.length - 2, true)], [16383, -32767]);
eq('düşük hız olduğu gibi kalır', new DataView(Ses.wav([new Float32Array(80)], 8000).buffer).getUint32(24, true), 8000);
{ const q = new DataView(Ses.wav([new Float32Array(240)], 24000, 48000).buffer); eq('saklanan söz kendi hızında kalır', [q.getUint32(24, true), q.getUint32(40, true)], [24000, 480]); }
{ const f = Ses.Frames(), u = new Uint8Array([2, 0, 0, 0, 7, 8, 1, 0, 0, 0, 9, 3, 0]), got = [];
  for (let i = 0; i < u.length; i += 3) f(u.subarray(i, i + 3)).forEach(x => got.push([...x])); eq('cümleler ayrılır', got, [[7, 8], [9]]);
  eq('yarım kalan beklenir', f(new Uint8Array([0, 0, 4, 5, 6])).map(x => [...x]), [[4, 5, 6]]); eq('tek seferde', Ses.Frames()(u).length, 2); }
{ const a = Ses.wav([new Float32Array(10)], 24000, 24000), j = Ses.join([a, a]), v = new DataView(j.buffer); eq('cümleler tek sese dönüşür', [j.length, v.getUint32(40, true), v.getUint32(4, true), Ses.join([])], [84, 40, 76, null]); }
print(`ses: ${passed} geçti, ${failed} hata`);
if (failed) throw new Error('test başarısız');

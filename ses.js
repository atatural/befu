// Kesintisiz sesli sohbetin kulağı ve ağzı. Mikrofon bir kez dokununca açılır ve sohbet bitene kadar açık kalır.
// Kişinin sustuğunu Vad anlar, söz 16 kHz WAV olarak sunucuya gider. Gelen ses aynı ses bağlamında çalınır, böylece iPhone yeniden dokunma istemez.
var Ses = (function () {
  const RATE = 16000;
  // Söz ne zaman başladı, ne zaman bitti? Her parçanın gürlüğüne bakar, odanın gürültüsünü kendisi öğrenir. Süreler milisaniyedir.
  function Vad({ start = 120, quiet = 1500, least = 350, most = 28000 } = {}) {
    let floor = .004, on = false, loud = 0, still = 0, long = 0, voiced = 0;
    return {
      // Döner: '' bekliyor, 'on' söz başladı, 'in' sürüyor, 'end' bitti, 'drop' söz değilmiş
      push(level, ms) {
        const high = level > Math.max(.011, floor * (on ? 2 : 3));
        if (!on) {
          if (!high) { floor += (level - floor) * .08; loud = 0; return ''; }
          floor += (Math.min(level, .05) - floor) * .004; loud += ms; if (loud < start) return '';
          on = true; still = 0; long = voiced = loud; return 'on';
        }
        long += ms; if (high) { voiced += ms; still = 0; } else still += ms;
        if (still < quiet && long < most) return 'in';
        const said = voiced >= least; on = false; loud = 0; if (long >= most) floor = Math.max(floor, level / 2); return said ? 'end' : 'drop';
      },
      reset() { on = false; loud = still = long = voiced = 0; }
    };
  }
  function thin(x, from, to = RATE) { // düşük örnekleme hızına, aradakilerin ortalamasıyla iner
    const step = from / to; if (step <= 1) return x; const out = new Float32Array(Math.floor(x.length / step));
    for (let i = 0; i < out.length; i++) { const a = Math.floor(i * step), b = Math.min(x.length, Math.floor((i + 1) * step)); let s = 0; for (let j = a; j < b; j++) s += x[j]; out[i] = s / Math.max(1, b - a); }
    return out;
  }
  function wav(parts, from, to = RATE) {
    const all = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let at = 0; for (const p of parts) { all.set(p, at); at += p.length; }
    const x = thin(all, from, to), rate = Math.min(to, from), v = new DataView(new ArrayBuffer(44 + x.length * 2)), str = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
    return new Uint8Array(v.buffer);
  }
  function b64(u) { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }

  let now = null; // açık olan sohbetin sesi
  const can = () => typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  // Dokunma sırasında çağrılmalıdır. level: anlık gürlük, state: söz başladı mı, said: biten sözün WAV hâli, lost: mikrofon elden gitti
  async function open({ level, state, said, lost }) {
    stop(); const me = now = { on: false, ctx: new (window.AudioContext || window.webkitAudioContext)() };
    me.ctx.resume();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (now !== me) { stream.getTracks().forEach(t => t.stop()); return false; }
    const rate = me.ctx.sampleRate, node = me.ctx.createScriptProcessor(4096, 1, 1), mute = me.ctx.createGain(), vad = Vad(), ms = 4096 / rate * 1000; let parts = [];
    me.stream = stream; me.vad = vad; me.clear = () => { parts = []; vad.reset(); }; mute.gain.value = 0;
    me.source = me.ctx.createMediaStreamSource(stream); me.source.connect(node); node.connect(mute); mute.connect(me.ctx.destination); me.node = node;
    node.onaudioprocess = e => {
      if (now !== me || !me.on) return;
      const x = new Float32Array(e.inputBuffer.getChannelData(0)); let sum = 0; for (let i = 0; i < x.length; i++) sum += x[i] * x[i]; const r = Math.sqrt(sum / x.length), what = vad.push(r, ms);
      level(Math.min(1, r * 9)); parts.push(x);
      if (what === '') { while (parts.length * ms > 500) parts.shift(); } // sözün ilk hecesi kesilmesin
      else if (what === 'on') state(true);
      else if (what === 'drop') { state(false); parts = []; }
      else if (what === 'end') { me.on = false; level(0); const all = parts; parts = []; said(b64(wav(all, rate))); }
    };
    stream.getAudioTracks().forEach(t => { t.onended = () => { if (now === me) { stop(); lost(); } }; });
    return true;
  }
  const listen = () => { if (now && now.clear) { now.clear(); now.on = true; if (now.ctx.state !== 'running') now.ctx.resume(); } };
  const pause = () => { if (now) { now.on = false; hush(); } };
  function hush() { if (now && now.play) { const q = now.play; now.play = null; q.nodes.forEach(p => { p.onended = null; try { p.stop(); } catch (e) {} }); } }
  const decode = (me, raw) => new Promise((ok, no) => me.ctx.decodeAudioData(raw, ok, no));
  // Parçaları ardı ardına çalar. close denmişse ve son parça bittiyse end çağrılır.
  function queue(me, end) {
    me.last = []; me.whole = false; const q = me.play = { nodes: new Set(), at: 0, open: true }, check = () => { if (me.play === q && !q.open && !q.nodes.size) { me.play = null; end(); } };
    q.add = buffer => {
      me.last.push(buffer);
      const p = me.ctx.createBufferSource(), t = Math.max(me.ctx.currentTime + .02, q.at); p.buffer = buffer; p.connect(me.ctx.destination);
      q.nodes.add(p); p.onended = () => { q.nodes.delete(p); check(); }; p.start(t); q.at = t + buffer.duration;
    };
    q.close = () => { q.open = false; me.whole = true; check(); }; return q;
  }
  // Yapay zekânın sesini çalar, bitince end çağrılır. Çalınamazsa false döner.
  async function play(base64, end) {
    const me = now; if (!me) return false; me.on = false; hush(); const q = queue(me, end);
    try {
      const raw = Uint8Array.from(atob(base64), c => c.charCodeAt(0)).buffer; if (me.ctx.state !== 'running') await me.ctx.resume();
      const buffer = await decode(me, raw); if (me.play !== q) return true;
      q.add(buffer); q.close(); return true;
    } catch (e) { if (me.play === q) me.play = null; return false; }
  }
  // Akıştaki cümleleri ayırır: her cümlenin önünde 4 baytlık uzunluğu vardır.
  function Frames() {
    let rest = new Uint8Array(0);
    return u => {
      const all = new Uint8Array(rest.length + u.length), out = []; all.set(rest); all.set(u, rest.length); let at = 0;
      while (all.length - at >= 4) { const n = new DataView(all.buffer).getUint32(at, true); if (all.length - at - 4 < n) break; out.push(all.slice(at + 4, at + 4 + n)); at += 4 + n; }
      rest = all.slice(at); return out;
    };
  }
  // Cümle cümle gelen sesi çalar, ilk cümle gelir gelmez başlar. wait: ilk cümle bu sürede gelmezse vazgeçilir.
  async function flow(stream, end, wait = 8000) {
    const me = now, reader = stream.getReader(), drop = () => reader.cancel().catch(() => {}); if (!me) { drop(); return false; }
    me.on = false; hush(); const q = queue(me, end), cut = Frames(); let n = 0; const timer = setTimeout(() => { if (!n) drop(); }, wait);
    try {
      if (me.ctx.state !== 'running') await me.ctx.resume();
      for (;;) {
        const { done, value } = await reader.read(); if (me.play !== q) { drop(); return true; } if (done) break;
        for (const x of cut(value)) { const buffer = await decode(me, x.buffer); if (me.play !== q) { drop(); return true; } q.add(buffer); n++; }
      }
    } catch (e) { drop(); } finally { clearTimeout(timer); }
    if (me.play !== q) return true; if (!n) { me.play = null; return false; } q.close(); return true;
  }
  // Son sözü yeniden indirmeden bir daha çalar. Çalacak ses yoksa false döner.
  function again(end) {
    const me = now, old = me && !me.play && me.last; if (!old || !old.length || !me.whole) return false; // yarım kalan söz baştan istenir
    me.on = false; const q = queue(me, end); old.forEach(q.add); q.close(); return true;
  }
  // Yeni söz başlarken eskisinin sesi unutulur, yoksa tekrar düğmesi önceki sözü çalardı.
  const fresh = () => { if (now) { now.last = null; now.whole = false; } };
  // Son sözün sesi, sohbet kapandıktan sonra da çalınabilsin diye WAV olur. Ses öğesi iPhone'un sessiz tuşundan etkilenmez.
  function take() { const l = now && now.whole && now.last; return l && l.length ? new Blob([wav(l.map(b => b.getChannelData(0)), l[0].sampleRate, 48000)], { type: 'audio/wav' }) : null; }
  // Akıştaki cümlelerin hepsini tek WAV yapar. Sessiz kalırsa süre dolunca vazgeçer.
  async function gather(stream, wait = 9000) {
    const reader = stream.getReader(), cut = Frames(), got = [], timer = setTimeout(() => reader.cancel().catch(() => {}), wait);
    try { for (;;) { const { done, value } = await reader.read(); if (done) break; got.push(...cut(value)); } } finally { clearTimeout(timer); }
    return join(got);
  }
  function join(list) { // parçaların başlığı 44 bayttır
    if (!list.length) return null; const size = list.reduce((n, x) => n + x.length - 44, 0), u = new Uint8Array(44 + size), v = new DataView(u.buffer); u.set(list[0].subarray(0, 44)); v.setUint32(4, 36 + size, true); v.setUint32(40, size, true);
    let at = 44; for (const x of list) { u.set(x.subarray(44), at); at += x.length - 44; } return u;
  }
  let solo = null;
  function quiet() { const s = solo; solo = null; if (s) { s.a.onended = null; s.a.pause(); URL.revokeObjectURL(s.url); } }
  // Saklanan sözü çalar. rate: 1 doğal hız
  function replay(blob, rate, end) {
    quiet(); const a = new Audio(), url = URL.createObjectURL(blob), me = solo = { a, url }; a.src = url; a.defaultPlaybackRate = a.playbackRate = rate;
    a.onended = () => { if (solo === me) { quiet(); end(); } }; return a.play().catch(e => { if (solo !== me) return; quiet(); throw e; });
  }
  function stop() {
    quiet(); const me = now; now = null; if (!me) return; me.on = false;
    if (me.play) { me.play.nodes.forEach(p => { p.onended = null; try { p.stop(); } catch (e) {} }); me.play = null; }
    if (me.node) { me.node.onaudioprocess = null; me.node.disconnect(); me.source.disconnect(); }
    if (me.stream) me.stream.getTracks().forEach(t => { t.onended = null; t.stop(); }); me.ctx.close().catch(() => {});
  }
  return { Vad, thin, wav, b64, can, open, listen, pause, hush, play, Frames, flow, again, fresh, take, gather, join, replay, quiet, stop, live: () => !!now };
})();

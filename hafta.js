// Haftalık özet: kayıtlardan hesaplanır, yeni kayıt tutmaz. Hafta pazartesi başlar. Testler: tests/hafta.test.js
var Week = (function () {
  const start = day => day - (day + 3) % 7; // 0. gün (1 Ocak 1970) perşembedir
  const asked = h => h ? h.right + h.wrong : 0;
  // first ile last arasındaki günler (ikisi de içinde)
  function sum(state, first, last) {
    const inside = d => d >= first && d <= last, days = [], o = { asked: 0, right: 0, learned: 0 };
    const done = state.lessons.filter(l => inside(l.done)), chats = done.filter(l => l.id[0] === 'c');
    // Hatalı cümle, önerilen kelime ve puan kayıtları çalışma sayılmaz. Eksik kaydının günü, üzerinde çalışılan gündür.
    const work = done.filter(l => !'hwp'.includes(l.id[0]));
    for (let d = first; d <= last; d++) {
      const h = state.history[d]; if (h) { o.asked += asked(h); o.right += h.right; o.learned += h.learned; }
      if (asked(h) || work.some(l => l.done === d)) days.push(d);
    }
    return { ...o, first, days, chats: chats.length, said: chats.reduce((n, l) => n + l.w, 0), ear: Sohbet.heardOf(chats), closed: Gap.closed(state).filter(g => inside(g.done)).map(g => g.key) };
  }
  const past = (state, today) => sum(state, start(today) - 7, start(today) - 1);
  const now = (state, today) => sum(state, start(today), today);
  // Önceki haftayla fark. Bir hafta boşsa karşılaştırma yapılmaz.
  function lines(state, today) {
    const w = past(state, today), b = sum(state, w.first - 7, w.first - 1), out = [];
    if (!w.days.length) return out;
    if (b.days.length) {
      const d = w.days.length - b.days.length; out.push(d > 0 ? `Önceki haftadan ${d} gün daha fazla çalıştın.` : d < 0 ? `Önceki haftadan ${-d} gün daha az çalıştın.` : 'Önceki haftayla aynı sayıda gün çalıştın.');
      if (w.asked >= 20 && b.asked >= 20) { const p = x => Math.round(100 * x.right / x.asked), [x, y] = [p(w), p(b)]; out.push(x > y + 3 ? `Doğru cevapların %${y} iken %${x} oldu.` : x < y - 3 ? `Doğru cevapların %${y} iken %${x} oldu. Yeni ve zor konularda bu olağandır.` : `Doğru cevap oranın %${x}, önceki haftayla aynı düzeyde.`); }
    } else if (w.asked >= 20) out.push(`Cevaplarının %${Math.round(100 * w.right / w.asked)} kadarı doğruydu.`);
    if (w.learned) out.push(`${w.learned} kelimeyi öğrenilmişler arasına taşıdın.`);
    if (w.said) out.push(`Yapay zekâ sohbetlerinde ${w.said} kelimelik konuştun.`);
    if (w.ear[0] >= 5) { const p = e => Math.round(100 * e[1] / e[0]); out.push(`Jack'in sözlerinin %${p(w.ear)} kadarını yazısına bakmadan dinledin${b.ear[0] >= 5 ? `, önceki hafta %${p(b.ear)} idi` : ''}.`); }
    if (w.closed.length) out.push(`Kapattığın eksikler: ${w.closed.map(Gap.name).join(', ')}.`);
    return out;
  }
  // Özet hazır mı: geçen hafta çalışılmış ve bu haftanın ilk üç günündeyiz
  const fresh = (state, today) => today - start(today) < 3 && past(state, today).days.length > 0;
  return { start, sum, past, now, lines, fresh };
})();

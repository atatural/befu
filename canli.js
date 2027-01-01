// Hareket: ekran girişi, sayıların sayması, doğru cevapta yıldız, bitişte konfeti. Uygulamanın verisine dokunmaz.
(function () {
  const view = document.querySelector('#view'), full = document.querySelector('#full'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const COLORS = ['#ffcb1f', '#cf1b56', '#8358cf', '#2f7fce', '#2aa872', '#ff9d2e'];
  let timer = 0;
  function enter() {
    if (calm.matches) return;
    view.classList.add('giris'); clearTimeout(timer); timer = setTimeout(() => view.classList.remove('giris'), 1300);
    view.querySelectorAll('.nums b').forEach(count);
  }
  function count(b) {
    const m = b.textContent.match(/^(%?)(\d+)$/), to = m && +m[2]; if (!to || to < 2 || to > 99999) return;
    const from = performance.now(), last = b.textContent, step = t => { const p = Math.min(1, (t - from) / 700); if (!b.isConnected) return; b.textContent = p < 1 ? m[1] + Math.round(to * (1 - (1 - p) ** 3)) : last; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  // x, y: çıkış noktası. Parçalar uçar, döner, düşer ve silinir.
  function burst(x, y, n, far) {
    if (calm.matches || !document.body.animate) return;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'), a = Math.random() * Math.PI * 2, r = far * (.35 + Math.random() * .65), dx = Math.cos(a) * r, dy = Math.sin(a) * r * .8 - far * .35, turn = Math.random() * 720 - 360, at = (px, py) => `translate(${x + px}px,${y + py}px)`;
      e.className = 'konfeti'; e.style.background = COLORS[i % COLORS.length]; if (i % 3 === 0) e.style.borderRadius = '50%'; e.setAttribute('aria-hidden', 'true'); document.body.append(e);
      e.animate([{ transform: at(0, 0) + ' scale(.3)', opacity: 1 }, { transform: at(dx, dy) + ` rotate(${turn / 2}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: at(dx * 1.15, dy + far * .95) + ` rotate(${turn}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 700, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => e.remove();
    }
  }
  const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  let partied = 0;
  new MutationObserver(list => {
    if (full.hidden) return;
    const added = list.flatMap(m => [...m.addedNodes]).filter(n => n.nodeType === 1 && n.isConnected), pick = s => { for (const n of added) { const x = n.matches(s) ? n : n.querySelector(s); if (x) return x; } };
    const win = pick('.card .goat[data-ruh=sevinc]');
    if (win && Date.now() - partied > 2500) { partied = Date.now(); const [x, y] = mid(win); burst(x, y, 70, Math.min(420, innerWidth * .6)); return; }
    const ok = pick('.result.ok'); if (ok) { const [x, y] = mid(full.querySelector('.opts .ok') || ok); burst(x, y, 14, 120); }
  }).observe(full, { childList: true, subtree: true });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-act=tab]'); if (b) setTimeout(enter); });
  addEventListener('load', enter);
})();

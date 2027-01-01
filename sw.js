// Dosyalardan biri değişince sürümü artır; telefonlar yeni sürümü böyle alır.
const VERSION = 'befu-87';
const FILES = ['./', 'style.css', 'canli.css', 'canli.js', 'engine.js', 'words.js', 'sozluk.js', 'sorular.js', 'sinav.js', 'dersler.js', 'ders.js', 'okuma.js', 'dinleme.js', 'konusma.js', 'sahne.js', 'ielts.js', 'is.js', 'telaffuz.js', 'yazma.js', 'sohbet.js', 'ses.js', 'eksik.js', 'hafta.js', 'profil.js', 'sync.js', 'config.js', 'api.js', 'app.js', 'manifest.webmanifest', 'gizlilik.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('befu-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const page = e.request.mode === 'navigate' && !new URL(e.request.url).pathname.endsWith('.html');
  e.respondWith(caches.open(VERSION).then(c => c.match(page ? './' : e.request)).then(r => r || fetch(e.request)));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'Befu', { body: d.body || 'Yeni mesajın var', icon: 'icons/icon-192.png', tag: 'sohbet-' + (d.from || ''), renotify: true, data: { from: d.from || '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const from = e.notification.data.from;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => x.url.startsWith(self.registration.scope));
    if (w) { w.postMessage({ sohbet: from }); return w.focus(); }
    return self.clients.openWindow('./' + (from ? '#sohbet=' + from : ''));
  }));
});

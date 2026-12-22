/* Service worker: chạy được khi mất mạng. Tăng số VERSION khi cập nhật app để máy nhân viên tải bản mới. */
const VERSION = 'fv-v10';
/* Icon có thể nằm trong thư mục icons/ (bản zip) hoặc ngay cạnh index.html (thư mục 03_FIELD): khai báo cả hai. */
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
/* Cache từng file riêng: thiếu 1 file (vd icon) không làm hỏng cả service worker như cache.addAll(). */
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => null)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // không đụng tới yêu cầu gửi dữ liệu / Google
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => {
    const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(r, cp)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});

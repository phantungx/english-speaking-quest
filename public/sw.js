// Cho phép cài đặt (PWA) và mở lại khi mất mạng. Mô hình chấm được thư viện tự lưu trong bộ nhớ trình duyệt.
const C = 'esq-shell-v2';
// Thêm header COOP/COEP để trình duyệt cho phép chạy mô hình bằng nhiều luồng (SharedArrayBuffer)
const isolate = (r) => { if (!r || r.status === 0 || r.type === 'opaque') return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'credentialless'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon.svg']))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('esq-shell') && k !== C).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) { // ưu tiên mạng để luôn có bản mới, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); } return isolate(r); }).catch(() => caches.match(e.request).then((r) => isolate(r || undefined) || caches.match('index.html').then(isolate))));
  } else if (u.hostname === 'cdn.jsdelivr.net' || u.hostname.endsWith('gstatic.com') || u.hostname === 'fonts.googleapis.com') {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); } return r; })));
  }
});

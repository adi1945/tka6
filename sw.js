// Ambil dari jaringan dulu supaya soal baru langsung tampil; cache hanya dipakai saat offline.
const C = "tka-v1";
const FILE = ["./", "index.html", "kerja.html", "gaya.css", "soal.js", "soal_bindo.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/1.jpg", "img/10.jpg", "img/11.jpg", "img/12.jpg", "img/13.jpg", "img/15.jpg", "img/2.jpg", "img/23.jpg", "img/24.jpg", "img/25.jpg", "img/26.jpg", "img/27.jpg", "img/29.jpg", "img/3.jpg", "img/30.jpg", "img/4.jpg", "img/5.jpg", "img/6.jpg", "img/7.jpg", "img/8.jpg", "img/9.jpg", "img/c01.jpg", "img/c02.jpg", "img/c03.jpg", "img/c04.jpg", "img/c05.jpg", "img/c06.jpg", "img/c07.jpg", "img/c08.jpg", "img/c09.jpg", "img/c10.jpg", "img/c11.jpg", "img/c12.jpg", "img/c13.jpg", "img/c14.jpg", "img/c15.jpg", "img/c16.jpg", "img/c17.jpg", "img/c18.jpg", "img/sampul.jpg", "img/sampul_bindo.jpg"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(j => {
    if (j.ok) { const s = j.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, s))); }
    return j;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(h => h || Response.error())));
});

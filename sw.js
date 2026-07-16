/* FATIH SYSTEM — Service Worker
   Görev: uygulama kabuğunu önbelleğe al -> offline çalışsın, hızlı açılsın.
   Sürüm değişince CACHE adını artır (v1 -> v2) ki eski önbellek temizlensin. */
const CACHE = "fatih-system-v2";

// Uygulamanın çekirdek dosyaları (aynı klasörde)
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./favicon.png"
];

// Kurulum: çekirdek dosyaları önbelleğe yaz
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()) // bir dosya eksikse bile kurulumu bitir
  );
});

// Aktivasyon: eski sürüm önbelleklerini sil
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Fetch stratejisi
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return; // sadece okuma isteklerini yönet

  // Sayfa gezinmesi (adres çubuğu / uygulama açılışı) -> her zaman kabuğu ver (offline garanti)
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  const url = new URL(req.url);

  // Aynı origin (uygulama dosyaları) -> önce önbellek, yoksa ağ
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req).then((cached) =>
        cached ||
        fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        }).catch(() => cached)
      )
    );
    return;
  }

  // Çapraz origin (Google Fonts vb.) -> stale-while-revalidate: önbellekten ver, arkada tazele
  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});

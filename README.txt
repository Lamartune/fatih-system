FATIH SYSTEM — Ascension Protocol (PWA) · V1.1 Stabilization & Daily Utility Sprint

İÇERİK
  index.html                 Uygulama (güncellenmiş)
  manifest.webmanifest       PWA manifest (değişmedi)
  sw.js                      Service worker (değişmedi)
  icon-192 / 512 / maskable  App ikonları (yeni üretildi — altın A / koyu zemin)
  apple-touch-icon.png       iOS ana ekran ikonu
  favicon.png                Sekme ikonu

KURULUM / ÇALIŞTIRMA
  Service worker + "Ana ekrana ekle" için dosyalar HTTP(S) üzerinden
  sunulmalı (file:// ile SW kaydolmaz; uygulama yine çalışır ama offline cache olmaz).

  Hızlı yerel sunum (klasör içinde):
    python3 -m http.server 8080
    -> tarayıcıda http://localhost:8080/index.html

  Yayınlama: bu klasörü Netlify / GitHub Pages / Vercel / Cloudflare Pages'a
  olduğu gibi at. Kök dizinde index.html yeterli.

VERİ
  Veriler cihazda tutulur (localStorage + IndexedDB, anahtar: fatih_ascension_v1).
  Yedek: uygulama içi Settings -> JSON export.

NOT
  İkonları kendi tasarımınla değiştirmek istersen aynı isimlerle üzerine yaz.

# Can Akalın | Portfolio

Can Akalın'ın okul, sınıf ve öğretmen iş akışları için geliştirdiği dijital eğitim araçlarını ve kişisel projelerini sergileyen portfolyo sitesi.

Canlı site: https://canhoca.netlify.app/

## Sayfa Yapısı

Tek sayfa, üç bölüm (tümü `App.tsx` içindeki listelerden üretilir):

1. **Okul İçin Geliştirdiklerim** (`schoolProjects`): Zeytin, ASAL Okul Uygulaması, PikselPano, DYK Yoklama, E-Dergi Kütüphanesi, Sanal Sergi, Dijital Okuryazarlık Kılavuzu, ASAL Sosyal Medya Motoru, ASAL Kontrol, ExamReader, Not Defterim, Not Çizelgesi, Atatürk İlke ve İnkılapları Panosu.
2. **Chrome Uzantıları** (`extensions`): Gelişim Raporu Asistanı, e-Okul Kolay Not Girişi, e-Okul Oturum Koruyucu.
3. **Eğitim ve Gelişim** (`milestones`): Yapay Zekâ Yıldızları eğitici eğitimi (25–26 Kasım 2026), GYS gönüllü eğitmenlik başvurusu.

### Kart kuralları

- `liveUrl` yalnızca herkese açık ve çalışan bir adres varsa verilir; yoksa kartta `note` metni görünür.
- `repoUrl` yalnızca **herkese açık** GitHub depoları için verilir (özel depo bağlantısı ziyaretçide 404 verir).
- Öğrenci verisi taşıyan veya yalnız personelin kullandığı araçlar (DYK Yoklama, ASAL Kontrol, ExamReader) için canlı bağlantı verilmez, kaynak kod paylaşılmaz.

## Teknolojiler

- React 19
- TypeScript
- Vite
- Tailwind CSS 4 (Vite eklentisiyle derleme sırasında)

## Yerel Çalıştırma

Gereksinim: Node.js

```bash
npm install
npm run dev
```

## Kontrol ve Üretim Derlemesi

```bash
npm run lint   # tip denetimi (tsc)
npm run build
```

## Notlar

- Site Netlify üzerinde yayındadır; derleme ayarları `netlify.toml` içindedir.
- Ana proje listesi `App.tsx`, stiller `index.css` içinde tutulur.
- Kök dizine kopyalanması gereken statik dosyalar (favicon, Google doğrulama dosyası, 10. sınıf dinleme MP3'leri) `public/` klasöründedir.
- Tasarım koyu temalı, kart tabanlı bir proje vitrini olarak düzenlenmiştir.

---

© 2026 Can Akalın

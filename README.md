# Can Akalın | Portfolio

Can Akalın'ın (İngilizce öğretmeni ve geliştirici) okul için yazdığı uygulamaları sergileyen kişisel portfolyo sitesi.

Canlı site: https://canhoca.netlify.app/

## Sayfa Yapısı

Tek sayfa; içerik `App.tsx` içindeki listelerden üretilir.

1. **Giriş:** tek cümlelik tanıtım ve "Not kâğıdı" özeti (uygulama sayısı, eğitim).
2. **Öne çıkan proje (`featured`):** PikselPano. Büyük başlık, açıklama, kısa bilgiler, teknoloji etiketleri, "Siteyi aç" bağlantısı ve gerçek pano ekran görüntüsü (`public/pikselpano-pano.png`, demo okulla hazırlanmış; öğrenci/kişisel veri içermez).
3. **Diğer okul projeleri (`schoolProjects`, 7 adet):** Zeytin, ASAL Okul Uygulaması, E-Dergi, Sanal Sergi, Dijital Okuryazarlık Kılavuzu, Not Defterim, Not Çizelgesi.
4. **Eğitim ve gelişim (`milestones`):** Yapay Zekâ Yıldızları eğitici eğitimi (25–26 Kasım 2026), GYS gönüllü eğitmenlik başvurusu.
5. **İletişim:** e-posta ve Instagram.

### Kart kuralları

- `liveUrl` yalnızca herkese açık ve çalışan bir adres varsa verilir; yoksa satırda `note` damgası görünür.
- `repoUrl` yalnızca **herkese açık** GitHub depoları için verilir (özel depo bağlantısı ziyaretçide 404 verir).
- Öğrenci verisi taşıyan araçlara canlı bağlantı verilmez; ekran görüntülerinde gerçek öğrenci/kişi verisi kullanılmaz.

## Tasarım: "Defter ve kara tahta"

- Açık temada krem kâğıt, mürekkep siyahı ve kırmızı kalem; sistem koyu temadaysa kara tahta ve tebeşir (`prefers-color-scheme`).
- Yazı tipleri: Fraunces (başlıklar) ve IBM Plex Sans (metin). Yüklenirken kayma olmasın diye ölçüsü eşleştirilmiş yedek yüzler tanımlıdır (`index.css`).
- Tüm renk çiftleri WCAG AA (4.5:1) üstündedir; en düşük ölçülen oran 5,1:1. Odak halkası her etkileşimli öğede görünür, "İçeriğe geç" bağlantısı vardır, hareket `prefers-reduced-motion` ile kapanır.
- Renkler ve yazı tipleri `index.css` başındaki CSS değişkenlerindedir.

## Teknolojiler

- React 19
- TypeScript
- Vite
- Tailwind CSS 4 (Vite eklentisiyle derleme sırasında; özel stiller `index.css`)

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
- Kök dizine kopyalanması gereken statik dosyalar (favicon, robots.txt, Google doğrulama dosyası, pano ekran görüntüsü, 10. sınıf dinleme MP3'leri) `public/` klasöründedir.

---

© 2026 Can Akalın

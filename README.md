Canlı site: https://zeynepdileksen.github.io/lezzet-defteri/
GitHub deposu: https://github.com/zeynepdileksen/lezzet-defteri

# Lezzet Defteri — CEN303 Final Projesi

**Lezzet Defteri**, herhangi bir framework veya hazır CSS/JS kütüphanesi kullanmadan yalnızca saf HTML, CSS ve JavaScript ile geliştirilmiş çok sayfalı, duyarlı (responsive) ve erişilebilir bir Türk mutfağı yemek tarifleri sitesidir.

## Sitenin Amacı

Kullanıcıların Çorba, Ana Yemek, Tatlı ve Kahvaltı kategorilerinde 12 gerçekçi ev yapımı Türk tarifine kolayca göz atabilmesini, arama/filtreleme/sıralama yapabilmesini, beğendiği tarifleri favorilerine kaydedebilmesini ve iletişim formu üzerinden öneri gönderebilmesini sağlamaktır.

## Sayfaların Kısa Açıklaması

- **`index.html` (Ana Sayfa):** Tanıtım (hero) bölümü, 4 kategoriye hızlı yönlendirme kartları ve `data.json` dosyasından dinamik gelen "Öne Çıkan 3 Tarif" bölümü.
- **`tarifler.html` (Tarifler):** 12 tarifin tamamının listelendiği sayfa. Debounce'lu arama (250 ms), kategori filtresi, süreye/alfabetik sıralama, sonuç sayısı ve tarif detay modalı içerir.
- **`favoriler.html` (Favoriler):** `localStorage` üzerinde kayıtlı favori tarif `id`'lerini `data.json` ile eşleştirerek listeler; boş durumda Tarifler sayfasına yönlendirir.
- **`iletisim.html` (İletişim):** HTML5 + özel JavaScript doğrulamalı iletişim formu. Yazılanlar otomatik olarak taslak şeklinde `localStorage`'a kaydedilir.

## Klasör Yapısı

```text
├── index.html
├── tarifler.html
├── favoriler.html
├── iletisim.html
├── data.json
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   ├── tema-baslat.js
│   ├── storage.js
│   ├── yedek-veri.js
│   ├── main.js
│   ├── tarifler.js
│   ├── favoriler.js
│   └── form.js
└── img/
    ├── favicon.svg
    ├── hero-sofra.svg
    └── (12 tarife özel SVG illüstrasyonları)
```

## Gereksinim Eşleştirme Tablosu

| Katman / Gereksinim | Dosya | Satır |
|---|---|---|
| En az 3 ayrı sayfa (4 sayfa: Ana Sayfa, Tarifler, Favoriler, İletişim) | `index.html`, `tarifler.html`, `favoriler.html`, `iletisim.html` | 1 |
| Ortak gezinme menüsü ve aktif sayfa vurgusu (`aria-current="page"`) | `index.html` | 18–62, 35 |
| Semantik etiketler (`header`, `nav`, `main`, `section`, `article`, `footer`) | `index.html` | 18, 33, 65, 66, 141 (`article`: `js/main.js`: 244) |
| Meta viewport etiketi | `index.html` | 5 |
| Skip-link ("İçeriğe geç") | `index.html` | 16 |
| Doğrulama nitelikli iletişim formu (`required`, `type="email"`, `minlength`, `pattern`, `select`, `textarea`) | `iletisim.html` | 95, 104–156 |
| Görsellerde anlamlı `alt` metni ve `loading="lazy"` | `index.html` / `js/main.js` | 85 / 252–255 |
| Tek harici stil dosyası | `css/style.css` | 1–1334 |
| CSS değişkenleri (`:root`) ve karanlık tema (`[data-theme="dark"]`) | `css/style.css` | 6–49, 51–78 |
| Flexbox kullanımı | `css/style.css` | 92, 234, 269, 309, 415 |
| CSS Grid kullanımı | `css/style.css` | 390, 496, 633, 977 |
| En az 2 kırılma noktalı medya sorgusu (mobile-first: tablet & masaüstü) | `css/style.css` | 1205, 1280 |
| Mobilde açılıp kapanan hamburger menü (`classList` ile) | `css/style.css` / `js/main.js` | 1165–1198 / 83–114 |
| Geçiş (`transition`) ve `@keyframes` animasyonları | `css/style.css` | 100, 205–220 |
| `:hover`, `:focus` ve `:focus-visible` durumları | `css/style.css` | 148, 160–164 |
| Hareket azaltma tercihi (`prefers-reduced-motion`) | `css/style.css` | 1317–1334 |
| Harici JS dosyaları (`defer` ile; tema başlatıcı `head` içinde) | `index.html` | 12, 187–190 |
| `addEventListener` ile çoklu olay (`click`, `submit`, `input`, `change`, `keydown`) | `js/tarifler.js` / `js/form.js` / `js/main.js` | 190, 198, 431, 436 / 189 / 70, 97 |
| JSON verisinden `createElement` ve `textContent` ile dinamik kart oluşturma | `js/main.js` | 13–21, 241–335 |
| Arama (debounce 250 ms), kategori filtresi ve sıralama | `js/tarifler.js` | 7, 21–30, 263–305, 425–454 |
| Sonuç sayısı ve "Tarif bulunamadı" boş durumu | `tarifler.html` / `js/tarifler.js` | 105 / 366–389 |
| `classList` ile karanlık mod, menü, modal ve favori aktif durumu | `js/main.js` / `js/tarifler.js` | 92–93, 278 / 65, 176 |
| Erişilebilir detay modalı (`role="dialog"`, `aria-modal`, `Escape`, focus trap) | `index.html` / `js/tarifler.js` | 176 / 33–74, 165–208 |
| `async/await` ve `fetch('data.json')` ile veri çekme (`response.ok` kontrolü) | `js/main.js` | 194–220 |
| Yükleniyor spinner'ı ve hata durumu + "Tekrar dene" butonu | `js/main.js` | 136–173 |
| `?hata=1` hata testi yolu | `js/main.js` | 188–199 |
| `file://` durumunda yedek veri fallback'i (`js/yedek-veri.js`) | `js/main.js` | 214–217 |
| `localStorage` yardımcıları (sabit anahtar adları, `try/catch`, güvenli `JSON.parse`) | `js/storage.js` | 7–145 |
| Erken tema başlatma (yanıp sönme önleyici + `prefers-color-scheme`) | `js/tema-baslat.js` | 7–27 |
| Favoriler sayfası ve anında kart kaldırma | `js/favoriler.js` | 8–122 |
| Form doğrulama (`preventDefault`, alan altı hata, `aria-invalid`, ilk hatalı alana odak) | `js/form.js` | 14–78, 189–205 |
| Başarılı gönderimde `textContent` ile geri bildirim ve taslak temizleme | `js/form.js` | 207–221 |
| Otomatik form taslağı kaydetme / geri yükleme | `js/form.js` | 115–160 |
| `IntersectionObserver` ile kart fade-in animasyonu | `js/main.js` | 223–239 |
| Başa dön butonu | `index.html` / `js/main.js` | 170 / 117–133 |
| Özel SVG illüstrasyonlar (14 adet) | `img/*.svg` | Tümü |

## Kullanılan API

Harici API kullanılmamaktadır. Tarif verisi projedeki yerel `data.json` dosyasından `fetch` ile okunur. Anahtar gerektiren bir servis yoktur.

- `data.json` dosyası 4 kategoriden 3'er adet olmak üzere toplam 12 Türk mutfağı tarifi içerir.
- Site zip dosyasından çıkarılıp `index.html` çift tıklanarak (`file://`) açıldığında tarayıcıların dosya kısıtlaması nedeniyle `fetch` çalışmayabilir. Yalnızca bu durumda `js/yedek-veri.js` içindeki yedek kopya devreye girer ve ekranda `"Yedek veri kullanılıyor."` bilgi notu gösterilir. HTTP/HTTPS sunucularında yedek veri devreye girmez.
- Hata ekranını test etmek için URL sonuna `?hata=1` ekleyebilirsiniz (ör. `tarifler.html?hata=1`).

## Ekran Görüntüleri

<Aşağıda ana sayfa, tarifler, favoriler ve iletişim sayfalarının telefon (375 px) ve masaüstü görünümleri yer almaktadır.

### Masaüstü Görünümü
**Ana sayfa**
![Masaüstü - Ana sayfa (1)](img/masaustu-index-1.png)
![Masaüstü - Ana sayfa (2)](img/masaustu-index-2.png)
![Masaüstü - Ana sayfa (3)](img/masaustu-index-3.png)

**Tarifler**
![Masaüstü - Tarifler (1)](img/masaustu-tarifler-1.png)
![Masaüstü - Tarifler (2)](img/masaustu-tarifler-2.png)
![Masaüstü - Tarifler (3)](img/masaustu-tarifler-3.png)
![Masaüstü - Tarifler (4)](img/masaustu-tarifler-4.png)

**Favoriler**
![Masaüstü - Favoriler](img/masaustu-favoriler.png)

**İletişim**
![Masaüstü - İletişim (1)](img/masaustu-iletisim-1.png)
![Masaüstü - İletişim (2)](img/masaustu-iletisim-2.png)

### Telefon Görünümü
**Ana sayfa**
![Telefon - Ana sayfa](img/telefon-index.png)

**Tarifler**
![Telefon - Tarifler](img/telefon-tarifler.png)

**Favoriler**
![Telefon - Favoriler](img/telefon-favoriler.png)

**İletişim**
![Telefon - İletişim](img/telefon-iletisim.png)

## Yapay Zekâ Kullanımı

Bu projenin HTML, CSS, JavaScript dosyalarının, `data.json` tarif içeriklerinin ve SVG illüstrasyonlarının büyük bölümü **Antigravity (Gemini)** yapay zekâ asistanı yardımıyla üretilmiştir. Üretilen tüm kodlar tarafımdan incelenmiş, test edilmiş ve gereksinimlerle uyumu doğrulanmıştır. Yapay zekâ aracı yalnızca kod yazımı, tasarım yapısı, erişilebilirlik kurgusu, dokümantasyon ve test senaryolarının hazırlanmasında kullanılmıştır.

## Yerelde Çalıştırma ve Yayına Alma

### Yerelde Çalıştırma
`fetch('data.json')` işleminin gerçek sunucu ortamında çalışması için:
1. **Python ile:** Proje klasöründe `python -m http.server 5500` komutunu çalıştırıp tarayıcıda `http://127.0.0.1:5500` adresini açın.
2. **VS Code Live Server ile:** `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** seçeneğini kullanın.

### GitHub Pages ile Yayına Alma
1. Projeyi bir GitHub deposuna yükleyin (`git remote add origin <repo-adresi>` ve `git push -u origin main`).
2. GitHub deposunda **Settings → Pages** bölümüne gidin.
3. **Source** altında **Deploy from a branch** seçin, dal olarak **`main`**, klasör olarak **`/ (root)`** belirleyip kaydedin.
4. Birkaç dakika içinde oluşturulan canlı site bağlantısını bu README dosyasının en üstündeki **"Canlı site"** satırına ekleyin.

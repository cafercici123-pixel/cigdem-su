# Çiğdem Su

Web Programlama (MBLP213) dersi dönem sonu projesi: kurgusal bir sucu firması olan **Çiğdem Su** için hazırlanmış, çok sayfalı ve mobil uyumlu web sitesi.

**Canlı site:** https://cafercici123-pixel.github.io/cigdem-su/  *(GitHub Pages'e yükledikten sonra güncelleyin)*

## Amaç
Ev ve işyerlerinin damacana, pet şişe ve cam şişe su ürünlerini inceleyip sepete ekleyebileceği ve sipariş talebi gönderebileceği basit bir sucu sitesi.

## Sayfalar
| Sayfa | İçerik |
|---|---|
| `index.html` | Tanıtım, öne çıkan ürünler, günlük su ihtiyacı hesaplayıcı |
| `urunler.html` | Ürün listesi, kategori filtresi, arama, sepet |
| `hakkimizda.html` | Firma hikâyesi ve değerler |
| `iletisim.html` | Sipariş/iletişim formu (JavaScript doğrulamalı) |

## Kullanılan teknolojiler
- HTML5 (semantik etiketler: `header`, `nav`, `main`, `section`, `footer`)
- CSS3 (harici `style.css`, Flexbox, CSS Grid, `media query` ile mobil uyum)
- JavaScript (fonksiyonlar, diziler, nesneler, DOM olayları: `click`, `input`, `submit`)
- `localStorage` ile sepetin sayfa yenilense de saklanması

## Öne çıkan özellikler
- Ürünler bir dizi içinde nesne olarak tutulur ve JavaScript ile listelenir.
- Kategori butonları ve arama kutusuyla anlık filtreleme.
- Sepette adet artırma/azaltma, toplam tutar ve ücretsiz teslimat bilgisi.
- Formda boş/hatalı giriş için alan bazlı hata mesajları (ad, telefon, e-posta, konu, adres, mesaj uzunluğu).
- Mobilde açılır menü.

## Klasör yapısı
```
cigdem-su/
├── index.html
├── urunler.html
├── hakkimizda.html
├── iletisim.html
├── css/style.css
├── js/ (main.js, index.js, urunler.js, iletisim.js)
└── images/ (logo.svg, hero.svg)
```

## Ekran görüntüleri
*(Buraya masaüstü ve mobil ekran görüntülerinizi ekleyin: `![Ana sayfa](images/ana-sayfa.png)`)*

## Kaynaklar ve notlar
- Firma, ürünler, fiyatlar ve iletişim bilgileri kurgusaldır.
- Logo ve görseller bu proje için SVG olarak hazırlanmıştır.
- Kod, yapay zekâ (Claude) yardımıyla hazırlanmıştır; raporda belirtilmelidir.

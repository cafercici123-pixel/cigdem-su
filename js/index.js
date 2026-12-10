// Ana sayfa: günlük su ihtiyacı hesaplayıcı

function suIhtiyaciHesapla(kisi, gun) {
  const kisiBasiLitre = 2; // kişi başı günlük yaklaşık 2 litre
  const toplamLitre = kisi * kisiBasiLitre * gun;
  const damacana = Math.ceil(toplamLitre / 19);
  return { toplamLitre, damacana };
}

const form = document.getElementById("hesapForm");
const sonuc = document.getElementById("hesapSonuc");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  const kisi = Number(document.getElementById("kisi").value);
  const gun = Number(document.getElementById("gun").value);

  if (!Number.isInteger(kisi) || kisi < 1 || !Number.isInteger(gun) || gun < 1) {
    sonuc.textContent = "Lütfen kişi ve gün sayısını 1 veya daha büyük bir tam sayı olarak girin.";
    sonuc.style.borderLeftColor = "#c0392b";
    return;
  }

  const r = suIhtiyaciHesapla(kisi, gun);
  const tutar = r.damacana * urunler[0].fiyat;
  sonuc.style.borderLeftColor = "";
  sonuc.innerHTML =
    "<strong>" + kisi + " kişi, " + gun + " gün</strong> için yaklaşık <strong>" +
    r.toplamLitre + " litre</strong> su gerekir. Bu, <strong>" + r.damacana +
    " adet 19 L damacana</strong> eder (yaklaşık " + tutar + " TL). " +
    '<a href="urunler.html">Ürünlere göz atın</a>';
});

// Öne çıkan ürünler: ilk 3 ürünü diziden kartlara bas
const oneCikan = document.getElementById("oneCikan");
urunler.slice(0, 3).forEach(function (u) {
  const kart = document.createElement("article");
  kart.className = "urun";
  kart.innerHTML =
    '<div class="ikon" aria-hidden="true">' + u.ikon + "</div>" +
    "<h3>" + u.ad + "</h3><small>" + u.aciklama + "</small>" +
    '<div class="fiyat">' + u.fiyat + " TL</div>";
  oneCikan.appendChild(kart);
});

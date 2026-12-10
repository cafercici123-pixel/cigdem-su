// Ürünler sayfası: listeleme, filtre, arama ve sepet

let seciliKategori = "hepsi";
let aramaMetni = "";

const listeYeri = document.getElementById("urunListesi");
const sepetYeri = document.getElementById("sepetIcerik");
const toplamYeri = document.getElementById("sepetToplam");
const kargoYeri = document.getElementById("kargoNot");
const sonucYok = document.getElementById("sonucYok");

function urunleriGoster() {
  listeYeri.innerHTML = "";
  const filtreli = urunler.filter(function (u) {
    const katUygun = seciliKategori === "hepsi" || u.kategori === seciliKategori;
    const aramaUygun = u.ad.toLowerCase().includes(aramaMetni.toLowerCase());
    return katUygun && aramaUygun;
  });

  sonucYok.hidden = filtreli.length > 0;

  filtreli.forEach(function (u) {
    const kart = document.createElement("article");
    kart.className = "urun";
    kart.innerHTML =
      '<div class="ikon" aria-hidden="true">' + u.ikon + "</div>" +
      "<h3>" + u.ad + "</h3><small>" + u.aciklama + "</small>" +
      '<div class="fiyat">' + u.fiyat + " TL</div>" +
      '<button class="btn btn-mavi btn-kucuk" data-id="' + u.id + '">Sepete Ekle</button>';
    listeYeri.appendChild(kart);
  });
}

function sepeteEkle(id) {
  const sepet = sepetiAl();
  const var_ = sepet.find(k => k.id === id);
  if (var_) {
    var_.adet++;
  } else {
    sepet.push({ id: id, adet: 1 });
  }
  sepetiKaydet(sepet);
  sepetiGoster();
}

function adetDegistir(id, fark) {
  let sepet = sepetiAl();
  const kalem = sepet.find(k => k.id === id);
  if (!kalem) return;
  kalem.adet += fark;
  if (kalem.adet <= 0) {
    sepet = sepet.filter(k => k.id !== id);
  }
  sepetiKaydet(sepet);
  sepetiGoster();
}

function sepetiGoster() {
  const sepet = sepetiAl();
  sepetYeri.innerHTML = "";

  if (sepet.length === 0) {
    sepetYeri.innerHTML = '<p class="bos-mesaj">Sepetiniz boş.</p>';
  }

  sepet.forEach(function (kalem) {
    const u = urunler.find(x => x.id === kalem.id);
    if (!u) return;
    const satir = document.createElement("div");
    satir.className = "sepet-satir";
    satir.innerHTML =
      "<span>" + u.ad + "<br><small>" + u.fiyat * kalem.adet + " TL</small></span>" +
      '<span class="adet-kontrol">' +
      '<button data-islem="azalt" data-id="' + u.id + '" aria-label="Azalt">−</button>' +
      "<span>" + kalem.adet + "</span>" +
      '<button data-islem="artir" data-id="' + u.id + '" aria-label="Artır">+</button>' +
      "</span>";
    sepetYeri.appendChild(satir);
  });

  const toplam = sepetToplam(sepet);
  toplamYeri.textContent = toplam + " TL";

  if (toplam === 0) {
    kargoYeri.textContent = "";
  } else if (toplam >= KARGO_LIMITI) {
    kargoYeri.textContent = "✓ Teslimat ücretsiz!";
  } else {
    kargoYeri.textContent = "Ücretsiz teslimat için " + (KARGO_LIMITI - toplam) + " TL daha ekleyin.";
  }

  rozetiGuncelle();
}

// Olaylar
document.getElementById("filtreler").addEventListener("click", function (olay) {
  const btn = olay.target.closest(".filtre-btn");
  if (!btn) return;
  document.querySelectorAll(".filtre-btn").forEach(b => b.classList.remove("aktif"));
  btn.classList.add("aktif");
  seciliKategori = btn.dataset.kategori;
  urunleriGoster();
});

document.getElementById("arama").addEventListener("input", function (olay) {
  aramaMetni = olay.target.value;
  urunleriGoster();
});

listeYeri.addEventListener("click", function (olay) {
  const btn = olay.target.closest("button[data-id]");
  if (btn) sepeteEkle(Number(btn.dataset.id));
});

sepetYeri.addEventListener("click", function (olay) {
  const btn = olay.target.closest("button[data-islem]");
  if (!btn) return;
  adetDegistir(Number(btn.dataset.id), btn.dataset.islem === "artir" ? 1 : -1);
});

document.getElementById("sepetTemizle").addEventListener("click", function () {
  sepetiKaydet([]);
  sepetiGoster();
});

urunleriGoster();
sepetiGoster();

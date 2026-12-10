// İletişim / sipariş sayfası: form doğrulama

const form = document.getElementById("siparisForm");
const basariKutu = document.getElementById("basariKutu");
const ozetYeri = document.getElementById("sepetOzet");

// Sepet özetini göster
function ozetiYaz() {
  const sepet = sepetiAl();
  if (sepet.length === 0) {
    ozetYeri.innerHTML = 'Sepetiniz boş. <a href="urunler.html">Ürünlerden seçim yapabilirsiniz.</a>';
    return;
  }
  let metin = "<strong>Sepetiniz:</strong><br>";
  sepet.forEach(function (k) {
    const u = urunler.find(x => x.id === k.id);
    if (u) metin += k.adet + " × " + u.ad + "<br>";
  });
  metin += "<strong>Toplam: " + sepetToplam(sepet) + " TL</strong>";
  ozetYeri.innerHTML = metin;
}

function hataGoster(alanId, mesaj) {
  document.getElementById(alanId).classList.add("hatali");
  document.getElementById(alanId + "Hata").textContent = mesaj;
}

function hataTemizle() {
  form.querySelectorAll("input, select, textarea").forEach(e => e.classList.remove("hatali"));
  form.querySelectorAll(".hata-mesaj").forEach(e => (e.textContent = ""));
}

// Her alanı kontrol eden fonksiyon; hata sayısını döndürür
function formuDogrula() {
  hataTemizle();
  let hata = 0;

  const ad = document.getElementById("ad").value.trim();
  if (ad === "") {
    hataGoster("ad", "Ad soyad boş bırakılamaz.");
    hata++;
  } else if (ad.length < 3) {
    hataGoster("ad", "Ad soyad en az 3 karakter olmalı.");
    hata++;
  }

  const telefon = document.getElementById("telefon").value.replace(/[\s()-]/g, "");
  if (telefon === "") {
    hataGoster("telefon", "Telefon numarası boş bırakılamaz.");
    hata++;
  } else if (!/^0?5\d{9}$/.test(telefon)) {
    hataGoster("telefon", "Geçerli bir cep telefonu girin (örn. 0532 123 45 67).");
    hata++;
  }

  const eposta = document.getElementById("eposta").value.trim();
  if (eposta !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
    hataGoster("eposta", "E-posta adresi geçerli değil.");
    hata++;
  }

  const konu = document.getElementById("konu").value;
  if (konu === "") {
    hataGoster("konu", "Lütfen bir konu seçin.");
    hata++;
  }

  const adres = document.getElementById("adres").value.trim();
  if (konu === "siparis" && adres.length < 10) {
    hataGoster("adres", "Sipariş için açık adres girin (en az 10 karakter).");
    hata++;
  }

  const mesaj = document.getElementById("mesaj").value.trim();
  if (mesaj.length > 300) {
    hataGoster("mesaj", "Mesaj en fazla 300 karakter olabilir.");
    hata++;
  }

  return hata;
}

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  basariKutu.hidden = true;

  if (formuDogrula() > 0) return;

  const ad = document.getElementById("ad").value.trim();
  basariKutu.textContent =
    "Teşekkürler " + ad + "! Talebiniz alındı, en kısa sürede sizi arayacağız.";
  basariKutu.hidden = false;
  form.reset();
  sepetiKaydet([]);
  rozetiGuncelle();
  ozetiYaz();
  basariKutu.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Yazarken ilgili alanın hatasını temizle
form.addEventListener("input", function (olay) {
  const e = olay.target;
  if (e.classList.contains("hatali")) {
    e.classList.remove("hatali");
    document.getElementById(e.id + "Hata").textContent = "";
  }
});

// Mesaj karakter sayacı
document.getElementById("mesaj").addEventListener("input", function (olay) {
  document.getElementById("sayac").textContent = olay.target.value.length + "/300";
});

ozetiYaz();

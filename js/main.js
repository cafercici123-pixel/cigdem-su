// Çiğdem Su - ortak JavaScript (tüm sayfalarda yüklenir)

// Ürün verisi: dizi içinde nesneler
const urunler = [
  { id: 1, ad: "19 L Damacana", kategori: "damacana", fiyat: 70, ikon: "🫙", aciklama: "Doğal kaynak suyu, depozitolu" },
  { id: 2, ad: "19 L Damacana (Yedek)", kategori: "damacana", fiyat: 65, ikon: "🫙", aciklama: "2'li alımlarda ekonomik seçenek" },
  { id: 3, ad: "5 L Pet Şişe", kategori: "pet", fiyat: 25, ikon: "🧴", aciklama: "Ev ve ofis için pratik boy" },
  { id: 4, ad: "1,5 L Pet (6'lı)", kategori: "pet", fiyat: 60, ikon: "🧴", aciklama: "6 şişelik paket" },
  { id: 5, ad: "0,5 L Pet (24'lü Koli)", kategori: "pet", fiyat: 120, ikon: "🥤", aciklama: "Yanınızda taşımak için" },
  { id: 6, ad: "0,33 L Cam Şişe (24'lü)", kategori: "cam", fiyat: 280, ikon: "🍶", aciklama: "Restoran ve kafeler için" },
  { id: 7, ad: "Doğal Maden Suyu (6'lı)", kategori: "soda", fiyat: 54, ikon: "🫧", aciklama: "Doğal mineralli, gazlı" },
  { id: 8, ad: "Sebil Bakım Paketi", kategori: "hizmet", fiyat: 150, ikon: "🛠️", aciklama: "Sebil temizliği ve filtre kontrolü" }
];

const KARGO_LIMITI = 150; // bu tutar ve üstü ücretsiz teslimat
const SEPET_ANAHTAR = "cigdemSuSepet";

// localStorage okuma/yazma (hata olursa boş sepetle devam eder)
function sepetiAl() {
  try {
    return JSON.parse(localStorage.getItem(SEPET_ANAHTAR)) || [];
  } catch (e) {
    return [];
  }
}

function sepetiKaydet(sepet) {
  try {
    localStorage.setItem(SEPET_ANAHTAR, JSON.stringify(sepet));
  } catch (e) {
    /* tarayıcı depolamayı engelliyorsa sessizce geç */
  }
}

function sepetToplam(sepet) {
  let toplam = 0;
  for (const kalem of sepet) {
    const u = urunler.find(x => x.id === kalem.id);
    if (u) toplam += u.fiyat * kalem.adet;
  }
  return toplam;
}

function rozetiGuncelle() {
  const rozet = document.getElementById("sepetRozet");
  if (!rozet) return;
  const adet = sepetiAl().reduce((t, k) => t + k.adet, 0);
  rozet.textContent = adet;
}

// Mobil menü aç/kapat
function menuyuKur() {
  const btn = document.querySelector(".menu-btn");
  const liste = document.getElementById("menuListe");
  if (!btn || !liste) return;
  btn.addEventListener("click", function () {
    const acik = liste.classList.toggle("acik");
    btn.setAttribute("aria-expanded", acik);
  });
}

// Alt bilgideki yıl
function yiliYaz() {
  const yer = document.getElementById("yil");
  if (yer) yer.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", function () {
  menuyuKur();
  rozetiGuncelle();
  yiliYaz();
});

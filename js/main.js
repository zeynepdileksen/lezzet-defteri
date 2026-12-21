/*
  Lezzet Defteri — Ortak JavaScript İşlevleri
  Mobil menü, tema değişimi, başa dön butonu, veri yükleme,
  dinamik kart oluşturma ve görünürlük (fade-in) gözlemcisi.
*/

const VERI_YOLU = "data.json";
const BASA_DON_ESIGI = 320;
const GORUNURLUK_ORANI = 0.12;
const SVG_NS = "http://www.w3.org/2000/svg";

// Kısa bir DOM elemanı oluşturup sınıf ve metin atar
function elemanOlustur(etiket, sinifAdi, metin) {
  const eleman = document.createElement(etiket);
  if (sinifAdi) {
    eleman.className = sinifAdi;
  }
  if (typeof metin === "string") {
    eleman.textContent = metin;
  }
  return eleman;
}

// Güvenli inline kalp SVG simgesi üretir (DOM API ile)
function kalpIkonuOlustur() {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const yol = document.createElementNS(SVG_NS, "path");
  yol.setAttribute(
    "d",
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
  );
  svg.appendChild(yol);
  return svg;
}

// Tema butonunun erişilebilirlik etiketlerini güncel temaya göre yeniler
function temaButonunuGuncelle(temaBtn, aktifTema) {
  if (!temaBtn) {
    return;
  }
  const karanlikMi = aktifTema === "dark";
  temaBtn.setAttribute("aria-pressed", String(karanlikMi));
  temaBtn.setAttribute(
    "aria-label",
    karanlikMi ? "Açık temaya geç" : "Karanlık temaya geç"
  );
}

// Açık/karanlık tema değiştirme butonunu bağlar
function temaDegisimiBaslat() {
  const temaBtn = document.getElementById("tema-btn");
  if (!temaBtn) {
    return;
  }

  const mevcutTema =
    document.documentElement.getAttribute("data-theme") || "light";
  temaButonunuGuncelle(temaBtn, mevcutTema);

  temaBtn.addEventListener("click", function () {
    const suAnki =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    const yeniTema = suAnki === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", yeniTema);
    window.Depolama.temaKaydet(yeniTema);
    temaButonunuGuncelle(temaBtn, yeniTema);
  });
}

// Mobil hamburger menünün açılıp kapanmasını yönetir
function mobilMenuBaslat() {
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("ana-nav");
  if (!menuBtn || !nav) {
    return;
  }

  // Menüyü verilen duruma göre açar veya kapatır
  function menuDurumuAyarla(acikMi) {
    nav.classList.toggle("acik", acikMi);
    menuBtn.classList.toggle("acik", acikMi);
    menuBtn.setAttribute("aria-expanded", String(acikMi));
  }

  menuBtn.addEventListener("click", function () {
    const acikMi = !nav.classList.contains("acik");
    menuDurumuAyarla(acikMi);
  });

  nav.addEventListener("click", function (olay) {
    if (olay.target.closest("a")) {
      menuDurumuAyarla(false);
    }
  });

  document.addEventListener("keydown", function (olay) {
    if (olay.key === "Escape" && nav.classList.contains("acik")) {
      menuDurumuAyarla(false);
      menuBtn.focus();
    }
  });
}

// Sayfa aşağı kaydırıldığında "Başa dön" butonunu gösterir
function basaDonBaslat() {
  const buton = document.getElementById("basa-don-btn");
  if (!buton) {
    return;
  }

  // Kaydırma konumuna göre butonun görünürlüğünü ayarlar
  function gorunurlukGuncelle() {
    buton.classList.toggle("gorunur", window.scrollY > BASA_DON_ESIGI);
  }

  window.addEventListener("scroll", gorunurlukGuncelle, { passive: true });
  buton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  gorunurlukGuncelle();
}

// Yükleniyor spinner'ını ekranda gösterir
function yukleniyorGoster(durumKutusu, mesaj) {
  if (!durumKutusu) {
    return;
  }
  durumKutusu.textContent = "";
  const kutu = elemanOlustur("div", "yukleniyor-kutu");
  const spinner = elemanOlustur("div", "spinner");
  spinner.setAttribute("aria-hidden", "true");
  const yazi = elemanOlustur("p", "", mesaj || "Tarifler yükleniyor...");
  kutu.appendChild(spinner);
  kutu.appendChild(yazi);
  durumKutusu.appendChild(kutu);
}

// Hata mesajını ve "Tekrar dene" butonunu ekranda gösterir
function hataGoster(durumKutusu, mesaj, tekrarDeneIslevi) {
  if (!durumKutusu) {
    return;
  }
  durumKutusu.textContent = "";
  const kutu = elemanOlustur("div", "hata-kutu");
  kutu.setAttribute("role", "alert");

  const baslik = elemanOlustur("h3", "", "Veriler yüklenemedi");
  const aciklama = elemanOlustur("p", "", mesaj);
  kutu.appendChild(baslik);
  kutu.appendChild(aciklama);

  if (typeof tekrarDeneIslevi === "function") {
    const buton = elemanOlustur("button", "btn btn-birincil", "Tekrar dene");
    buton.type = "button";
    buton.addEventListener("click", tekrarDeneIslevi);
    kutu.appendChild(buton);
  }

  durumKutusu.appendChild(kutu);
}

// file:// yedeği devreye girdiğinde küçük bilgi notu gösterir
function yedekBilgiNotuGoster(durumKutusu) {
  if (!durumKutusu) {
    return;
  }
  const not = elemanOlustur(
    "p",
    "bilgi-notu",
    "data.json doğrudan dosya olarak okunamadığı için hata oluştu. Yedek veri kullanılıyor."
  );
  durumKutusu.appendChild(not);
}

// URL'de ?hata=1 parametresi varsa test amacıyla bilerek hata üretilir
function hataTestModuMu() {
  const parametreler = new URLSearchParams(window.location.search);
  return parametreler.get("hata") === "1";
}

// Tarifleri async/await ve fetch ile data.json dosyasından çeker
async function tarifleriGetir() {
  // Hata durumunu test etmek için URL'ye ?hata=1 eklendiğinde fetch bilerek hata verir
  if (hataTestModuMu()) {
    throw new Error(
      "Test modu etkin (?hata=1): Tarif verileri bilerek yüklenmedi."
    );
  }

  try {
    const yanit = await fetch(VERI_YOLU);
    if (!yanit.ok) {
      throw new Error("Sunucu hatası: HTTP " + yanit.status);
    }
    const veriler = await yanit.json();
    if (!Array.isArray(veriler)) {
      throw new Error("Beklenen veri biçimi alınamadı.");
    }
    return { tarifler: veriler, yedekKullanildi: false };
  } catch (hata) {
    // Yalnızca file:// ile doğrudan açıldığında yedek veri devreye girer; HTTP/HTTPS'te girmez
    const dosyaProtokoluMu = window.location.protocol === "file:";
    if (dosyaProtokoluMu && Array.isArray(window.YEDEK_TARIFLER)) {
      return { tarifler: window.YEDEK_TARIFLER.slice(), yedekKullanildi: true };
    }
    throw hata;
  }
}

// Kartların ekrana girerken yumuşak fade-in animasyonu ile belirmesini sağlar
function kartGozlemcisiOlustur() {
  if (!("IntersectionObserver" in window)) {
    return null;
  }
  return new IntersectionObserver(
    function (girdiler, gozlemci) {
      girdiler.forEach(function (girdi) {
        if (girdi.isIntersecting) {
          girdi.target.classList.remove("gorunur-bekliyor");
          girdi.target.classList.add("gorundu");
          gozlemci.unobserve(girdi.target);
        }
      });
    },
    { threshold: GORUNURLUK_ORANI }
  );
}

// Tek bir tarif için erişilebilir kart (<article>) oluşturur
function tarifKartiOlustur(tarif, secenekler) {
  const ayarlar = secenekler || {};
  const kart = elemanOlustur("article", "tarif-kart gorunur-bekliyor");
  kart.setAttribute("data-tarif-id", tarif.id);

  // Görsel alanı, kategori etiketi ve favori kalp butonu
  const gorselSarici = elemanOlustur("div", "kart-gorsel-sarici");
  const gorsel = document.createElement("img");
  gorsel.className = "kart-gorsel";
  gorsel.src = tarif.gorsel;
  gorsel.alt = tarif.baslik + " — " + tarif.kategori + " tarifi";
  gorsel.width = 400;
  gorsel.height = 300;
  gorsel.loading = "lazy";

  const kategoriEtiket = elemanOlustur("span", "kart-kategori", tarif.kategori);

  const favAktif = window.Depolama.favoriMi(tarif.id);
  const favoriBtn = elemanOlustur(
    "button",
    favAktif ? "favori-btn aktif" : "favori-btn"
  );
  favoriBtn.type = "button";
  favoriBtn.setAttribute("data-favori-id", tarif.id);
  favoriBtn.setAttribute("aria-pressed", String(favAktif));
  favoriBtn.setAttribute(
    "aria-label",
    favAktif
      ? tarif.baslik + " tarifini favorilerden çıkar"
      : tarif.baslik + " tarifini favorilere ekle"
  );
  favoriBtn.appendChild(kalpIkonuOlustur());

  favoriBtn.addEventListener("click", function (olay) {
    olay.stopPropagation();
    const yeniDurum = window.Depolama.favoriDegistir(tarif.id);
    favoriBtn.classList.toggle("aktif", yeniDurum);
    favoriBtn.setAttribute("aria-pressed", String(yeniDurum));
    favoriBtn.setAttribute(
      "aria-label",
      yeniDurum
        ? tarif.baslik + " tarifini favorilerden çıkar"
        : tarif.baslik + " tarifini favorilere ekle"
    );
    if (typeof ayarlar.favoriDegisince === "function") {
      ayarlar.favoriDegisince(tarif, yeniDurum, kart);
    }
  });

  gorselSarici.appendChild(gorsel);
  gorselSarici.appendChild(kategoriEtiket);
  gorselSarici.appendChild(favoriBtn);

  // Kart metin gövdesi
  const govde = elemanOlustur("div", "kart-govde");
  const baslik = elemanOlustur("h3", "kart-baslik", tarif.baslik);
  const aciklama = elemanOlustur("p", "kart-aciklama", tarif.aciklama);

  // Alt satır: süre, porsiyon ve detay butonu
  const alt = elemanOlustur("div", "kart-alt");
  const meta = elemanOlustur("div", "kart-meta");
  const sure = elemanOlustur("span", "", "⏱ " + tarif.sureDakika + " dk");
  const porsiyon = elemanOlustur("span", "", "👥 " + tarif.porsiyon + " kişilik");
  meta.appendChild(sure);
  meta.appendChild(porsiyon);

  const detayBtn = elemanOlustur("button", "kart-detay-btn", "Tarifi Gör");
  detayBtn.type = "button";
  detayBtn.setAttribute("aria-label", tarif.baslik + " tarif detayını aç");

  // Kart veya buton tıklanınca detay modalını açar
  function detayAc() {
    if (typeof ayarlar.detayAc === "function") {
      ayarlar.detayAc(tarif, detayBtn);
    }
  }

  detayBtn.addEventListener("click", function (olay) {
    olay.stopPropagation();
    detayAc();
  });
  kart.addEventListener("click", detayAc);

  alt.appendChild(meta);
  alt.appendChild(detayBtn);

  govde.appendChild(baslik);
  govde.appendChild(aciklama);
  govde.appendChild(alt);

  kart.appendChild(gorselSarici);
  kart.appendChild(govde);
  return kart;
}

// Sayfadaki tüm kartların favori buton durumlarını localStorage ile eşitler
function favoriButonlariniEsitle(tarifId, aktifMi, tarifBaslik) {
  const butonlar = document.querySelectorAll(
    '.favori-btn[data-favori-id="' + tarifId + '"]'
  );
  butonlar.forEach(function (buton) {
    buton.classList.toggle("aktif", aktifMi);
    buton.setAttribute("aria-pressed", String(aktifMi));
    if (tarifBaslik) {
      buton.setAttribute(
        "aria-label",
        aktifMi
          ? tarifBaslik + " tarifini favorilerden çıkar"
          : tarifBaslik + " tarifini favorilere ekle"
      );
    }
  });
}

// Ortak bileşenleri sayfa yüklendiğinde başlatır
document.addEventListener("DOMContentLoaded", function () {
  temaDegisimiBaslat();
  mobilMenuBaslat();
  basaDonBaslat();
});

window.LezzetOrtak = {
  elemanOlustur: elemanOlustur,
  kalpIkonuOlustur: kalpIkonuOlustur,
  yukleniyorGoster: yukleniyorGoster,
  hataGoster: hataGoster,
  yedekBilgiNotuGoster: yedekBilgiNotuGoster,
  tarifleriGetir: tarifleriGetir,
  kartGozlemcisiOlustur: kartGozlemcisiOlustur,
  tarifKartiOlustur: tarifKartiOlustur,
  favoriButonlariniEsitle: favoriButonlariniEsitle
};

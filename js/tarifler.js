/*
  Lezzet Defteri — Tarifler, Arama, Filtre, Sıralama ve Detay Modalı
  Hem tarifler.html listesini hem ana sayfadaki öne çıkan 3 tarifi hem de
  tüm sayfalardaki erişilebilir tarif detay modalını yönetir.
*/

const ARAMA_GECIKME_MS = 250;
const ONE_CIKAN_SAYISI = 3;
const ODAKLANABILIR_SECICI =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let aktifTetikleyici = null;
let modalFavoriGeriCagirma = null;

// Verilen metni Türkçe kurallarına göre küçük harfe çevirir
function kucukHarfTr(metin) {
  return String(metin || "").toLocaleLowerCase("tr-TR");
}

// Belirli bir gecikmeyle (debounce) fonksiyon çalıştıran yardımcı döner
function gecikmeliCalistir(islev, beklemeMs) {
  let zamanlayici = null;
  return function () {
    const argumanlar = arguments;
    window.clearTimeout(zamanlayici);
    zamanlayici = window.setTimeout(function () {
      islev.apply(null, argumanlar);
    }, beklemeMs);
  };
}

// Modal içinde Tab ile odak dolaşımını (focus trap) sağlar
function modalOdakKilidi(olay, modalKaplama) {
  if (olay.key !== "Tab") {
    return;
  }
  const odaklar = Array.from(
    modalKaplama.querySelectorAll(ODAKLANABILIR_SECICI)
  ).filter(function (el) {
    return el.offsetParent !== null;
  });

  if (odaklar.length === 0) {
    return;
  }

  const ilk = odaklar[0];
  const son = odaklar[odaklar.length - 1];

  if (olay.shiftKey && document.activeElement === ilk) {
    olay.preventDefault();
    son.focus();
  } else if (!olay.shiftKey && document.activeElement === son) {
    olay.preventDefault();
    ilk.focus();
  }
}

// Açık olan tarif detay modalını kapatır ve odağı eski elemana döndürür
function modalKapat() {
  const modalKaplama = document.getElementById("tarif-modali");
  if (!modalKaplama || !modalKaplama.classList.contains("acik")) {
    return;
  }
  modalKaplama.classList.remove("acik");
  modalKaplama.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-acik");

  if (aktifTetikleyici && typeof aktifTetikleyici.focus === "function") {
    aktifTetikleyici.focus();
  }
  aktifTetikleyici = null;
}

// Modal içeriğini createElement ve textContent ile güvenli şekilde doldurur
function modalIcerigiOlustur(icerikAlani, tarif) {
  const { elemanOlustur, kalpIkonuOlustur, favoriButonlariniEsitle } =
    window.LezzetOrtak;

  icerikAlani.textContent = "";

  const gorsel = document.createElement("img");
  gorsel.className = "modal-ust-gorsel";
  gorsel.src = tarif.gorsel;
  gorsel.alt = tarif.baslik + " görseli";
  gorsel.width = 720;
  gorsel.height = 420;

  const baslik = elemanOlustur("h2", "", tarif.baslik);
  baslik.id = "modal-baslik";

  const metaCubuk = elemanOlustur("div", "modal-meta-cubuk");
  metaCubuk.appendChild(
    elemanOlustur("span", "modal-etiket modal-etiket-ana", tarif.kategori)
  );
  metaCubuk.appendChild(
    elemanOlustur("span", "modal-etiket", "⏱ " + tarif.sureDakika + " dakika")
  );
  metaCubuk.appendChild(
    elemanOlustur("span", "modal-etiket", "👥 " + tarif.porsiyon + " porsiyon")
  );

  const aciklama = elemanOlustur("p", "", tarif.aciklama);

  // Malzemeler bölümü
  const malzemeBolum = elemanOlustur("section", "modal-bolum");
  malzemeBolum.appendChild(elemanOlustur("h3", "", "Malzemeler"));
  const malzemeListe = elemanOlustur("ul", "");
  tarif.malzemeler.forEach(function (malzeme) {
    malzemeListe.appendChild(elemanOlustur("li", "", malzeme));
  });
  malzemeBolum.appendChild(malzemeListe);

  // Yapılış adımları bölümü
  const adimBolum = elemanOlustur("section", "modal-bolum");
  adimBolum.appendChild(elemanOlustur("h3", "", "Yapılışı"));
  const adimListe = elemanOlustur("ol", "");
  tarif.adimlar.forEach(function (adim) {
    adimListe.appendChild(elemanOlustur("li", "", adim));
  });
  adimBolum.appendChild(adimListe);

  // Modal içi favori ekle/çıkar butonu
  const favoriSatir = elemanOlustur("div", "modal-favori-satir");
  const favAktif = window.Depolama.favoriMi(tarif.id);
  const favBtn = elemanOlustur(
    "button",
    favAktif ? "btn btn-birincil" : "btn btn-ikincil"
  );
  favBtn.type = "button";
  favBtn.setAttribute("aria-pressed", String(favAktif));
  favBtn.appendChild(kalpIkonuOlustur());
  const favMetin = elemanOlustur(
    "span",
    "",
    favAktif ? "Favorilerden Çıkar" : "Favorilere Ekle"
  );
  favBtn.appendChild(favMetin);

  favBtn.addEventListener("click", function () {
    const yeniDurum = window.Depolama.favoriDegistir(tarif.id);
    favBtn.className = yeniDurum ? "btn btn-birincil" : "btn btn-ikincil";
    favBtn.setAttribute("aria-pressed", String(yeniDurum));
    favMetin.textContent = yeniDurum
      ? "Favorilerden Çıkar"
      : "Favorilere Ekle";
    favoriButonlariniEsitle(tarif.id, yeniDurum, tarif.baslik);
    if (typeof modalFavoriGeriCagirma === "function") {
      modalFavoriGeriCagirma(tarif, yeniDurum);
    }
  });

  favoriSatir.appendChild(favBtn);

  icerikAlani.appendChild(gorsel);
  icerikAlani.appendChild(baslik);
  icerikAlani.appendChild(metaCubuk);
  icerikAlani.appendChild(aciklama);
  icerikAlani.appendChild(malzemeBolum);
  icerikAlani.appendChild(adimBolum);
  icerikAlani.appendChild(favoriSatir);
}

// Verilen tarif için modal pencereyi açar ve odağı kapatma butonuna taşır
function modalAc(tarif, tetikleyici) {
  const modalKaplama = document.getElementById("tarif-modali");
  const icerikAlani = document.getElementById("modal-icerik");
  const kapatBtn = document.getElementById("modal-kapat-btn");
  if (!modalKaplama || !icerikAlani || !kapatBtn) {
    return;
  }

  aktifTetikleyici = tetikleyici || document.activeElement;
  modalIcerigiOlustur(icerikAlani, tarif);

  modalKaplama.classList.add("acik");
  modalKaplama.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-acik");
  kapatBtn.focus();
}

// Modal kapatma, dış tıklama, Escape ve focus trap dinleyicilerini kurar
function modalDinleyicileriBaslat() {
  const modalKaplama = document.getElementById("tarif-modali");
  const kapatBtn = document.getElementById("modal-kapat-btn");
  if (!modalKaplama || !kapatBtn) {
    return;
  }

  kapatBtn.addEventListener("click", modalKapat);

  modalKaplama.addEventListener("click", function (olay) {
    if (olay.target === modalKaplama) {
      modalKapat();
    }
  });

  document.addEventListener("keydown", function (olay) {
    if (!modalKaplama.classList.contains("acik")) {
      return;
    }
    if (olay.key === "Escape") {
      modalKapat();
    } else {
      modalOdakKilidi(olay, modalKaplama);
    }
  });
}

// Verilen tarif dizisini hedef kapsayıcıya kart olarak ekler
function kartlariCiz(kapsayici, tarifler, secenekler) {
  const gozlemci = window.LezzetOrtak.kartGozlemcisiOlustur();
  kapsayici.textContent = "";

  tarifler.forEach(function (tarif) {
    const kart = window.LezzetOrtak.tarifKartiOlustur(tarif, secenekler);
    kapsayici.appendChild(kart);
    if (gozlemci) {
      gozlemci.observe(kart);
    } else {
      kart.classList.remove("gorunur-bekliyor");
      kart.classList.add("gorundu");
    }
  });
}

// Ana sayfadaki "Öne Çıkan 3 Tarif" bölümünü dinamik doldurur
async function oneCikanlariYukle(listeAlani, durumAlani) {
  const { yukleniyorGoster, hataGoster, yedekBilgiNotuGoster, tarifleriGetir } =
    window.LezzetOrtak;

  yukleniyorGoster(durumAlani, "Öne çıkan tarifler yükleniyor...");
  listeAlani.textContent = "";

  try {
    const sonuc = await tarifleriGetir();
    durumAlani.textContent = "";
    if (sonuc.yedekKullanildi) {
      yedekBilgiNotuGoster(durumAlani);
    }

    const oneCikanlar = sonuc.tarifler
      .filter(function (tarif) {
        return tarif.ozne === true;
      })
      .slice(0, ONE_CIKAN_SAYISI);

    kartlariCiz(listeAlani, oneCikanlar, {
      detayAc: modalAc
    });
  } catch (hata) {
    hataGoster(
      durumAlani,
      hata.message || "Tarifler alınırken bir hata oluştu.",
      function () {
        oneCikanlariYukle(listeAlani, durumAlani);
      }
    );
  }
}

// Tarif dizisini arama metni, kategori ve sıralama ölçütüne göre filtreler
function tarifleriSuzVeSirala(tarifler, durum) {
  const aranan = kucukHarfTr(durum.aramaMetni.trim());

  const suzulmus = tarifler.filter(function (tarif) {
    const kategoriUygun =
      durum.kategori === "Tümü" || tarif.kategori === durum.kategori;
    if (!kategoriUygun) {
      return false;
    }
    if (!aranan) {
      return true;
    }

    const metinHavuzu = [
      tarif.baslik,
      tarif.kategori,
      tarif.aciklama,
      tarif.malzemeler.join(" ")
    ].join(" ");
    return kucukHarfTr(metinHavuzu).includes(aranan);
  });

  if (durum.siralama === "sure-artan") {
    return suzulmus.slice().sort(function (a, b) {
      return a.sureDakika - b.sureDakika;
    });
  }
  if (durum.siralama === "sure-azalan") {
    return suzulmus.slice().sort(function (a, b) {
      return b.sureDakika - a.sureDakika;
    });
  }
  if (durum.siralama === "alfabetik-az") {
    return suzulmus.slice().sort(function (a, b) {
      return a.baslik.localeCompare(b.baslik, "tr");
    });
  }
  if (durum.siralama === "alfabetik-za") {
    return suzulmus.slice().sort(function (a, b) {
      return b.baslik.localeCompare(a.baslik, "tr");
    });
  }
  return suzulmus;
}

// tarifler.html sayfasındaki arama, kategori filtresi ve sıralamayı yönetir
function tariflerSayfasiniBaslat(listeAlani, durumAlani) {
  const aramaGiris = document.getElementById("tarif-arama");
  const siralamaSecim = document.getElementById("tarif-siralama");
  const filtreAlani = document.getElementById("kategori-filtreler");
  const sonucSayisi = document.getElementById("sonuc-sayisi");
  const {
    elemanOlustur,
    yukleniyorGoster,
    hataGoster,
    yedekBilgiNotuGoster,
    tarifleriGetir
  } = window.LezzetOrtak;

  const urlKategori = new URLSearchParams(window.location.search).get(
    "kategori"
  );
  const gecerliKategoriler = ["Tümü", "Çorba", "Ana Yemek", "Tatlı", "Kahvaltı"];

  const durum = {
    tumTarifler: [],
    aramaMetni: "",
    kategori: gecerliKategoriler.includes(urlKategori) ? urlKategori : "Tümü",
    siralama: "varsayilan"
  };

  // Kategori butonlarının aktif sınıfını ve aria-pressed değerini günceller
  function kategoriButonlariniGuncelle() {
    if (!filtreAlani) {
      return;
    }
    const butonlar = filtreAlani.querySelectorAll(".filtre-btn");
    butonlar.forEach(function (buton) {
      const aktif = buton.getAttribute("data-kategori") === durum.kategori;
      buton.classList.toggle("aktif", aktif);
      buton.setAttribute("aria-pressed", String(aktif));
    });
  }

  // Tüm filtre ve arama seçimlerini varsayılana sıfırlar
  function filtreleriTemizle() {
    durum.aramaMetni = "";
    durum.kategori = "Tümü";
    durum.siralama = "varsayilan";
    if (aramaGiris) {
      aramaGiris.value = "";
    }
    if (siralamaSecim) {
      siralamaSecim.value = "varsayilan";
    }
    kategoriButonlariniGuncelle();
    ekraniGuncelle();
  }

  // Filtrelenmiş sonuçları ve sonuç sayısını ekrana yazar
  function ekraniGuncelle() {
    const sonuc = tarifleriSuzVeSirala(durum.tumTarifler, durum);

    if (sonucSayisi) {
      sonucSayisi.textContent = sonuc.length + " tarif bulundu";
    }

    if (sonuc.length === 0) {
      listeAlani.textContent = "";
      const bosKutu = elemanOlustur("div", "bos-kutu");
      bosKutu.appendChild(elemanOlustur("h3", "", "Tarif bulunamadı"));
      bosKutu.appendChild(
        elemanOlustur(
          "p",
          "",
          "Arama terimini değiştirerek veya filtreleri temizleyerek tekrar deneyebilirsiniz."
        )
      );
      const temizleBtn = elemanOlustur(
        "button",
        "btn btn-ikincil",
        "Filtreleri temizle"
      );
      temizleBtn.type = "button";
      temizleBtn.addEventListener("click", filtreleriTemizle);
      bosKutu.appendChild(temizleBtn);
      listeAlani.appendChild(bosKutu);
      return;
    }

    kartlariCiz(listeAlani, sonuc, {
      detayAc: modalAc
    });
  }

  // Veriyi sunucudan veya file:// yedeğinden yükler
  async function veriyiYukle() {
    yukleniyorGoster(durumAlani, "Tarifler yükleniyor...");
    listeAlani.textContent = "";
    if (sonucSayisi) {
      sonucSayisi.textContent = "";
    }

    try {
      const yanit = await tarifleriGetir();
      durum.tumTarifler = yanit.tarifler;
      durumAlani.textContent = "";
      if (yanit.yedekKullanildi) {
        yedekBilgiNotuGoster(durumAlani);
      }
      kategoriButonlariniGuncelle();
      ekraniGuncelle();
    } catch (hata) {
      hataGoster(
        durumAlani,
        hata.message || "Tarifler yüklenirken bir hata oluştu.",
        veriyiYukle
      );
    }
  }

  // Debounce'lu arama olayı (250ms)
  if (aramaGiris) {
    const aramayiUygula = gecikmeliCalistir(function () {
      durum.aramaMetni = aramaGiris.value;
      ekraniGuncelle();
    }, ARAMA_GECIKME_MS);

    aramaGiris.addEventListener("input", aramayiUygula);
  }

  // Sıralama select olayı
  if (siralamaSecim) {
    siralamaSecim.addEventListener("change", function () {
      durum.siralama = siralamaSecim.value;
      ekraniGuncelle();
    });
  }

  // Kategori filtre butonları
  if (filtreAlani) {
    filtreAlani.addEventListener("click", function (olay) {
      const buton = olay.target.closest(".filtre-btn");
      if (!buton) {
        return;
      }
      durum.kategori = buton.getAttribute("data-kategori") || "Tümü";
      kategoriButonlariniGuncelle();
      ekraniGuncelle();
    });
  }

  veriyiYukle();
}

// Sayfa yapısına göre ilgili modülü başlatır
document.addEventListener("DOMContentLoaded", function () {
  modalDinleyicileriBaslat();

  const durumAlani = document.getElementById("veri-durum");
  const oneCikanAlani = document.getElementById("one-cikan-listesi");
  const tarifListesiAlani = document.getElementById("tarif-listesi");

  if (oneCikanAlani && durumAlani) {
    oneCikanlariYukle(oneCikanAlani, durumAlani);
  }

  if (tarifListesiAlani && durumAlani) {
    tariflerSayfasiniBaslat(tarifListesiAlani, durumAlani);
  }
});

window.TarifModali = {
  ac: modalAc,
  kapat: modalKapat,
  kartlariCiz: kartlariCiz,
  favoriDegisinceAyarla: function (islev) {
    modalFavoriGeriCagirma = islev;
  }
};

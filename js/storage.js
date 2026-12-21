/*
  Lezzet Defteri — localStorage Yardımcıları
  Tüm anahtar adları tek yerde sabit olarak tanımlanır ve okuma/yazma
  işlemleri try/catch ile güvenli şekilde yapılır.
*/

const DEPOLAMA_ANAHTARLARI = {
  TEMA: "lezzet_defteri_tema",
  FAVORILER: "lezzet_defteri_favoriler",
  FORM_TASLAGI: "lezzet_defteri_form_taslagi"
};

// localStorage'dan ham metin değerini güvenli olarak okur
function hamDegerOku(anahtar) {
  try {
    return window.localStorage.getItem(anahtar);
  } catch (hata) {
    return null;
  }
}

// localStorage'a ham metin değerini güvenli olarak yazar
function hamDegerYaz(anahtar, deger) {
  try {
    window.localStorage.setItem(anahtar, deger);
    return true;
  } catch (hata) {
    return false;
  }
}

// localStorage'dan belirtilen anahtarı güvenli olarak siler
function anahtarSil(anahtar) {
  try {
    window.localStorage.removeItem(anahtar);
    return true;
  } catch (hata) {
    return false;
  }
}

// Kayıtlı JSON verisini güvenli şekilde çözer; hata varsa varsayılan değeri döner
function jsonOku(anahtar, varsayilanDeger) {
  const ham = hamDegerOku(anahtar);
  if (!ham) {
    return varsayilanDeger;
  }
  try {
    const cozulmus = JSON.parse(ham);
    return cozulmus === null ? varsayilanDeger : cozulmus;
  } catch (hata) {
    return varsayilanDeger;
  }
}

// Veriyi JSON biçimine çevirip localStorage'a kaydeder
function jsonYaz(anahtar, veri) {
  try {
    return hamDegerYaz(anahtar, JSON.stringify(veri));
  } catch (hata) {
    return false;
  }
}

// Kayıtlı tema tercihini ("light" veya "dark") döner
function temaOku() {
  const kayitli = hamDegerOku(DEPOLAMA_ANAHTARLARI.TEMA);
  if (kayitli === "light" || kayitli === "dark") {
    return kayitli;
  }
  return null;
}

// Tema tercihini localStorage'a kaydeder
function temaKaydet(tema) {
  if (tema !== "light" && tema !== "dark") {
    return false;
  }
  return hamDegerYaz(DEPOLAMA_ANAHTARLARI.TEMA, tema);
}

// Favori tarif id listesini dizi olarak döner
function favorileriOku() {
  const liste = jsonOku(DEPOLAMA_ANAHTARLARI.FAVORILER, []);
  if (!Array.isArray(liste)) {
    return [];
  }
  return liste.filter(function (id) {
    return typeof id === "string";
  });
}

// Bir tarifin favorilerde olup olmadığını kontrol eder
function favoriMi(tarifId) {
  return favorileriOku().includes(tarifId);
}

// Favori listesini günceller (varsa çıkarır, yoksa ekler) ve yeni durumu döner
function favoriDegistir(tarifId) {
  const mevcutListe = favorileriOku();
  const sira = mevcutListe.indexOf(tarifId);
  let yeniDurum = false;

  if (sira === -1) {
    mevcutListe.push(tarifId);
    yeniDurum = true;
  } else {
    mevcutListe.splice(sira, 1);
    yeniDurum = false;
  }

  jsonYaz(DEPOLAMA_ANAHTARLARI.FAVORILER, mevcutListe);
  return yeniDurum;
}

// İletişim formu taslağını okur
function formTaslagiOku() {
  const taslak = jsonOku(DEPOLAMA_ANAHTARLARI.FORM_TASLAGI, null);
  if (!taslak || typeof taslak !== "object") {
    return null;
  }
  return taslak;
}

// İletişim formu taslağını kaydeder
function formTaslagiKaydet(taslakVerisi) {
  return jsonYaz(DEPOLAMA_ANAHTARLARI.FORM_TASLAGI, taslakVerisi);
}

// İletişim formu taslağını temizler
function formTaslagiSil() {
  return anahtarSil(DEPOLAMA_ANAHTARLARI.FORM_TASLAGI);
}

window.Depolama = {
  ANAHTARLAR: DEPOLAMA_ANAHTARLARI,
  temaOku: temaOku,
  temaKaydet: temaKaydet,
  favorileriOku: favorileriOku,
  favoriMi: favoriMi,
  favoriDegistir: favoriDegistir,
  formTaslagiOku: formTaslagiOku,
  formTaslagiKaydet: formTaslagiKaydet,
  formTaslagiSil: formTaslagiSil
};

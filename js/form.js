/*
  Lezzet Defteri — İletişim Formu Doğrulama ve Taslak Kaydı
  Gönderimde özel JS doğrulaması yapar, hataları alan altında gösterir,
  yazılanları localStorage'da taslak olarak saklar.
*/

const AD_MIN_UZUNLUK = 3;
const AD_MAX_UZUNLUK = 80;
const MESAJ_MIN_UZUNLUK = 10;
const MESAJ_MAX_UZUNLUK = 1000;
const AD_REGEX = /^[A-Za-zÇçĞğİıÖöŞşÜü\s]+$/;
const EPOSTA_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Belirli bir alanın hata mesajını ve aria-invalid niteliğini günceller
function alanHataGoster(alan, hataKutusu, mesaj) {
  if (mesaj) {
    alan.setAttribute("aria-invalid", "true");
    hataKutusu.textContent = mesaj;
  } else {
    alan.removeAttribute("aria-invalid");
    hataKutusu.textContent = "";
  }
}

// Ad soyad alanını doğrular; hata metni veya boş metin döner
function adSoyadDogrula(deger) {
  const temiz = deger.trim();
  if (temiz.length === 0) {
    return "Lütfen adınızı ve soyadınızı yazın.";
  }
  if (temiz.length < AD_MIN_UZUNLUK) {
    return "Ad soyad en az " + AD_MIN_UZUNLUK + " karakter olmalıdır.";
  }
  if (temiz.length > AD_MAX_UZUNLUK) {
    return "Ad soyad en fazla " + AD_MAX_UZUNLUK + " karakter olabilir.";
  }
  if (!AD_REGEX.test(temiz)) {
    return "Ad soyad yalnızca harf ve boşluk içerebilir.";
  }
  return "";
}

// E-posta alanını regex ile doğrular
function epostaDogrula(deger) {
  const temiz = deger.trim();
  if (temiz.length === 0) {
    return "Lütfen e-posta adresinizi yazın.";
  }
  if (!EPOSTA_REGEX.test(temiz)) {
    return "Lütfen geçerli bir e-posta adresi girin (ör. ad@ornek.com).";
  }
  return "";
}

// Konu seçiminin yapıldığını doğrular
function konuDogrula(deger) {
  if (!deger) {
    return "Lütfen bir konu seçin.";
  }
  return "";
}

// Mesaj uzunluğunu doğrular
function mesajDogrula(deger) {
  const temiz = deger.trim();
  if (temiz.length === 0) {
    return "Lütfen mesajınızı yazın.";
  }
  if (temiz.length < MESAJ_MIN_UZUNLUK) {
    return "Mesajınız en az " + MESAJ_MIN_UZUNLUK + " karakter olmalıdır.";
  }
  if (temiz.length > MESAJ_MAX_UZUNLUK) {
    return "Mesajınız en fazla " + MESAJ_MAX_UZUNLUK + " karakter olabilir.";
  }
  return "";
}

// İletişim formunu, anlık doğrulamayı ve taslak kaydını başlatır
function iletisimFormunuBaslat() {
  const form = document.getElementById("iletisim-form");
  if (!form) {
    return;
  }

  const adAlan = document.getElementById("ad-soyad");
  const epostaAlan = document.getElementById("eposta");
  const konuAlan = document.getElementById("konu");
  const mesajAlan = document.getElementById("mesaj");
  const basariKutusu = document.getElementById("form-basari");
  const taslakBilgi = document.getElementById("taslak-bilgi");
  const temizleBtn = document.getElementById("taslak-temizle-btn");

  const alanListesi = [
    {
      eleman: adAlan,
      hataKutusu: document.getElementById("ad-soyad-hata"),
      dogrula: adSoyadDogrula
    },
    {
      eleman: epostaAlan,
      hataKutusu: document.getElementById("eposta-hata"),
      dogrula: epostaDogrula
    },
    {
      eleman: konuAlan,
      hataKutusu: document.getElementById("konu-hata"),
      dogrula: konuDogrula
    },
    {
      eleman: mesajAlan,
      hataKutusu: document.getElementById("mesaj-hata"),
      dogrula: mesajDogrula
    }
  ];

  // Formun güncel değerlerini taslak olarak localStorage'a kaydeder
  function taslakKaydet() {
    const doluMu =
      adAlan.value.trim() ||
      epostaAlan.value.trim() ||
      konuAlan.value ||
      mesajAlan.value.trim();

    if (!doluMu) {
      window.Depolama.formTaslagiSil();
      if (taslakBilgi) {
        taslakBilgi.textContent = "";
      }
      return;
    }

    window.Depolama.formTaslagiKaydet({
      adSoyad: adAlan.value,
      eposta: epostaAlan.value,
      konu: konuAlan.value,
      mesaj: mesajAlan.value
    });

    if (taslakBilgi) {
      taslakBilgi.textContent = "Taslak tarayıcınızda otomatik olarak kaydedildi.";
    }
  }

  // Kayıtlı taslak varsa form alanlarına geri yükler
  function taslakGeriYukle() {
    const kayitli = window.Depolama.formTaslagiOku();
    if (!kayitli) {
      return;
    }
    adAlan.value = typeof kayitli.adSoyad === "string" ? kayitli.adSoyad : "";
    epostaAlan.value = typeof kayitli.eposta === "string" ? kayitli.eposta : "";
    konuAlan.value = typeof kayitli.konu === "string" ? kayitli.konu : "";
    mesajAlan.value = typeof kayitli.mesaj === "string" ? kayitli.mesaj : "";

    if (
      taslakBilgi &&
      (adAlan.value || epostaAlan.value || konuAlan.value || mesajAlan.value)
    ) {
      taslakBilgi.textContent =
        "Önceki ziyaretinizden kalan taslak geri yüklendi.";
    }
  }

  // Tüm alanların hata uyarılarını ve başarı kutusunu temizler
  function hataUyarilariniSifirla() {
    alanListesi.forEach(function (kayit) {
      alanHataGoster(kayit.eleman, kayit.hataKutusu, "");
    });
  }

  // Yazarken hem taslağı kaydeder hem de düzelmiş hataları anında kaldırır
  alanListesi.forEach(function (kayit) {
    const olayAdi = kayit.eleman.tagName === "SELECT" ? "change" : "input";
    kayit.eleman.addEventListener(olayAdi, function () {
      taslakKaydet();
      if (kayit.eleman.getAttribute("aria-invalid") === "true") {
        const hata = kayit.dogrula(kayit.eleman.value);
        if (!hata) {
          alanHataGoster(kayit.eleman, kayit.hataKutusu, "");
        }
      }
      if (!basariKutusu.hidden) {
        basariKutusu.hidden = true;
      }
    });
  });

  // Form gönderimini yakalar ve özel doğrulama uygular
  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    let ilkHataliAlan = null;

    alanListesi.forEach(function (kayit) {
      const hata = kayit.dogrula(kayit.eleman.value);
      alanHataGoster(kayit.eleman, kayit.hataKutusu, hata);
      if (hata && !ilkHataliAlan) {
        ilkHataliAlan = kayit.eleman;
      }
    });

    if (ilkHataliAlan) {
      basariKutusu.hidden = true;
      ilkHataliAlan.focus();
      return;
    }

    const gonderenAdi = adAlan.value.trim();
    form.reset();
    hataUyarilariniSifirla();
    window.Depolama.formTaslagiSil();

    if (taslakBilgi) {
      taslakBilgi.textContent = "";
    }

    // Kullanıcı adı güvenli biçimde textContent ile mesaja yazılır
    basariKutusu.textContent =
      "Teşekkürler, " + gonderenAdi + ", mesajın alındı.";
    basariKutusu.hidden = false;
    basariKutusu.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Temizle butonu ile hem formu hem taslağı sıfırlar
  if (temizleBtn) {
    temizleBtn.addEventListener("click", function () {
      form.reset();
      hataUyarilariniSifirla();
      window.Depolama.formTaslagiSil();
      basariKutusu.hidden = true;
      if (taslakBilgi) {
        taslakBilgi.textContent = "Form ve kayıtlı taslak temizlendi.";
      }
      adAlan.focus();
    });
  }

  taslakGeriYukle();
}

document.addEventListener("DOMContentLoaded", iletisimFormunuBaslat);

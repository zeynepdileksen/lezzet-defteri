/*
  Lezzet Defteri — Favoriler Sayfası
  localStorage içindeki favori tarif id'lerini data.json ile eşleştirip
  listeler; çıkarılan kartları anında DOM'dan kaldırır.
*/

// Boş favori durumunu ve Tarifler sayfasına bağlantıyı ekranda gösterir
function bosFavoriGoster(listeAlani) {
  const { elemanOlustur } = window.LezzetOrtak;
  listeAlani.textContent = "";

  const bosKutu = elemanOlustur("div", "bos-kutu");
  bosKutu.appendChild(elemanOlustur("h2", "", "Henüz favori tarifin yok"));
  bosKutu.appendChild(
    elemanOlustur(
      "p",
      "",
      "Beğendiğin tariflerdeki kalp simgesine tıklayarak onları burada biriktirebilirsin."
    )
  );
  const link = elemanOlustur("a", "btn btn-birincil", "Tariflere göz at");
  link.href = "tarifler.html";
  bosKutu.appendChild(link);

  listeAlani.appendChild(bosKutu);
}

// Favori sayısını güncel metinle ekrana yazar
function favoriSayisiniGuncelle(sayiAlani, adet) {
  if (!sayiAlani) {
    return;
  }
  sayiAlani.textContent =
    adet > 0 ? adet + " favori tarif kayıtlı" : "Kayıtlı favori tarif bulunmuyor";
}

// favoriler.html sayfasını başlatır ve kartları yönetir
async function favorilerSayfasiniBaslat() {
  const listeAlani = document.getElementById("favori-listesi");
  const durumAlani = document.getElementById("veri-durum");
  const sayiAlani = document.getElementById("favori-sayisi");
  if (!listeAlani || !durumAlani) {
    return;
  }

  const { yukleniyorGoster, hataGoster, yedekBilgiNotuGoster, tarifleriGetir } =
    window.LezzetOrtak;

  let tumTarifler = [];

  // localStorage'daki id listesine göre favori kartlarını yeniden çizer
  function favorileriCiz() {
    const kayitliIdler = window.Depolama.favorileriOku();
    const favoriTarifler = tumTarifler.filter(function (tarif) {
      return kayitliIdler.includes(tarif.id);
    });

    favoriSayisiniGuncelle(sayiAlani, favoriTarifler.length);

    if (favoriTarifler.length === 0) {
      bosFavoriGoster(listeAlani);
      return;
    }

    window.TarifModali.kartlariCiz(listeAlani, favoriTarifler, {
      detayAc: window.TarifModali.ac,
      favoriDegisince: function (tarif, yeniDurum, kart) {
        if (!yeniDurum) {
          kart.remove();
          const kalan = listeAlani.querySelectorAll(".tarif-kart").length;
          favoriSayisiniGuncelle(sayiAlani, kalan);
          if (kalan === 0) {
            bosFavoriGoster(listeAlani);
          }
        }
      }
    });
  }

  // Modal içinden favoriden çıkarma yapıldığında listeyi anında günceller
  window.TarifModali.favoriDegisinceAyarla(function (tarif, yeniDurum) {
    if (!yeniDurum) {
      const kart = listeAlani.querySelector(
        '.tarif-kart[data-tarif-id="' + tarif.id + '"]'
      );
      if (kart) {
        kart.remove();
      }
      const kalan = listeAlani.querySelectorAll(".tarif-kart").length;
      favoriSayisiniGuncelle(sayiAlani, kalan);
      if (kalan === 0) {
        bosFavoriGoster(listeAlani);
      }
    }
  });

  // Verileri yükleyip favori eşleştirmesini yapar
  async function veriyiYukle() {
    yukleniyorGoster(durumAlani, "Favori tarifler yükleniyor...");
    listeAlani.textContent = "";

    try {
      const yanit = await tarifleriGetir();
      tumTarifler = yanit.tarifler;
      durumAlani.textContent = "";
      if (yanit.yedekKullanildi) {
        yedekBilgiNotuGoster(durumAlani);
      }
      favorileriCiz();
    } catch (hata) {
      hataGoster(
        durumAlani,
        hata.message || "Favori tarifler yüklenirken bir hata oluştu.",
        veriyiYukle
      );
    }
  }

  veriyiYukle();
}

document.addEventListener("DOMContentLoaded", favorilerSayfasiniBaslat);

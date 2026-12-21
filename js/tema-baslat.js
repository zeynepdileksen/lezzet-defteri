/*
  Lezzet Defteri — Erken Tema Başlatıcı
  Sayfa çizilmeden önce <head> içinde defer olmadan çalışır; böylece
  tema değişiminde beyaz/siyah yanıp sönme (FOUC) oluşmaz.
*/
(function () {
  const TEMA_ANAHTARI = "lezzet_defteri_tema";
  let secilenTema = null;

  try {
    const kayitli = window.localStorage.getItem(TEMA_ANAHTARI);
    if (kayitli === "light" || kayitli === "dark") {
      secilenTema = kayitli;
    }
  } catch (hata) {
    secilenTema = null;
  }

  if (!secilenTema) {
    const karanlikTercihi =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    secilenTema = karanlikTercihi ? "dark" : "light";
  }

  document.documentElement.setAttribute("data-theme", secilenTema);
})();

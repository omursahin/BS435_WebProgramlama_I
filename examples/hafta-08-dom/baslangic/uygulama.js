// =====================================================================
//  Hafta 08 — DOM ve Olaylar
//  Bu dosya, derste birlikte yazdigimiz demonun son halidir.
//  Alistirmaya buradan devam edin; gorevler ALISTIRMA notlarinda yazili.
// =====================================================================

const form  = document.querySelector("#form");
const girdi = document.querySelector("#girdi");
const liste = document.querySelector("#liste");

// --- form gonderildiginde ---------------------------------------------
form.addEventListener("submit", (olay) => {
  // 5. haftada gordugumuz gibi: formun varsayilan davranisi, veriyi
  // sunucuya gonderip sayfayi yenilemektir.
  // preventDefault, "bu isi ben devraliyorum" demektir.
  olay.preventDefault();

  const metin = girdi.value;

  // ALISTIRMA 1: kutu bosken yeni oge eklenmesini engelleyin.
  //              Su an bos bir oge ekleniyor; deneyin ve gorun.

  liste.append(ogeOlustur(metin));

  girdi.value = "";
  girdi.focus();
});

// --- tek bir gorev satiri olusturur -----------------------------------
function ogeOlustur(metin) {
  const li = document.createElement("li");

  const yazi = document.createElement("span");
  yazi.className = "yazi";
  // innerHTML degil textContent: kullanici <b> yazsa bile bu, etiket olarak
  // calismaz; ekranda duz metin olarak gorunur. Sebebi 14. haftada.
  yazi.textContent = metin;

  const sil = document.createElement("button");
  sil.className = "sil";
  sil.type = "button";
  sil.textContent = "sil";

  li.append(yazi, sil);
  return li;
}

// --- tum liste icin tek dinleyici (olay ust ogeye kadar cikar) --------
liste.addEventListener("click", (olay) => {
  const hedef = olay.target;

  if (hedef.classList.contains("sil")) {
    hedef.closest("li").remove();
    return;
  }

  if (hedef.classList.contains("yazi")) {
    // Nasil gorunecegi CSS'te yazili; JS yalnizca sinifi takip cikarir.
    hedef.closest("li").classList.toggle("bitti");
  }
});

// ALISTIRMA 2: oge sayisini basliga yazan bir fonksiyon yazin;
//              her eklemeden ve her silmeden sonra bu fonksiyonu cagirin.

// ALISTIRMA 3: "Tumunu temizle" dugmesini HTML'e ekleyin, tiklamasini
//              burada dinleyin ve listeyi bosaltin.

// ALISTIRMA 4: bir ogeye cift tiklandiginda (dblclick olayi) metnini
//              duzenlenebilir yapin.


const kartListesi = document.getElementById("kart-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");
const aramaKutusu = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-btn");
const temaDugmesi = document.getElementById("tema-dugmesi");


let tumKavramlar = [];
let seciliHafta = "tumu";


async function kavramlariYukle() {
  durumBilgisi.textContent = "Kavramlar yukleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    tumKavramlar = await yanit.json();
    filtreleVeCiz();
  } catch (hata) {
    durumBilgisi.textContent = "Veriler yuklenirken bir hata olustu: " + hata.message;
    kartListesi.innerHTML = "";
  }
}


function kartlariCiz(liste) {
  kartListesi.innerHTML = "";

  if (liste.length === 0) {
    durumBilgisi.textContent = "Aramaniza uygun kavram yok.";
    return;
  }

  durumBilgisi.textContent = liste.length + " kavram gosteriliyor";

  liste.forEach((kavram) => {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";

    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizce);

    const haftaEtiketi = document.createElement("p");
    haftaEtiketi.className = "etiket";
    haftaEtiketi.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Ornek: ";
    ornek.appendChild(ornekBaslik);
    ornek.appendChild(document.createTextNode(kavram.ornek));

    kart.appendChild(baslik);
    kart.appendChild(haftaEtiketi);
    kart.appendChild(tanim);
    kart.appendChild(ornek);

    kartListesi.appendChild(kart);
  });
}


function filtreleVeCiz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const filtrelenmis = tumKavramlar.filter((kavram) => {
    const haftaUygun =
      seciliHafta === "tumu" || String(kavram.hafta) === seciliHafta;

    const terimMetni = kavram.terim.toLocaleLowerCase("tr");
    const tanimMetni = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUygun =
      aranan === "" ||
      terimMetni.includes(aranan) ||
      tanimMetni.includes(aranan);

    return haftaUygun && aramaUygun;
  });

  kartlariCiz(filtrelenmis);
}


aramaKutusu.addEventListener("input", filtreleVeCiz);


haftaDugmeleri.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    haftaDugmeleri.forEach((d) => d.classList.remove("secili"));
    dugme.classList.add("secili");

    seciliHafta = dugme.dataset.hafta;
    filtreleVeCiz();
  });
});


temaDugmesi.addEventListener("click", () => {
  const koyuMu = document.body.classList.toggle("koyu-tema");
  temaDugmesi.textContent = koyuMu ? "Acik Tema" : "Koyu Tema";
});

kavramlariYukle();
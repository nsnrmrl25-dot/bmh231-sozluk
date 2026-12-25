// HTML'deki ilgili elemanlari sec
const kartListesi = document.getElementById("kart-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");
const aramaKutusu = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-btn");
const temaDugmesi = document.getElementById("tema-dugmesi");

// Uygulamanin durumu (tum kavramlar ve secili hafta)
let tumKavramlar = [];
let seciliHafta = "tumu";

// 1. Veriyi JSON dosyasindan cek (async/await + response.ok + try/catch)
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

// 2. Verilen listeyi ekrana kart olarak ciz (createElement + textContent)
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

// 3. Arama ve hafta filtresini birlikte uygula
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

// 4. Arama kutusu olayi
aramaKutusu.addEventListener("input", filtreleVeCiz);

// 5. Hafta dugmeleri olaylari
haftaDugmeleri.forEach((dugme) => {
  dugme.addEventListener("click", () => {
    haftaDugmeleri.forEach((d) => d.classList.remove("secili"));
    dugme.classList.add("secili");

    seciliHafta = dugme.dataset.hafta;
    filtreleVeCiz();
  });
});

// 6. Ek ozellik: Acik / Koyu tema dugmesi
temaDugmesi.addEventListener("click", () => {
  const koyuMu = document.body.classList.toggle("koyu-tema");
  temaDugmesi.textContent = koyuMu ? "Acik Tema" : "Koyu Tema";
});

// Sayfa acildiginda kavramlari yukle
kavramlariYukle();
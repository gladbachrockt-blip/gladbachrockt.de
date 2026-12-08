/* ==========================================================
   Gladbach Rockt – Galerie
   ----------------------------------------------------------
   FOTOS HINZUFÜGEN:
   1. Bilder in den passenden Ordner kopieren – je zweimal:
        images/galerie/2025/        große Fassung (ca. 2000 px), für die Großansicht
        images/galerie/2025/klein/  kleine Fassung (ca. 900 px), für das Raster
      (macOS: sips -Z 2000 foto.jpg --out … bzw. sips -Z 900 …)
   2. Dateinamen unten in die Liste des Jahres eintragen,
      optional mit Bildbeschreibung (für Barrierefreiheit):
        { file: "bühne-abend.jpg", alt: "Headliner bei Sonnenuntergang" },
   Solange eine Liste leer ist, werden Platzhalter angezeigt.
   ========================================================== */

const GALERIE = {
  2025: [
    { file: "mg-2707.jpg", alt: "Band auf der Bühne im Projekt42 vor jubelndem Publikum mit erhobenen Händen – Gladbach Rockt 2025" },
    { file: "mg-2399.jpg", alt: "Sänger singt mit geschlossenen Augen ins Mikrofon, dahinter der Gitarrist im roten Licht – Gladbach Rockt 2025" },
    { file: "mg-2312.jpg", alt: "Schlagzeuger lacht beim Spielen, Bühnenlicht in Rot und Violett – Gladbach Rockt 2025" },
    { file: "mg-2423-2.jpg", alt: "Gitarrist mit Lockenkopf spielt ein Solo, Schwarz-Weiß-Aufnahme – Gladbach Rockt 2025" },
    { file: "mg-2295.jpg", alt: "Sänger in Bewegung, verwischt im roten Scheinwerferlicht – Gladbach Rockt 2025" },
    { file: "mg-2541.jpg", alt: "Sänger am Mikrofon im roten Licht, im Hintergrund der Gitarrist – Gladbach Rockt 2025" },
    { file: "mg-2512.jpg", alt: "Schlagzeuger ohne Shirt vor der Backsteinwand – Gladbach Rockt 2025" },
    { file: "mg-2574.jpg", alt: "Blick von der Bühne über Sänger und Publikum, Schwarz-Weiß-Aufnahme – Gladbach Rockt 2025" },
    { file: "mg-2741-2.jpg", alt: "Fans feiern vor der Bühne, Schwarz-Weiß-Aufnahme – Gladbach Rockt 2025" },
    { file: "mg-2787-2.jpg", alt: "Keyboarder im blauen Bühnenlicht – Gladbach Rockt 2025" },
    { file: "mg-2807.jpg", alt: "Keyboarder im Gegenlicht der Scheinwerfer, Schwarz-Weiß-Aufnahme – Gladbach Rockt 2025" },
    { file: "mg-2928-2.jpg", alt: "Bassist im roten Licht vor der Backsteinwand – Gladbach Rockt 2025" },
  ],
  2024: [
    { file: "mg-2286.jpg", alt: "Band auf der Bühne im Projekt42 vor der Backsteinwand, davor das Publikum – Gladbach Rockt 2024" },
    { file: "mg-2941.jpg", alt: "Feiernde Fans mit erhobenen Armen direkt vor der Bühne – Gladbach Rockt 2024" },
    { file: "mg-3326.jpg", alt: "Schlagzeuger mit ausgebreiteten Armen hinter dem Schlagzeug vor der Backsteinwand – Gladbach Rockt 2024" },
    { file: "mg-2808.jpg", alt: "Gitarrist mit Kopftuch spielt eine rote Gitarre im violetten Licht – Gladbach Rockt 2024" },
    { file: "mg-1700.jpg", alt: "Publikum im roten Licht unter der Lichtinstallation an der Decke – Gladbach Rockt 2024" },
    { file: "mg-1907.jpg", alt: "Sänger reckt das Mikrofon in die Höhe, orangefarbenes Gegenlicht – Gladbach Rockt 2024" },
    { file: "mg-3417.jpg", alt: "Sänger und Sängerin teilen sich ein Mikrofon im blauen Licht – Gladbach Rockt 2024" },
    { file: "mg-3199.jpg", alt: "Crowdsurfer wird über das Publikum getragen, Bühnennebel – Gladbach Rockt 2024" },
    { file: "mg-1780.jpg", alt: "Band im blauen Bühnennebel, Silhouetten mit Gitarren – Gladbach Rockt 2024" },
    { file: "mg-2131.jpg", alt: "Klatschendes Publikum im roten Licht – Gladbach Rockt 2024" },
    { file: "mg-2369.jpg", alt: "Sänger im roten Licht vor der Backsteinwand – Gladbach Rockt 2024" },
    { file: "mg-2484.jpg", alt: "Nahaufnahme einer weißen Gitarre in Bewegung, rotes Licht – Gladbach Rockt 2024" },
    { file: "mg-2594.jpg", alt: "Schlagzeuger zwischen Becken und Trommeln im blauen und roten Licht – Gladbach Rockt 2024" },
    { file: "mg-2693.jpg", alt: "Bassist im Lichtschein, schräg fotografiert – Gladbach Rockt 2024" },
    { file: "mg-2820.jpg", alt: "Volles Publikum vor der Bühne im warmen Licht – Gladbach Rockt 2024" },
    { file: "mg-2874.jpg", alt: "Fans jubeln mit erhobenen Fingern – Gladbach Rockt 2024" },
    { file: "mg-2913.jpg", alt: "Sänger mit erhobenem Arm, Blick von der Bühne über das Publikum – Gladbach Rockt 2024" },
    { file: "mg-3063.jpg", alt: "Gitarrist mit orangefarbener Gitarre im violetten Licht – Gladbach Rockt 2024" },
    { file: "mg-3165.jpg", alt: "Hände in der Luft im goldenen Licht – Gladbach Rockt 2024" },
    { file: "mg-3385.jpg", alt: "Sänger mit ausgebreiteten Armen im roten Scheinwerferlicht – Gladbach Rockt 2024" },
    { file: "mg-3526.jpg", alt: "Sänger im Unterhemd breitet die Arme aus, rote Lichtschlieren – Gladbach Rockt 2024" },
    { file: "mg-3619.jpg", alt: "Bassist mit weißem Bass vor der blau beleuchteten Backsteinwand – Gladbach Rockt 2024" },
    { file: "mg-3778.jpg", alt: "Sänger am Mikrofon, daneben fliegende Haare beim Headbangen – Gladbach Rockt 2024" },
  ],
};

/* Fotograf je Jahr – erscheint klein unten rechts auf jedem Foto und unter der Großansicht.
   Einzelnes Foto abweichend: { file: "…", alt: "…", credit: "Name" } */
const FOTOGRAF = { 2025: "Fynn Lessenich", 2024: "Fynn Lessenich" };

const PLACEHOLDER_COUNT = 8;

/* ---------- Galerie aufbauen ---------- */
Object.entries(GALERIE).forEach(([year, photos]) => {
  const grid = document.querySelector(`.gallery[data-year="${year}"]`);
  if (!grid) return;

  if (!photos.length) {
    for (let i = 0; i < PLACEHOLDER_COUNT; i++) {
      const ph = document.createElement("div");
      ph.className = "placeholder";
      ph.textContent = `Foto ${year} folgt`;
      grid.appendChild(ph);
    }
    return;
  }

  photos.forEach((p, i) => {
    const src = `images/galerie/${year}/${p.file}`;
    const a = document.createElement("a");
    a.href = src;
    a.dataset.index = i;
    const img = document.createElement("img");
    img.src = `images/galerie/${year}/klein/${p.file}`;
    img.alt = p.alt || `Gladbach Rockt ${year} – Foto ${i + 1}`;
    img.loading = "lazy";
    a.appendChild(img);
    const credit = p.credit || FOTOGRAF[year];
    if (credit) {
      a.dataset.credit = credit;
      const c = document.createElement("span");
      c.className = "photo-credit";
      c.textContent = `© ${credit}`;
      a.appendChild(c);
    }
    grid.appendChild(a);
  });
});

/* ---------- Jahres-Tabs ---------- */
const tabs = document.querySelectorAll(".year-tabs button");
const sections = document.querySelectorAll(".gallery-section");

/* Scheinwerferfarbe je Jahr */
const SPOT = { 2025: ["#ff5e1a", "35%"], 2024: ["#ff3b1f", "65%"] };

function showYear(year) {
  tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.year === year));
  sections.forEach((s) => (s.hidden = s.id !== `jahr-${year}`));
  if (SPOT[year] && window.setSpot) window.setSpot(SPOT[year][0], SPOT[year][1], "22%");
}
tabs.forEach((t) =>
  t.addEventListener("click", () => {
    showYear(t.dataset.year);
    history.replaceState(null, "", `#${t.dataset.year}`);
  })
);
const initial = location.hash.replace("#", "");
showYear(GALERIE[initial] ? initial : tabs[0]?.dataset.year);

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
let current = [];
let idx = 0;

function openLb(list, i) {
  current = list;
  idx = i;
  render();
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  lb.querySelector(".lb-close").focus();
}
function closeLb() {
  lb.classList.remove("open");
  document.body.style.overflow = "";
}
function render() {
  const img = current[idx].querySelector("img");
  lbImg.src = current[idx].href;
  lbImg.alt = img.alt;
  lb.querySelector("figcaption").textContent = current[idx].dataset.credit ? `Foto: ${current[idx].dataset.credit}` : "";
}
function step(d) {
  idx = (idx + d + current.length) % current.length;
  render();
}

document.querySelectorAll(".gallery").forEach((grid) => {
  grid.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    openLb([...grid.querySelectorAll("a")], Number(a.dataset.index));
  });
});
lb.querySelector(".lb-close").addEventListener("click", closeLb);
lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
lb.querySelector(".lb-next").addEventListener("click", () => step(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});


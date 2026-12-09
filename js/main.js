/* ==========================================================
   Gladbach Rockt – Script für alle Seiten
   - Scheinwerfer: Farbe/Position wechseln je nach Abschnitt
   - Einblenden der Inhalte beim Scrollen
   - Punkt-Navigation markieren
   ========================================================== */

const root = document.body;

const BEAM_LENGTH = 2.1;   // Länge des Lichtkegels: Vielfaches des Abstands Lampe → Lichtpunkt
const beam = document.querySelector(".stage .beam");
const lamp = document.querySelector(".stage .lamp");
let spotState = { x: "50%", y: "38%", bx: null, by: null };

/* Lichtkegel von der Lampe (bx/by) zum Lichtpunkt (sx/sy) ausrichten – alles in Pixeln */
function aimCone(beamEl, lampEl, sx, sy, bx, by) {
  const len = Math.hypot(sx - bx, sy - by) * BEAM_LENGTH;
  const width = Math.min(len * 0.75, Math.max(innerWidth, innerHeight) * 1.6);  // gleicher Öffnungswinkel
  const angle = Math.atan2(sy - by, sx - bx) - Math.PI / 2; // Kegel zeigt im Ruhezustand nach unten
  Object.assign(beamEl.style, {
    left: `${bx}px`, top: `${by}px`, height: `${len}px`,
    width: `${width}px`, marginLeft: `${-width / 2}px`,
    transform: `rotate(${angle}rad)`,
  });
  if (lampEl) { lampEl.style.left = `${bx}px`; lampEl.style.top = `${by}px`; }
}

function placeBeam() {
  if (!beam) return;
  const W = innerWidth, H = innerHeight;
  const sx = parseFloat(spotState.x) / 100 * W;
  const sy = parseFloat(spotState.y) / 100 * H;
  // ohne eigene Lampenposition: senkrecht von oben über dem Lichtpunkt
  const bx = spotState.bx != null ? parseFloat(spotState.bx) / 100 * W : sx;
  const by = spotState.by != null ? parseFloat(spotState.by) / 100 * H : -0.08 * H;
  aimCone(beam, lamp, sx, sy, bx, by);
  if (lamp) lamp.classList.toggle("on", spotState.bx != null); // sichtbare Lampe nur bei Eck-Scheinwerfer
}

/* Scheinwerfer setzen (auch von galerie.js genutzt) */
function setSpot(color, x = "50%", y = "38%", bx = null, by = null, w = "42%", h = "55%") {
  spotState = { x, y, bx: bx ?? null, by: by ?? null };
  root.style.setProperty("--spot", color);
  root.style.setProperty("--sx", x);
  root.style.setProperty("--sy", y);
  root.style.setProperty("--sw", w);   // Größe des Lichtkegels
  root.style.setProperty("--sh", h);
  placeBeam();
}
window.setSpot = setSpot;
addEventListener("resize", placeBeam);

/* ---------- Logo der Startseite: vom Scheinwerfer angestrahlt ----------
   Der Lichtpunkt bleibt am Bildschirm stehen, das Logo scrollt – daher wird
   die Abschattung (.logo-shade) beim Scrollen laufend neu ausgerichtet. */
const logo = document.getElementById("logo");
const logoPanel = logo && logo.closest("[data-spot]");
const wall = document.querySelector(".stage .wall");

function lightLogo() {
  if (!logo || !logoPanel) return;
  const W = innerWidth, H = innerHeight;
  const r = logo.getBoundingClientRect();
  const spotX = parseFloat(logoPanel.dataset.x) / 100 * W;
  const spotY = parseFloat(logoPanel.dataset.y) / 100 * H;
  logo.style.setProperty("--lx", `${spotX - r.left}px`);
  logo.style.setProperty("--ly", `${spotY - r.top}px`);
  logo.style.setProperty("--lr", `${Math.min(W, H) * 0.6}px`);
  // Wand-Relief im Logo deckungsgleich zur Hintergrundwand ausrichten
  if (wall) {
    const w = wall.getBoundingClientRect();
    logo.style.setProperty("--wx", `${w.left - r.left}px`);
    logo.style.setProperty("--wy", `${w.top - r.top}px`);
  }
}

if (logo) {
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { lightLogo(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", lightLogo);
  lightLogo();
  // während des Einblendens bewegt sich das Logo noch – danach einmal nachjustieren
  setTimeout(lightLogo, 1300);
}

const spotFrom = (el) => setSpot(el.dataset.spot, el.dataset.x, el.dataset.y, el.dataset.bx, el.dataset.by);

/* Startwert: aus <body data-spot="…"> (Unterseiten) */
if (root.dataset.spot) spotFrom(root);

/* ---------- Abschnitt in der Bildschirmmitte bestimmt das Licht ---------- */
const panels = document.querySelectorAll("[data-spot]:not(body)");
const dots = document.querySelectorAll(".dots a");

if (panels.length && "IntersectionObserver" in window) {
  const spotObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const p = entry.target;
        spotFrom(p);
        if (window.duoActivate) window.duoActivate(duoPanels.has(p));
        dots.forEach((d) => d.classList.toggle("active", d.getAttribute("href") === `#${p.id}`));
      });
    },
    { rootMargin: "-45% 0px -45% 0px" } // nur ein schmaler Streifen in der Mitte zählt
  );
  panels.forEach((p) => spotObserver.observe(p));
  spotFrom(panels[0]);
}

/* ---------- Historie: zwei gekreuzte Scheinwerfer ----------
   A kommt von rechts oben aufs linke Plakat, B von links oben aufs rechte.
   Ohne Hover leuchten beide gedimmt; beim Hover geht nur der Scheinwerfer
   des Plakats unter der Maus an. Der Lichtpunkt wird auf Wand (.stage .light)
   und Plakat (.poster-paper::after) deckungsgleich gesetzt. */
const duoPanel = document.querySelector("[data-duo]");
const duoPanels = new Set();
if (duoPanel) {
  duoPanels.add(duoPanel);
  const stage = document.querySelector(".stage");
  const light = stage.querySelector(".light");
  const DIM = 0.45;      // beide Plakat-Scheinwerfer ohne Hover
  const GLOW = 1;        // farbiges Grundlicht der Slide
  // Handy/Tablet (kein Hover möglich): beide Scheinwerfer dauerhaft an, Fotos wechseln abwechselnd
  const TOUCH = !matchMedia("(hover: hover)").matches;
  const BASIS = TOUCH ? 1 : DIM;
  const spots = ["a", "b"].map((id, i) => {
    const wrap = document.createElement("div");
    wrap.className = `beam-wrap duo-beam duo-${id}`;
    const b = document.createElement("div");
    b.className = "beam";
    wrap.append(b);
    const l = document.createElement("div");
    l.className = `lamp duo-${id}`;
    stage.insertBefore(wrap, stage.querySelector(".vignette"));
    stage.insertBefore(l, stage.querySelector(".vignette"));
    const poster = duoPanel.querySelector(`.poster--${id}`);
    return { id, beam: b, lamp: l, poster, paper: poster.querySelector(".poster-paper"), lampX: TOUCH ? (i === 0 ? 0.97 : 0.03) : (i === 0 ? 0.8 : 0.2) };  // Handy: aus den Ecken
  });

  const neon = duoPanel.querySelector(".neon");
  let active = false, ticking = false;

  const layoutDuo = () => {
    const W = innerWidth, H = innerHeight;
    const lw = light.offsetWidth, lh = light.offsetHeight;
    // Grundlicht der Slide kommt vom Neonschild: Mitte der Licht-Ellipse = Mitte des Schilds
    // (gleiche Ellipse wie .stage .light, siehe setSpot-Standardgröße)
    let gx = W / 2, gy = H * 0.3;
    if (neon) {
      const nr = neon.getBoundingClientRect();
      gx = nr.left + nr.width / 2;
      gy = nr.top + nr.height * 0.6;
      const px = `${((gx - light.offsetLeft) / lw * 100).toFixed(2)}%`;
      const py = `${((gy - light.offsetTop) / lh * 100).toFixed(2)}%`;
      duoPanel.dataset.x = px;
      duoPanel.dataset.y = py;
      if (active) { root.style.setProperty("--sx", px); root.style.setProperty("--sy", py); }
    }
    spots.forEach((s) => {
      const r = s.paper.getBoundingClientRect();
      const h = s.paper.offsetHeight, w = s.paper.offsetWidth;
      const px = r.left + r.width / 2 - w / 2, py = r.top + r.height / 2 - h / 2;  // Plakat-Ecke (ohne Drehung)
      s.paper.style.setProperty("--mx", `${gx - px}px`);
      s.paper.style.setProperty("--my", `${gy - py}px`);
      s.paper.style.setProperty("--mw", `${0.42 * lw}px`);
      s.paper.style.setProperty("--mh", `${0.55 * lh}px`);
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2 - h * 0.08;  // etwas über der Mitte
      const rad = Math.max(w, h) * 0.85;
      root.style.setProperty(`--${s.id}x`, `${cx - light.offsetLeft}px`);
      root.style.setProperty(`--${s.id}y`, `${cy - light.offsetTop}px`);
      root.style.setProperty(`--${s.id}r`, `${rad}px`);
      s.paper.style.setProperty("--pr", `${rad}px`);
      aimCone(s.beam, s.lamp, cx, cy, s.lampX * W, -0.06 * H);
    });
  };
  const level = (a, b) => {
    root.style.setProperty("--ka", a);
    root.style.setProperty("--kb", b);
  };
  window.duoActivate = (on) => {
    active = on;
    root.style.setProperty("--k0", on ? GLOW : 1);
    root.classList.toggle("duo", on);
    level(on ? BASIS : 0, on ? BASIS : 0);
    if (on) layoutDuo();
    if (TOUCH && window.duoTouch) window.duoTouch(on);
  };
  addEventListener("scroll", () => {
    if (!active || ticking) return;
    ticking = true;
    requestAnimationFrame(() => { layoutDuo(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", layoutDuo);
  layoutDuo();
  setTimeout(layoutDuo, 1300);  // nach dem Einblenden der Plakate

  /* Neonschild flackert ab und an kurz aus – und mit ihm das Grundlicht der Slide */
  if (neon && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const MUSTER = [
      [70, 50, 110],                    // kurz zucken
      [60, 40, 90],
      [90, 60, 420, 90, 70],            // länger aus, dann stotternd wieder an
      [140],
    ];
    const setNeon = (on) => {
      neon.classList.toggle("off", !on);
      if (active) root.style.setProperty("--k0", on ? GLOW : 0.12);
    };
    const flacker = () => {
      if (!active || document.hidden) return later();
      const folge = MUSTER[Math.floor(Math.random() * MUSTER.length)];
      root.classList.add("neon-flick");             // Licht ohne Überblendung umschalten
      let t = 0;
      folge.forEach((dauer, i) => {
        setTimeout(() => setNeon(i % 2 === 1), t);  // aus, an, aus, …
        t += dauer;
      });
      setTimeout(() => {
        setNeon(true);
        setTimeout(() => root.classList.remove("neon-flick"), 60);
        later();
      }, t);
    };
    const later = () => setTimeout(flacker, 4000 + Math.random() * 7000);
    later();
  }

  /* Vorschaubilder auf den Plakaten: erstes Foto steht still (schwarz-weiß),
     beim Anstrahlen farbig und alle 1,8 s das nächste Foto */
  spots.forEach((s) => {
    const box = s.poster.querySelector(".poster-img[data-photos]");
    if (!box) return;
    const photos = box.dataset.photos.split(/\s+/).map((name) => {
      const el = document.createElement("span");
      el.className = "poster-photo";
      el.dataset.src = `images/galerie/${box.dataset.year}/klein/${name}.jpg`;
      box.append(el);
      return el;
    });
    // Fotos erst laden, wenn sie gebraucht werden (spart beim Seitenaufruf ~2 MB)
    const load = (el) => { if (el.dataset.src) { el.style.backgroundImage = `url("${el.dataset.src}")`; delete el.dataset.src; } };
    s.loadFirst = () => load(photos[0]);
    const credit = document.createElement("span");
    credit.className = "photo-credit";
    credit.textContent = "© Fynn Lessenich";
    box.append(credit);
    let i = 0, timer = null;
    photos[0].classList.add("show");
    const show = (n) => { photos[i].classList.remove("show"); i = n % photos.length; photos[i].classList.add("show"); };
    s.startPhotos = () => {
      photos.forEach(load);
      s.poster.classList.add("active");
      if (!timer && photos.length > 1) timer = setInterval(() => show(i + 1), 1800);
    };
    // Handy: farbig zeigen und auf Zuruf ein Foto weiter (nächstes wird schon vorgeladen)
    s.farbig = (on) => { s.poster.classList.toggle("active", on); if (on) load(photos[(i + 1) % photos.length]); };
    s.weiter = () => { show(i + 1); load(photos[(i + 1) % photos.length]); };
    s.stopPhotos = () => {
      s.poster.classList.remove("active");
      clearInterval(timer); timer = null;
      setTimeout(() => { if (!timer) show(0); }, 700);   // zurück zum ersten Foto, nachdem es grau geworden ist
    };
  });

  // erstes Plakatfoto laden, sobald die Historie in die Nähe kommt
  if ("IntersectionObserver" in window) {
    const near = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      spots.forEach((s) => s.loadFirst && s.loadFirst());
      near.disconnect();
    }, { rootMargin: "100% 0px" });
    near.observe(duoPanel);
  } else spots.forEach((s) => s.loadFirst && s.loadFirst());

  // Handy: solange die Historie zu sehen ist, wechseln die Fotos abwechselnd links und rechts
  if (TOUCH) {
    let wechsel = null, k = 0;
    const mitFotos = spots.filter((s) => s.weiter);
    window.duoTouch = (on) => {
      mitFotos.forEach((s) => s.farbig(on));
      clearInterval(wechsel); wechsel = null;
      if (on && mitFotos.length) wechsel = setInterval(() => {
        if (document.hidden) return;
        mitFotos[k++ % mitFotos.length].weiter();
      }, 1800);
    };
    if (active) window.duoTouch(true);
  }

  let leaveTimer;
  spots.forEach((s) => {
    const on = () => {
      clearTimeout(leaveTimer);
      if (TOUCH) return;   // auf dem Handy ist ohnehin alles an
      if (active) level(s.id === "a" ? 1 : 0, s.id === "b" ? 1 : 0);
      if (s.startPhotos) s.startPhotos();
    };
    const off = () => {
      if (TOUCH) return;
      if (s.stopPhotos) s.stopPhotos();
      leaveTimer = setTimeout(() => { if (active) level(DIM, DIM); }, 60);
    };
    if (matchMedia("(hover: hover)").matches) {
      s.poster.addEventListener("pointerenter", on);
      s.poster.addEventListener("pointerleave", off);
    }
    s.poster.addEventListener("focus", on);
    s.poster.addEventListener("blur", off);
  });
}

/* ---------- Animationen nicht sichtbarer Slides anhalten ---------- */
if ("IntersectionObserver" in window) {
  const sichtbar = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("aus", !e.isIntersecting));
  });
  document.querySelectorAll("section.panel").forEach((p) => sichtbar.observe(p));
}

/* ---------- Einblenden ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  reveals.forEach((el) => revealObserver.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Slide-Scrollen ----------
   Man scrollt ganz normal und flüssig. Sobald das Scrollen zur Ruhe kommt (auch nach dem
   Nachlauf von Trackpad oder Wisch), gleitet die Seite zur passenden Slide:
   – ein Stück über das Ende einer Slide hinaus gescrollt → weiter zur nächsten
   – nur ein paar Pixel → zurück an den Anfang der aktuellen
   Ist eine Slide höher als der Bildschirm, scrollt man darin frei. */
(() => {
  const slides = [...document.querySelectorAll("main > section.panel")];
  if (slides.length < 2) return;
  document.documentElement.classList.add("slides");
  const SCHWELLE = 12;   // so viele Pixel über die Kante reichen für die nächste Slide
  const sanft = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  let ruhe = scrollY, auto = false, autoTimer, timer, finger = false;

  const fahre = (ziel) => {
    ziel = Math.max(0, Math.min(Math.round(ziel), document.documentElement.scrollHeight - innerHeight));
    if (Math.abs(ziel - scrollY) < 2) { ruhe = scrollY; return; }
    auto = true;
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => { auto = false; ruhe = scrollY; }, 1200);
    scrollTo({ top: ziel, behavior: sanft ? "smooth" : "auto" });
  };

  const einrasten = () => {
    if (finger) return;
    if (auto) { auto = false; clearTimeout(autoTimer); ruhe = scrollY; return; }
    const y = scrollY, vh = innerHeight, dir = Math.sign(y - ruhe);
    let i = 0;
    slides.forEach((s, n) => { if (top(s) <= y + 1) i = n; });
    const t = top(slides[i]), b = t + slides[i].offsetHeight, next = slides[i + 1];
    if (!next || y + vh <= b + 1) { ruhe = y; return; }   // ganz innerhalb einer (hohen) Slide: frei
    // Bildschirm überlappt die Grenze zwischen Slide i und i+1
    if (dir >= 0) fahre(y + vh - b > SCHWELLE ? b : Math.max(t, b - vh));
    else fahre(b - y > SCHWELLE ? Math.max(t, b - vh) : b);
  };

  const bald = () => { clearTimeout(timer); timer = setTimeout(einrasten, 140); };
  addEventListener("scroll", bald, { passive: true });
  addEventListener("touchstart", () => { finger = true; }, { passive: true });
  addEventListener("touchend", () => { finger = false; bald(); }, { passive: true });
  addEventListener("touchcancel", () => { finger = false; bald(); }, { passive: true });
})();

/* ---------- Jahr im Footer ---------- */
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ==========================================================
   Logo der Startseite wird auf die Wand gesprüht
   – Buchstabe für Buchstabe, Strich für Strich, wie von Hand:
     erst „Gladbach", dann „Rockt". Die Striche stehen in js/logo-striche.js.

   So funktioniert es:
   1. Auf einer Leinwand (canvas) wird das fertige Logo vorbereitet – weiße Farbe,
      Wand-Relief und Scheinwerfer-Abschattung, genau wie die normalen Logo-Ebenen.
   2. Jedes Pixel des Logos bekommt einen Zeitpunkt: wann die „Sprühdose" auf dem
      Weg durch die Buchstaben bei ihm vorbeikommt (nächstgelegener Strich, gemessen
      innerhalb der Schrift). So wird die GANZE Schrift beim Malen mitgemalt –
      nichts taucht am Ende nachträglich auf.
   3. Pro Bild wird alles gezeigt, dessen Zeitpunkt erreicht ist (mit weicher Kante).
   Danach übernehmen wieder die normalen Logo-Ebenen (sehen genauso aus).
   Ohne JavaScript, bei „Bewegung reduzieren" oder bei einem Fehler steht das Logo
   einfach sofort da.
   ========================================================== */
(function () {
  const art = document.getElementById("logo");
  const data = window.LOGO_STRICHE;
  const done = () => { if (art) art.classList.remove("spray"); };
  if (!art || !data || !art.classList.contains("spray")) return done();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done();

  /* ---------- Einstellungen ---------- */
  const TEMPO = 1500;       // Sprühgeschwindigkeit in Logo-Pixeln pro Sekunde
  const ABSETZEN = 0.05;    // Stift absetzen zwischen zwei Strichen eines Buchstabens (s)
  const BUCHSTABE = 0.09;   // Pause zwischen zwei Buchstaben (s)
  const WORTPAUSE = 0.35;   // Pause zwischen „Gladbach" und „Rockt" (s)
  const START = 0.4;        // Wartezeit nach dem Laden (s)
  const KANTE = 0.09;       // wie weich die Farbe „aufzieht" (s)
  const SCHNELLER = 2;      // Abspielgeschwindigkeit des ganzen Sprühens (2 = doppelt so schnell)
  // sanft anlaufen und sanft auslaufen (ease-in-out) über das ganze Sprühen
  const sanft = (u) => (1 - Math.cos(Math.PI * u)) / 2;

  const loadImg = (src) => new Promise((ok, fail) => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src;
  });
  const logoEl = art.querySelector("img:not(.logo-mist)");
  const brickSrc = new URL("images/brick.svg?v=2", document.baseURI).href;

  Promise.all([loadImg(logoEl.currentSrc || logoEl.src), loadImg(brickSrc)]).then(([logo, brick]) => {
    const box = art.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const CW = Math.min(data.breite, Math.round(box.width * dpr));
    const CH = Math.round(CW * data.hoehe / data.breite);
    const css = CW / box.width;                    // CSS-Pixel → Leinwand-Pixel
    const mk = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

    /* ---------- 1. fertiges Logo vorbereiten ---------- */
    const fin = mk(CW, CH), f = fin.getContext("2d");
    f.drawImage(logo, 0, 0, CW, CH);
    const st = getComputedStyle(art), root = getComputedStyle(document.documentElement);
    const num = (s, name, d) => { const v = parseFloat(s.getPropertyValue(name)); return isFinite(v) ? v : d; };
    // Wand-Relief: dieselbe Backsteinwand, deckungsgleich zum Hintergrund
    const tile = mk(Math.round(num(root, "--brick-w", 660) * css), Math.round(num(root, "--brick-h", 275) * css));
    tile.getContext("2d").drawImage(brick, 0, 0, tile.width, tile.height);
    const rel = mk(CW, CH), r = rel.getContext("2d");
    r.fillStyle = r.createPattern(tile, "repeat");
    r.translate((num(st, "--wx", 0) * css) % tile.width - tile.width, (num(st, "--wy", 0) * css) % tile.height - tile.height);
    r.fillRect(0, 0, CW + 2 * tile.width, CH + 2 * tile.height);
    const rd = r.getImageData(0, 0, CW, CH), rp = rd.data;
    for (let i = 0; i < rp.length; i += 4) {     // wie im CSS: grayscale(1) invert(.34) brightness(1.95)
      const g = (0.2126 * rp[i] + 0.7152 * rp[i + 1] + 0.0722 * rp[i + 2]) / 255;
      rp[i] = rp[i + 1] = rp[i + 2] = Math.min(1, (0.34 + 0.32 * g) * 1.95) * 255; rp[i + 3] = 255;
    }
    r.putImageData(rd, 0, 0);
    f.globalCompositeOperation = "multiply"; f.drawImage(rel, 0, 0);
    // Scheinwerfer-Abschattung wie .logo-shade
    const lx = num(st, "--lx", NaN) * css, ly = num(st, "--ly", NaN) * css, lr = num(st, "--lr", 520) * css;
    if (isFinite(lx) && isFinite(ly)) {
      const gr = f.createRadialGradient(lx, ly, 0, lx, ly, lr);
      gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(.22, "rgba(0,0,0,.06)");
      gr.addColorStop(.62, "rgba(0,0,0,.38)"); gr.addColorStop(1, "rgba(0,0,0,.52)");
      f.globalCompositeOperation = "source-atop"; f.fillStyle = gr; f.fillRect(0, 0, CW, CH);
    }
    f.globalCompositeOperation = "destination-in"; f.drawImage(logo, 0, 0, CW, CH);

    /* ---------- 2. Zeitplan: wann ist die Dose wo? ---------- */
    let t = START, prev = null;
    const strokes = data.striche.map((s) => {
      const pts = [];
      for (let i = 0; i < s.p.length; i += 2) pts.push([s.p[i], s.p[i + 1]]);
      if (prev) t += prev.wort !== s.wort ? WORTPAUSE : (prev.b !== s.b ? BUCHSTABE : ABSETZEN);
      const out = { wort: s.wort, b: s.b, pts, t0: t };
      for (let i = 1; i < pts.length; i++) t += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / TEMPO;
      out.t1 = t; prev = out;
      return out;
    });
    const ENDE = t;

    /* ---------- 3. Zeitkarte: jedes Logo-Pixel bekommt seinen Zeitpunkt ---------- */
    // Raster in halber Leinwand-Auflösung (reicht, die Kante wird beim Hochskalieren weich)
    const GW = Math.ceil(CW / 2), GH = Math.ceil(CH / 2), gk = GW / data.breite;   // Logo-Pixel → Raster
    const gc = mk(GW, GH), gx = gc.getContext("2d");
    gx.drawImage(logo, 0, 0, GW, GH);
    const la = gx.getImageData(0, 0, GW, GH).data;
    const N = GW * GH, inside = new Uint8Array(N), T = new Float32Array(N).fill(Infinity);
    for (let i = 0; i < N; i++) inside[i] = la[i * 4 + 3] > 20 ? 1 : 0;
    // Startpunkte: jeder Strich, fein abgetastet, mit seinem Zeitpunkt
    const samples = [];
    strokes.forEach((s) => {
      let tt = s.t0;
      for (let i = 1; i < s.pts.length; i++) {
        const [x0, y0] = s.pts[i - 1], [x1, y1] = s.pts[i];
        const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L * gk));
        for (let k = 0; k <= n; k++) samples.push([(x0 + (x1 - x0) * k / n) * gk, (y0 + (y1 - y0) * k / n) * gk, tt + (L / TEMPO) * k / n]);
        tt += L / TEMPO;
      }
    });
    // Ausbreitung innerhalb der Schrift (Breitensuche von allen Strichen gleichzeitig):
    // jedes Pixel übernimmt die Zeit des Strichs, der es auf kürzestem Weg erreicht.
    let queue = [];
    samples.forEach(([x, y, tt]) => {
      const xi = Math.round(x), yi = Math.round(y);
      if (xi < 0 || yi < 0 || xi >= GW || yi >= GH) return;
      const i = yi * GW + xi;
      if (inside[i] && tt < T[i]) { if (T[i] === Infinity) queue.push(i); T[i] = tt; }
    });
    while (queue.length) {
      const next = [];
      for (const i of queue) {
        const x = i % GW, y = (i / GW) | 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
          const j = ny * GW + nx;
          if (inside[j] && T[j] === Infinity) { T[j] = T[i]; next.push(j); }
        }
      }
      queue = next;
    }
    // Reste, die kein Strich erreicht (abgetrennte Spritzer): Zeit des nächsten Strichpunkts
    for (let i = 0; i < N; i++) if (inside[i] && T[i] === Infinity) {
      const x = i % GW, y = (i / GW) | 0; let best = Infinity, bt = ENDE;
      for (const [sx, sy, tt] of samples) { const d = (sx - x) ** 2 + (sy - y) ** 2; if (d < best) { best = d; bt = tt; } }
      T[i] = bt;
    }

    /* ---------- 4. Leinwand einsetzen und malen ---------- */
    const view = mk(CW, CH); view.className = "logo-canvas"; view.setAttribute("aria-hidden", "true");
    art.appendChild(view);
    const v = view.getContext("2d");
    const mimg = gx.createImageData(GW, GH), mp = mimg.data;
    art.classList.add("spraying");

    // Position der Dose zum Zeitpunkt now (für den Sprühnebel)
    function nozzle(now) {
      const s = strokes.find((x) => now >= x.t0 && now <= x.t1);
      if (!s) return null;
      let tt = s.t0;
      for (let i = 1; i < s.pts.length; i++) {
        const [x0, y0] = s.pts[i - 1], [x1, y1] = s.pts[i], d = Math.hypot(x1 - x0, y1 - y0) / TEMPO;
        if (now <= tt + d) { const u = (now - tt) / d; return [(x0 + (x1 - x0) * u) * CW / data.breite, (y0 + (y1 - y0) * u) * CW / data.breite]; }
        tt += d;
      }
      return null;
    }

    let t0 = null;
    const SPAN = ENDE + KANTE + 0.05 - START;   // Länge des Sprühens auf der Zeitachse der Striche
    const DAUER = SPAN / SCHNELLER;             // tatsächliche Dauer in Sekunden
    function frame(ts) {
      if (t0 === null) t0 = ts;
      const echt = (ts - t0) / 1000;            // echte Zeit seit Start
      const u = Math.min(1, Math.max(0, (echt - START) / DAUER));
      const now = echt < START ? echt : START + sanft(u) * SPAN;
      for (let i = 0; i < N; i++) {
        const a = inside[i] ? (now - T[i]) / KANTE : 0;
        mp[i * 4 + 3] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255;
      }
      gx.putImageData(mimg, 0, 0);
      v.globalCompositeOperation = "source-over";
      v.clearRect(0, 0, CW, CH);
      v.imageSmoothingEnabled = true;
      v.drawImage(gc, 0, 0, CW, CH);
      v.globalCompositeOperation = "source-in";
      v.drawImage(fin, 0, 0);
      const pen = nozzle(now);
      if (pen) {   // feiner Sprühnebel an der Düse
        v.globalCompositeOperation = "lighter";
        const rr = 34 * CW / data.breite * 2, g = v.createRadialGradient(pen[0], pen[1], 0, pen[0], pen[1], rr);
        g.addColorStop(0, "rgba(255,255,255,.2)"); g.addColorStop(1, "rgba(255,255,255,0)");
        v.fillStyle = g; v.fillRect(pen[0] - rr, pen[1] - rr, rr * 2, rr * 2);
      }
      if (u < 1) requestAnimationFrame(frame);
      else finish();
    }

    function finish() {
      // normale Logo-Ebenen zeigen (sehen gleich aus, dazu der Sprühnebel), Leinwand ausblenden
      art.classList.remove("spray");
      art.classList.add("sprayed");
      const cleanup = () => { view.remove(); art.classList.remove("spraying", "sprayed"); };
      view.addEventListener("transitionend", cleanup, { once: true });
      requestAnimationFrame(() => view.classList.add("fade"));
      setTimeout(cleanup, 1500);
    }

    requestAnimationFrame(frame);
  }).catch(done);
})();

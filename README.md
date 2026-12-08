# Gladbach Rockt – Website

Statische Website des **Gladbach Rockt e.V.** – gehostet über GitHub Pages unter **https://gladbachrockt.de**.

## Struktur

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Startseite: nächstes Festival, Line-up, Infos & Anfahrt, Verein, Kontakt |
| `galerie.html` | Fotogalerie 2024 & 2025 |
| `impressum.html`, `datenschutz.html` | Rechtliche Seiten (**Platzhalter ausfüllen!**) |
| `404.html` | Fehlerseite |
| `css/style.css` | Gesamtes Design (Farben oben unter `:root`) |
| `js/main.js` | Menü & Countdown (Festival-Datum in `FESTIVAL_DATE`) |
| `js/galerie.js` | Liste der Galerie-Fotos |
| `images/galerie/2024`, `images/galerie/2025` | Fotos der Festivals |
| `CNAME` | Eigene Domain für GitHub Pages |

Alle Stellen zum Ausfüllen sind im Code mit `TODO` markiert.

## Fotos hinzufügen
1. Fotos (am besten auf ca. 1600 px Breite verkleinert) nach `images/galerie/2024/` bzw. `2025/` kopieren.
2. In `js/galerie.js` die Dateinamen eintragen, z. B. `{ file: "buehne.jpg", alt: "Band XY auf der Bühne" },`
   Tipp: Dateinamen ohne Leerzeichen/Umlaute.

## Veröffentlichen mit GitHub Pages
1. Auf github.com ein neues Repository anlegen (z. B. `gladbachrockt.de`) und alle Dateien dieses Ordners hochladen.
2. Im Repository: **Settings → Pages → Source: "Deploy from a branch"**, Branch `main`, Ordner `/ (root)`.
3. Unter **Custom domain** `gladbachrockt.de` eintragen (steht bereits in `CNAME`) und später **Enforce HTTPS** aktivieren.
4. Beim Domain-Anbieter die DNS-Einträge setzen:
   - `A`-Records für `gladbachrockt.de`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optional `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME`-Record für `www` → `<github-benutzername>.github.io`
5. DNS-Änderungen können einige Stunden dauern.

## Lokal ansehen
Einfach `index.html` im Browser öffnen.

## Google & Suchmaschinen
- Titel und Beschreibung jeder Seite stehen im `<head>` (`<title>`, `meta description`) – Suchbegriffe wie
  *Mönchengladbach*, *Musikfestival*, *Musikverein* stehen dort natürlich formuliert drin.
- `images/share.jpg` (1200 × 630) ist das Vorschaubild, wenn jemand den Link teilt (WhatsApp, Instagram, Facebook).
- `sitemap.xml` und `robots.txt` liegen im Hauptordner. Neue Seiten in die Sitemap eintragen.
- In `index.html` stehen strukturierte Daten (JSON-LD) zum Verein. Instagram-Profil dort unter `sameAs` eintragen.
- Nach dem Livegang: Seite in der **Google Search Console** anmelden und `https://gladbachrockt.de/sitemap.xml` einreichen.

### Vorlage: Festival 2027 für Google (sobald Datum und Ort feststehen)
In `index.html` als weiteres Objekt in die JSON-LD-Liste einfügen:
```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "name": "Gladbach Rockt 2027",
  "startDate": "2027-MM-TTT18:00+02:00",
  "endDate": "2027-MM-TTT23:59+02:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": { "@type": "Place", "name": "ORT", "address": { "@type": "PostalAddress", "streetAddress": "STRASSE", "postalCode": "PLZ", "addressLocality": "Mönchengladbach", "addressCountry": "DE" } },
  "image": "https://gladbachrockt.de/images/share.jpg",
  "description": "Gladbach Rockt 2027 – das Musikfestival in Mönchengladbach.",
  "organizer": { "@id": "https://gladbachrockt.de/#verein" },
  "performer": [ { "@type": "MusicGroup", "name": "BAND" } ],
  "offers": { "@type": "Offer", "url": "https://gladbachrockt.de/", "price": "0", "priceCurrency": "EUR", "availability": "https://schema.org/InStock" }
}
```

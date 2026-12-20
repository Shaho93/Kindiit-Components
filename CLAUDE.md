# KindiIT Components – Hinweise für Claude

Dieses Repo ist die gemeinsame Komponentenbibliothek für alle KindiIT-Projekte (Webseite, Demo-Apps, Kundenprojekte).

## Regel: wiederverwenden statt neu gestalten
- Bei jedem neuen Frontend-Projekt zuerst prüfen, welche Komponenten es hier schon gibt, und diese über
  `@kindiit/components` einbinden (`npm install github:Shaho93/Kindiit-Components#main`).
- Fehlt eine Komponente, die voraussichtlich in mehr als einer App gebraucht wird, sie **hier** ergänzen
  (eigener `feature/<name>`-Branch, PR auf `develop`) und nicht nur in der App.
- App-spezifische Dinge (Texte, Übersetzungen, Datenlogik, API-Aufrufe) gehören in die App, nicht hierher.

## Konventionen
- React 19 + TypeScript strict, Funktionskomponenten, keine weiteren Laufzeit-Abhängigkeiten.
- Eine Datei pro Komponentengruppe in `src/components/`, Export über `src/index.ts`.
- CSS nur in `src/styles/`, Klassen mit Präfix `kd-` (BEM-artig: `kd-card__title`, `kd-btn--sm`).
- Farben/Abstände nur über Tokens aus `tokens.css` (`var(--kd-…)`), keine festen Farbwerte in Komponenten.
- Logische CSS-Eigenschaften (`inline-start`, `margin-inline`) für RTL/Arabisch.
- Barrierefreiheit: echte Labels, `aria-*` wo nötig, Fokus sichtbar, `prefers-reduced-motion` beachten.
- Standardtexte auf Deutsch, aber immer per Prop überschreibbar (für Übersetzungen).
- Neue Komponenten auch in `playground/main.tsx` zeigen und in der README-Tabelle eintragen.

## Branches
`main` = stabil (Apps binden `#main` ein), `develop` = Integration, `feature/<name>` = Arbeit.
Nichts direkt auf `main` pushen, nur nach ausdrücklicher Freigabe von Shahriyar mergen.

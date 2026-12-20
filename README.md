# KindiIT Components

Wiederverwendbare React-Komponenten im KindiIT-Design (Farben und Stil von [kindiit.de](https://kindiit.de)).
Neue Apps und Demos bauen auf diesen Bausteinen auf, statt das Design jedes Mal neu zu schreiben.

**Stack:** React 19 · TypeScript · Vite (Library-Mode) · reines CSS mit Design-Tokens (keine UI-Bibliothek, keine externen Schriften)

## In einer App nutzen

```bash
npm install github:Shaho93/Kindiit-Components#main
```

Beim Installieren aus Git baut npm das Paket über das `prepare`-Skript selbst.

```tsx
import "@kindiit/components/styles.css";
import { Button, Card, Section, SectionHeader } from "@kindiit/components";

export function Leistungen() {
  return (
    <Section tone="soft">
      <SectionHeader eyebrow="Leistungen" title="Was ich anbiete" />
      <Card title="Online-Reservierung">Gäste buchen ihren Tisch direkt.</Card>
      <Button href="/kontakt">Kontakt</Button>
    </Section>
  );
}
```

## Komponenten

| Bereich | Komponenten |
|---|---|
| Layout | `PageShell`, `Header`, `Footer`, `Container`, `Section`, `SectionHeader`, `Eyebrow`, `Grid`, `Hero`, `HeroNote` |
| Inhalt | `Card`, `Tag`, `TagList`, `StatusBadge`, `Checklist`, `Icon` |
| Interaktion | `Button`, `Modal`, `LanguageSelect` |
| Formulare | `Form`, `FormRow`, `TextField`, `TextArea`, `Select`, `Checkbox`, `Alert` |

Alle CSS-Klassen beginnen mit `kd-`. Farben, Radien und Schatten sind CSS-Variablen (`--kd-green`, `--kd-orange`, `--kd-radius` …) in `src/styles/tokens.css` und lassen sich pro App überschreiben. RTL (Arabisch) funktioniert über logische CSS-Eigenschaften.

## Entwicklung

```bash
npm install
npm run dev        # Spielwiese mit allen Komponenten (playground/)
npm run typecheck
npm run build      # dist/index.js, dist/index.d.ts, dist/styles.css
```

Branches: `main` = stabil (wird von Apps eingebunden), `develop` = Integration, `feature/<name>` = neue Komponente.

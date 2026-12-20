import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Checklist,
  Footer,
  Form,
  FormRow,
  Grid,
  Header,
  Hero,
  HeroNote,
  Icon,
  iconPaths,
  LanguageSelect,
  Modal,
  PageShell,
  Section,
  SectionHeader,
  Select,
  StatusBadge,
  TagList,
  TextArea,
  TextField,
  type IconName,
} from "../src";

function App() {
  const [lang, setLang] = useState("de");
  const [modal, setModal] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <PageShell
      header={
        <Header
          logo={{ src: "/logo.svg", alt: "KindiIT" }}
          nav={[
            { label: "Buttons", href: "#buttons" },
            { label: "Karten", href: "#karten" },
            { label: "Formular", href: "#formular" },
            { label: "Icons", href: "#icons" },
          ]}
          cta={{ label: "Kontakt", href: "#formular" }}
          extra={<LanguageSelect value={lang} onChange={setLang} />}
        />
      }
      footer={<Footer logo={{ src: "/logo.svg", alt: "KindiIT" }} tagline="Software für Restaurants und Vereine." />}
    >
      <Hero
        eyebrow="KindiIT Components"
        title="Bausteine für alle KindiIT-Apps"
        note={<HeroNote items={["React 19", "TypeScript", "RTL-fähig"]} />}
        actions={
          <>
            <Button href="#karten">Komponenten ansehen</Button>
            <Button variant="ghost" onClick={() => setModal(true)}>
              Dialog öffnen
            </Button>
          </>
        }
      >
        <p>Einmal gestaltet, überall wiederverwendet – gleiche Farben, gleiche Abstände, gleiches Verhalten.</p>
      </Hero>

      <Section id="buttons">
        <SectionHeader eyebrow="Button" title="Buttons" intro="primary, secondary, dark und ghost (auf dunklem Grund)." />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          <Button>Primär</Button>
          <Button variant="secondary">Sekundär</Button>
          <Button variant="dark">Dunkel</Button>
          <Button size="sm" icon={<Icon name="arrowRight" size={18} />}>
            Klein mit Icon
          </Button>
          <Button disabled>Deaktiviert</Button>
        </div>
      </Section>

      <Section id="karten" tone="soft">
        <SectionHeader eyebrow="Card · Grid · Tag" title="Karten" />
        <Grid columns={3}>
          <Card icon={<Icon name="restaurant" size={28} />} title="Restaurants" accent="green" interactive>
            <Checklist items={["Online-Reservierung", "Digitale Speisekarte", "Bestellungen"]} />
          </Card>
          <Card icon={<Icon name="club" size={28} />} title="Vereine" accent="orange">
            <Checklist items={["Mitgliederverwaltung", "Termine", "Beiträge"]} />
          </Card>
          <Card
            title="Table-Reserver"
            badge={<StatusBadge status="live" />}
            interactive
            footer={<TagList items={["React", "Java", "Spring Boot"]} />}
          >
            <p>Tischreservierung mit Bestätigung per E-Mail.</p>
          </Card>
        </Grid>
      </Section>

      <Section id="formular" narrow>
        <SectionHeader eyebrow="Form" title="Formular" />
        {sent && (
          <Alert tone="success" title="Danke!">
            Die Nachricht wurde gesendet.
          </Alert>
        )}
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <FormRow>
            <TextField label="Name" name="name" required />
            <TextField label="E-Mail" name="email" type="email" required />
          </FormRow>
          <TextField label="Telefon" name="phone" type="tel" hint="Nur für einen Rückruf – wird nicht veröffentlicht." />
          <Select
            label="Thema"
            name="topic"
            placeholder="Bitte wählen"
            options={[
              { value: "restaurant", label: "Restaurant" },
              { value: "verein", label: "Verein" },
            ]}
          />
          <TextArea label="Nachricht" name="message" required />
          <Checkbox label="Ich stimme der Verarbeitung meiner Daten zu." required />
          <Button type="submit">Absenden</Button>
        </Form>
      </Section>

      <Section id="icons" tone="dark">
        <SectionHeader eyebrow="Icon" title="Icons" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
          {(Object.keys(iconPaths) as IconName[]).map((name) => (
            <div key={name} style={{ display: "grid", justifyItems: "center", gap: "0.4rem", width: 80 }}>
              <Icon name={name} size={28} />
              <small>{name}</small>
            </div>
          ))}
        </div>
      </Section>

      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="Beispiel-Dialog"
        barActions={<a href="https://kindiit.de">kindiit.de</a>}
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => setModal(false)}>
              Abbrechen
            </Button>
            <Button size="sm" onClick={() => setModal(false)}>
              OK
            </Button>
          </>
        }
      >
        <p>Esc, Klick auf den Hintergrund oder „Schließen“ beendet den Dialog.</p>
      </Modal>
    </PageShell>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

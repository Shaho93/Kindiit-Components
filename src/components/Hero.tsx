import type { ReactNode } from "react";
import { Container, Eyebrow } from "./Layout";

type HeroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  /** Buttons unter dem Text */
  actions?: ReactNode;
  /** Kleiner Zusatz unter den Buttons, z. B. Häkchen-Liste */
  note?: ReactNode;
  /** Rechte Spalte, z. B. Grafik oder Bild */
  aside?: ReactNode;
  id?: string;
};

/** Dunkler Einstiegsbereich mit Farbflächen in Logo-Farben. */
export function Hero({ eyebrow, title, children, actions, note, aside, id }: HeroProps) {
  return (
    <section className="kd-hero" id={id}>
      <Container className={aside ? "kd-hero__inner" : undefined}>
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1>{title}</h1>
          {children && <div className="kd-hero__text">{children}</div>}
          {actions && <div className="kd-hero__actions">{actions}</div>}
          {note}
        </div>
        {aside && <div className="kd-hero__aside">{aside}</div>}
      </Container>
    </section>
  );
}

/** Häkchen-Liste für den `note`-Bereich des Hero (z. B. „Kostenloses Erstgespräch“). */
export function HeroNote({ items }: { items: ReactNode[] }) {
  return (
    <ul className="kd-hero__note">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

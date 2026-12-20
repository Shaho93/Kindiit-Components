import type { ReactNode } from "react";
import { Container, Eyebrow } from "./Layout";

type HeroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  /** Buttons unter dem Text */
  actions?: ReactNode;
  /** Rechte Spalte, z. B. Grafik oder Bild */
  aside?: ReactNode;
  id?: string;
};

/** Dunkler Einstiegsbereich mit Farbflächen in Logo-Farben. */
export function Hero({ eyebrow, title, children, actions, aside, id }: HeroProps) {
  return (
    <section className="kd-hero" id={id}>
      <Container className={aside ? "kd-hero__inner" : undefined}>
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1>{title}</h1>
          {children && <div className="kd-hero__text">{children}</div>}
          {actions && <div className="kd-hero__actions">{actions}</div>}
        </div>
        {aside && <div className="kd-hero__aside">{aside}</div>}
      </Container>
    </section>
  );
}

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

type ContainerProps = HTMLAttributes<HTMLElement> & { narrow?: boolean; as?: ElementType };

/** Zentrierter Inhaltsbereich (max. 1120px, schmal 760px). */
export function Container({ narrow, as: Tag = "div", className, ...rest }: ContainerProps) {
  return <Tag className={cx("kd-container", narrow && "kd-container--narrow", className)} {...rest} />;
}

export type SectionTone = "default" | "soft" | "dark";

type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: SectionTone;
  /** Unterseite: füllt mindestens den Bildschirm, damit der Footer unten bleibt */
  page?: boolean;
  narrow?: boolean;
  children?: ReactNode;
};

/** Seitenabschnitt mit Abstand oben/unten und Container. */
export function Section({ tone = "default", page, narrow, className, children, ...rest }: SectionProps) {
  return (
    <section
      className={cx("kd-section", tone !== "default" && `kd-section--${tone}`, page && "kd-section--page", className)}
      {...rest}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}

/** Kleine Überzeile in Großbuchstaben (Orange). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("kd-eyebrow", className)}>{children}</p>;
}

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Überschriften-Ebene, Standard h2 */
  level?: 1 | 2 | 3;
  align?: "start" | "center";
};

/** Überzeile, Überschrift und Einleitung eines Abschnitts. */
export function SectionHeader({ eyebrow, title, intro, level = 2, align = "start" }: SectionHeaderProps) {
  const Heading = `h${level}` as ElementType;
  return (
    <div className={cx("kd-section-header", align === "center" && "kd-section-header--center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading className={level === 1 ? "kd-page-title" : undefined}>{title}</Heading>
      {intro && <p className="kd-section-header__intro">{intro}</p>}
    </div>
  );
}

type GridProps = HTMLAttributes<HTMLDivElement> & { columns?: 1 | 2 | 3 | 4 };

/** Raster für Karten; bricht auf kleinen Bildschirmen automatisch um. */
export function Grid({ columns = 3, className, ...rest }: GridProps) {
  return <div className={cx("kd-grid", `kd-grid--${columns}`, className)} {...rest} />;
}

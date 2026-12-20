import { useState, type ReactNode } from "react";
import { cx } from "../utils";
import { Button } from "./Button";
import { Container } from "./Layout";

export type NavItem = { label: ReactNode; href: string; current?: boolean };

type HeaderProps = {
  logo: { src: string; alt: string; href?: string; width?: number; height?: number };
  nav?: NavItem[];
  /** Hauptaktion rechts, z. B. „Kontakt“ */
  cta?: { label: ReactNode; href: string };
  /** Zusätzliche Elemente am Ende, z. B. LanguageSelect */
  extra?: ReactNode;
  menuLabel?: string;
  navLabel?: string;
};

/** Sticky-Kopfzeile mit Logo, Navigation und Handy-Menü. */
export function Header({ logo, nav = [], cta, extra, menuLabel = "Menü", navLabel = "Hauptnavigation" }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="kd-header">
      <Container className="kd-header__inner">
        <a href={logo.href ?? "/"} className="kd-header__logo">
          <img src={logo.src} alt={logo.alt} width={logo.width ?? 150} height={logo.height ?? 58} />
        </a>
        {(nav.length > 0 || cta || extra) && (
          <>
            <button
              type="button"
              className="kd-header__toggle"
              aria-expanded={open}
              aria-controls="kd-hauptnavigation"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="kd-sr-only">{menuLabel}</span>
              <span aria-hidden="true">{open ? "✕" : "☰"}</span>
            </button>
            <nav id="kd-hauptnavigation" aria-label={navLabel} className={cx("kd-header__nav", open && "is-open")}>
              {nav.map((item) => (
                <a key={item.href} href={item.href} aria-current={item.current ? "page" : undefined} onClick={close}>
                  {item.label}
                </a>
              ))}
              {cta && (
                <Button href={cta.href} size="sm" onClick={close}>
                  {cta.label}
                </Button>
              )}
              {extra}
            </nav>
          </>
        )}
      </Container>
    </header>
  );
}

type FooterProps = {
  logo?: { src: string; alt: string };
  tagline?: ReactNode;
  links?: { label: ReactNode; href: string }[];
  linksLabel?: string;
  /** Standard: „© <Jahr> KindiIT UG (haftungsbeschränkt)“ */
  copyright?: ReactNode;
};

/** Fußzeile mit Logo, Kurztext und Rechts-Links (Impressum, Datenschutz). */
export function Footer({
  logo,
  tagline,
  links = [
    { label: "Impressum", href: "https://kindiit.de/impressum.html" },
    { label: "Datenschutz", href: "https://kindiit.de/datenschutz.html" },
  ],
  linksLabel = "Rechtliches",
  copyright,
}: FooterProps) {
  return (
    <footer className="kd-footer">
      <Container className="kd-footer__inner">
        {logo && <img src={logo.src} alt={logo.alt} width={120} height={46} className="kd-footer__logo" />}
        {tagline && <p>{tagline}</p>}
        {links.length > 0 && (
          <nav className="kd-footer__nav" aria-label={linksLabel}>
            {links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        )}
        <p className="kd-footer__copy">
          {copyright ?? `© ${new Date().getFullYear()} KindiIT UG (haftungsbeschränkt)`}
        </p>
      </Container>
    </footer>
  );
}

type PageShellProps = {
  header: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  skipLabel?: string;
};

/** Seitenrahmen: Skip-Link, Header, <main>, Footer. */
export function PageShell({ header, footer, children, skipLabel = "Zum Inhalt springen" }: PageShellProps) {
  return (
    <>
      <a href="#inhalt" className="kd-skip-link">
        {skipLabel}
      </a>
      {header}
      <main id="inhalt">{children}</main>
      {footer}
    </>
  );
}

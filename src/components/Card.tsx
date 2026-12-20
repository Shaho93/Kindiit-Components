import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

type CardProps = Omit<HTMLAttributes<HTMLElement>, "title"> & {
  icon?: ReactNode;
  title?: ReactNode;
  /** Kleiner Inhalt rechts neben dem Titel, z. B. ein StatusBadge */
  badge?: ReactNode;
  /** Unterer Bereich mit Trennlinie, z. B. Links oder Buttons */
  footer?: ReactNode;
  /** Farbleiste oben */
  accent?: "green" | "orange";
  /** Hebt sich beim Hover an (für klickbare Karten) */
  interactive?: boolean;
  as?: ElementType;
  headingLevel?: 2 | 3 | 4;
};

/** Weiße Karte mit Rahmen und Schatten. */
export function Card({
  icon,
  title,
  badge,
  footer,
  accent,
  interactive,
  as: Tag = "article",
  headingLevel = 3,
  className,
  children,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as ElementType;
  return (
    <Tag
      className={cx("kd-card", accent && `kd-card--${accent}`, interactive && "kd-card--interactive", className)}
      {...rest}
    >
      {icon && <div className="kd-card__icon">{icon}</div>}
      {(title || badge) && (
        <div className="kd-card__head">
          {title && <Heading className="kd-card__title">{title}</Heading>}
          {badge}
        </div>
      )}
      {children && <div className="kd-card__body">{children}</div>}
      {footer && <div className="kd-card__footer">{footer}</div>}
    </Tag>
  );
}

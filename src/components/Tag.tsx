import type { ReactNode } from "react";
import { cx } from "../utils";

export type TagTone = "orange" | "green" | "neutral" | "red";

/** Kleines Pill-Label, z. B. für Technologien oder Kategorien. */
export function Tag({ tone = "orange", children, className }: { tone?: TagTone; children: ReactNode; className?: string }) {
  return <span className={cx("kd-tag", `kd-tag--${tone}`, className)}>{children}</span>;
}

/** Liste von Tags. */
export function TagList({ items, tone }: { items: ReactNode[]; tone?: TagTone }) {
  return (
    <div className="kd-tags">
      {items.map((item, i) => (
        <Tag key={i} tone={tone}>
          {item}
        </Tag>
      ))}
    </div>
  );
}

export type Status = "live" | "dev" | "planned" | "offline";

const statusTone: Record<Status, TagTone> = {
  live: "green",
  dev: "orange",
  planned: "neutral",
  offline: "red",
};

const statusLabel: Record<Status, string> = {
  live: "Live",
  dev: "In Entwicklung",
  planned: "Geplant",
  offline: "Offline",
};

/** Status eines Projekts. Text kann (z. B. für Übersetzungen) überschrieben werden. */
export function StatusBadge({ status, children }: { status: Status; children?: ReactNode }) {
  return (
    <Tag tone={statusTone[status]} className="kd-status">
      {children ?? statusLabel[status]}
    </Tag>
  );
}

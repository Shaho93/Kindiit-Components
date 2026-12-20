import type { ReactNode } from "react";

/** Liste mit grünen Punkten statt Aufzählungszeichen. */
export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="kd-checklist">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

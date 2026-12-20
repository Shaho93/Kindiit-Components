export type LanguageOption = { code: string; label: string };

/** Standard-Sprachen von kindiit.de */
export const defaultLanguages: LanguageOption[] = [
  { code: "de", label: "Deutsch" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
];

type LanguageSelectProps = {
  value: string;
  onChange: (code: string) => void;
  options?: LanguageOption[];
  label?: string;
};

/** Sprachauswahl als Dropdown (Logik/Übersetzungen liefert die App). */
export function LanguageSelect({ value, onChange, options = defaultLanguages, label = "Sprache" }: LanguageSelectProps) {
  return (
    <label className="kd-lang-select">
      <span className="kd-sr-only">{label}</span>
      <span aria-hidden="true" className="kd-lang-select__icon">
        🌐
      </span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}

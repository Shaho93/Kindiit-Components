import {
  useId,
  type FormHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cx } from "../utils";

export function Form({ className, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cx("kd-form", className)} {...rest} />;
}

/** Zwei Felder nebeneinander (auf dem Handy untereinander). */
export function FormRow({ children }: { children: ReactNode }) {
  return <div className="kd-form__row">{children}</div>;
}

type FieldBase = { label: ReactNode; hint?: ReactNode; error?: ReactNode };

function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  children,
}: FieldBase & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className={cx("kd-field", error ? "kd-field--error" : undefined)}>
      <label htmlFor={id} className="kd-field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && (
        <span id={`${id}-hint`} className="kd-field__hint">
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-error`} className="kd-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

function describedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextField({ label, hint, error, id, ...rest }: FieldBase & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={rest.required}>
      <input
        id={fieldId}
        className="kd-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...rest}
      />
    </FieldWrapper>
  );
}

export function TextArea({ label, hint, error, id, rows = 5, ...rest }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={rest.required}>
      <textarea
        id={fieldId}
        rows={rows}
        className="kd-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...rest}
      />
    </FieldWrapper>
  );
}

type SelectProps = FieldBase &
  SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: ReactNode }[]; placeholder?: string };

export function Select({ label, hint, error, id, options, placeholder, ...rest }: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={rest.required}>
      <select
        id={fieldId}
        className="kd-input kd-select"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

export function Checkbox({ label, className, ...rest }: { label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cx("kd-checkbox", className)}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}

export type AlertTone = "success" | "error" | "info";

/** Hinweisbox, z. B. „Nachricht gesendet“ oder Fehlermeldung. */
export function Alert({ tone = "info", title, children }: { tone?: AlertTone; title?: ReactNode; children?: ReactNode }) {
  return (
    <div className={cx("kd-alert", `kd-alert--${tone}`)} role={tone === "error" ? "alert" : "status"}>
      {title && <strong className="kd-alert__title">{title}</strong>}
      {children && <div>{children}</div>}
    </div>
  );
}

"use client";

import { type FormEvent, useState } from "react";

export type FormField =
  | { kind: "text" | "email" | "tel"; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: "textarea"; name: string; label: string; required?: boolean }
  | { kind: "select"; name: string; label: string; required?: boolean; placeholder?: string; options: string[]; defaultValue?: string }
  | { kind: "name"; name: string; label: string; required?: boolean };

const REQUIRED_MSG = "Este campo es obligatorio.";
const EMAIL_MSG = "Por favor, introduce una dirección de correo electrónico válida.";

/**
 * WPForms look-alike. The source posts to WordPress; this static clone has no backend,
 * so a valid submission opens the visitor's mail app addressed to contacto@afelsa.es.
 */
export function RequestForm({ fields, subject, className }: { fields: FormField[]; subject: string; className?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const lines: string[] = [];
    for (const f of fields) {
      const keys = f.kind === "name" ? [`${f.name}-first`, `${f.name}-last`] : [f.name];
      const values = keys.map((k) => String(data.get(k) ?? "").trim());
      keys.forEach((k, i) => {
        if (f.required && !values[i]) next[k] = REQUIRED_MSG;
      });
      if (f.kind === "email" && values[0] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[0])) next[f.name] = EMAIL_MSG;
      if (values.some(Boolean)) lines.push(`${f.label}: ${values.filter(Boolean).join(" ")}`);
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    window.location.href = `mailto:contacto@afelsa.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  const err = (k: string) =>
    errors[k] ? (
      <em className="af-form__error" id={`${k}-error`}>
        {errors[k]}
      </em>
    ) : null;
  const req = (r?: boolean) => (r ? <span className="af-form__req"> *</span> : null);
  const aria = (k: string) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form className={`af-form ${className ?? ""}`} noValidate onSubmit={onSubmit}>
      {fields.map((f) => {
        if (f.kind === "name") {
          return (
            <fieldset key={f.name} className="af-form__field af-form__fieldset">
              <legend>
                {f.label}
                {req(f.required)}
              </legend>
              {(["first", "last"] as const).map((part) => {
                const k = `${f.name}-${part}`;
                return (
                  <div key={k} className="af-form__row">
                    <input id={k} name={k} type="text" className={errors[k] ? "is-error" : undefined} {...aria(k)} />
                    {err(k)}
                    <label htmlFor={k} className="af-form__sublabel">
                      {part === "first" ? "Nombre" : "Apellidos"}
                    </label>
                  </div>
                );
              })}
            </fieldset>
          );
        }
        return (
          <div key={f.name} className="af-form__field">
            <label htmlFor={f.name} className="af-form__label">
              {f.label}
              {req(f.required)}
            </label>
            {f.kind === "textarea" ? (
              <textarea id={f.name} name={f.name} className={errors[f.name] ? "is-error" : undefined} {...aria(f.name)} />
            ) : f.kind === "select" ? (
              <select id={f.name} name={f.name} defaultValue={f.defaultValue ?? ""} className={errors[f.name] ? "is-error" : undefined} {...aria(f.name)}>
                {f.placeholder && (
                  <option value="" disabled>
                    {f.placeholder}
                  </option>
                )}
                {f.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : (
              <input id={f.name} name={f.name} type={f.kind} placeholder={f.placeholder} className={errors[f.name] ? "is-error" : undefined} {...aria(f.name)} />
            )}
            {err(f.name)}
          </div>
        );
      })}
      <div className="af-form__submit">
        <button type="submit">Enviar</button>
      </div>
      {sent && (
        <p className="af-form__sent" role="status">
          Se ha abierto tu aplicación de correo con el mensaje para contacto@afelsa.es. Envíalo desde allí para completar la solicitud.
        </p>
      )}
    </form>
  );
}

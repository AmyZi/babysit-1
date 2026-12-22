"use client";
import { Check } from "lucide-react";

export type Opt = { value: string; label: string };

export function Field({ label, required, error, hint, htmlFor, children }: {
  label: string; required?: boolean; error?: string; hint?: string; htmlFor?: string; children: React.ReactNode;
}) {
  const text = (
    <>
      {label}
      {required && <span className="text-clay" aria-hidden="true"> *</span>}
    </>
  );
  return (
    <div data-error={error ? "true" : undefined}>
      {htmlFor ? <label htmlFor={htmlFor} className="label">{text}</label> : <p className="label">{text}</p>}
      {hint && <p className="-mt-1 mb-2 text-sm text-ink/60">{hint}</p>}
      {children}
      {error && <p role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

export function Pills({ value, onChange, options }: { value?: string; onChange: (v: string) => void; options: Opt[] }) {
  return (
    <div role="radiogroup" className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o.value;
        return (
          <button key={o.value} type="button" role="radio" aria-checked={on} onClick={() => onChange(o.value)} className={`pill ${on ? "pill-on" : ""}`}>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Checks({ value, onChange, options }: { value: string[]; onChange: (v: string[]) => void; options: Opt[] }) {
  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  return (
    <div role="group" className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o.value);
        return (
          <button key={o.value} type="button" aria-pressed={on} onClick={() => toggle(o.value)} className={`pill ${on ? "pill-on" : ""}`}>
            {on && <Check size={14} aria-hidden="true" />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export const opts = (arr: string[]): Opt[] => arr.map((v) => ({ value: v, label: v }));

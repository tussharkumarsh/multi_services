"use client";
import type { ReactNode } from "react";

export function SearchForm(p: {
  label: string; placeholder: string; value: string; button: string; onSearch: (q: string) => void;
  hint?: string; maxLength?: number; inputMode?: "numeric" | "text"; pattern?: string; title?: string;
  clean?: (s: string) => string;
}) {
  return (
    <form
      className="search"
      key={p.value}
      onSubmit={(e) => {
        e.preventDefault();
        const raw = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        const q = p.clean ? p.clean(raw) : raw;
        if (q) p.onSearch(q);
      }}
    >
      <label htmlFor="q">{p.label}</label>
      <div className="search-row">
        <input id="q" name="q" required defaultValue={p.value} placeholder={p.placeholder} maxLength={p.maxLength ?? 80}
          inputMode={p.inputMode} pattern={p.pattern} title={p.title} autoComplete="off" />
        <button className="btn">{p.button}</button>
      </div>
      {p.hint && <p className="hint">{p.hint}</p>}
    </form>
  );
}

export function Status(p: { loading: boolean; error?: string; retry: () => void; what?: string }) {
  return (
    <div aria-live="polite">
      {p.loading && <p className="loading">{p.what ?? "Jaankari la rahe hain"}</p>}
      {p.error && (
        <div className="problem">
          <p>{p.error}</p>
          <button className="btn quiet" type="button" onClick={p.retry}>Dobara koshish kijiye</button>
        </div>
      )}
    </div>
  );
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {rows.filter(([, v]) => v !== null && v !== undefined && v !== "").map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

export function Choices<T extends string>(p: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <fieldset className="choices">
      <legend>{p.label}</legend>
      {p.options.map(([v, text]) => (
        <label key={v}>
          <input type="radio" name={p.label} checked={p.value === v} onChange={() => p.onChange(v)} />
          <span>{text}</span>
        </label>
      ))}
    </fieldset>
  );
}

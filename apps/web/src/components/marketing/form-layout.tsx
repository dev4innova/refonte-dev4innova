import type * as React from "react";

/**
 * Layout of the pages built around a form (contact, quote, diagnostic): the form in a white
 * panel (FormPanel) on the paper and, from 1024 px, a black aside (AsidePanel) that stays in
 * view while the visitor fills the form in.
 */
export function FormLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-slot="form-layout" className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
      {children}
    </div>
  );
}

/** White panel holding the form of a FormLayout. */
export function FormPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[clamp(1.25rem,2vw,2rem)] border border-border bg-card p-5 shadow-card sm:p-10">
      {children}
    </div>
  );
}

/** Black aside of a form page with its own heading. */
export function AsidePanel({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      aria-labelledby={id}
      data-variant="inverse"
      className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[clamp(1.25rem,2vw,2rem)] bg-inverse p-8 text-inverse-foreground lg:sticky lg:top-28"
    >
      <div aria-hidden="true" className="pattern-blueprint absolute inset-0 -z-10 opacity-30" />
      <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-primary/30 blur-3xl" />
      <h2 id={id} className="text-heading-lg font-semibold">
        {title}
      </h2>
      {children}
    </aside>
  );
}

/** Numbered next steps inside an AsidePanel, as an ordered list. */
export function AsideSteps({ steps }: { steps: { key: string; text: string }[] }) {
  return (
    <ol className="relative flex flex-col gap-5">
      <span aria-hidden="true" className="absolute top-4 bottom-4 left-4 border-l border-dashed border-inverse-border" />
      {steps.map((step, index) => (
        <li key={step.key} className="relative flex items-start gap-4">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-ink font-mono text-sm font-medium text-primary-foreground"
          >
            {index + 1}
          </span>
          <span className="pt-1">{step.text}</span>
        </li>
      ))}
    </ol>
  );
}

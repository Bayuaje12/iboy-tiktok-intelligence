import type React from "react";

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b-2 border-border pb-5 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? (
          <p className="mb-2 inline-block border-2 border-border bg-accent-purple px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white shadow-brutal-sm">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">{title}</h1>
        {description ? <p className="mt-2 max-w-3xl text-sm text-ink-muted md:text-base">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

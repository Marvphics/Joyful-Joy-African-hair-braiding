import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1.5 font-display text-[2rem] leading-tight tracking-[-0.035em] text-ink sm:text-[2.4rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function AdminCard({
  title,
  description,
  action,
  children,
  className,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("border border-border bg-card", className)}>
      {title ? (
        <div className="flex flex-col gap-2 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="border border-border bg-card p-4 sm:p-5">
      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.15em] text-ink-soft">
        {label}
      </p>
      <p className="mt-2 font-display text-[1.9rem] leading-none tracking-[-0.04em] text-ink">
        {value}
      </p>
      {hint ? <p className="mt-2 text-[0.7rem] text-ink-soft">{hint}</p> : null}
    </div>
  );
}

export const fieldClass =
  "mt-1.5 h-10 w-full rounded-none border border-border bg-canvas px-3 text-sm text-ink outline-none transition-colors focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand";

export const textareaClass =
  "mt-1.5 min-h-24 w-full rounded-none border border-border bg-canvas px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand";

export const labelClass =
  "block text-[0.6rem] font-semibold uppercase tracking-[0.13em] text-ink-soft";

export const primaryButtonClass =
  "inline-flex h-10 items-center justify-center gap-2 bg-ink px-4 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-brand disabled:opacity-50";

export const secondaryButtonClass =
  "inline-flex h-10 items-center justify-center gap-2 border border-ink/20 px-4 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-canvas";

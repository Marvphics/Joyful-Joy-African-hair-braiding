"use client";

import { useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function DeleteButton({
  action,
  id,
  label = "Delete",
  confirmText = "Delete this item? This cannot be undone.",
}: {
  action: (id: string) => Promise<{ ok: boolean; message?: string }>;
  id: string;
  label?: string;
  confirmText?: string;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  return (
    <span className="inline-flex flex-col items-end">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!window.confirm(confirmText)) return;
          setError("");
          startTransition(async () => {
            const result = await action(id);
            if (!result.ok) setError(result.message ?? "Could not delete.");
          });
        }}
        className={cn(
          "inline-flex items-center gap-1.5 border border-border px-2.5 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:border-destructive hover:text-destructive disabled:opacity-40",
        )}
        aria-label={label}
      >
        {pending ? (
          <Loader2 className="size-3 animate-spin" aria-hidden />
        ) : (
          <Trash2 className="size-3" aria-hidden />
        )}
        {label}
      </button>
      {error ? (
        <span className="mt-1 max-w-40 text-right text-[0.6rem] text-destructive">
          {error}
        </span>
      ) : null}
    </span>
  );
}

export function SubmitButton({
  children,
  className,
  pendingLabel = "Saving…",
}: {
  children: React.ReactNode;
  className?: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? (
        <>
          <Loader2 className="size-3.5 animate-spin" aria-hidden />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}

"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateAppointmentStatusAction } from "@/app/admin/actions";
import type { AppointmentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statuses: { value: AppointmentStatus; label: string }[] = [
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "no_show", label: "No-show" },
];

export function AppointmentStatusControl({
  id,
  status,
}: {
  id: string;
  status: AppointmentStatus;
}) {
  const [value, setValue] = useState<AppointmentStatus>(status);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  return (
    <div className="flex flex-col items-start gap-1">
      <label className="sr-only" htmlFor={`status-${id}`}>
        Appointment status
      </label>
      <div className="flex items-center gap-1.5">
        <select
          id={`status-${id}`}
          value={value}
          disabled={pending}
          onChange={(event) => {
            const next = event.target.value as AppointmentStatus;
            setValue(next);
            setError("");
            startTransition(async () => {
              const result = await updateAppointmentStatusAction(id, next);
              if (!result.ok) {
                setValue(value);
                setError(result.message ?? "Could not update.");
              }
            });
          }}
          className={cn(
            "h-8 rounded-none border px-2 text-[0.66rem] font-semibold uppercase tracking-[0.06em] outline-none",
            value === "confirmed" && "border-[#3f7a4c]/40 bg-[#3f7a4c]/10 text-[#335f3d]",
            value === "completed" && "border-ink/30 bg-sand text-ink",
            value === "cancelled" && "border-border bg-canvas text-ink-soft",
            value === "no_show" && "border-brand/40 bg-brand/10 text-brand",
          )}
        >
          {statuses.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        {pending ? (
          <Loader2 className="size-3 animate-spin text-ink-soft" aria-hidden />
        ) : null}
      </div>
      {error ? <span className="text-[0.6rem] text-destructive">{error}</span> : null}
    </div>
  );
}

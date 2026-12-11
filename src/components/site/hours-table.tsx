import { getDay } from "date-fns";
import { dayNames, dayNamesShort } from "@/data/salon";
import { formatHoursRange, utcToZonedDate } from "@/lib/format";
import type { BusinessHour } from "@/lib/types";
import { cn } from "@/lib/utils";

export function HoursTable({
  hours,
  timezone,
  tone = "light",
  compact = false,
}: {
  hours: BusinessHour[];
  timezone: string;
  tone?: "light" | "dark";
  compact?: boolean;
}) {
  const today = getDay(utcToZonedDate(new Date(), timezone));

  return (
    <dl
      className={cn(
        "divide-y",
        tone === "dark" ? "divide-canvas/15" : "divide-border/70",
      )}
    >
      {hours.map((hour) => {
        const isToday = hour.dayOfWeek === today;
        return (
          <div
            key={hour.dayOfWeek}
            className={cn(
              "flex items-center justify-between gap-6 py-2.5 text-sm",
              isToday && "font-semibold",
            )}
          >
            <dt
              className={cn(
                "flex items-center gap-2",
                tone === "dark" ? "text-canvas/70" : "text-ink-soft",
                isToday && (tone === "dark" ? "text-canvas" : "text-ink"),
              )}
            >
              <span>{compact ? dayNamesShort[hour.dayOfWeek] : dayNames[hour.dayOfWeek]}</span>
              {isToday ? (
                <span className="rounded-full bg-brand/15 px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-brand">
                  Today
                </span>
              ) : null}
            </dt>
            <dd
              className={cn(
                "tabular-nums",
                tone === "dark" ? "text-canvas" : "text-ink",
                hour.isClosed && "text-ink-soft/70 line-through",
              )}
            >
              {hour.isClosed
                ? "Closed"
                : formatHoursRange(hour.openingTime, hour.closingTime)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

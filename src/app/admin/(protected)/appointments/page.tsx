import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { AppointmentStatusControl } from "@/components/admin/appointment-status-control";
import { getAppointments, getSettings } from "@/lib/data/repository";
import {
  formatDateInZone,
  formatPrice,
  formatTimeInZone,
  shortReference,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AppointmentStatus } from "@/lib/types";
import { Mail, Phone } from "lucide-react";

export const dynamic = "force-dynamic";

const filters: { value: AppointmentStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "no_show", label: "No-show" },
];

export default async function AdminAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [appointments, settings, params] = await Promise.all([
    getAppointments(),
    getSettings(),
    searchParams,
  ]);

  const status = filters.some((filter) => filter.value === params.status)
    ? (params.status as AppointmentStatus | "all")
    : "all";

  const filtered =
    status === "all"
      ? appointments
      : appointments.filter((appointment) => appointment.status === status);

  const counts = appointments.reduce<Record<string, number>>(
    (acc, appointment) => {
      acc[appointment.status] = (acc[appointment.status] ?? 0) + 1;
      return acc;
    },
    {},
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Calendar"
        title="Appointments"
        description="Every booking made through the website, newest state first. Change a status as the appointment progresses."
      />

      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {filters.map((filter) => (
          <Link
            key={filter.value}
            href={
              filter.value === "all"
                ? "/admin/appointments"
                : `/admin/appointments?status=${filter.value}`
            }
            className={cn(
              "flex shrink-0 items-center gap-2 border px-3.5 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.1em] transition-colors",
              status === filter.value
                ? "border-ink bg-ink text-canvas"
                : "border-border bg-card text-ink-soft hover:border-ink hover:text-ink",
            )}
          >
            {filter.label}
            <span
              className={cn(
                "text-[0.58rem]",
                status === filter.value ? "text-canvas/60" : "text-ink-soft/60",
              )}
            >
              {filter.value === "all"
                ? appointments.length
                : (counts[filter.value] ?? 0)}
            </span>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-border bg-card p-8 text-center">
          <p className="font-display text-xl tracking-[-0.02em] text-ink">
            Nothing here yet.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
            {status === "all"
              ? "New website bookings will appear in this list."
              : `There are no ${status.replace("_", " ")} appointments.`}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((appointment) => (
            <article
              key={appointment.id}
              className="border border-border bg-card p-4 sm:p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-brand">
                      {formatDateInZone(
                        appointment.startAt,
                        settings.timezone,
                        "EEE, MMM d",
                      )}{" "}
                      · {formatTimeInZone(appointment.startAt, settings.timezone)} –{" "}
                      {formatTimeInZone(appointment.endAt, settings.timezone)}
                    </p>
                    <span className="text-[0.58rem] uppercase tracking-[0.1em] text-ink-soft/60">
                      {shortReference(appointment.id)}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-[1.35rem] leading-tight tracking-[-0.025em] text-ink">
                    {appointment.serviceNameSnapshot}
                  </h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    {formatPrice(
                      appointment.priceSnapshot,
                      appointment.currencySnapshot,
                    )}{" "}
                    · booked {appointment.customerName}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.75rem] text-ink-soft">
                    <a
                      href={`mailto:${appointment.customerEmail}`}
                      className="inline-flex items-center gap-1.5 hover:text-brand"
                    >
                      <Mail className="size-3.5" aria-hidden />
                      {appointment.customerEmail}
                    </a>
                    <a
                      href={`tel:${appointment.customerPhone}`}
                      className="inline-flex items-center gap-1.5 hover:text-brand"
                    >
                      <Phone className="size-3.5" aria-hidden />
                      {appointment.customerPhone}
                    </a>
                  </div>

                  {appointment.customerNotes ? (
                    <p className="mt-3 max-w-2xl border-l-2 border-brand/40 bg-canvas/70 px-3 py-2 text-[0.78rem] leading-relaxed text-ink-soft">
                      {appointment.customerNotes}
                    </p>
                  ) : null}
                </div>

                <div className="shrink-0 border-t border-border pt-3 lg:border-t-0 lg:pt-0">
                  <AppointmentStatusControl
                    id={appointment.id}
                    status={appointment.status}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

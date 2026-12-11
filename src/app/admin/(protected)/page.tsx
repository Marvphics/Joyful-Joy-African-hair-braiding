import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Images,
  MessageSquareQuote,
  Scissors,
} from "lucide-react";
import {
  AdminCard,
  AdminPageHeader,
  StatCard,
  secondaryButtonClass,
} from "@/components/admin/admin-ui";
import { AppointmentStatusControl } from "@/components/admin/appointment-status-control";
import {
  getAppointments,
  getBlockedTimes,
  getGalleryImages,
  getServices,
  getSettings,
  getTestimonials,
} from "@/lib/data/repository";
import {
  formatDateInZone,
  formatPrice,
  formatTimeInZone,
  shortReference,
} from "@/lib/format";
import { utcToZonedDate } from "@/lib/format";
import { format } from "date-fns";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [appointments, services, gallery, testimonials, blocked, settings] =
    await Promise.all([
      getAppointments(),
      getServices({ includeInactive: true }),
      getGalleryImages(),
      getTestimonials({ includeUnpublished: true }),
      getBlockedTimes(),
      getSettings(),
    ]);

  const now = new Date();
  const todayKey = format(utcToZonedDate(now, settings.timezone), "yyyy-MM-dd");
  const today = appointments.filter(
    (appointment) =>
      formatDateKeyInZone(appointment.startAt, settings.timezone) === todayKey,
  );
  const upcoming = appointments
    .filter(
      (appointment) =>
        appointment.status === "confirmed" &&
        new Date(appointment.startAt) >= now,
    )
    .slice(0, 6);
  const confirmed = appointments.filter(
    (appointment) => appointment.status === "confirmed",
  );
  const revenue = confirmed.reduce(
    (total, appointment) => total + appointment.priceSnapshot,
    0,
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Overview"
        title="The salon at a glance"
        description="Today's chair, what is coming up, and the state of the website content."
        action={
          <Link href="/admin/appointments" className={secondaryButtonClass}>
            All appointments
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Today"
          value={String(today.filter((a) => a.status === "confirmed").length)}
          hint={`${format(new Date(`${todayKey}T12:00:00`), "EEEE d MMMM")} · ${today.length} total`}
        />
        <StatCard
          label="Upcoming confirmed"
          value={String(
            appointments.filter(
              (a) => a.status === "confirmed" && new Date(a.startAt) >= now,
            ).length,
          )}
          hint="From now onwards"
        />
        <StatCard
          label="Confirmed value"
          value={formatPrice(revenue)}
          hint="Snapshot prices, all confirmed"
        />
        <StatCard
          label="Blocked periods"
          value={String(blocked.length)}
          hint="Holidays and time off"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <AdminCard
          title="Today's appointments"
          description={
            today.length > 0
              ? `${format(new Date(`${todayKey}T12:00:00`), "EEEE d MMMM")}`
              : "Nothing on the calendar today."
          }
          action={
            <Link
              href="/admin/appointments"
              className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand hover:underline"
            >
              Manage
            </Link>
          }
        >
          {today.length === 0 ? (
            <div className="flex flex-col items-start gap-3 py-6">
              <CalendarDays className="size-6 text-brand/60" aria-hidden />
              <p className="max-w-md text-sm leading-relaxed text-ink-soft">
                No appointments today. New bookings appear here as soon as they
                are made on the public site.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {today.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-brand">
                      {formatTimeInZone(appointment.startAt, settings.timezone)} –{" "}
                      {formatTimeInZone(appointment.endAt, settings.timezone)}
                    </p>
                    <p className="mt-1 truncate font-display text-[1.2rem] tracking-[-0.02em] text-ink">
                      {appointment.serviceNameSnapshot}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {appointment.customerName} · {shortReference(appointment.id)}
                    </p>
                  </div>
                  <AppointmentStatusControl
                    id={appointment.id}
                    status={appointment.status}
                  />
                </div>
              ))}
            </div>
          )}
        </AdminCard>

        <AdminCard title="Next up" description="Confirmed appointments from now.">
          {upcoming.length === 0 ? (
            <p className="py-4 text-sm text-ink-soft">
              No upcoming confirmed bookings yet.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {upcoming.map((appointment) => (
                <li key={appointment.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                    {formatDateInZone(appointment.startAt, settings.timezone)} ·{" "}
                    {formatTimeInZone(appointment.startAt, settings.timezone)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {appointment.customerName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-ink-soft">
                    {appointment.serviceNameSnapshot}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </AdminCard>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            href: "/admin/services",
            icon: Scissors,
            label: "Services",
            value: `${services.filter((s) => s.isActive).length} active`,
            hint: `${services.length} on the menu`,
          },
          {
            href: "/admin/gallery",
            icon: Images,
            label: "Gallery",
            value: `${gallery.length} photos`,
            hint: "Public gallery images",
          },
          {
            href: "/admin/testimonials",
            icon: MessageSquareQuote,
            label: "Testimonials",
            value: `${testimonials.filter((t) => t.isPublished).length} published`,
            hint: `${testimonials.length} collected`,
          },
          {
            href: "/admin/availability",
            icon: Clock,
            label: "Availability",
            value: "Hours & blocks",
            hint: "Working week and time off",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-start justify-between gap-3 border border-border bg-card p-4 transition-colors hover:border-ink/40"
          >
            <div>
              <item.icon className="size-4 text-brand" aria-hidden />
              <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-ink-soft">
                {item.label}
              </p>
              <p className="mt-1 font-display text-lg tracking-[-0.02em] text-ink">
                {item.value}
              </p>
              <p className="mt-0.5 text-[0.68rem] text-ink-soft">{item.hint}</p>
            </div>
            <ArrowUpRight
              className="size-4 text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

function formatDateKeyInZone(value: string, timezone: string) {
  return formatDateInZone(value, timezone, "yyyy-MM-dd");
}

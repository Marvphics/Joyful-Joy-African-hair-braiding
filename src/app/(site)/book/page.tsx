import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { StyleMarquee } from "@/components/site/style-marquee";
import { getServices, getSettings } from "@/lib/data/repository";
import { formatDateKey } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book an appointment",
  description:
    "Check live availability and book your braiding appointment at Joyful Joy African Hair Braiding in East Orange, New Jersey. No account required.",
  alternates: { canonical: "/book" },
  robots: { index: true, follow: true },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [services, settings, params] = await Promise.all([
    getServices(),
    getSettings(),
    searchParams,
  ]);

  const initialServiceId = params.service;
  const todayDateKey = formatDateKey(new Date(), settings.timezone);

  return (
    <div className="border-b border-border/70">
      <div className="container-page pb-10 pt-10 sm:pb-12 sm:pt-12">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-ink-soft transition-colors hover:text-brand"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Back to the menu
            </Link>
            <h1 className="display-page mt-4 text-ink">
              Book your <em className="font-light italic text-brand">braids.</em>
            </h1>
            <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
              Choose a style, pick an open time and add your details. It takes a
              few minutes, and you do not need an account.
            </p>
          </div>
          <div className="flex max-w-xs items-start gap-2 border border-border bg-canvas/60 p-3.5">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            <p className="text-[0.7rem] leading-relaxed text-ink-soft">
              Availability is checked live on the server before your appointment
              is saved. No double bookings.
            </p>
          </div>
        </div>
      </div>

      <StyleMarquee />

      <div className="container-page pb-14 pt-8 sm:pb-16 sm:pt-10">
        <BookingWizard
          services={services}
          initialServiceId={initialServiceId}
          todayDateKey={todayDateKey}
          timezone={settings.timezone}
        />
      </div>
    </div>
  );
}

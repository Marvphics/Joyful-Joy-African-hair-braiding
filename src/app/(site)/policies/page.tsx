import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { BookingCta } from "@/components/site/booking-cta";
import { PageHero } from "@/components/site/page-hero";
import { getSettings } from "@/lib/data/repository";
import { formatPhone, telHref } from "@/lib/format";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Salon policies",
  description:
    "Joyful Joy salon policies: the $30 booking deposit, appointment confirmation, rescheduling, payment on the day, and hair colour notes.",
  alternates: { canonical: "/policies" },
};

const policies = [
  {
    title: "Booking deposit",
    body: "A $30 non-refundable deposit is required to secure every appointment. The deposit comes off the final cost of the style you choose. Online booking does not collect payment; the salon will arrange the deposit with you after you submit your booking.",
  },
  {
    title: "Paying on the day",
    body: "The remaining balance is paid on the day of your appointment, in cash or by card. A card surcharge may apply. Please plan for the full balance shown on your service, plus any agreed extra length, density or colour work.",
  },
  {
    title: "Confirmation",
    body: "Every appointment must be confirmed at least 24 hours before your appointment. The salon will send a reminder. If the appointment is not confirmed, the slot may be released. Reply to the reminder to confirm, or call if you need to cancel.",
  },
  {
    title: "Rescheduling and cancellations",
    body: "Deposits are non-refundable. If you need to move your appointment, the deposit can be transferred when you reschedule at least 24 hours before the original appointment. Later changes, late cancellations and no-shows may forfeit the deposit.",
  },
  {
    title: "Hair and colour",
    body: "The salon only carries certain extension colours. If you want a specific colour, bring your own hair just in case. Mention it in your booking notes so we can plan the appointment properly.",
  },
  {
    title: "Arriving prepared",
    body: "Come with clean, detangled hair and without heavy oils, gels or leave-in buildup. If you have a reference photo, bring it. Your stylist will confirm the style, length, size and timing before starting.",
  },
  {
    title: "Children and guests",
    body: "Children's appointments should be booked under the child's name, with their age added to the notes. A parent or guardian should stay for the appointment. Please arrive with only the people needed for the appointment, as space in the studio is limited.",
  },
  {
    title: "Photography",
    body: "Photographs on this website come from the salon's booking gallery and show real salon work. We do not publish client faces or personal details without permission.",
  },
];

export default async function PoliciesPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="The fine print"
        title={
          <>
            Salon <em className="font-light italic text-brand">policies.</em>
          </>
        }
        body="The practical details that protect your appointment and the salon's time. If anything is unclear, call before you book — we would rather answer a question than have you arrive unsure."
        meta={
          <a
            href={telHref(settings.phone)}
            className="inline-flex items-center gap-2 border-t border-border pt-5 text-sm text-ink transition-colors hover:text-brand"
          >
            <Phone className="size-4 text-brand" aria-hidden />
            Call {formatPhone(settings.phone)}
          </a>
        }
      />

      <section className="section-space-sm">
        <div className="container-page grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-border bg-card p-6">
              <p className="eyebrow text-brand">At a glance</p>
              <ul className="mt-4 space-y-3 text-sm text-ink-soft">
                {[
                  "$30 non-refundable deposit",
                  "Confirm 24 hours ahead",
                  "Balance cash or card on the day",
                  "Bring your own colour hair",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/book"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-ink px-4 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-brand"
              >
                Book with these terms
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              <p className="mt-3 text-center text-[0.62rem] leading-relaxed text-ink-soft">
                Submitting a booking means you accept these policies.
              </p>
            </div>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {policies.map((policy, index) => (
              <li
                key={policy.title}
                className="grid gap-3 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-6 sm:py-8"
              >
                <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
                    {policy.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[0.92rem] leading-[1.8] text-ink-soft">
                    {policy.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BookingCta
        image="/images/styles/twist-small-mid.jpg"
        title="Booked with the details in view."
        body="You will see these terms again at checkout, and they are included in your confirmation email. No surprises after you sit down."
      />
    </>
  );
}

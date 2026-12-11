import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Info, Scissors } from "lucide-react";
import { BookingCta } from "@/components/site/booking-cta";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { ServiceRow } from "@/components/site/service-card";
import { SectionHeading } from "@/components/site/section-heading";
import { groupServicesByCategory } from "@/data/services";
import { getServices } from "@/lib/data/repository";
import { formatPrice } from "@/lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Services & prices",
  description:
    "Browse the Joyful Joy braiding menu: knotless and box braids, boho, Fulani, cornrows, twists, locs, lemonade, kids and men's styles, with prices and estimated appointment times.",
  alternates: { canonical: "/services" },
};

const categoryNotes: Record<string, string> = {
  "Knotless & Box Braids":
    "Seamless roots, light tension and a natural drape. Sizes and lengths from shoulder to hip.",
  "Boho Braids":
    "Braids with soft, wavy pieces woven through for an undone, romantic finish.",
  "Fulani Braids":
    "Patterned cornrows at the crown, loose braids behind and the signature centre part.",
  "Twists & Locs":
    "Two-strand twists, passion twists, island twists and butterfly locs with a soft, full texture.",
  "Cornrows & Stitch":
    "Clean, custom cornrow patterns and precision stitch lines — simple or detailed.",
  "Lemonade Braids":
    "Side-swept cornrows with a long fall, a flattering shape that works for any occasion.",
  "French Curls":
    "Braids finished with glossy French curls for a polished, romantic silhouette.",
  "Kids & Teens":
    "Gentle, age-appropriate styles with plenty of patience. A parent or guardian stays.",
  "Men's Styles":
    "Stitch cornrows, twists and knotless braids on natural hair, shaped to suit you.",
  "Ponytails & Crochet":
    "Statement ponytails and full crochet installs with a natural-looking finish.",
  "Signature Braids":
    "The detailed styles that take a little longer: Alecia Keys, miracle knotless, triangle sections and gypsy boho.",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default async function ServicesPage() {
  const services = await getServices();
  const groups = groupServicesByCategory(services);
  const prices = services.map((service) => service.priceAmount);
  const lowest = Math.min(...prices);

  return (
    <>
      <PageHero
        eyebrow="Service menu"
        title={
          <>
            Choose your style.
            <br />
            Know the <em className="font-light italic text-brand">details.</em>
          </>
        }
        body="Prices and estimated appointment times are listed up front. Pick a style to see available dates and book — no account needed."
        meta={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 text-sm">
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Styles
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                {services.length} on the menu
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Starting from
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                {formatPrice(lowest)}
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Currency
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                USD
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Booking
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                Online, 24/7
              </dd>
            </div>
          </dl>
        }
      />

      <div className="sticky top-[4.5rem] z-30 border-b border-border/80 bg-background md:top-[6.75rem] lg:top-[7.25rem]">
        <div className="container-page">
          <div className="no-scrollbar -mx-5 flex items-center gap-1 overflow-x-auto px-5 py-2.5 sm:mx-0 sm:px-0">
            <span className="mr-2 hidden shrink-0 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink-soft lg:block">
              Jump to
            </span>
            {groups.map((group) => (
              <a
                key={group.category}
                href={`#${slugify(group.category)}`}
                className="shrink-0 whitespace-nowrap px-3 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:bg-sand hover:text-ink"
              >
                {group.category}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page section-space-sm">
        <div className="flex items-start gap-3 border border-border bg-canvas/60 p-4 sm:p-5">
          <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          <p className="max-w-3xl text-[0.82rem] leading-relaxed text-ink-soft">
            Prices are for the standard length and size shown. Extra length,
            density or colour is confirmed with you before the appointment
            begins. Estimated times include braiding only — add time for
            washing or taking down a previous style. Hair extensions are not
            included unless stated.
          </p>
        </div>

        <div className="mt-12 space-y-16 sm:space-y-20">
          {groups.map((group, groupIndex) => (
            <section
              key={group.category}
              id={slugify(group.category)}
              aria-labelledby={`${slugify(group.category)}-title`}
            >
              <div className="flex flex-col gap-4 border-b border-ink/25 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.14em] text-brand">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2
                      id={`${slugify(group.category)}-title`}
                      className="font-display text-[1.75rem] leading-tight tracking-[-0.03em] text-ink sm:text-[2.15rem]"
                    >
                      {group.category}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-[0.84rem] leading-relaxed text-ink-soft">
                      {categoryNotes[group.category]}
                    </p>
                  </div>
                </div>
                <p className="flex shrink-0 items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  <Scissors className="size-3 text-brand" aria-hidden />
                  {group.services.length} styles
                </p>
              </div>

              <div>
                {group.services.map((service) => (
                  <ServiceRow key={service.id} service={service} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm text-ink-soft">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            Appointment times are estimates and can shift with hair density and
            length.
          </p>
          <Link
            href="/book"
            className="inline-flex h-11 shrink-0 items-center gap-2 bg-ink px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-canvas transition-colors hover:bg-brand"
          >
            Check availability
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      <section className="border-y border-border/70 bg-canvas-deep/40 section-space-sm">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading
            eyebrow="Before you book"
            title="A few useful answers."
            body="Still unsure which style or size is right? Call the salon and we will help you choose."
          />
          <Faq />
        </div>
      </section>

      <BookingCta
        image="/images/styles/lemonade-mid.jpg"
        title="Found your style?"
        body="Choose a date and time on the next page. Availability is live, so what you see is what you can book."
      />
    </>
  );
}

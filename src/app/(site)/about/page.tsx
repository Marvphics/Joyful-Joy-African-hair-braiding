import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, HeartHandshake, Scissors, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { BookingCta } from "@/components/site/booking-cta";
import { PageHero } from "@/components/site/page-hero";
import { getGalleryImages, getServices } from "@/lib/data/repository";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About the salon",
  description:
    "Meet Joyful Joy African Hair Braiding — a dedicated braiding studio in East Orange, New Jersey, built around protective styles, careful hands and honest pricing.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Scissors,
    title: "Technique before speed",
    body: "Clean parts, consistent tension and a root that does not pull. We would rather take the time than send you home with a style that aches.",
  },
  {
    icon: HeartHandshake,
    title: "Your hair, your call",
    body: "Length, size, colour and parting are a conversation. Bring a reference or arrive with an idea — we will shape the details together.",
  },
  {
    icon: Sparkles,
    title: "A finish for real life",
    body: "Braids should survive work, school runs and a wash day or two. We finish with wearability in mind, not just the photograph.",
  },
];

const expectations = [
  {
    step: "01",
    title: "Arrive clean and detangled",
    body: "Wash and detangle before you come, and skip heavy oils or gels. If you are booking for a child, bring something to keep them comfortable.",
  },
  {
    step: "02",
    title: "Talk through the look",
    body: "Show your reference. Your stylist will confirm length, size, colour and the estimated time before the first braid goes in.",
  },
  {
    step: "03",
    title: "Settle in",
    body: "Longer styles take time. Bring a snack, water and a charger. The chair is yours for the appointment — no double-booking, no rush.",
  },
  {
    step: "04",
    title: "Leave with a plan",
    body: "You will get simple aftercare guidance for keeping the style fresh, and a clear line back to the salon if anything needs adjusting.",
  },
];

export default async function AboutPage() {
  const [gallery, services] = await Promise.all([
    getGalleryImages(),
    getServices(),
  ]);

  const collage = [
    gallery.find((image) => image.id === "g-boho-small-mid") ?? gallery[2],
    gallery.find((image) => image.id === "g-cornrow-design") ?? gallery[4],
    gallery.find((image) => image.id === "g-fulani-boho-mid") ?? gallery[3],
  ].filter(Boolean);

  const categories = Array.from(
    new Set(services.map((service) => service.category)),
  );

  return (
    <>
      <PageHero
        eyebrow="The salon"
        title={
          <>
            Braiding is a craft.
            <br />
            Care is the <em className="font-light italic text-brand">point.</em>
          </>
        }
        body="Joyful Joy African Hair Braiding is a dedicated braiding studio in East Orange, New Jersey. One shared calendar, one chair at a time, and a menu built around protective styles we know inside out."
        meta={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 text-sm">
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Based in
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                East Orange, NJ
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Specialism
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                African hair braiding
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Styles on the menu
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                {services.length} curated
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

      {/* Collage */}
      <section className="border-b border-border/70 pb-14 pt-10 sm:pb-16 lg:pb-20">
        <div className="container-page grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {collage.map((image, index) => (
            <Reveal
              key={image.id}
              delay={index * 0.05}
              className={index === 0 ? "col-span-2 lg:col-span-1" : ""}
            >
              <div
                className={`relative overflow-hidden bg-sand ${
                  index === 0
                    ? "aspect-[4/3] lg:aspect-[4/5]"
                    : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="container-page mt-3 flex justify-between text-[0.6rem] uppercase tracking-[0.12em] text-ink-soft sm:mt-4">
          <span>Recent salon work</span>
          <Link href="/gallery" className="hover:text-brand">
            View gallery →
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className="section-space">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              Our approach
            </p>
            <h2 className="display-section mt-4 text-ink">
              A smaller menu, done properly.
            </h2>
          </div>
          <div className="space-y-5 text-[1rem] leading-[1.8] text-ink-soft">
            <p className="text-[1.15rem] text-ink">
              The salon exists for one reason: to do beautiful, protective
              braids without making you chase a price, a time or a reply.
            </p>
            <p>
              Instead of listing every style under the sun, the menu is a
              curated edit — knotless and box braids, boho, Fulani, cornrows,
              twists, locs, lemonade, kids and men&apos;s styles. Each one has a
              clear price, a realistic appointment estimate and a place to book
              it.
            </p>
            <p>
              That restraint is deliberate. It keeps the work consistent, the
              calendar manageable and the experience calm. You are not a slot in
              a production line; you are the only appointment in the chair.
            </p>
            <p>
              The studio is for anyone who wants their hair cared for — first
              braids, a reset after a long protective-style run, or a style for
              a specific occasion. Bring your reference, your questions and your
              own idea of what feels like you.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-border/70 bg-canvas-deep/40 section-space-sm">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.05}>
                <article className="flex h-full flex-col border-t border-ink/20 pt-6">
                  <principle.icon className="size-6 text-brand" aria-hidden />
                  <h3 className="mt-5 font-display text-[1.45rem] leading-tight tracking-[-0.02em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {principle.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialisms */}
      <section className="section-space-sm">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              What we braid
            </p>
            <h2 className="display-section mt-4 text-ink">
              From a clean stitch to a full boho fall.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
              Whether you want something sharp and low-maintenance or soft and
              romantic, there is a style on the menu for it. Every service page
              lists the estimated time so you can plan your day.
            </p>
            <Link
              href="/services"
              className="mt-7 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-canvas transition-colors hover:bg-brand"
            >
              Explore the full menu
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-5 sm:grid-cols-3">
            {categories.map((category) => (
              <li
                key={category}
                className="flex items-start gap-2 text-[0.8rem] leading-snug text-ink"
              >
                <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                {category}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What to expect */}
      <section className="border-t border-border/70 bg-ink text-canvas section-space">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-3 text-brand">
                <span className="h-px w-8 bg-current opacity-60" aria-hidden />
                What to expect
              </p>
              <h2 className="display-section mt-4 max-w-sm text-canvas">
                Come as you are. Leave feeling put together.
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-canvas/55">
                A simple, unhurried appointment from start to finish.
              </p>
            </div>
            <ol className="divide-y divide-canvas/15 border-y border-canvas/15">
              {expectations.map((item) => (
                <li key={item.step} className="grid gap-4 py-6 sm:grid-cols-[3rem_1fr] sm:gap-8">
                  <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-brand">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-canvas">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-canvas/55">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <BookingCta
        image="/images/styles/fulani-boho-mid.jpg"
        title="Ready when you are."
        body="Pick a style and a time that works for you. If you are unsure which service fits, call the salon and we will point you in the right direction."
      />
    </>
  );
}

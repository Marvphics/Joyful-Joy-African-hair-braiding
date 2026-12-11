import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDay } from "date-fns";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Reveal } from "@/components/motion/reveal";
import { BookingCta } from "@/components/site/booking-cta";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { ServiceCard } from "@/components/site/service-card";
import { SectionHeading } from "@/components/site/section-heading";
import { StyleMarquee } from "@/components/site/style-marquee";
import { TestimonialCarousel } from "@/components/site/testimonial-carousel";
import { servicePromise } from "@/data/salon";
import {
  getBusinessHours,
  getGalleryImages,
  getServices,
  getSettings,
  getTestimonials,
} from "@/lib/data/repository";
import {
  formatHoursRange,
  formatTimeInZone,
  formatPhone,
  telHref,
  utcToZonedDate,
} from "@/lib/format";
import { salonJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: "Joyful Joy African Hair Braiding | Braids in East Orange, NJ",
  },
  description:
    "Knotless braids, boho braids, Fulani, cornrows and protective styles in East Orange, New Jersey. Browse the menu, see real salon work and book online.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [services, gallery, testimonials, hours, settings] = await Promise.all([
    getServices(),
    getGalleryImages(),
    getTestimonials(),
    getBusinessHours(),
    getSettings(),
  ]);

  const featured = services.filter((service) => service.featured).slice(0, 4);
  const today = getDay(utcToZonedDate(new Date(), settings.timezone));
  const todayHours = hours.find((hour) => hour.dayOfWeek === today);
  const nowTime = formatTimeInZone(new Date(), settings.timezone, "HH:mm");
  const openNow =
    todayHours &&
    !todayHours.isClosed &&
    nowTime >= todayHours.openingTime &&
    nowTime < todayHours.closingTime;
  const closingLabel = todayHours
    ? formatHoursRange(todayHours.openingTime, todayHours.closingTime).split(
        "–",
      )[1]
    : "";
  const preview = gallery.slice(0, 6);
  const instagram = gallery.slice(6, 10);
  const jsonLd = salonJsonLd(settings, hours, services);
  const website = websiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/70">
        <div className="pointer-events-none absolute -right-16 top-8 hidden select-none font-display text-[22rem] leading-none text-sand/50 xl:block">
          J
        </div>
        <div className="container-page relative grid gap-10 pb-14 pt-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-16">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow flex flex-wrap items-center gap-3 text-brand">
                <span className="h-px w-8 bg-current opacity-60" aria-hidden />
                East Orange, New Jersey
                <span className="text-ink-soft/50">/</span>
                <span className="text-ink-soft">Protective styles</span>
              </p>
            </Reveal>
            <Reveal delay={0.04}>
              <h1 className="display-hero mt-6 text-ink">
                Braids that
                <br />
                feel like <em className="font-light italic text-brand">you.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lede mt-6 max-w-lg">
                Knotless, boho, Fulani, cornrows and more — practised hands,
                clean parts and a finish that holds up to real life. Booked
                online, without the back-and-forth.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/book"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-6 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-brand"
                >
                  Book an appointment
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex h-12 items-center justify-center gap-2 border border-ink/20 px-6 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-canvas"
                >
                  Explore the menu
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5 text-[0.72rem] text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <span
                    className={`size-1.5 rounded-full ${openNow ? "bg-[#3f7a4c]" : "bg-brand"}`}
                    aria-hidden
                  />
                  {openNow
                    ? `Open now · until ${closingLabel}`
                    : todayHours?.isClosed
                      ? "Closed today · book ahead"
                      : "Booked by appointment"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-3.5 text-brand" aria-hidden />
                  {settings.city}, {settings.state}
                </span>
                <a
                  href={telHref(settings.phone)}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand"
                >
                  <Phone className="size-3.5 text-brand" aria-hidden />
                  {formatPhone(settings.phone)}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal delay={0.08} y={18}>
              <div className="relative ml-auto aspect-[4/5] w-full max-w-[32rem] overflow-hidden bg-sand lg:max-w-none">
                <Image
                  src="/images/styles/island-twist-small.jpg"
                  alt="Island twists styled to mid-back"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover object-[50%_28%]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent p-4 pt-16 text-canvas sm:p-5">
                  <div>
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-canvas/70">
                      Signature style
                    </p>
                    <p className="mt-1 font-display text-lg leading-tight tracking-[-0.02em]">
                      Island twists, mid-back
                    </p>
                  </div>
                  <span className="shrink-0 bg-canvas px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink">
                    From $250
                  </span>
                </div>
              </div>
            </Reveal>
            <div className="absolute -bottom-5 left-0 hidden w-52 border border-border bg-canvas p-4 shadow-[var(--shadow-soft)] sm:block lg:-left-6">
              <p className="flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-brand">
                <Sparkles className="size-3" aria-hidden />
                One chair at a time
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Undivided attention, from the first part to the final finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StyleMarquee />

      {/* About preview */}
      <section className="section-space">
        <div className="container-page grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/styles/cornrow-design-mid.jpg"
                  alt="Custom cornrow design with a mid-back fall"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 hidden w-40 border border-border bg-canvas px-4 py-3 sm:block">
                <p className="font-display text-2xl leading-none tracking-[-0.04em] text-ink">
                  East Orange
                </p>
                <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  New Jersey
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              The salon
            </p>
            <h2 className="display-section mt-4 max-w-xl text-ink">
              A braiding salon, not a braid factory.
            </h2>
            <div className="mt-6 space-y-4 text-[0.98rem] leading-relaxed text-ink-soft">
              <p>
                Joyful Joy is a dedicated African hair braiding studio in East
                Orange. The menu is intentionally curated: the styles we know
                best, at prices you can see before you sit down.
              </p>
              <p>
                Every appointment begins with a conversation about your hair,
                your routine and the look you want to carry out of the door.
                Length, size and colour are yours to decide — the technique and
                the care are ours.
              </p>
            </div>
            <ul className="mt-7 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
              {[
                "Curated service menu with clear prices",
                "Written appointment-length estimates",
                "Protective styles for adults and children",
                "Booked online, confirmed by email",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="link-underline mt-7 inline-flex w-fit items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink hover:text-brand"
            >
              More about the salon
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section className="border-y border-border/70 bg-canvas-deep/40 section-space-sm">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured styles"
            title="Start with a shape you love."
            body="A short edit from the full menu — every price and estimated appointment time is listed before you book."
            action={
              <Link
                href="/services"
                className="group inline-flex h-11 items-center gap-2 border border-ink/20 px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:border-ink hover:bg-canvas"
              >
                All {services.length} services
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-ink text-canvas section-space">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow flex items-center gap-3 text-brand">
                <span className="h-px w-8 bg-current opacity-60" aria-hidden />
                Why Joyful Joy
              </p>
              <h2 className="display-section mt-4 max-w-md text-canvas">
                Care you can feel. A finish you can keep.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-canvas/60">
                Braiding is patient work. These are the things we refuse to
                rush.
              </p>
            </div>
            <div className="grid gap-px bg-canvas/15 sm:grid-cols-2">
              {servicePromise.map((item) => (
                <article key={item.number} className="bg-ink p-6 sm:p-8">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-brand">
                    {item.number}
                  </p>
                  <h3 className="mt-4 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-canvas">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.85rem] leading-relaxed text-canvas/55">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section-space">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recent work"
            title="The braids speak first."
            body="A selection of recent styles from the salon. Open any photograph for a closer look."
            action={
              <Link
                href="/gallery"
                className="group inline-flex h-11 items-center gap-2 border border-ink/20 px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-ink transition-colors hover:border-ink hover:bg-canvas"
              >
                View the gallery
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            }
          />
          <div className="mt-9">
            <GalleryGrid
              images={preview}
              categories={["All", ...Array.from(new Set(preview.map((image) => image.category)))]}
              compact
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-border/70 bg-canvas-deep/40 section-space-sm">
        <div className="container-page">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Instagram */}
      <section className="section-space-sm">
        <div className="container-page grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              On Instagram
            </p>
            <h2 className="display-section mt-4 text-ink">
              Fresh braids, most days.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              New work, colour experiments and the odd behind-the-chair moment.
              Follow along, or send a style you have saved.
            </p>
            <a
              href={settings.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-canvas transition-colors hover:bg-brand"
            >
              <InstagramIcon className="size-4" aria-hidden />
              @joyfuljoyafricanhairbraiding
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {instagram.map((image) => (
              <a
                key={image.id}
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden bg-sand"
                aria-label={`${image.title} on Instagram`}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.title}
                  fill
                  sizes="(max-width: 640px) 50vw, 22vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 text-canvas opacity-0 transition-all duration-200 group-hover:bg-ink/35 group-hover:opacity-100">
                  <InstagramIcon className="size-5" aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <BookingCta />
    </>
  );
}

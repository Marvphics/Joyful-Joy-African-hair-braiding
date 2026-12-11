import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { BookingCta } from "@/components/site/booking-cta";
import { Faq } from "@/components/site/faq";
import { HoursTable } from "@/components/site/hours-table";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { getBusinessHours, getSettings } from "@/lib/data/repository";
import { formatPhone, telHref } from "@/lib/format";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Contact & location",
  description:
    "Find Joyful Joy African Hair Braiding in East Orange, New Jersey. Call or text +1 862 799 0206, view salon hours, and book your appointment online.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, hours] = await Promise.all([
    getSettings(),
    getBusinessHours(),
  ]);

  const mapQuery = encodeURIComponent(
    `${settings.address}, ${settings.city}, ${settings.state}`,
  );

  return (
    <>
      <PageHero
        eyebrow="Visit & contact"
        title={
          <>
            Come and sit
            <br />
            in the <em className="font-light italic text-brand">chair.</em>
          </>
        }
        body="The studio is in East Orange, New Jersey, by appointment only. The quickest way to reach us is a call or text — or book online and we will confirm the details by email."
        meta={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 text-sm">
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={telHref(settings.phone)}
                  className="font-display text-lg tracking-[-0.02em] hover:text-brand"
                >
                  {formatPhone(settings.phone)}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                Location
              </dt>
              <dd className="mt-1 font-display text-lg tracking-[-0.02em]">
                {settings.city}, {settings.state}
              </dd>
            </div>
          </dl>
        }
      />

      <section className="section-space-sm">
        <div className="container-page grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              Get in touch
            </p>
            <h2 className="display-section mt-4 max-w-lg text-ink">
              Questions before you book? Ask us.
            </h2>
            <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft">
              We are happy to talk through length, size, colour or timing. Call
              or text during salon hours, or send a message on Instagram. If you
              are ready to choose a time, online booking is open around the
              clock.
            </p>

            <div className="mt-8 grid min-w-0 gap-px border border-border bg-border sm:grid-cols-2">
              <a
                href={telHref(settings.phone)}
                className="group min-w-0 bg-canvas p-5 transition-colors hover:bg-card sm:p-6"
              >
                <Phone className="size-5 text-brand" aria-hidden />
                <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Call or text
                </p>
                <p className="mt-1 font-display text-xl tracking-[-0.02em] text-ink">
                  {formatPhone(settings.phone)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand">
                  Tap to call
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </a>

              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="group min-w-0 bg-canvas p-5 transition-colors hover:bg-card sm:p-6"
              >
                <InstagramIcon className="size-5 text-brand" aria-hidden />
                <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Instagram
                </p>
                <p className="mt-1 truncate font-display text-[1.02rem] tracking-[-0.02em] text-ink sm:text-xl">
                  @joyfuljoyafricanhairbraiding
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand">
                  Send a DM
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </a>

              <div className="min-w-0 bg-canvas p-5 sm:col-span-2 sm:p-6">
                <MapPin className="size-5 text-brand" aria-hidden />
                <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Studio location
                </p>
                <p className="mt-1 font-display text-xl tracking-[-0.02em] text-ink">
                  {settings.address}
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-ink-soft">
                  The exact studio address is shared when your appointment is
                  confirmed. By appointment only — please do not drop in without
                  a booking.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 border border-border bg-canvas/60 p-4">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <p className="text-xs leading-relaxed text-ink-soft">
                Every appointment must be confirmed at least 24 hours ahead. The
                salon will text or email you a reminder; reply to confirm or
                cancel. Read the full{" "}
                <Link href="/policies" className="underline underline-offset-2 hover:text-brand">
                  salon policies
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:pt-2">
            <div className="border border-border bg-card p-6 sm:p-8">
              <h3 className="font-display text-[1.5rem] tracking-[-0.03em] text-ink">
                Salon hours
              </h3>
              <p className="mt-1 text-xs text-ink-soft">
                All times {settings.timezone.replace("America/", "")} · by
                appointment
              </p>
              <div className="mt-5">
                <HoursTable hours={hours} timezone={settings.timezone} />
              </div>
              <Link
                href="/book"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-ink px-5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-canvas transition-colors hover:bg-brand"
              >
                Book an appointment
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border/70">
        <div className="container-page py-10 sm:py-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand">Find the studio</p>
              <h2 className="mt-2 font-display text-[1.6rem] tracking-[-0.03em] text-ink">
                East Orange, New Jersey
              </h2>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-fit items-center gap-2 border border-ink/20 px-4 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-canvas"
            >
              Open in Maps
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
          <div className="mt-6 aspect-[16/9] w-full overflow-hidden border border-border bg-sand sm:aspect-[21/9]">
            <iframe
              title="Map showing East Orange, New Jersey"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full grayscale-[25%]"
            />
          </div>
        </div>
      </section>

      <section className="section-space-sm">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeading
            eyebrow="Good to know"
            title="Before your first visit."
            body="A deposit secures your appointment, and every booking is confirmed 24 hours ahead. Here is the short version."
          />
          <Faq />
        </div>
      </section>

      <BookingCta
        image="/images/styles/mens-stitch-cornrow.jpg"
        title="One call, or one click."
        body="Book online in a few minutes, or call the salon if you would rather talk it through. Either way, we will take care of the rest."
      />
    </>
  );
}

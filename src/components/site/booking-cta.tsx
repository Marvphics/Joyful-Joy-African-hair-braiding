import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { formatPhone, telHref } from "@/lib/format";
import { getSettings } from "@/lib/data/repository";

export async function BookingCta({
  image = "/images/styles/boho-small-mid.jpg",
  title = "Your chair is waiting.",
  body = "Choose your style, pick a time that suits you and book online — no account, no back-and-forth. If you would rather talk it through, call the salon.",
}: {
  image?: string;
  title?: string;
  body?: string;
}) {
  const settings = await getSettings();

  return (
    <section className="bg-sand/70" aria-labelledby="booking-cta-title">
      <div className="container-page grid items-stretch gap-0 px-0 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:py-20 xl:pr-16">
          <p className="eyebrow text-brand">Appointments</p>
          <h2
            id="booking-cta-title"
            className="display-section mt-4 max-w-xl text-ink"
          >
            {title}
          </h2>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-ink-soft">
            {body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/book"
              className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-6 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-brand"
            >
              Book an appointment
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <a
              href={telHref(settings.phone)}
              className="inline-flex h-12 items-center justify-center gap-2 border border-ink/20 px-6 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-canvas"
            >
              <Phone className="size-4" aria-hidden />
              {formatPhone(settings.phone)}
            </a>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink-soft/80">
            A $30 non-refundable deposit is required to secure every
            appointment and comes off the final cost. The salon will arrange the
            deposit with you after booking; the balance is paid on the day.
          </p>
        </div>
        <div className="relative min-h-[22rem] overflow-hidden bg-sand-deep sm:min-h-[26rem] lg:min-h-[32rem]">
          <Image
            src={image}
            alt="Boho braids styled by Joyful Joy"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
      </div>
    </section>
  );
}

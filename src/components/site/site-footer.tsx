import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { navigation } from "@/data/salon";
import { formatPhone, telHref } from "@/lib/format";
import { getBusinessHours, getSettings } from "@/lib/data/repository";
import { HoursTable } from "./hours-table";

export async function SiteFooter() {
  const [settings, hours] = await Promise.all([getSettings(), getBusinessHours()]);

  return (
    <footer className="bg-ink text-canvas">
      <div className="container-page pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr] lg:gap-10">
          <div>
            <p className="eyebrow text-brand">Joyful Joy</p>
            <p className="mt-4 max-w-sm font-display text-[2rem] leading-[1.08] tracking-[-0.04em] text-canvas sm:text-[2.4rem]">
              Braids with care, from our chair to your everyday.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-canvas/65">
              {settings.address}. By appointment only — book online in a few
              minutes.
            </p>
            <Link
              href="/book"
              className="mt-6 inline-flex h-11 items-center gap-2 bg-brand px-5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-canvas hover:text-ink"
            >
              Book an appointment
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="eyebrow text-canvas/45">Explore</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-canvas/80 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book"
                  className="text-canvas/80 transition-colors hover:text-brand"
                >
                  Book appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/policies"
                  className="text-canvas/80 transition-colors hover:text-brand"
                >
                  Salon policies
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-canvas/45">Visit &amp; contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-canvas/80">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                <span>
                  {settings.address}
                  <br />
                  {settings.city}, {settings.state}
                </span>
              </li>
              <li>
                <a
                  href={telHref(settings.phone)}
                  className="flex items-center gap-2.5 transition-colors hover:text-brand"
                >
                  <Phone className="size-4 text-brand" aria-hidden />
                  {formatPhone(settings.phone)}
                </a>
              </li>
              <li>
                <a
                  href={settings.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-brand"
                >
                  <InstagramIcon className="size-4 text-brand" aria-hidden />
                  @joyfuljoyafricanhairbraiding
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-canvas/45">Salon hours</h2>
            <div className="mt-3">
              <HoursTable hours={hours} timezone={settings.timezone} tone="dark" compact />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-canvas/15 pt-6 text-[0.7rem] uppercase tracking-[0.12em] text-canvas/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.salonName}
          </p>
          <p>East Orange, New Jersey · United States</p>
        </div>
      </div>
    </footer>
  );
}

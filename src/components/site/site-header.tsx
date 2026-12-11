"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation, salonSettings } from "@/data/salon";
import { cn } from "@/lib/utils";
import { formatPhone, telHref } from "@/lib/format";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const phone = formatPhone(salonSettings.phone);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background">
      <div className="hidden border-b border-border/60 md:block">
        <div className="container-page flex h-9 items-center justify-between gap-6">
          <p className="eyebrow text-ink-soft">
            East Orange, New Jersey · By appointment
          </p>
          <div className="flex items-center gap-6 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            <a
              href={telHref(salonSettings.phone)}
              className="flex items-center gap-1.5 transition-colors hover:text-brand"
            >
              <Phone className="size-3" aria-hidden />
              {phone}
            </a>
            <a
              href={salonSettings.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-brand"
            >
              <InstagramIcon className="size-3" aria-hidden />
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${salonSettings.salonName} home`}
        >
          <Image
            src="/images/brand/logo.png"
            alt=""
            width={215}
            height={215}
            sizes="(min-width: 1024px) 48px, 44px"
            priority
            className="size-11 shrink-0 rounded-full object-contain transition-transform duration-200 group-hover:scale-105 lg:size-12"
          />
          <span className="leading-none">
            <span className="block font-display text-[1.4rem] font-medium tracking-[-0.04em] text-ink">
              Joyful Joy
            </span>
            <span className="mt-1 block text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-ink-soft">
              African Hair Braiding
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[0.82rem] font-semibold tracking-[0.01em] transition-colors hover:text-brand",
                    isActive(item.href) ? "text-brand" : "text-ink",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brand transition-transform duration-200",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden h-11 rounded-none bg-ink px-5 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-canvas hover:bg-brand sm:inline-flex"
          >
            <Link href="/book">
              Book appointment
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-none border-border lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(88vw,22rem)] gap-0 border-l-border bg-background p-0"
            >
              <SheetHeader className="border-b border-border px-6 py-6 text-left">
                <SheetTitle className="font-display text-2xl font-medium tracking-[-0.03em]">
                  Joyful Joy
                </SheetTitle>
                <SheetDescription className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink-soft">
                  African Hair Braiding
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="px-6 py-4">
                <ul className="divide-y divide-border/70">
                  {navigation.map((item, index) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className="flex items-baseline justify-between py-4"
                        >
                          <span className="font-display text-[1.65rem] tracking-[-0.03em]">
                            {item.label}
                          </span>
                          <span className="text-[0.62rem] font-semibold tabular-nums text-ink-soft">
                            0{index + 1}
                          </span>
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto space-y-4 border-t border-border px-6 py-6">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="h-12 w-full rounded-none bg-ink text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-canvas hover:bg-brand"
                  >
                    <Link href="/book">
                      Book appointment
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </Button>
                </SheetClose>
                <div className="space-y-2 text-sm text-ink-soft">
                  <a
                    href={telHref(salonSettings.phone)}
                    className="flex items-center gap-2 hover:text-brand"
                  >
                    <Phone className="size-4" aria-hidden />
                    {phone}
                  </a>
                  <a
                    href={salonSettings.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-brand"
                  >
                    <InstagramIcon className="size-4" aria-hidden />
                    @joyfuljoyafricanhairbraiding
                  </a>
                  <p className="pt-1 text-xs leading-relaxed">
                    {salonSettings.address}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

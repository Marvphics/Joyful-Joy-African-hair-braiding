"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Phone } from "lucide-react";
import { formatPhone, telHref } from "@/lib/format";
import { salonSettings } from "@/data/salon";

export function MobileBookBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/book") || pathname.startsWith("/admin")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-canvas/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:hidden">
      <div className="flex items-center gap-2">
        <Link
          href="/book"
          className="flex h-11 flex-1 items-center justify-center gap-2 bg-ink text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-canvas"
        >
          <CalendarDays className="size-4" aria-hidden />
          Book appointment
        </Link>
        <a
          href={telHref(salonSettings.phone)}
          className="flex size-11 items-center justify-center border border-ink/20 text-ink"
          aria-label={`Call ${formatPhone(salonSettings.phone)}`}
        >
          <Phone className="size-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}

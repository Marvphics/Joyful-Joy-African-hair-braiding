import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceRecord } from "@/lib/types";
import { formatDuration, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  priority = false,
  className,
}: {
  service: ServiceRecord;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/book?service=${service.id}`}
      className={cn("group block focus-visible:outline-offset-4", className)}
    >
      <div className="image-wash relative aspect-[4/5]">
        <Image
          src={service.imageUrl}
          alt={service.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 z-10 bg-canvas/95 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink">
          {service.category}
        </span>
        <span className="absolute bottom-3 right-3 z-10 flex size-10 items-center justify-center bg-ink text-canvas transition-colors duration-200 group-hover:bg-brand">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-3 pt-4">
        <div>
          <h3 className="font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-ink">
            {service.name}
          </h3>
          <p className="mt-1 text-xs text-ink-soft">
            {formatDuration(service.durationMinutes)} estimated
          </p>
        </div>
        <p className="shrink-0 font-display text-[1.15rem] tracking-[-0.02em] text-ink">
          {formatPrice(service.priceAmount, service.currencyCode)}
        </p>
      </div>
    </Link>
  );
}

export function ServiceRow({ service }: { service: ServiceRecord }) {
  return (
    <Link
      href={`/book?service=${service.id}`}
      className="group grid grid-cols-[5rem_1fr_auto] items-center gap-4 border-b border-border/70 py-5 transition-colors hover:bg-canvas/60 sm:grid-cols-[7rem_1fr_auto] sm:gap-6 sm:py-6"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={service.imageUrl}
          alt={service.name}
          fill
          sizes="(max-width: 640px) 80px, 112px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink sm:text-[1.35rem]">
          {service.name}
        </h3>
        <p className="mt-1 line-clamp-2 max-w-xl text-[0.82rem] leading-relaxed text-ink-soft">
          {service.description}
        </p>
        <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-ink-soft/80">
          {formatDuration(service.durationMinutes)} estimated
        </p>
      </div>
      <div className="flex h-full flex-col items-end justify-between gap-3 self-stretch py-0.5">
        <span className="font-display text-[1.1rem] tracking-[-0.02em] text-ink sm:text-[1.25rem]">
          {formatPrice(service.priceAmount, service.currencyCode)}
        </span>
        <span className="inline-flex items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand">
          Book
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

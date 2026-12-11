import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/types";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex w-[19rem] shrink-0 flex-col justify-between border border-border bg-canvas/60 p-6 sm:w-[22rem] sm:p-7 lg:w-[24rem]">
      <div>
        <Quote className="size-6 text-brand/50" aria-hidden />
        <blockquote className="mt-4 text-[0.97rem] leading-relaxed text-ink">
          “{testimonial.testimonialText}”
        </blockquote>
      </div>
      <figcaption className="mt-7 flex items-center gap-3 border-t border-border/70 pt-4">
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sand font-display text-sm text-ink"
          aria-hidden
        >
          {testimonial.customerDisplayName.charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold leading-snug text-ink">
            {testimonial.customerDisplayName}
          </span>
          {testimonial.serviceName ? (
            <span className="mt-0.5 block text-[0.62rem] uppercase leading-snug tracking-[0.1em] text-ink-soft">
              {testimonial.serviceName}
            </span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}

function TestimonialRow({
  testimonials,
  clone = false,
}: {
  testimonials: Testimonial[];
  clone?: boolean;
}) {
  return (
    <div
      className={
        clone
          ? "testimonial-marquee-clone flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
          : "flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
      }
      aria-hidden={clone || undefined}
    >
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </div>
  );
}

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) {
    return (
      <div className="grid gap-8 border-y border-border py-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <Quote className="size-9 text-brand/50" aria-hidden />
          <p className="mt-5 font-display text-[1.7rem] leading-[1.25] tracking-[-0.03em] text-ink sm:text-[2.15rem]">
            “The best words come from our clients — and we would rather wait for
            the real ones.”
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
            We are collecting reviews from recent guests, with their permission
            and in their own words. Until they are ready, the latest work is on
            Instagram.
          </p>
        </div>
        <div className="border border-border bg-canvas/70 p-6 sm:p-8">
          <p className="eyebrow text-brand">A note on reviews</p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
            Every testimonial on this site will be published only after the
            client agrees to it. No invented names, no made-up ratings, no
            borrowed praise.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-current opacity-60" aria-hidden />
            Client words
          </p>
          <h2 className="display-section mt-3 max-w-2xl text-ink">
            The best words come from our clients.
          </h2>
        </div>
        <p className="max-w-xs text-[0.82rem] leading-relaxed text-ink-soft sm:pb-2 sm:text-right">
          Notes from recent visits, drifting slowly. Hover to pause and read.
        </p>
      </div>

      <div
        className="testimonial-marquee-viewport relative mt-8 overflow-hidden"
        role="region"
        aria-label="Client testimonials, moving slowly. Hover or focus to pause."
        tabIndex={0}
      >
        <div className="testimonial-marquee flex w-max">
          <TestimonialRow testimonials={testimonials} />
          <TestimonialRow testimonials={testimonials} clone />
        </div>
      </div>
    </div>
  );
}

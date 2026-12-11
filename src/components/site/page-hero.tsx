import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { StyleMarquee } from "@/components/site/style-marquee";

export function PageHero({
  eyebrow,
  title,
  body,
  meta,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  body: string;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <section className="border-b border-border/70">
        <div className="container-page pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-brand">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden />
              {eyebrow}
            </p>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-14">
              <h1 className="display-page max-w-3xl text-ink">{title}</h1>
              <div className="max-w-md lg:pb-2">
                <p className="lede">{body}</p>
                {meta ? <div className="mt-6">{meta}</div> : null}
              </div>
            </div>
          </Reveal>
          {children}
        </div>
      </section>
      <StyleMarquee />
    </>
  );
}

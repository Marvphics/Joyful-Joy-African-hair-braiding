import Image from "next/image";

const REPEATS = 3;

/**
 * The salon's style ticker, rendered from the supplied wordmark strip.
 *
 * The image is repeated inside two identical groups and the track is animated
 * by exactly -50%, so the loop is seamless at any viewport width. Decorative
 * copies are hidden from assistive tech and the words are provided once as
 * screen-reader text.
 */
export function StyleMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-border/70 bg-sand/45"
      role="region"
      aria-label="Styles available at Joyful Joy"
    >
      <p className="sr-only">
        Knotless, boho, Fulani, cornrows, twists and locs, lemonade, kids and
        men&apos;s styles.
      </p>
      <div className="brand-marquee flex w-max py-0.5" aria-hidden="true">
        {Array.from({ length: 2 }).map((_, group) => (
          <div key={group} className="flex shrink-0 items-center">
            {Array.from({ length: REPEATS }).map((_, index) => (
              <Image
                key={index}
                src="/images/brand/style-ticker.png"
                alt=""
                width={830}
                height={20}
                sizes="1162px"
                className="h-5 w-auto max-w-none shrink-0 sm:h-6"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

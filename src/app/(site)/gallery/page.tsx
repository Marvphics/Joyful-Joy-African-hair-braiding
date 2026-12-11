import type { Metadata } from "next";
import { BookingCta } from "@/components/site/booking-cta";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { PageHero } from "@/components/site/page-hero";
import { getGalleryImages } from "@/lib/data/repository";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse recent braiding work from Joyful Joy African Hair Braiding in East Orange, New Jersey — knotless, boho, Fulani, cornrows, twists, locs, kids and men's styles.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const images = await getGalleryImages();
  const categories = [
    "All",
    ...Array.from(new Set(images.map((image) => image.category))),
  ];

  return (
    <>
      <PageHero
        eyebrow="The work"
        title={
          <>
            Look closely.
            <br />
            The braids do the <em className="font-light italic text-brand">talking.</em>
          </>
        }
        body="A selection of recent styles from the studio. Filter by category, open any photograph for a closer look, then book the shape you love."
        meta={
          <p className="border-t border-border pt-5 text-sm leading-relaxed text-ink-soft">
            {images.length} photographs from the salon&apos;s own booking
            gallery. Every style shown can be booked from the service menu.
          </p>
        }
      />

      <div className="container-page section-space-sm">
        <GalleryGrid images={images} categories={categories} />
        <p className="mt-10 max-w-2xl border-t border-border pt-5 text-xs leading-relaxed text-ink-soft">
          Photographs are of salon work from the Joyful Joy booking gallery.
          Individual results vary with hair density, length and the starting
          point of the hair. If you are bringing a reference, we will tell you
          honestly how closely it can be matched.
        </p>
      </div>

      <BookingCta
        image="/images/styles/gypsy-smedium-mid.jpg"
        title="See something you want to wear?"
        body="Every style in the gallery maps to a service on the menu. Find the closest match, choose your date and we will take it from there."
      />
    </>
  );
}

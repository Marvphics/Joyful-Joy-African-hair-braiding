"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GalleryGrid({
  images,
  categories,
  compact = false,
}: {
  images: GalleryImage[];
  categories: string[];
  compact?: boolean;
}) {
  const [active, setActive] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? images
        : images.filter((image) => image.category === active),
    [active, images],
  );

  const current = openIndex !== null ? filtered[openIndex] : null;

  const step = (direction: number) => {
    if (openIndex === null) return;
    setOpenIndex(
      (openIndex + direction + filtered.length) % filtered.length,
    );
  };

  return (
    <div>
      {!compact ? (
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActive(category);
                setOpenIndex(null);
              }}
              aria-pressed={active === category}
              className={cn(
                "h-10 shrink-0 border px-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors",
                active === category
                  ? "border-ink bg-ink text-canvas"
                  : "border-border bg-transparent text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          "mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3",
          !compact && "lg:columns-3",
        )}
      >
        {filtered.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="group mb-3 block w-full break-inside-avoid text-left focus-visible:outline-offset-4 sm:mb-4"
            aria-label={`View ${image.title}`}
          >
            <div className="relative overflow-hidden bg-sand">
              <Image
                src={image.imageUrl}
                alt={image.title}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 420px"
                className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
              <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 bg-gradient-to-t from-ink/70 to-transparent px-3 pb-2.5 pt-10 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="text-[0.7rem] font-semibold leading-tight text-canvas">
                  {image.title}
                </span>
                <span className="text-[0.58rem] uppercase tracking-[0.12em] text-canvas/70">
                  {image.category}
                </span>
              </span>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={openIndex !== null}
        onOpenChange={(open) => !open && setOpenIndex(null)}
      >
        <DialogContent
          showCloseButton={false}
          className="max-w-[min(96vw,64rem)] gap-0 rounded-none border-canvas/20 bg-ink p-0 text-canvas shadow-2xl"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              step(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              step(-1);
            }
          }}
        >
          <DialogTitle className="sr-only">
            {current?.title ?? "Gallery image"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Use the arrow keys or the buttons to move between photographs.
          </DialogDescription>

          {current ? (
            <div className="relative">
              <div className="relative flex h-[64vh] items-center justify-center bg-ink sm:h-[76vh]">
                <Image
                  src={current.imageUrl}
                  alt={current.title}
                  fill
                  sizes="96vw"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-canvas/15 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-lg tracking-[-0.02em]">
                    {current.title}
                  </p>
                  <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.16em] text-canvas/50">
                    {current.category} · {openIndex! + 1} / {filtered.length}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="flex size-10 items-center justify-center border border-canvas/25 text-canvas transition-colors hover:bg-canvas hover:text-ink"
                    aria-label="Previous photograph"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="flex size-10 items-center justify-center border border-canvas/25 text-canvas transition-colors hover:bg-canvas hover:text-ink"
                    aria-label="Next photograph"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
              <DialogClose
                className="absolute right-3 top-3 flex size-10 items-center justify-center bg-ink/70 text-canvas transition-colors hover:bg-brand"
                aria-label="Close photograph"
              >
                <X className="size-5" />
              </DialogClose>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

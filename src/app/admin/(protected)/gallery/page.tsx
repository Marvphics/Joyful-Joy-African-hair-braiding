import Image from "next/image";
import { DeleteButton, SubmitButton } from "@/components/admin/delete-button";
import {
  AdminPageHeader,
  fieldClass,
  labelClass,
  primaryButtonClass,
} from "@/components/admin/admin-ui";
import { deleteGalleryAction } from "@/app/admin/actions";
import { saveGalleryFormAction } from "@/app/admin/form-actions";
import { getGalleryImages } from "@/lib/data/repository";
import type { GalleryImage } from "@/lib/types";

export const dynamic = "force-dynamic";

const categories = [
  "Knotless",
  "Box Braids",
  "Boho",
  "Fulani",
  "Cornrows",
  "Twists",
  "Locs",
  "Lemonade",
  "Kids",
  "Men's",
];

function GalleryForm({ image }: { image?: GalleryImage }) {
  return (
    <form action={saveGalleryFormAction} className="grid gap-3">
      {image ? <input type="hidden" name="id" value={image.id} /> : null}
      <div>
        <label className={labelClass} htmlFor={`title-${image?.id ?? "new"}`}>
          Title
        </label>
        <input
          id={`title-${image?.id ?? "new"}`}
          name="title"
          required
          defaultValue={image?.title}
          className={fieldClass}
          placeholder="Small knotless, mid-back"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor={`gcategory-${image?.id ?? "new"}`}>
            Category
          </label>
          <select
            id={`gcategory-${image?.id ?? "new"}`}
            name="category"
            defaultValue={image?.category ?? "Knotless"}
            className={fieldClass}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor={`gorder-${image?.id ?? "new"}`}>
            Order
          </label>
          <input
            id={`gorder-${image?.id ?? "new"}`}
            name="displayOrder"
            type="number"
            min="0"
            defaultValue={image?.displayOrder ?? 0}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor={`gimage-${image?.id ?? "new"}`}>
          Image path or URL
        </label>
        <input
          id={`gimage-${image?.id ?? "new"}`}
          name="imageUrl"
          required
          defaultValue={image?.imageUrl}
          className={fieldClass}
          placeholder="/images/styles/photo.jpg"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor={`gwidth-${image?.id ?? "new"}`}>
            Width (px)
          </label>
          <input
            id={`gwidth-${image?.id ?? "new"}`}
            name="width"
            type="number"
            min="1"
            defaultValue={image?.width ?? 800}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`gheight-${image?.id ?? "new"}`}>
            Height (px)
          </label>
          <input
            id={`gheight-${image?.id ?? "new"}`}
            name="height"
            type="number"
            min="1"
            defaultValue={image?.height ?? 1000}
            className={fieldClass}
          />
        </div>
      </div>
      <p className="text-[0.66rem] leading-relaxed text-ink-soft">
        Upload the optimised file to <code>public/images/styles</code> (or the
        Supabase storage bucket in production), then paste its public path here.
      </p>
      <div>
        <SubmitButton className={primaryButtonClass} pendingLabel="Saving image…">
          {image ? "Save image" : "Add to gallery"}
        </SubmitButton>
      </div>
    </form>
  );
}

export default async function AdminGalleryPage() {
  const images = await getGalleryImages();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Portfolio"
        title="Gallery"
        description="The photographs shown on the home page and gallery. Keep only real salon work, with duplicate angles removed."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem] xl:items-start">
        <div className="grid gap-3 sm:grid-cols-2">
          {images.map((image) => (
            <details key={image.id} className="group border border-border bg-card">
              <summary className="cursor-pointer list-none">
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={image.imageUrl}
                    alt={image.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {image.title}
                    </p>
                    <p className="text-[0.62rem] uppercase tracking-[0.08em] text-ink-soft">
                      {image.category} · {image.displayOrder}
                    </p>
                  </div>
                  <span className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-brand">
                    Edit
                  </span>
                </div>
              </summary>
              <div className="border-t border-border p-4">
                <GalleryForm image={image} />
                <div className="mt-4 flex justify-end border-t border-border pt-3">
                  <DeleteButton
                    action={deleteGalleryAction}
                    id={image.id}
                    label="Delete photo"
                    confirmText={`Remove "${image.title}" from the public gallery?`}
                  />
                </div>
              </div>
            </details>
          ))}
        </div>

        <aside className="border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Add a photograph
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              Add only images you have permission to publish.
            </p>
          </div>
          <div className="p-5">
            <GalleryForm />
          </div>
        </aside>
      </div>
    </div>
  );
}

import { DeleteButton, SubmitButton } from "@/components/admin/delete-button";
import {
  AdminPageHeader,
  fieldClass,
  labelClass,
  primaryButtonClass,
  textareaClass,
} from "@/components/admin/admin-ui";
import { deleteServiceAction } from "@/app/admin/actions";
import { saveServiceFormAction } from "@/app/admin/form-actions";
import { serviceCategories } from "@/data/services";
import { getServices } from "@/lib/data/repository";
import { formatDuration, formatPrice } from "@/lib/format";
import type { ServiceRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

function ServiceForm({ service }: { service?: ServiceRecord }) {
  return (
    <form action={saveServiceFormAction} className="grid gap-4">
      {service ? <input type="hidden" name="id" value={service.id} /> : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`name-${service?.id ?? "new"}`}>
            Name
          </label>
          <input
            id={`name-${service?.id ?? "new"}`}
            name="name"
            required
            defaultValue={service?.name}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`category-${service?.id ?? "new"}`}>
            Category
          </label>
          <select
            id={`category-${service?.id ?? "new"}`}
            name="category"
            defaultValue={service?.category ?? serviceCategories[0]}
            className={fieldClass}
          >
            {serviceCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor={`image-${service?.id ?? "new"}`}>
            Image path
          </label>
          <input
            id={`image-${service?.id ?? "new"}`}
            name="imageUrl"
            defaultValue={service?.imageUrl ?? "/images/styles/knotless-small-mid.jpg"}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`price-${service?.id ?? "new"}`}>
            Price (USD)
          </label>
          <input
            id={`price-${service?.id ?? "new"}`}
            name="priceAmount"
            type="number"
            min="0"
            step="0.01"
            required
            defaultValue={
              service ? (service.priceAmount / 100).toFixed(2) : "200.00"
            }
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`duration-${service?.id ?? "new"}`}>
            Duration (minutes)
          </label>
          <input
            id={`duration-${service?.id ?? "new"}`}
            name="durationMinutes"
            type="number"
            min="15"
            step="15"
            required
            defaultValue={service?.durationMinutes ?? 180}
            className={fieldClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`description-${service?.id ?? "new"}`}>
            Description
          </label>
          <textarea
            id={`description-${service?.id ?? "new"}`}
            name="description"
            rows={3}
            defaultValue={service?.description}
            className={textareaClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`notes-${service?.id ?? "new"}`}>
            Booking notes (optional)
          </label>
          <textarea
            id={`notes-${service?.id ?? "new"}`}
            name="bookingNotes"
            rows={2}
            defaultValue={service?.bookingNotes}
            className={textareaClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor={`order-${service?.id ?? "new"}`}>
            Display order
          </label>
          <input
            id={`order-${service?.id ?? "new"}`}
            name="displayOrder"
            type="number"
            min="0"
            defaultValue={service?.displayOrder ?? 0}
            className={fieldClass}
          />
        </div>
        <div className="flex items-end gap-5 pb-2">
          <label className="flex items-center gap-2 text-[0.75rem] text-ink">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={service?.isActive ?? true}
              className="size-4 accent-[#a34b2a]"
            />
            Active
          </label>
          <label className="flex items-center gap-2 text-[0.75rem] text-ink">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={service?.featured ?? false}
              className="size-4 accent-[#a34b2a]"
            />
            Featured
          </label>
        </div>
      </div>
      <div>
        <SubmitButton
          className={primaryButtonClass}
          pendingLabel="Saving service…"
        >
          {service ? "Save changes" : "Add service"}
        </SubmitButton>
      </div>
    </form>
  );
}

export default async function AdminServicesPage() {
  const services = await getServices({ includeInactive: true });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Menu"
        title="Services"
        description="Everything customers can book. Prices are stored in cents; enter dollars here. Deactivating hides a service from the public menu without deleting its history."
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_22rem] xl:items-start">
        <div className="min-w-0 space-y-3">
          {services.map((service) => (
            <details key={service.id} className="group border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 hover:bg-canvas/50">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div
                    className="h-14 w-12 shrink-0 bg-sand bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.imageUrl})` }}
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink">
                      {service.name}
                    </p>
                    <p className="mt-0.5 text-[0.66rem] uppercase tracking-[0.08em] text-ink-soft">
                      {service.category} · {formatPrice(service.priceAmount)} ·{" "}
                      {formatDuration(service.durationMinutes)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {!service.isActive ? (
                    <span className="border border-border px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-ink-soft">
                      Hidden
                    </span>
                  ) : null}
                  {service.featured ? (
                    <span className="border border-brand/40 bg-brand/10 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-brand">
                      Featured
                    </span>
                  ) : null}
                  <span className="text-[0.6rem] text-ink-soft group-open:hidden">
                    Edit
                  </span>
                  <span className="hidden text-[0.6rem] text-ink-soft group-open:inline">
                    Close
                  </span>
                </div>
              </summary>
              <div className="border-t border-border p-4 sm:p-5">
                <ServiceForm service={service} />
                <div className="mt-4 flex justify-end border-t border-border pt-3">
                  <DeleteButton
                    action={deleteServiceAction}
                    id={service.id}
                    label="Delete service"
                    confirmText={`Delete "${service.name}"? Existing appointments keep their snapshot, but the service will disappear from the menu.`}
                  />
                </div>
              </div>
            </details>
          ))}
        </div>

        <aside className="min-w-0 border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Add a service
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              New services get a URL-safe slug from the name. Use an existing
              gallery photo path.
            </p>
          </div>
          <div className="p-5">
            <ServiceForm />
          </div>
        </aside>
      </div>

      <p className="border-t border-border pt-4 text-xs leading-relaxed text-ink-soft">
        {services.length} services · {services.filter((s) => s.isActive).length}{" "}
        active · {services.filter((s) => s.featured).length} featured. Changes
        refresh the public pages immediately.
      </p>
    </div>
  );
}

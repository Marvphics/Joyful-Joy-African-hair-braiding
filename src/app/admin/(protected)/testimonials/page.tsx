import { DeleteButton, SubmitButton } from "@/components/admin/delete-button";
import {
  AdminPageHeader,
  fieldClass,
  labelClass,
  primaryButtonClass,
  textareaClass,
} from "@/components/admin/admin-ui";
import { deleteTestimonialAction } from "@/app/admin/actions";
import { saveTestimonialFormAction } from "@/app/admin/form-actions";
import { getTestimonials } from "@/lib/data/repository";
import { formatDateKey } from "@/lib/format";
import type { Testimonial } from "@/lib/types";
import { Quote } from "lucide-react";

export const dynamic = "force-dynamic";

function TestimonialForm({ testimonial }: { testimonial?: Testimonial }) {
  return (
    <form action={saveTestimonialFormAction} className="grid gap-3">
      {testimonial ? (
        <input type="hidden" name="id" value={testimonial.id} />
      ) : null}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            className={labelClass}
            htmlFor={`tname-${testimonial?.id ?? "new"}`}
          >
            Client name
          </label>
          <input
            id={`tname-${testimonial?.id ?? "new"}`}
            name="customerDisplayName"
            required
            defaultValue={testimonial?.customerDisplayName}
            className={fieldClass}
            placeholder="First name and initial"
          />
        </div>
        <div>
          <label
            className={labelClass}
            htmlFor={`tservice-${testimonial?.id ?? "new"}`}
          >
            Service
          </label>
          <input
            id={`tservice-${testimonial?.id ?? "new"}`}
            name="serviceName"
            defaultValue={testimonial?.serviceName}
            className={fieldClass}
            placeholder="Small knotless"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            className={labelClass}
            htmlFor={`trating-${testimonial?.id ?? "new"}`}
          >
            Rating (optional)
          </label>
          <select
            id={`trating-${testimonial?.id ?? "new"}`}
            name="rating"
            defaultValue={testimonial?.rating ?? ""}
            className={fieldClass}
          >
            <option value="">No rating</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating} / 5
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor={`torder-${testimonial?.id ?? "new"}`}>
            Order
          </label>
          <input
            id={`torder-${testimonial?.id ?? "new"}`}
            name="displayOrder"
            type="number"
            min="0"
            defaultValue={testimonial?.displayOrder ?? 0}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor={`ttext-${testimonial?.id ?? "new"}`}>
          Their words, exactly
        </label>
        <textarea
          id={`ttext-${testimonial?.id ?? "new"}`}
          name="testimonialText"
          required
          rows={4}
          defaultValue={testimonial?.testimonialText}
          className={textareaClass}
          placeholder="Paste the client's review — do not rewrite it."
        />
      </div>
      <div>
        <label className={labelClass} htmlFor={`timage-${testimonial?.id ?? "new"}`}>
          Optional client photo path
        </label>
        <input
          id={`timage-${testimonial?.id ?? "new"}`}
          name="imageUrl"
          defaultValue={testimonial?.imageUrl ?? ""}
          className={fieldClass}
          placeholder="/images/..."
        />
      </div>
      <label className="flex items-start gap-2 border border-border bg-canvas/60 p-3 text-[0.7rem] leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          name="permission"
          required
          className="mt-0.5 size-3.5 accent-[#a34b2a]"
        />
        The client has given permission to publish these words and this name.
      </label>
      <label className="flex items-center gap-2 text-[0.75rem] text-ink">
        <input
          type="checkbox"
          name="isPublished"
          defaultChecked={testimonial?.isPublished ?? false}
          className="size-4 accent-[#a34b2a]"
        />
        Published on the website
      </label>
      <div>
        <SubmitButton className={primaryButtonClass} pendingLabel="Saving…">
          {testimonial ? "Save testimonial" : "Add testimonial"}
        </SubmitButton>
      </div>
    </form>
  );
}

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials({ includeUnpublished: true });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Client words"
        title="Testimonials"
        description="These published quotes feed the slow-moving testimonial strip on the home page. The reviews seeded with this build are illustrative demo copy — replace them with real, permissioned client words before launch."
      />

      <div className="border border-brand/30 bg-brand/5 p-4">
        <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-ink-soft">
          <Quote className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          Demo content: the sample names and quotes below were written for this
          build, not collected from real clients. Replace each one with a quote
          the client has approved. Leave ratings empty unless the client gave
          one — no invented star scores.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_24rem] xl:items-start">
        <div className="space-y-3">
          {testimonials.length === 0 ? (
            <div className="border border-border bg-card p-6">
              <p className="font-display text-xl tracking-[-0.02em] text-ink">
                No testimonials collected yet.
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                When a client agrees, add their review on the right. It will show
                on the home page once published.
              </p>
            </div>
          ) : (
            testimonials.map((testimonial) => (
              <details
                key={testimonial.id}
                className="border border-border bg-card"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {testimonial.customerDisplayName}
                      </p>
                      <span
                        className={
                          testimonial.isPublished
                            ? "border border-[#3f7a4c]/40 bg-[#3f7a4c]/10 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-[#335f3d]"
                            : "border border-border px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-ink-soft"
                        }
                      >
                        {testimonial.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 max-w-xl text-[0.8rem] leading-relaxed text-ink-soft">
                      “{testimonial.testimonialText}”
                    </p>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-[0.08em] text-ink-soft/70">
                      {testimonial.serviceName || "Service not set"} ·{" "}
                      {testimonial.rating ? `${testimonial.rating}/5` : "No rating"}
                    </p>
                  </div>
                  <span className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-brand">
                    Edit
                  </span>
                </summary>
                <div className="border-t border-border p-4">
                  <TestimonialForm testimonial={testimonial} />
                  <div className="mt-4 flex justify-end border-t border-border pt-3">
                    <DeleteButton
                      action={deleteTestimonialAction}
                      id={testimonial.id}
                      label="Delete testimonial"
                      confirmText={`Permanently delete the testimonial from ${testimonial.customerDisplayName}?`}
                    />
                  </div>
                </div>
              </details>
            ))
          )}
        </div>

        <aside className="border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Add a testimonial
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              Collected {formatDateKey(new Date(), "America/New_York")} · only with
              consent.
            </p>
          </div>
          <div className="p-5">
            <TestimonialForm />
          </div>
        </aside>
      </div>
    </div>
  );
}

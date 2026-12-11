import { SubmitButton } from "@/components/admin/delete-button";
import {
  AdminPageHeader,
  fieldClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  textareaClass,
} from "@/components/admin/admin-ui";
import { saveSettingsFormAction } from "@/app/admin/form-actions";
import { getSettings } from "@/lib/data/repository";
import { AlertTriangle, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrow="Website"
        title="Website settings"
        description="Salon identity, contact details and social links. These feed the public site, footer, contact page and structured data."
      />

      <div className="border border-brand/30 bg-brand/5 p-4">
        <p className="flex items-start gap-2 text-[0.76rem] leading-relaxed text-ink-soft">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          Verify the street address, public email and opening hours against the
          salon&apos;s real details before launch. The booking catalogue came from
          the salon&apos;s Acuity page, but some contact fields are still
          placeholders.
        </p>
      </div>

      <form action={saveSettingsFormAction} className="space-y-6">
        <section className="border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Salon identity
            </h2>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="salonName">
                Salon name
              </label>
              <input
                id="salonName"
                name="salonName"
                defaultValue={settings.salonName}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="shortName">
                Short name
              </label>
              <input
                id="shortName"
                name="shortName"
                defaultValue={settings.shortName}
                className={fieldClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                defaultValue={settings.description}
                className={textareaClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="logoUrl">
                Logo / icon path
              </label>
              <input
                id="logoUrl"
                name="logoUrl"
                defaultValue={settings.logoUrl}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="timezone">
                Timezone
              </label>
              <input
                id="timezone"
                name="timezone"
                defaultValue={settings.timezone}
                className={fieldClass}
              />
            </div>
          </div>
        </section>

        <section className="border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Contact & location
            </h2>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                defaultValue={settings.phone}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Public email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                defaultValue={settings.email}
                className={fieldClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="address">
                Street address
              </label>
              <input
                id="address"
                name="address"
                defaultValue={settings.address}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="city">
                City
              </label>
              <input
                id="city"
                name="city"
                defaultValue={settings.city}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="state">
                State
              </label>
              <input
                id="state"
                name="state"
                defaultValue={settings.state}
                className={fieldClass}
              />
            </div>
          </div>
        </section>

        <section className="border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
              Social links
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              Leave a field empty to hide that network. Instagram is used
              throughout the public site.
            </p>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="instagram">
                Instagram URL
              </label>
              <input
                id="instagram"
                name="instagram"
                defaultValue={settings.socialLinks.instagram ?? ""}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="facebook">
                Facebook URL
              </label>
              <input
                id="facebook"
                name="facebook"
                defaultValue={settings.socialLinks.facebook ?? ""}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tiktok">
                TikTok URL
              </label>
              <input
                id="tiktok"
                name="tiktok"
                defaultValue={settings.socialLinks.tiktok ?? ""}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="whatsapp">
                WhatsApp URL
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                defaultValue={settings.socialLinks.whatsapp ?? ""}
                className={fieldClass}
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className={secondaryButtonClass}
          >
            View public site
            <ExternalLink className="size-3.5" aria-hidden />
          </a>
          <SubmitButton className={primaryButtonClass} pendingLabel="Saving settings…">
            Save website settings
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}

import { businessHours as fallbackHours, salonSettings } from "@/data/salon";
import { isDemoMode } from "@/lib/env";
import {
  createSupabasePublicClient,
  createSupabaseAdminClient,
} from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AppointmentRecord,
  AppointmentStatus,
  BlockedTime,
  BusinessHour,
  GalleryImage,
  SalonSettings,
  ServiceRecord,
  Testimonial,
} from "@/lib/types";
import {
  type AppointmentRow,
  type BusinessHourRow,
  type GalleryRow,
  type ServiceRow,
  type SettingsRow,
  type TestimonialRow,
  mapAppointmentRow,
  mapBusinessHourRow,
  mapGalleryRow,
  mapServiceRow,
  mapSettingsRow,
  mapTestimonialRow,
  toGalleryRow,
  toServiceRow,
  toSettingsRow,
  toTestimonialRow,
} from "./mappers";
import {
  demoAddAppointment,
  demoAddBlockedTime,
  demoDeleteBlockedTime,
  demoDeleteGalleryImage,
  demoDeleteService,
  demoDeleteTestimonial,
  demoGetAppointment,
  demoGetBlockedTimes,
  demoGetHours,
  demoGetService,
  demoGetSettings,
  demoListAppointments,
  demoListGallery,
  demoListServices,
  demoListTestimonials,
  demoSaveGalleryImage,
  demoSaveHours,
  demoSaveService,
  demoSaveSettings,
  demoSaveTestimonial,
  demoUpdateAppointmentStatus,
} from "./demo-store";

const SETTINGS_ID = "00000000-0000-0000-0000-000000000001";

function report(label: string, error: unknown) {
  // Keep server logs useful without leaking customer details to the client.
  const err = error as { code?: string; message?: string; details?: string } | null;
  const code = typeof err?.code === "string" ? err.code : "";
  const message = typeof err?.message === "string" ? err.message : "";

  if (code === "PGRST205") {
    console.warn(
      `[data:${label}] Supabase table not found (${message}). Run supabase/migrations/20260101000000_init.sql in your Supabase SQL editor, then supabase/seed.sql.`,
    );
    return;
  }

  if (code || message) {
    console.warn(`[data:${label}] ${code ? `${code}: ` : ""}${message}`.trim());
    return;
  }

  console.warn(`[data:${label}] unexpected data error`);
}

/* ---------------------------------- reads --------------------------------- */

/**
 * Public pages must render even when Supabase is paused, rate limited or the
 * network drops. The client throws on transport failures (it only returns an
 * `error` for API-level failures), so every read funnels through here and
 * degrades to curated fallback content with a single warning in the logs.
 */
async function readRows<Row>(
  label: string,
  query: PromiseLike<{ data: unknown; error: unknown }>,
  options: { emptyIsFallback?: boolean } = {},
): Promise<Row[] | null> {
  try {
    const { data, error } = await query;
    if (error || data == null) {
      report(label, error);
      return null;
    }
    const rows = data as Row[];
    if (options.emptyIsFallback && rows.length === 0) return null;
    return rows;
  } catch (error) {
    report(label, error);
    return null;
  }
}

async function readOne<Row>(
  label: string,
  query: PromiseLike<{ data: unknown; error: unknown }>,
): Promise<Row | null> {
  try {
    const { data, error } = await query;
    if (error || data == null) {
      report(label, error);
      return null;
    }
    return data as Row;
  } catch (error) {
    report(label, error);
    return null;
  }
}

export async function getServices(
  options: { includeInactive?: boolean } = {},
): Promise<ServiceRecord[]> {
  const { includeInactive = false } = options;
  if (isDemoMode) return demoListServices(includeInactive);

  const client = includeInactive
    ? await createSupabaseServerClient()
    : createSupabasePublicClient();
  if (!client) return demoListServices(includeInactive);

  let query = client
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });
  if (!includeInactive) query = query.eq("is_active", true);

  const rows = await readRows<ServiceRow>("getServices", query);
  if (!rows) return includeInactive ? [] : demoListServices(false);
  return rows.map(mapServiceRow);
}

export async function getService(id: string): Promise<ServiceRecord | null> {
  if (isDemoMode) return demoGetService(id);

  const client = createSupabasePublicClient();
  if (!client) return demoGetService(id);

  const row = await readOne<ServiceRow>(
    "getService",
    client.from("services").select("*").eq("id", id).maybeSingle(),
  );
  return row ? mapServiceRow(row) : null;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  if (isDemoMode) return demoListGallery();

  const client = createSupabasePublicClient();
  if (!client) return demoListGallery();

  const rows = await readRows<GalleryRow>(
    "getGalleryImages",
    client
      .from("gallery_images")
      .select("*")
      .order("display_order", { ascending: true }),
  );
  if (!rows) return demoListGallery();
  return rows.map(mapGalleryRow);
}

export async function getTestimonials(
  options: { includeUnpublished?: boolean } = {},
): Promise<Testimonial[]> {
  const { includeUnpublished = false } = options;
  if (isDemoMode) return demoListTestimonials(includeUnpublished);

  const client = includeUnpublished
    ? await createSupabaseServerClient()
    : createSupabasePublicClient();
  if (!client) return demoListTestimonials(includeUnpublished);

  let query = client
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true });
  if (!includeUnpublished) query = query.eq("is_published", true);

  const rows = await readRows<TestimonialRow>("getTestimonials", query);
  if (!rows) return [];
  return rows.map(mapTestimonialRow);
}

export async function getBusinessHours(): Promise<BusinessHour[]> {
  if (isDemoMode) return demoGetHours();

  const client = createSupabasePublicClient();
  if (!client) return demoGetHours();

  const rows = await readRows<BusinessHourRow>(
    "getBusinessHours",
    client
      .from("business_hours")
      .select("day_of_week, opening_time, closing_time, is_closed")
      .order("day_of_week", { ascending: true }),
    { emptyIsFallback: true },
  );
  if (!rows) return fallbackHours.map((hour) => ({ ...hour }));
  return rows.map(mapBusinessHourRow);
}

export async function getSettings(): Promise<SalonSettings> {
  if (isDemoMode) return demoGetSettings();

  const client = createSupabasePublicClient();
  if (!client) return demoGetSettings();

  const row = await readOne<SettingsRow>(
    "getSettings",
    client.from("website_settings").select("*").limit(1).maybeSingle(),
  );
  return row ? mapSettingsRow(row, salonSettings) : { ...salonSettings };
}

export async function getBlockedTimes(): Promise<BlockedTime[]> {
  if (isDemoMode) return demoGetBlockedTimes();

  const client = await createSupabaseServerClient();
  if (!client) return demoGetBlockedTimes();

  const rows = await readRows<{
    id: string;
    start_at: string;
    end_at: string;
    reason: string | null;
  }>(
    "getBlockedTimes",
    client
      .from("blocked_times")
      .select("*")
      .order("start_at", { ascending: true }),
  );
  if (!rows) return [];

  return rows.map((row) => ({
    id: row.id,
    startAt: row.start_at,
    endAt: row.end_at,
    reason: row.reason ?? "",
  }));
}

export async function getAppointments(): Promise<AppointmentRecord[]> {
  if (isDemoMode) return demoListAppointments();

  const client = await createSupabaseServerClient();
  if (!client) return demoListAppointments();

  const rows = await readRows<AppointmentRow>(
    "getAppointments",
    client.from("appointments").select("*").order("start_at", { ascending: true }),
  );
  if (!rows) return [];
  return rows.map(mapAppointmentRow);
}

export async function getAppointment(
  id: string,
): Promise<AppointmentRecord | null> {
  if (isDemoMode) return demoGetAppointment(id);

  const client = await createSupabaseServerClient();
  if (!client) return demoGetAppointment(id);

  const row = await readOne<AppointmentRow>(
    "getAppointment",
    client.from("appointments").select("*").eq("id", id).maybeSingle(),
  );
  return row ? mapAppointmentRow(row) : null;
}

/* --------------------------------- writes --------------------------------- */

export async function createAppointmentRecord(
  appointment: AppointmentRecord,
): Promise<AppointmentRecord> {
  if (isDemoMode) return demoAddAppointment(appointment);

  // Prefer the service-role client for writes: booking belongs in one trusted
  // server action, and the public client must never be able to read bookings.
  const client =
    createSupabaseAdminClient() ?? createSupabasePublicClient();
  if (!client) throw new Error("Booking storage is not configured.");

  const { error } = await client.from("appointments").insert({
    id: appointment.id,
    service_id: appointment.serviceId,
    customer_name: appointment.customerName,
    customer_email: appointment.customerEmail,
    customer_phone: appointment.customerPhone,
    customer_notes: appointment.customerNotes,
    service_name_snapshot: appointment.serviceNameSnapshot,
    price_snapshot: appointment.priceSnapshot,
    currency_snapshot: appointment.currencySnapshot,
    start_at: appointment.startAt,
    end_at: appointment.endAt,
    status: appointment.status,
  });

  if (error) throw error;
  return appointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<void> {
  if (isDemoMode) {
    demoUpdateAppointmentStatus(id, status);
    return;
  }

  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");

  const { error } = await client
    .from("appointments")
    .update({ status })
    .eq("id", id);
  if (error) throw error;
}

export async function saveService(service: ServiceRecord): Promise<void> {
  if (isDemoMode) {
    demoSaveService(service);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client
    .from("services")
    .upsert(toServiceRow(service), { onConflict: "id" });
  if (error) throw error;
}

export async function deleteService(id: string): Promise<void> {
  if (isDemoMode) {
    demoDeleteService(id);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("services").delete().eq("id", id);
  if (error) throw error;
}

export async function saveGalleryImage(image: GalleryImage): Promise<void> {
  if (isDemoMode) {
    demoSaveGalleryImage(image);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client
    .from("gallery_images")
    .upsert(toGalleryRow(image), { onConflict: "id" });
  if (error) throw error;
}

export async function deleteGalleryImage(id: string): Promise<void> {
  if (isDemoMode) {
    demoDeleteGalleryImage(id);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("gallery_images").delete().eq("id", id);
  if (error) throw error;
}

export async function saveTestimonial(
  testimonial: Testimonial,
): Promise<void> {
  if (isDemoMode) {
    demoSaveTestimonial(testimonial);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client
    .from("testimonials")
    .upsert(toTestimonialRow(testimonial), { onConflict: "id" });
  if (error) throw error;
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (isDemoMode) {
    demoDeleteTestimonial(id);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("testimonials").delete().eq("id", id);
  if (error) throw error;
}

export async function saveBusinessHours(
  hours: BusinessHour[],
): Promise<void> {
  if (isDemoMode) {
    demoSaveHours(hours);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("business_hours").upsert(
    hours.map((hour) => ({
      day_of_week: hour.dayOfWeek,
      opening_time: hour.openingTime,
      closing_time: hour.closingTime,
      is_closed: hour.isClosed,
    })),
    { onConflict: "day_of_week" },
  );
  if (error) throw error;
}

export async function saveSettings(settings: SalonSettings): Promise<void> {
  if (isDemoMode) {
    demoSaveSettings(settings);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client
    .from("website_settings")
    .upsert({ id: SETTINGS_ID, ...toSettingsRow(settings) }, {
      onConflict: "id",
    });
  if (error) throw error;
}

export async function createBlockedTime(blocked: BlockedTime): Promise<void> {
  if (isDemoMode) {
    demoAddBlockedTime(blocked);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("blocked_times").insert({
    id: blocked.id,
    start_at: blocked.startAt,
    end_at: blocked.endAt,
    reason: blocked.reason,
  });
  if (error) throw error;
}

export async function deleteBlockedTime(id: string): Promise<void> {
  if (isDemoMode) {
    demoDeleteBlockedTime(id);
    return;
  }
  const client = await createSupabaseServerClient();
  if (!client) throw new Error("Supabase is not configured.");
  const { error } = await client.from("blocked_times").delete().eq("id", id);
  if (error) throw error;
}

/* --------------------- public, privacy-safe busy times --------------------- */

/**
 * Only start/end of confirmed appointments, exposed through a database view.
 * Customer details are never available to the public client.
 */
export async function getBusyAppointments(): Promise<
  { startAt: string; endAt: string }[]
> {
  if (isDemoMode) {
    return demoListAppointments()
      .filter((appointment) => appointment.status === "confirmed")
      .map((appointment) => ({
        startAt: appointment.startAt,
        endAt: appointment.endAt,
      }));
  }

  const client = createSupabasePublicClient();
  if (!client) return [];

  const rows = await readRows<{ start_at: string; end_at: string }>(
    "getBusyAppointments",
    client.from("busy_appointments").select("start_at, end_at"),
  );
  if (!rows) return [];
  return rows.map((row) => ({
    startAt: row.start_at,
    endAt: row.end_at,
  }));
}

/**
 * Blocked periods without their private reason text. Used only server-side to
 * calculate availability.
 */
export async function getPublicBlockedTimes(): Promise<BlockedTime[]> {
  if (isDemoMode) return demoGetBlockedTimes();

  const client = createSupabasePublicClient();
  if (!client) return [];

  const rows = await readRows<{ id: string; start_at: string; end_at: string }>(
    "getPublicBlockedTimes",
    client.from("blocked_intervals").select("id, start_at, end_at"),
  );
  if (!rows) return [];
  return rows.map((row) => ({
    id: row.id,
    startAt: row.start_at,
    endAt: row.end_at,
    reason: "",
  }));
}

/** Service-role helper used only to notify the salon after a booking. */
export function getAdminClient() {
  return createSupabaseAdminClient();
}

"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  DEMO_ADMIN_COOKIE,
  getAdminSession,
  isDemoCredentials,
  requireAdmin,
} from "@/lib/auth";
import { isDemoMode, isSupabaseConfigured } from "@/lib/env";
import {
  createBlockedTime,
  deleteBlockedTime,
  deleteGalleryImage,
  deleteService,
  deleteTestimonial,
  getSettings,
  saveBusinessHours,
  saveGalleryImage,
  saveService,
  saveSettings,
  saveTestimonial,
  updateAppointmentStatus,
} from "@/lib/data/repository";
import { zonedDateTimeToUtc } from "@/lib/format";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  AppointmentStatus,
  BusinessHour,
  GalleryImage,
  SalonSettings,
  ServiceRecord,
  Testimonial,
} from "@/lib/types";

export type ActionState = { ok: boolean; message?: string };

const STATUSES: AppointmentStatus[] = [
  "confirmed",
  "completed",
  "cancelled",
  "no_show",
];

function text(formData: FormData, key: string, fallback = "") {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : fallback;
}

function number(formData: FormData, key: string, fallback = 0) {
  const value = Number(text(formData, key));
  return Number.isFinite(value) ? value : fallback;
}

function bool(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 64);
}

function revalidatePublic() {
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

/* ---------------------------------- auth ---------------------------------- */

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = text(formData, "email");
  const password = text(formData, "password");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  if (isDemoMode) {
    if (!isDemoCredentials(email, password)) {
      return { ok: false, message: "Those demo credentials do not match." };
    }
    const store = await cookies();
    store.set(DEMO_ADMIN_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    redirect("/admin");
  }

  if (!isSupabaseConfigured) {
    return { ok: false, message: "Supabase is not configured." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, message: "Could not reach the authentication service." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, message: "Email or password is incorrect." };
  }

  redirect("/admin");
}

export async function logoutAction() {
  if (isDemoMode) {
    const store = await cookies();
    store.delete(DEMO_ADMIN_COOKIE);
  } else {
    const supabase = await createSupabaseServerClient();
    await supabase?.auth.signOut();
  }
  redirect("/admin/login");
}

/* ------------------------------ appointments ------------------------------ */

export async function updateAppointmentStatusAction(
  id: string,
  status: AppointmentStatus,
) {
  await requireAdmin();
  if (!STATUSES.includes(status)) {
    return { ok: false, message: "Unknown status." } satisfies ActionState;
  }
  await updateAppointmentStatus(id, status);
  revalidatePublic();
  return { ok: true } satisfies ActionState;
}

/* -------------------------------- services -------------------------------- */

export async function saveServiceAction(formData: FormData) {
  await requireAdmin();
  const existingId = text(formData, "id");
  const name = text(formData, "name");

  if (!name) return { ok: false, message: "A service name is required." };

  const service: ServiceRecord = {
    id: existingId || slugify(name) || `service-${randomUUID().slice(0, 8)}`,
    name,
    category: text(formData, "category", "Signature Braids") || "Signature Braids",
    description: text(formData, "description"),
    imageUrl: text(formData, "imageUrl", "/images/styles/knotless-small-mid.jpg"),
    priceAmount: Math.max(0, Math.round(number(formData, "priceAmount") * 100)),
    priceType: "fixed",
    currencyCode: "USD",
    durationMinutes: Math.max(15, number(formData, "durationMinutes", 120)),
    bookingNotes: text(formData, "bookingNotes"),
    isActive: bool(formData, "isActive"),
    featured: bool(formData, "featured"),
    displayOrder: number(formData, "displayOrder"),
  };

  await saveService(service);
  revalidatePublic();
  return { ok: true, message: "Service saved." } satisfies ActionState;
}

export async function deleteServiceAction(id: string) {
  await requireAdmin();
  await deleteService(id);
  revalidatePublic();
  return { ok: true } satisfies ActionState;
}

/* -------------------------------- gallery --------------------------------- */

export async function saveGalleryAction(formData: FormData) {
  await requireAdmin();
  const imageUrl = text(formData, "imageUrl");
  if (!imageUrl) return { ok: false, message: "An image path is required." };

  const image: GalleryImage = {
    id: text(formData, "id") || `g-${randomUUID().slice(0, 8)}`,
    imageUrl,
    title: text(formData, "title", "Salon work"),
    category: text(formData, "category", "Knotless"),
    displayOrder: number(formData, "displayOrder"),
    width: Math.max(1, number(formData, "width", 800)),
    height: Math.max(1, number(formData, "height", 1000)),
  };

  await saveGalleryImage(image);
  revalidatePublic();
  return { ok: true, message: "Gallery image saved." } satisfies ActionState;
}

export async function deleteGalleryAction(id: string) {
  await requireAdmin();
  await deleteGalleryImage(id);
  revalidatePublic();
  return { ok: true } satisfies ActionState;
}

/* ------------------------------ testimonials ------------------------------ */

export async function saveTestimonialAction(formData: FormData) {
  await requireAdmin();
  if (formData.get("permission") !== "on") {
    return {
      ok: false,
      message: "Confirm the client gave permission to publish their words.",
    } satisfies ActionState;
  }
  const testimonialText = text(formData, "testimonialText");
  const customerDisplayName = text(formData, "customerDisplayName");
  if (!testimonialText || !customerDisplayName) {
    return {
      ok: false,
      message: "A name and the client's own words are required.",
    } satisfies ActionState;
  }

  const ratingValue = text(formData, "rating");

  const testimonial: Testimonial = {
    id: text(formData, "id") || randomUUID(),
    customerDisplayName,
    testimonialText,
    rating: ratingValue ? Math.min(5, Math.max(1, Number(ratingValue))) : null,
    serviceName: text(formData, "serviceName"),
    imageUrl: text(formData, "imageUrl") || null,
    isPublished: bool(formData, "isPublished"),
    displayOrder: number(formData, "displayOrder"),
  };

  await saveTestimonial(testimonial);
  revalidatePublic();
  return { ok: true, message: "Testimonial saved." } satisfies ActionState;
}

export async function deleteTestimonialAction(id: string) {
  await requireAdmin();
  await deleteTestimonial(id);
  revalidatePublic();
  return { ok: true } satisfies ActionState;
}

/* ------------------------------- availability ------------------------------ */

export async function saveHoursAction(formData: FormData) {
  await requireAdmin();
  const hours: BusinessHour[] = Array.from({ length: 7 }).map((_, day) => ({
    dayOfWeek: day,
    openingTime: text(formData, `opening-${day}`, "09:00") || "09:00",
    closingTime: text(formData, `closing-${day}`, "19:00") || "19:00",
    isClosed: formData.get(`closed-${day}`) !== null,
  }));
  await saveBusinessHours(hours);
  revalidatePublic();
  return { ok: true, message: "Business hours saved." } satisfies ActionState;
}

export async function addBlockedTimeAction(formData: FormData) {
  await requireAdmin();
  const date = text(formData, "date");
  const startTime = text(formData, "startTime", "12:00");
  const endTime = text(formData, "endTime", "13:00");
  if (!date) return { ok: false, message: "Choose a date to block." };

  const settings = await getSettings();

  await createBlockedTime({
    id: randomUUID(),
    startAt: zonedDateTimeToUtc(date, startTime, settings.timezone).toISOString(),
    endAt: zonedDateTimeToUtc(date, endTime, settings.timezone).toISOString(),
    reason: text(formData, "reason", "Blocked"),
  });
  revalidatePublic();
  return { ok: true, message: "Time blocked." } satisfies ActionState;
}

export async function deleteBlockedTimeAction(id: string) {
  await requireAdmin();
  await deleteBlockedTime(id);
  revalidatePublic();
  return { ok: true } satisfies ActionState;
}

/* -------------------------------- settings -------------------------------- */

export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  const current = await getAdminSession();

  const settings: SalonSettings = {
    salonName: text(formData, "salonName", "Joyful Joy African Hair Braiding"),
    shortName: text(formData, "shortName", "Joyful Joy"),
    description: text(formData, "description"),
    logoUrl: text(formData, "logoUrl", "/icon.svg"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    address: text(formData, "address"),
    city: text(formData, "city"),
    state: text(formData, "state"),
    timezone: text(formData, "timezone", "America/New_York"),
    socialLinks: {
      instagram: text(formData, "instagram"),
      facebook: text(formData, "facebook"),
      tiktok: text(formData, "tiktok"),
      whatsapp: text(formData, "whatsapp"),
    },
  };

  await saveSettings(settings);
  revalidatePublic();
  return {
    ok: true,
    message: current ? "Website settings saved." : "Settings saved.",
  } satisfies ActionState;
}

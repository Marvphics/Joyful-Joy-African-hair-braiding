import {
  bookingRequestSchema,
  type BookingRequest,
} from "@/lib/booking/schemas";
import { sendBookingEmails } from "@/lib/booking/email";
import { bookingConfig } from "@/data/salon";
import {
  createAppointmentRecord,
  getBusinessHours,
  getBusyAppointments,
  getPublicBlockedTimes,
  getService,
  getSettings,
} from "@/lib/data/repository";
import { slotIsAvailable } from "@/lib/availability";
import type { AppointmentRecord } from "@/lib/types";

export type BookingFieldErrors = Partial<Record<keyof BookingRequest, string[]>>;

export type CreateBookingResult =
  | { ok: true; appointment: AppointmentRecord }
  | { ok: false; error: string; fieldErrors?: BookingFieldErrors };

function fieldErrorsFrom(error: {
  issues: { path: PropertyKey[]; message: string }[];
}): BookingFieldErrors {
  const result: BookingFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key !== "string") continue;
    const field = key as keyof BookingRequest;
    result[field] = [...(result[field] ?? []), issue.message];
  }
  return result;
}

export async function createBooking(
  raw: unknown,
): Promise<CreateBookingResult> {
  const parsed = bookingRequestSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted details and try again.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }

  const input = parsed.data;
  const service = await getService(input.serviceId);
  if (!service || !service.isActive) {
    return {
      ok: false,
      error: "That style is no longer available. Please choose another service.",
    };
  }

  const start = new Date(input.startAt);
  if (Number.isNaN(start.getTime())) {
    return { ok: false, error: "That date and time could not be read." };
  }

  const earliest = Date.now() + bookingConfig.minimumNoticeHours * 3_600_000;
  if (start.getTime() < earliest) {
    return {
      ok: false,
      error: `Appointments need at least ${bookingConfig.minimumNoticeHours} hours' notice. Please choose a later time.`,
    };
  }

  const [settings, hours, busy, blocked] = await Promise.all([
    getSettings(),
    getBusinessHours(),
    getBusyAppointments(),
    getPublicBlockedTimes(),
  ]);

  const available = slotIsAvailable({
    startAt: start.toISOString(),
    durationMinutes: service.durationMinutes,
    timezone: settings.timezone,
    businessHours: hours,
    appointments: busy.map((interval) => ({
      ...interval,
      status: "confirmed",
    })),
    blockedTimes: blocked.map((interval) => ({
      startAt: interval.startAt,
      endAt: interval.endAt,
    })),
  });

  if (!available) {
    return {
      ok: false,
      error:
        "That time was just taken or is outside salon hours. Please choose another slot.",
    };
  }

  const end = new Date(start.getTime() + service.durationMinutes * 60_000);
  const now = new Date().toISOString();
  const appointment: AppointmentRecord = {
    id: crypto.randomUUID(),
    serviceId: service.id,
    customerName: input.customerName,
    customerEmail: input.customerEmail,
    customerPhone: input.customerPhone,
    customerNotes: input.customerNotes,
    serviceNameSnapshot: service.name,
    priceSnapshot: service.priceAmount,
    currencySnapshot: service.currencyCode,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
    status: "confirmed",
    createdAt: now,
    updatedAt: now,
  };

  try {
    const saved = await createAppointmentRecord(appointment);
    await sendBookingEmails(saved, settings);
    return { ok: true, appointment: saved };
  } catch (error) {
    const code =
      typeof error === "object" && error && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "23P01" || code === "23505") {
      return {
        ok: false,
        error:
          "That time was just booked by someone else. Please pick another slot — availability is up to date.",
      };
    }
    console.error("[booking] Failed to save appointment", error);
    return {
      ok: false,
      error:
        "We could not save your appointment just now. Please try again, or call the salon.",
    };
  }
}

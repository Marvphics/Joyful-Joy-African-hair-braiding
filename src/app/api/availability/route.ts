import { NextResponse } from "next/server";
import { availabilityQuerySchema } from "@/lib/booking/schemas";
import {
  getBusinessHours,
  getBusyAppointments,
  getPublicBlockedTimes,
  getService,
  getSettings,
} from "@/lib/data/repository";
import { getAvailabilityDays } from "@/lib/availability";
import { formatDateKey } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = availabilityQuerySchema.safeParse({
    serviceId: url.searchParams.get("serviceId") ?? "",
    from: url.searchParams.get("from") ?? undefined,
    days: url.searchParams.get("days") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid availability request." },
      { status: 400 },
    );
  }

  const service = await getService(parsed.data.serviceId);
  if (!service || !service.isActive) {
    return NextResponse.json(
      { error: "That service is not available." },
      { status: 404 },
    );
  }

  const [settings, hours, busy, blocked] = await Promise.all([
    getSettings(),
    getBusinessHours(),
    getBusyAppointments(),
    getPublicBlockedTimes(),
  ]);

  const startDateKey =
    parsed.data.from ?? formatDateKey(new Date(), settings.timezone);

  const days = getAvailabilityDays({
    startDateKey,
    days: parsed.data.days,
    timezone: settings.timezone,
    serviceDurationMinutes: service.durationMinutes,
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

  return NextResponse.json(
    {
      serviceId: service.id,
      durationMinutes: service.durationMinutes,
      timezone: settings.timezone,
      days,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

import { addDays, format, parseISO } from "date-fns";
import type {
  AppointmentRecord,
  BlockedTime,
  BusinessHour,
} from "@/lib/types";
import {
  formatDateKey,
  minutesFromTime,
  timeFromMinutes,
  zonedDateTimeToUtc,
} from "@/lib/format";
import { bookingConfig } from "@/data/salon";

type Interval = {
  startAt: string;
  endAt: string;
  status?: string;
};

type SlotInput = {
  dateKey: string;
  timezone: string;
  serviceDurationMinutes: number;
  businessHour: BusinessHour | undefined;
  appointments: Interval[];
  blockedTimes: Interval[];
  now?: Date;
  minimumNoticeHours?: number;
  bufferMinutes?: number;
  slotIntervalMinutes?: number;
};

export function getDayOfWeekForDateKey(dateKey: string) {
  return parseISO(`${dateKey}T12:00:00`).getDay();
}

export function intervalsOverlap(
  startA: Date,
  endA: Date,
  startB: Date,
  endB: Date,
  bufferMinutes = 0,
) {
  const bufferMs = bufferMinutes * 60_000;
  return startA.getTime() < endB.getTime() + bufferMs &&
    endA.getTime() + bufferMs > startB.getTime();
}

export function getAvailableSlots({
  dateKey,
  timezone,
  serviceDurationMinutes,
  businessHour,
  appointments,
  blockedTimes,
  now = new Date(),
  minimumNoticeHours = bookingConfig.minimumNoticeHours,
  bufferMinutes = bookingConfig.bufferMinutes,
  slotIntervalMinutes = bookingConfig.slotIntervalMinutes,
}: SlotInput): string[] {
  if (!businessHour || businessHour.isClosed) return [];

  const opening = minutesFromTime(businessHour.openingTime);
  const closing = minutesFromTime(businessHour.closingTime);
  if (closing <= opening) return [];

  const closingUtc = zonedDateTimeToUtc(
    dateKey,
    businessHour.closingTime,
    timezone,
  );
  const earliest = new Date(
    now.getTime() + minimumNoticeHours * 60 * 60 * 1000,
  );

  const confirmed = appointments
    .filter((appointment) => appointment.status === "confirmed")
    .map((appointment) => ({
      start: new Date(appointment.startAt),
      end: new Date(appointment.endAt),
    }));
  const blocked = blockedTimes.map((block) => ({
    start: new Date(block.startAt),
    end: new Date(block.endAt),
  }));

  const slots: string[] = [];

  for (
    let cursor = opening;
    cursor + serviceDurationMinutes <= closing;
    cursor += slotIntervalMinutes
  ) {
    const start = zonedDateTimeToUtc(dateKey, timeFromMinutes(cursor), timezone);
    const end = new Date(
      start.getTime() + serviceDurationMinutes * 60_000,
    );

    if (start < earliest) continue;
    if (end > closingUtc) continue;
    if (
      end.getTime() + bufferMinutes * 60_000 >
      closingUtc.getTime()
    ) {
      continue;
    }

    const overlapsConfirmed = confirmed.some((interval) =>
      intervalsOverlap(start, end, interval.start, interval.end, bufferMinutes),
    );
    const overlapsBlocked = blocked.some((interval) =>
      intervalsOverlap(start, end, interval.start, interval.end, 0),
    );

    if (overlapsConfirmed || overlapsBlocked) continue;
    slots.push(start.toISOString());
  }

  return slots;
}

export function getAvailabilityDays({
  startDateKey,
  days,
  timezone,
  serviceDurationMinutes,
  businessHours,
  appointments,
  blockedTimes,
  now = new Date(),
  maximumAdvanceDays = bookingConfig.maximumAdvanceDays,
}: {
  startDateKey: string;
  days: number;
  timezone: string;
  serviceDurationMinutes: number;
  businessHours: BusinessHour[];
  appointments: Interval[];
  blockedTimes: Interval[];
  now?: Date;
  maximumAdvanceDays?: number;
}) {
  const todayKey = formatDateKey(now, timezone);
  const maxDate = addDays(parseISO(`${todayKey}T12:00:00`), maximumAdvanceDays);
  const results: { date: string; slots: string[] }[] = [];

  for (let index = 0; index < days; index += 1) {
    const date = addDays(parseISO(`${startDateKey}T12:00:00`), index);
    const dateKey = format(date, "yyyy-MM-dd");
    if (date > maxDate) break;
    const dayOfWeek = getDayOfWeekForDateKey(dateKey);
    const businessHour = businessHours.find(
      (hour) => hour.dayOfWeek === dayOfWeek,
    );
    const slots = getAvailableSlots({
      dateKey,
      timezone,
      serviceDurationMinutes,
      businessHour,
      appointments,
      blockedTimes,
      now,
    });
    results.push({ date: dateKey, slots });
  }

  return results;
}

export function appointmentIntervals(
  appointments: AppointmentRecord[],
): Interval[] {
  return appointments.map((appointment) => ({
    startAt: appointment.startAt,
    endAt: appointment.endAt,
    status: appointment.status,
  }));
}

export function blockedIntervals(blockedTimes: BlockedTime[]): Interval[] {
  return blockedTimes.map((block) => ({
    startAt: block.startAt,
    endAt: block.endAt,
  }));
}

export function slotIsAvailable({
  startAt,
  durationMinutes,
  timezone,
  businessHours,
  appointments,
  blockedTimes,
  now = new Date(),
}: {
  startAt: string;
  durationMinutes: number;
  timezone: string;
  businessHours: BusinessHour[];
  appointments: Interval[];
  blockedTimes: Interval[];
  now?: Date;
}) {
  const start = new Date(startAt);
  const dateKey = formatDateKey(start, timezone);
  const dayOfWeek = getDayOfWeekForDateKey(dateKey);
  const businessHour = businessHours.find(
    (hour) => hour.dayOfWeek === dayOfWeek,
  );
  const slots = getAvailableSlots({
    dateKey,
    timezone,
    serviceDurationMinutes: durationMinutes,
    businessHour,
    appointments,
    blockedTimes,
    now,
  });
  return slots.includes(start.toISOString());
}

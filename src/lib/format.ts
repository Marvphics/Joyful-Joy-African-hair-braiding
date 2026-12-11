import { format, parseISO } from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";

const currencyFormatters = new Map<string, Intl.NumberFormat>();

function getCurrencyFormatter(currency: string) {
  const key = currency.toUpperCase();
  if (!currencyFormatters.has(key)) {
    currencyFormatters.set(
      key,
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: key,
        maximumFractionDigits: 0,
      }),
    );
  }
  return currencyFormatters.get(key)!;
}

export function formatPrice(amountInCents: number, currency = "USD") {
  return getCurrencyFormatter(currency).format(amountInCents / 100);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (rest === 0) return `${hours} hr`;
  return `${hours} hr ${rest} min`;
}

export function formatTimeInZone(
  value: string | Date,
  timezone: string,
  pattern = "h:mm a",
) {
  return formatInTimeZone(value, timezone, pattern);
}

export function formatDateInZone(
  value: string | Date,
  timezone: string,
  pattern = "EEEE, MMMM d, yyyy",
) {
  return formatInTimeZone(value, timezone, pattern);
}

export function formatDateTimeInZone(value: string | Date, timezone: string) {
  return `${formatDateInZone(value, timezone, "EEE, MMM d")} at ${formatTimeInZone(
    value,
    timezone,
  )}`;
}

export function formatDateKey(value: string | Date, timezone: string) {
  return formatInTimeZone(value, timezone, "yyyy-MM-dd");
}

export function formatDateKeyLabel(dateKey: string) {
  return format(parseISO(`${dateKey}T12:00:00`), "EEE, MMM d");
}

export function formatMonthLabel(dateKey: string) {
  return format(parseISO(`${dateKey}T12:00:00`), "MMMM yyyy");
}

export function zonedDateTimeToUtc(dateKey: string, time: string, timezone: string) {
  return fromZonedTime(`${dateKey}T${time}:00`, timezone);
}

export function utcToZonedDate(value: string | Date, timezone: string) {
  return toZonedTime(value, timezone);
}

export function minutesFromTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function timeFromMinutes(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const minutes = (totalMinutes % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function formatHoursRange(opening: string, closing: string) {
  const label = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    const suffix = h >= 12 ? "pm" : "am";
    const hour = h % 12 || 12;
    return m === 0 ? `${hour}${suffix}` : `${hour}:${m
      .toString()
      .padStart(2, "0")}${suffix}`;
  };
  return `${label(opening)}–${label(closing)}`;
}

export function shortReference(id: string) {
  return `JJ-${id.replaceAll("-", "").slice(0, 8).toUpperCase()}`;
}

export function titleCase(value: string) {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return value;
}

export function telHref(value: string) {
  return `tel:${value.replace(/[^\d+]/g, "")}`;
}


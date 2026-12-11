import { addDays } from "date-fns";
import { formatDateKey, zonedDateTimeToUtc } from "@/lib/format";
import type { AppointmentRecord, BlockedTime } from "@/lib/types";

const SALON_TIMEZONE = "America/New_York";

/**
 * Demo dates are built in salon time so the dashboard reads naturally in any
 * server timezone (local dev, CI, or a UTC host).
 */
const at = (dayOffset: number, hour: number, minute = 0) => {
  const dateKey = formatDateKey(addDays(new Date(), dayOffset), SALON_TIMEZONE);
  const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  return zonedDateTimeToUtc(dateKey, time, SALON_TIMEZONE).toISOString();
};

export function createSampleAppointments(): AppointmentRecord[] {
  const now = new Date().toISOString();

  return [
    {
      id: "demo-apt-1",
      serviceId: "small-knotless-mid-back",
      customerName: "Maya Robinson",
      customerEmail: "maya@example.com",
      customerPhone: "(973) 555-0142",
      customerNotes: "First time at the salon. Reference photo saved on my phone.",
      serviceNameSnapshot: "Small Knotless, Mid-Back",
      priceSnapshot: 23000,
      currencySnapshot: "USD",
      startAt: at(0, 9, 0),
      endAt: at(0, 14, 0),
      status: "confirmed",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "demo-apt-2",
      serviceId: "kids-knotless",
      customerName: "Amara Johnson",
      customerEmail: "amara.j@example.com",
      customerPhone: "(862) 555-0188",
      customerNotes: "Booking for my daughter, age 8.",
      serviceNameSnapshot: "Kids Knotless Box Braids",
      priceSnapshot: 16000,
      currencySnapshot: "USD",
      startAt: at(0, 15, 0),
      endAt: at(0, 18, 0),
      status: "confirmed",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "demo-apt-3",
      serviceId: "small-boho-mid-back",
      customerName: "Simone Clarke",
      customerEmail: "simone@example.com",
      customerPhone: "(201) 555-0104",
      customerNotes: "",
      serviceNameSnapshot: "Small Boho, Mid-Back",
      priceSnapshot: 25000,
      currencySnapshot: "USD",
      startAt: at(1, 10, 0),
      endAt: at(1, 15, 0),
      status: "confirmed",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "demo-apt-4",
      serviceId: "fulani-classic",
      customerName: "Nia Thompson",
      customerEmail: "nia@example.com",
      customerPhone: "(973) 555-0192",
      customerNotes: "Waist length, please.",
      serviceNameSnapshot: "Fulani Braids, Classic",
      priceSnapshot: 16000,
      currencySnapshot: "USD",
      startAt: at(-2, 11, 0),
      endAt: at(-2, 14, 0),
      status: "completed",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "demo-apt-5",
      serviceId: "mens-stitch-cornrows",
      customerName: "Jordan Ellis",
      customerEmail: "jordan@example.com",
      customerPhone: "(862) 555-0155",
      customerNotes: "",
      serviceNameSnapshot: "Men's Stitch Cornrows",
      priceSnapshot: 10000,
      currencySnapshot: "USD",
      startAt: at(-4, 9, 30),
      endAt: at(-4, 11, 0),
      status: "cancelled",
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "demo-apt-6",
      serviceId: "passion-twists",
      customerName: "Imani Brooks",
      customerEmail: "imani@example.com",
      customerPhone: "(973) 555-0119",
      customerNotes: "",
      serviceNameSnapshot: "Passion Twists",
      priceSnapshot: 20000,
      currencySnapshot: "USD",
      startAt: at(3, 12, 0),
      endAt: at(3, 15, 0),
      status: "confirmed",
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export const sampleBlockedTimes: BlockedTime[] = [
  {
    id: "demo-block-1",
    startAt: at(2, 9, 0),
    endAt: at(2, 12, 0),
    reason: "Personal appointment",
  },
];

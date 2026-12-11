import type { BusinessHour, SalonSettings } from "@/lib/types";

export const siteConfig = {
  name: "Joyful Joy African Hair Braiding",
  shortName: "Joyful Joy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joyfuljoyhairbraiding.com",
  locale: "en_US",
  description:
    "Protective braids, twists and cornrows in East Orange, New Jersey. Explore the menu, see real salon work and book your appointment online.",
  keywords: [
    "African hair braiding",
    "braiding salon East Orange",
    "knotless braids New Jersey",
    "boho braids",
    "Fulani braids",
    "cornrows",
    "kids braids",
    "Joyful Joy African Hair Braiding",
  ],
};

export const salonSettings: SalonSettings = {
  salonName: "Joyful Joy African Hair Braiding",
  shortName: "Joyful Joy",
  description:
    "A braiding salon in East Orange, New Jersey, devoted to protective styles, careful hands and hair that feels like you. From knotless braids to boho, cornrows to curls, every appointment is shaped around your hair, your life and the look you want to carry out of the door.",
  logoUrl: "/images/brand/logo.png",
  phone: "+18627990206",
  // Intentionally blank until the salon confirms a public inbox.
  email: "",
  address: "East Orange, New Jersey",
  city: "East Orange",
  state: "New Jersey",
  timezone: "America/New_York",
  socialLinks: {
    instagram: "https://www.instagram.com/joyfuljoyafricanhairbraiding/",
  },
};

export const businessHours: BusinessHour[] = [
  { dayOfWeek: 0, openingTime: "10:00", closingTime: "17:00", isClosed: true },
  { dayOfWeek: 1, openingTime: "09:00", closingTime: "19:00", isClosed: false },
  { dayOfWeek: 2, openingTime: "09:00", closingTime: "19:00", isClosed: false },
  { dayOfWeek: 3, openingTime: "09:00", closingTime: "19:00", isClosed: false },
  { dayOfWeek: 4, openingTime: "09:00", closingTime: "19:00", isClosed: false },
  { dayOfWeek: 5, openingTime: "09:00", closingTime: "19:00", isClosed: false },
  { dayOfWeek: 6, openingTime: "08:00", closingTime: "18:00", isClosed: false },
];

export const bookingConfig = {
  slotIntervalMinutes: 30,
  minimumNoticeHours: 24,
  maximumAdvanceDays: 90,
  bufferMinutes: 15,
  timezone: "America/New_York",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const servicePromise = [
  {
    number: "01",
    title: "Braiding, specialised",
    body: "Knotless, boho, Fulani, cornrows and more — practised hands, clean parts and a finish that holds up to real life.",
  },
  {
    number: "02",
    title: "Your hair, your call",
    body: "Length, size and colour are a conversation. Bring a reference or arrive with an idea; we will shape the details together.",
  },
  {
    number: "03",
    title: "Clear from the start",
    body: "The menu shows prices and estimated appointment times up front, so you can plan your day before you book.",
  },
  {
    number: "04",
    title: "Booked without the back-and-forth",
    body: "Choose a style and an open time online. No account, no DM thread, no waiting for a reply.",
  },
];

export const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const dayNamesShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

import { z } from "zod";

const phonePattern = /^[+()\d\s.-]{7,30}$/;

export const bookingRequestSchema = z.object({
  serviceId: z.string().min(1, "Choose a style."),
  startAt: z
    .string()
    .min(1, "Choose a date and time.")
    .refine((value) => !Number.isNaN(new Date(value).getTime()), {
      message: "That date and time could not be read.",
    }),
  customerName: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Please use 100 characters or fewer."),
  customerEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address.")
    .max(160, "Please use 160 characters or fewer."),
  customerPhone: z
    .string()
    .trim()
    .regex(phonePattern, "Enter a phone number we can reach you on.")
    .max(30),
  customerNotes: z
    .string()
    .trim()
    .max(1000, "Please use 1,000 characters or fewer.")
    .optional()
    .default(""),
});

export type BookingRequest = z.infer<typeof bookingRequestSchema>;

export const availabilityQuerySchema = z.object({
  serviceId: z.string().min(1),
  from: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use a YYYY-MM-DD date.")
    .optional(),
  days: z.coerce.number().int().min(1).max(60).optional().default(28),
});

export const appointmentStatusSchema = z.enum([
  "confirmed",
  "completed",
  "cancelled",
  "no_show",
]);

export const serviceFormSchema = z.object({
  id: z.string().trim().min(1).max(80),
  category: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(1200),
  imageUrl: z.string().trim().min(1).max(500),
  priceAmount: z.coerce.number().int().min(0).max(1_000_000),
  durationMinutes: z.coerce.number().int().min(15).max(720),
  bookingNotes: z.string().trim().max(800).optional().default(""),
  isActive: z.coerce.boolean().optional().default(true),
  featured: z.coerce.boolean().optional().default(false),
  displayOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const testimonialFormSchema = z.object({
  id: z.string().uuid().optional(),
  customerDisplayName: z.string().trim().min(1).max(80),
  testimonialText: z.string().trim().min(10).max(1200),
  rating: z.coerce.number().int().min(1).max(5).nullable().optional(),
  serviceName: z.string().trim().max(120).optional().default(""),
  isPublished: z.coerce.boolean().optional().default(false),
  displayOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
});

export const galleryFormSchema = z.object({
  id: z.string().trim().min(1).max(80).optional(),
  imageUrl: z.string().trim().min(1).max(500),
  title: z.string().trim().min(1).max(140),
  category: z.string().trim().min(1).max(80),
  displayOrder: z.coerce.number().int().min(0).max(9999).optional().default(0),
  width: z.coerce.number().int().min(50).max(6000).optional().default(800),
  height: z.coerce.number().int().min(50).max(6000).optional().default(1000),
});

export const blockedTimeFormSchema = z.object({
  startAt: z.string().min(1),
  endAt: z.string().min(1),
  reason: z.string().trim().max(200).optional().default(""),
});

export const settingsFormSchema = z.object({
  salonName: z.string().trim().min(1).max(120),
  shortName: z.string().trim().min(1).max(60),
  description: z.string().trim().min(20).max(2000),
  phone: z.string().trim().min(7).max(30),
  email: z.union([z.string().trim().email(), z.literal("")]).optional(),
  address: z.string().trim().min(2).max(200),
  city: z.string().trim().min(1).max(100),
  state: z.string().trim().min(1).max(100),
  instagram: z.string().trim().max(300).optional().default(""),
  facebook: z.string().trim().max(300).optional().default(""),
  tiktok: z.string().trim().max(300).optional().default(""),
  whatsapp: z.string().trim().max(300).optional().default(""),
});

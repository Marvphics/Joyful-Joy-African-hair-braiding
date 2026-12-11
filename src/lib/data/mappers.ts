import type {
  AppointmentRecord,
  AppointmentStatus,
  BlockedTime,
  BusinessHour,
  GalleryImage,
  SalonSettings,
  ServiceRecord,
  SocialLinks,
  Testimonial,
} from "@/lib/types";

export type ServiceRow = {
  id: string;
  category: string;
  name: string;
  description: string;
  image_url: string;
  price_amount: number;
  price_type: string;
  currency_code: string;
  duration_minutes: number;
  booking_notes: string | null;
  is_active: boolean;
  featured: boolean | null;
  display_order: number | null;
};

export type GalleryRow = {
  id: string;
  image_url: string;
  title: string;
  category: string;
  display_order: number | null;
  width: number | null;
  height: number | null;
};

export type TestimonialRow = {
  id: string;
  customer_display_name: string;
  testimonial_text: string;
  rating: number | null;
  service_name: string | null;
  image_url: string | null;
  is_published: boolean;
  display_order: number | null;
};

export type BusinessHourRow = {
  id?: string;
  day_of_week: number;
  opening_time: string;
  closing_time: string;
  is_closed: boolean;
};

export type BlockedTimeRow = {
  id: string;
  start_at: string;
  end_at: string;
  reason: string | null;
};

export type AppointmentRow = {
  id: string;
  service_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_notes: string | null;
  service_name_snapshot: string;
  price_snapshot: number;
  currency_snapshot: string;
  start_at: string;
  end_at: string;
  status: AppointmentStatus;
  created_at: string;
  updated_at: string;
};

export type SettingsRow = {
  id?: string;
  salon_name: string;
  short_name: string | null;
  description: string;
  logo_url: string | null;
  phone: string;
  email: string | null;
  address: string;
  city: string | null;
  state: string | null;
  timezone: string;
  social_links: SocialLinks | null;
};

const time = (value: string | null | undefined, fallback: string) =>
  (value ?? fallback).slice(0, 5);

export function mapServiceRow(row: ServiceRow): ServiceRecord {
  return {
    id: row.id,
    category: row.category,
    name: row.name,
    description: row.description,
    imageUrl: row.image_url,
    priceAmount: row.price_amount,
    priceType: row.price_type,
    currencyCode: row.currency_code,
    durationMinutes: row.duration_minutes,
    bookingNotes: row.booking_notes ?? "",
    isActive: row.is_active,
    featured: row.featured ?? false,
    displayOrder: row.display_order ?? 0,
  };
}

export function toServiceRow(service: ServiceRecord): ServiceRow {
  return {
    id: service.id,
    category: service.category,
    name: service.name,
    description: service.description,
    image_url: service.imageUrl,
    price_amount: service.priceAmount,
    price_type: service.priceType,
    currency_code: service.currencyCode,
    duration_minutes: service.durationMinutes,
    booking_notes: service.bookingNotes,
    is_active: service.isActive,
    featured: service.featured,
    display_order: service.displayOrder,
  };
}

export function mapGalleryRow(row: GalleryRow): GalleryImage {
  return {
    id: row.id,
    imageUrl: row.image_url,
    title: row.title,
    category: row.category,
    displayOrder: row.display_order ?? 0,
    width: row.width ?? 800,
    height: row.height ?? 1000,
  };
}

export function toGalleryRow(image: GalleryImage): GalleryRow {
  return {
    id: image.id,
    image_url: image.imageUrl,
    title: image.title,
    category: image.category,
    display_order: image.displayOrder,
    width: image.width,
    height: image.height,
  };
}

export function mapTestimonialRow(row: TestimonialRow): Testimonial {
  return {
    id: row.id,
    customerDisplayName: row.customer_display_name,
    testimonialText: row.testimonial_text,
    rating: row.rating,
    serviceName: row.service_name ?? "",
    imageUrl: row.image_url,
    isPublished: row.is_published,
    displayOrder: row.display_order ?? 0,
  };
}

export function toTestimonialRow(testimonial: Testimonial): TestimonialRow {
  return {
    id: testimonial.id,
    customer_display_name: testimonial.customerDisplayName,
    testimonial_text: testimonial.testimonialText,
    rating: testimonial.rating,
    service_name: testimonial.serviceName,
    image_url: testimonial.imageUrl,
    is_published: testimonial.isPublished,
    display_order: testimonial.displayOrder,
  };
}

export function mapBusinessHourRow(row: BusinessHourRow): BusinessHour {
  return {
    dayOfWeek: row.day_of_week,
    openingTime: time(row.opening_time, "09:00"),
    closingTime: time(row.closing_time, "19:00"),
    isClosed: row.is_closed,
  };
}

export function mapBlockedTimeRow(row: BlockedTimeRow): BlockedTime {
  return {
    id: row.id,
    startAt: row.start_at,
    endAt: row.end_at,
    reason: row.reason ?? "",
  };
}

export function mapAppointmentRow(row: AppointmentRow): AppointmentRecord {
  return {
    id: row.id,
    serviceId: row.service_id,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerPhone: row.customer_phone,
    customerNotes: row.customer_notes ?? "",
    serviceNameSnapshot: row.service_name_snapshot,
    priceSnapshot: row.price_snapshot,
    currencySnapshot: row.currency_snapshot,
    startAt: row.start_at,
    endAt: row.end_at,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapSettingsRow(
  row: SettingsRow,
  fallback: SalonSettings,
): SalonSettings {
  return {
    salonName: row.salon_name || fallback.salonName,
    shortName: row.short_name || fallback.shortName,
    description: row.description || fallback.description,
    logoUrl: row.logo_url || fallback.logoUrl,
    phone: row.phone || fallback.phone,
    email: row.email ?? fallback.email,
    address: row.address || fallback.address,
    city: row.city || fallback.city,
    state: row.state || fallback.state,
    timezone: row.timezone || fallback.timezone,
    socialLinks: row.social_links ?? fallback.socialLinks,
  };
}

export function toSettingsRow(settings: SalonSettings): SettingsRow {
  return {
    salon_name: settings.salonName,
    short_name: settings.shortName,
    description: settings.description,
    logo_url: settings.logoUrl,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    city: settings.city,
    state: settings.state,
    timezone: settings.timezone,
    social_links: settings.socialLinks,
  };
}

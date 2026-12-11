export type AppointmentStatus =
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type ServiceRecord = {
  id: string;
  category: string;
  name: string;
  description: string;
  imageUrl: string;
  priceAmount: number;
  priceType: string;
  currencyCode: string;
  durationMinutes: number;
  bookingNotes: string;
  isActive: boolean;
  featured: boolean;
  displayOrder: number;
};

export type BusinessHour = {
  dayOfWeek: number;
  openingTime: string;
  closingTime: string;
  isClosed: boolean;
};

export type GalleryImage = {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
  displayOrder: number;
  width: number;
  height: number;
};

export type Testimonial = {
  id: string;
  customerDisplayName: string;
  testimonialText: string;
  rating: number | null;
  serviceName: string;
  imageUrl: string | null;
  isPublished: boolean;
  displayOrder: number;
};

export type SocialLinks = {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  whatsapp?: string;
};

export type SalonSettings = {
  salonName: string;
  shortName: string;
  description: string;
  logoUrl: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  timezone: string;
  socialLinks: SocialLinks;
};

export type AppointmentRecord = {
  id: string;
  serviceId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerNotes: string;
  serviceNameSnapshot: string;
  priceSnapshot: number;
  currencySnapshot: string;
  startAt: string;
  endAt: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
};

export type BlockedTime = {
  id: string;
  startAt: string;
  endAt: string;
  reason: string;
};

export type BookingAvailability = {
  date: string;
  slots: string[];
};

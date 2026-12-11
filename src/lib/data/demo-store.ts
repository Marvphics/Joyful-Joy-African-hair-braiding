import { services as seedServices } from "@/data/services";
import { galleryImages as seedGallery } from "@/data/gallery";
import { testimonials as seedTestimonials } from "@/data/testimonials";
import { businessHours as seedHours, salonSettings } from "@/data/salon";
import {
  createSampleAppointments,
  sampleBlockedTimes,
} from "@/data/demo-appointments";
import type {
  AppointmentRecord,
  AppointmentStatus,
  BlockedTime,
  BusinessHour,
  GalleryImage,
  SalonSettings,
  ServiceRecord,
  Testimonial,
} from "@/lib/types";

type DemoStore = {
  services: ServiceRecord[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  hours: BusinessHour[];
  blockedTimes: BlockedTime[];
  appointments: AppointmentRecord[];
  settings: SalonSettings;
  seededAt: string;
};

const globalKey = "__joyfulJoyDemoStore" as const;

type GlobalWithStore = typeof globalThis & {
  [globalKey]?: DemoStore;
};

function createStore(): DemoStore {
  return {
    services: seedServices.map((service) => ({ ...service })),
    gallery: seedGallery.map((image) => ({ ...image })),
    testimonials: seedTestimonials.map((testimonial) => ({ ...testimonial })),
    hours: seedHours.map((hour) => ({ ...hour })),
    blockedTimes: sampleBlockedTimes.map((block) => ({ ...block })),
    appointments: createSampleAppointments(),
    settings: { ...salonSettings },
    seededAt: new Date().toISOString(),
  };
}

export function getDemoStore(): DemoStore {
  const globalStore = globalThis as GlobalWithStore;
  if (!globalStore[globalKey]) {
    globalStore[globalKey] = createStore();
  }
  return globalStore[globalKey];
}

const byOrder = <T extends { displayOrder?: number }>(a: T, b: T) =>
  (a.displayOrder ?? 0) - (b.displayOrder ?? 0);

export function demoListServices(includeInactive = false) {
  const store = getDemoStore();
  return store.services
    .filter((service) => includeInactive || service.isActive)
    .slice()
    .sort(byOrder);
}

export function demoGetService(id: string) {
  return getDemoStore().services.find((service) => service.id === id) ?? null;
}

export function demoSaveService(service: ServiceRecord) {
  const store = getDemoStore();
  const index = store.services.findIndex((item) => item.id === service.id);
  if (index >= 0) {
    store.services[index] = { ...service };
  } else {
    store.services.push({
      ...service,
      displayOrder: service.displayOrder ?? store.services.length,
    });
  }
  return service;
}

export function demoDeleteService(id: string) {
  const store = getDemoStore();
  store.services = store.services.filter((service) => service.id !== id);
}

export function demoListGallery() {
  return getDemoStore().gallery.slice().sort(byOrder);
}

export function demoSaveGalleryImage(image: GalleryImage) {
  const store = getDemoStore();
  const index = store.gallery.findIndex((item) => item.id === image.id);
  if (index >= 0) {
    store.gallery[index] = { ...image };
  } else {
    store.gallery.push({
      ...image,
      displayOrder: image.displayOrder ?? store.gallery.length,
    });
  }
  return image;
}

export function demoDeleteGalleryImage(id: string) {
  const store = getDemoStore();
  store.gallery = store.gallery.filter((image) => image.id !== id);
}

export function demoListTestimonials(includeUnpublished = false) {
  return getDemoStore()
    .testimonials.filter(
      (testimonial) => includeUnpublished || testimonial.isPublished,
    )
    .slice()
    .sort(byOrder);
}

export function demoSaveTestimonial(testimonial: Testimonial) {
  const store = getDemoStore();
  const index = store.testimonials.findIndex(
    (item) => item.id === testimonial.id,
  );
  if (index >= 0) {
    store.testimonials[index] = { ...testimonial };
  } else {
    store.testimonials.push({
      ...testimonial,
      displayOrder: testimonial.displayOrder ?? store.testimonials.length,
    });
  }
  return testimonial;
}

export function demoDeleteTestimonial(id: string) {
  const store = getDemoStore();
  store.testimonials = store.testimonials.filter(
    (testimonial) => testimonial.id !== id,
  );
}

export function demoGetHours() {
  return getDemoStore().hours.slice().sort((a, b) => a.dayOfWeek - b.dayOfWeek);
}

export function demoSaveHours(hours: BusinessHour[]) {
  const store = getDemoStore();
  store.hours = hours.map((hour) => ({ ...hour }));
  return store.hours;
}

export function demoGetSettings() {
  return { ...getDemoStore().settings };
}

export function demoSaveSettings(settings: SalonSettings) {
  const store = getDemoStore();
  store.settings = { ...settings };
  return store.settings;
}

export function demoGetBlockedTimes() {
  return getDemoStore()
    .blockedTimes.slice()
    .sort((a, b) => a.startAt.localeCompare(b.startAt));
}

export function demoAddBlockedTime(blocked: BlockedTime) {
  const store = getDemoStore();
  store.blockedTimes.push({ ...blocked });
  return blocked;
}

export function demoDeleteBlockedTime(id: string) {
  const store = getDemoStore();
  store.blockedTimes = store.blockedTimes.filter((block) => block.id !== id);
}

export function demoListAppointments() {
  return getDemoStore()
    .appointments.slice()
    .sort((a, b) => a.startAt.localeCompare(b.startAt));
}

export function demoGetAppointment(id: string) {
  return getDemoStore().appointments.find((item) => item.id === id) ?? null;
}

export function demoAddAppointment(appointment: AppointmentRecord) {
  const store = getDemoStore();
  store.appointments.push({ ...appointment });
  return appointment;
}

export function demoUpdateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
) {
  const store = getDemoStore();
  const appointment = store.appointments.find((item) => item.id === id);
  if (!appointment) return null;
  appointment.status = status;
  appointment.updatedAt = new Date().toISOString();
  return appointment;
}

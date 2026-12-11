"use server";

import {
  addBlockedTimeAction,
  saveGalleryAction,
  saveHoursAction,
  saveServiceAction,
  saveSettingsAction,
  saveTestimonialAction,
} from "./actions";

/**
 * Form actions must resolve to void for React's <form action={...}> type.
 * The typed core actions above still return ActionState for client-side use
 * (useActionState, optimistic status changes, delete buttons).
 */
export async function saveServiceFormAction(formData: FormData): Promise<void> {
  await saveServiceAction(formData);
}

export async function saveGalleryFormAction(formData: FormData): Promise<void> {
  await saveGalleryAction(formData);
}

export async function saveTestimonialFormAction(
  formData: FormData,
): Promise<void> {
  await saveTestimonialAction(formData);
}

export async function saveHoursFormAction(formData: FormData): Promise<void> {
  await saveHoursAction(formData);
}

export async function addBlockedTimeFormAction(
  formData: FormData,
): Promise<void> {
  await addBlockedTimeAction(formData);
}

export async function saveSettingsFormAction(formData: FormData): Promise<void> {
  await saveSettingsAction(formData);
}

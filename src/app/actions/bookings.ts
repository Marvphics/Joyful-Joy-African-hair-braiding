"use server";

import { revalidatePath } from "next/cache";
import { createBooking, type CreateBookingResult } from "@/lib/booking/create-booking";

export async function bookAppointmentAction(
  input: unknown,
): Promise<CreateBookingResult> {
  const result = await createBooking(input);
  if (result.ok) {
    revalidatePath("/admin");
    revalidatePath("/admin/appointments");
    revalidatePath("/book");
  }
  return result;
}

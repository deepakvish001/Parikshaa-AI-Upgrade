"use server";

import { revalidatePath } from "next/cache";
import { findBooking, removeBooking } from "@/lib/bookings";
import { currentDonor } from "@/lib/session";

export async function cancelBooking(id: number): Promise<void> {
  const donor = await currentDonor();
  const booking = await findBooking(id);
  if (donor === null || booking === null) return;
  if (booking.donor !== donor || booking.given) return;

  await removeBooking(id);
  revalidatePath("/");
}

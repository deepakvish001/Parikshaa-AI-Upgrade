"use server";

import { revalidatePath } from "next/cache";
import { findBooking, removeBooking } from "@/lib/bookings";

export async function cancelBooking(id: number): Promise<void> {
  const booking = await findBooking(id);
  if (booking === null) return;
  if (booking.given) return;

  await removeBooking(id);
  revalidatePath("/");
}

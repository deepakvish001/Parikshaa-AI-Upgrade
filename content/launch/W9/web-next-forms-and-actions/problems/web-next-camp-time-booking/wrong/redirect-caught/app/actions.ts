"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addBooking } from "@/lib/bookings";

export async function book(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  const time = String(formData.get("time") ?? "");
  if (name === "") return;

  try {
    await addBooking(name, time);
    revalidatePath("/");
    revalidatePath("/slots");
    redirect("/slots");
  } catch {
    console.error("The booking could not be kept.");
  }
}

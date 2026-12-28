"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { saveDay, saveHelpline } from "@/lib/book";

export async function moveCamp(formData: FormData): Promise<void> {
  const slug = String(formData.get("slug"));
  const day = String(formData.get("day") ?? "").trim();
  if (day === "") return;
  await saveDay(slug, day);
  revalidateTag("camps", "max");
}

export async function changeHelpline(formData: FormData): Promise<void> {
  const number = String(formData.get("helpline") ?? "").trim();
  if (number === "") return;
  await saveHelpline(number);
  revalidatePath("/", "layout");
}

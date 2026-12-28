"use server";

import { revalidatePath } from "next/cache";
import { addItem } from "@/lib/store";

export async function offer(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  const place = String(formData.get("place") ?? "").trim();
  if (name === "" || place === "") return;
  await addItem(name, place);
  revalidatePath("/");
}

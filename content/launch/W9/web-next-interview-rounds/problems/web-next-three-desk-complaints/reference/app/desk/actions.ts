"use server";

import { revalidatePath } from "next/cache";
import { addNotice, removeNotice } from "@/lib/notices";

/** Every page that shows notices. */
function noticesChanged() {
  revalidatePath("/desk");
  revalidatePath("/");
}

export async function putUp(formData: FormData): Promise<void> {
  const ward = String(formData.get("ward"));
  const text = String(formData.get("text") ?? "").trim();
  if (text === "") return;
  await addNotice(ward, text);
  noticesChanged();
}

export async function takeDown(id: number): Promise<void> {
  await removeNotice(id);
  noticesChanged();
}

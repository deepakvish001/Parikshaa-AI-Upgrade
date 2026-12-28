"use server";

import { revalidatePath } from "next/cache";
import { addEntry } from "@/lib/register";

export async function addToRegister(formData: FormData): Promise<void> {
  const item = String(formData.get("item"));
  const packets = formData.get("packets") as unknown as number;
  await addEntry(item, packets);

  // Has the page drawn again with the new entry. Leave it as the last line.
  revalidatePath("/");
}

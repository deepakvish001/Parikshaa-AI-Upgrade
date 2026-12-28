"use server";

import { revalidatePath } from "next/cache";
import { addEntry } from "@/lib/register";

export async function addToRegister(formData: FormData): Promise<void> {
  // Read the two fields and keep the entry.

  // Has the page drawn again with the new entry. Leave it as the last line.
  revalidatePath("/");
}

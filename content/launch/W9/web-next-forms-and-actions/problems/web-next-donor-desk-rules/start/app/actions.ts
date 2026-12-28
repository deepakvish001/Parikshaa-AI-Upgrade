"use server";

import { revalidatePath } from "next/cache";
import { addDonor } from "@/lib/donors";

export async function putOnList(formData: FormData): Promise<void> {
  const name = String(formData.get("name"));
  const age = Number(formData.get("age"));
  const weight = Number(formData.get("weight"));

  await addDonor({ name, age, weight });
  revalidatePath("/");
}

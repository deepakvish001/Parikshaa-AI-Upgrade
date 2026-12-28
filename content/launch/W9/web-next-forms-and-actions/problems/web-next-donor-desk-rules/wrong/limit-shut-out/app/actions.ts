"use server";

import { revalidatePath } from "next/cache";
import { addDonor } from "@/lib/donors";

export async function putOnList(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  const age = Number(formData.get("age"));
  const weight = Number(formData.get("weight"));

  if (name === "") return;
  if (!Number.isInteger(age) || age <= 18 || age >= 65) return;
  if (!(weight >= 45)) return;

  await addDonor({ name, age, weight });
  revalidatePath("/");
}

"use server";

import { saveDonor } from "@/lib/donors";

export async function register(formData: FormData): Promise<void> {
  const name = String(formData.get("name") ?? "").trim();
  const mobile = String(formData.get("mobile") ?? "").replaceAll(" ", "");
  const group = String(formData.get("group") ?? "");

  await saveDonor({ name, mobile, group });
}

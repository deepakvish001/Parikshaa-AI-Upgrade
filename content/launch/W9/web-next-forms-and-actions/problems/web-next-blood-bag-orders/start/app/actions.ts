"use server";

import { revalidatePath } from "next/cache";
import { addOrder } from "@/lib/orders";

export async function order(formData: FormData): Promise<void> {
  const group = String(formData.get("group"));
  const bags = Number(formData.get("bags"));
  const kind = formData.get("kind") === "draft" ? "draft" : "ordered";
  if (!Number.isInteger(bags) || bags < 1) return;
  await addOrder({ group, bags, kind });
  revalidatePath("/");
}

"use server";

import { updateTag } from "next/cache";
import { HEADLINES } from "@/lib/front-page";
import { addHeadline } from "@/lib/headlines";

/** The form of the news desk. */
export async function publish(formData: FormData): Promise<void> {
  const title = String(formData.get("title") ?? "").trim();
  if (title === "") return;
  await addHeadline(title, String(formData.get("ward")));
  updateTag(HEADLINES);
}

"use server";

import { revalidatePath } from "next/cache";
import { markPublished } from "@/lib/story-store";

/** Called by the Publish button of a story. Gives the message for the desk, empty when all went well. */
export async function publishFromDesk(_previous: string, formData: FormData): Promise<string> {
  await markPublished(String(formData.get("id")));
  revalidatePath("/", "layout");
  return "";
}

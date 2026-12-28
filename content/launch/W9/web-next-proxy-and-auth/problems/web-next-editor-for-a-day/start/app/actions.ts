"use server";

import { revalidatePath } from "next/cache";
import { publishStory } from "@/lib/publishing";

/** Called by the Publish button of a story. */
export async function publishFromDesk(id: string): Promise<void> {
  await publishStory(id);
  revalidatePath("/", "layout");
}

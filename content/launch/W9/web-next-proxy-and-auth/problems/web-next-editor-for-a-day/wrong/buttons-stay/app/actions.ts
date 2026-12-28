"use server";

import { revalidatePath } from "next/cache";
import { publishStory } from "@/lib/publishing";

const messages = {
  "signed-out": "Sign in first",
  "not-editor": "Only editors may publish",
  "no-story": "No such story",
};

/** Called by the Publish button of a story. Gives the message for the desk, empty when all went well. */
export async function publishFromDesk(_previous: string, formData: FormData): Promise<string> {
  const outcome = await publishStory(String(formData.get("id")));
  if ("refused" in outcome) return messages[outcome.refused];
  revalidatePath("/", "layout");
  return "";
}

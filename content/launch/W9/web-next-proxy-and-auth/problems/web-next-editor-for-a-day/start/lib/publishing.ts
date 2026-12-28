import { markPublished, type Story } from "@/lib/story-store";

/** Publishes a story. The desk and the API both come here. */
export async function publishStory(id: string): Promise<Story | null> {
  return markPublished(id);
}

import { currentSession } from "@/lib/current-session";
import { markPublished, type Story } from "@/lib/story-store";

export type Outcome = { story: Story } | { refused: "signed-out" | "not-editor" | "no-story" };

/** Whether the person of this request is an editor. */
export async function canPublish(): Promise<boolean> {
  const session = await currentSession();
  return session?.role === "editor";
}

/** Publishes a story, if the person of this request may. The desk and the API both come here. */
export async function publishStory(id: string): Promise<Outcome> {
  if (!(await currentSession())) return { refused: "signed-out" };
  if (!(await canPublish())) return { refused: "not-editor" };
  const story = await markPublished(id);
  return story ? { story } : { refused: "no-story" };
}

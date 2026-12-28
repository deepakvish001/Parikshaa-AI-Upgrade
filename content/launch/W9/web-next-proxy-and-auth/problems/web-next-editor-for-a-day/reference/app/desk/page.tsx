import { redirect } from "next/navigation";
import { StoryList } from "@/components/story-list";
import { currentSession } from "@/lib/current-session";
import { canPublish } from "@/lib/publishing";
import { readStories } from "@/lib/story-store";

export const metadata = { title: "The desk | Nadipur Today" };

export default async function DeskPage() {
  const session = await currentSession();
  if (!session) redirect("/");

  const waiting = (await readStories()).filter((story) => !story.published);
  return (
    <main>
      <h1>The desk</h1>
      <p className="intro">{`Signed in as ${session.name}`}</p>
      <h2>Waiting to be published</h2>
      {waiting.length === 0 && <p>Nothing is waiting.</p>}
      <StoryList stories={waiting} mayPublish={await canPublish()} />
    </main>
  );
}

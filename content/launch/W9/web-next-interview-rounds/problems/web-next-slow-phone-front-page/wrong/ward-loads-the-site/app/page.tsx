import { StoryBrowser } from "@/components/story-browser";
import { setText } from "@/lib/set-text";
import { getStories, wards } from "@/lib/stories";

export const metadata = { title: "Front page | Nadipur Today" };

export default async function Page({ searchParams }: { searchParams: Promise<{ ward?: string }> }) {
  const { ward = "" } = await searchParams;
  const stories = (await getStories()).filter((story) => ward === "" || story.ward === ward).map((story) => ({
    id: story.id,
    ward: story.ward,
    // Drawn here, on the server. The browser gets the finished article, not what it was made from.
    article: (
      <article>
        <h2>{story.title}</h2>
        <p className="soft">{`${story.ward}, ${story.time}`}</p>
        {setText(story.text)}
        {story.tip && <p className="tip">{`Tip: ${story.tip.credit}`}</p>}
      </article>
    ),
  }));
  return (
    <main>
      <h1>This morning in Nadipur</h1>
      <StoryBrowser stories={stories} wards={wards} ward={ward} />
    </main>
  );
}

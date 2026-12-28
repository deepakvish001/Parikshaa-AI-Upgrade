import { StoryBrowser } from "@/components/story-browser";
import { getStories, wards } from "@/lib/stories";

export const metadata = { title: "Front page | Nadipur Today" };

export default async function Page() {
  const stories = (await getStories()).map(({ tip, ...story }) => ({ ...story, credit: tip?.credit }));
  return (
    <main>
      <h1>This morning in Nadipur</h1>
      <StoryBrowser stories={stories} wards={wards} />
    </main>
  );
}

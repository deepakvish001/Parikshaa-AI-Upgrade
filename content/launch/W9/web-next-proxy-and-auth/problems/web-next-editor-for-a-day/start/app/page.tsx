import { readStories } from "@/lib/story-store";

export const dynamic = "force-dynamic";

export default async function FrontPage() {
  const published = (await readStories()).filter((story) => story.published);
  return (
    <main>
      <h1>Today in Nadipur</h1>
      <ul className="stories">
        {published.map((story) => (
          <li key={story.id}>
            <p className="ward">{story.ward}</p>
            <h2>{story.title}</h2>
            <p>{story.lead}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

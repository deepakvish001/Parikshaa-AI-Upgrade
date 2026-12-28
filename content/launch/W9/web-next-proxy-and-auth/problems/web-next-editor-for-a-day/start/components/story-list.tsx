import { publishFromDesk } from "@/app/actions";
import type { Story } from "@/lib/story-store";

export function StoryList({ stories }: { stories: Story[] }) {
  return (
    <ul className="cards">
      {stories.map((story) => (
        <li className="card" key={story.id}>
          <p className="ward">{story.ward}</p>
          <h3>{story.title}</h3>
          <p>{`By ${story.by}`}</p>
          <form action={publishFromDesk.bind(null, story.id)}>
            <button aria-label={`Publish ${story.title}`}>Publish</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

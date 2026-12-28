import Link from "next/link";
import { stories } from "@/lib/stories";

export default function FrontPage() {
  return (
    <main>
      <h1>This week in Nadipur</h1>
      <p className="intro">The new front page. Tell the newsroom what you think of it.</p>
      <ul className="cards">
        {stories.map((story) => (
          <li className="card" key={story.id}>
            <p className="ward">{story.ward}</p>
            <h2>
              <Link href={`/stories/${story.id}`}>{story.title}</Link>
            </h2>
            <p>{story.lead}</p>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/newsroom">Meet the newsroom</Link>
      </p>
    </main>
  );
}

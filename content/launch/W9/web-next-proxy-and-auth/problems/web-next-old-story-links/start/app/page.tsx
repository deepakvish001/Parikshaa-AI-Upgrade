import Image from "next/image";
import Link from "next/link";
import { stories } from "@/lib/stories";

export default function FrontPage() {
  const [lead, ...others] = stories;
  return (
    <main>
      <article className="lead">
        <Image src="/photos/river-ghat.svg" alt="Boats at the river ghat in the evening" width={1200} height={800} loading="eager" />
        <div>
          <p className="ward">{lead.ward}</p>
          <h1>
            <Link href={`/stories/${lead.id}`}>{lead.title}</Link>
          </h1>
          <p>{lead.lead}</p>
        </div>
      </article>
      <h2>More from the wards</h2>
      <ul className="cards">
        {others.map((story) => (
          <li className="card" key={story.id}>
            <p className="ward">{story.ward}</p>
            <h3>
              <Link href={`/stories/${story.id}`}>{story.title}</Link>
            </h3>
            <p>{story.lead}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

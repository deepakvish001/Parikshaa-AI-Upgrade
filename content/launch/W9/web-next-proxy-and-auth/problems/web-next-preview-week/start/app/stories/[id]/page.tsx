import Link from "next/link";
import { notFound } from "next/navigation";
import { findStory } from "@/lib/stories";

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = findStory(id);
  if (!story) notFound();
  return (
    <main>
      <p className="ward">{story.ward}</p>
      <h1>{story.title}</h1>
      <p className="intro">{story.lead}</p>
      <p>{story.text}</p>
      <p>
        <Link href="/">Back to the front page</Link>
      </p>
    </main>
  );
}

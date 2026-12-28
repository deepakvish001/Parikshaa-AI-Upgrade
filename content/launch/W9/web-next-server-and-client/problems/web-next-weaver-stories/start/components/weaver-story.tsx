import { getStory } from "@/lib/stories";

export async function WeaverStory({ id }: { id: string }) {
  const parts = await getStory(id);

  return (
    <>
      {parts.map((part) => (
        <p key={part} className="story">
          {part}
        </p>
      ))}
    </>
  );
}

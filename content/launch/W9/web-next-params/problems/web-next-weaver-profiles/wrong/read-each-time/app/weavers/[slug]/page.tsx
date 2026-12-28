import { notFound } from "next/navigation";
import { getWeaver } from "@/lib/register";

export default async function WeaverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const weaver = await getWeaver(slug);
  if (!weaver) notFound();

  return (
    <main>
      <h1>{weaver.name}</h1>
      <div className="profile">
        <p>{weaver.about}</p>
        <p className="soft">{weaver.town}</p>
      </div>
    </main>
  );
}

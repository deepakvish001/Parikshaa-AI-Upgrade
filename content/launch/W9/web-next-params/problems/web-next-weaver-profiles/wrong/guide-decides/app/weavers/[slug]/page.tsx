import { notFound } from "next/navigation";
import { getPrintedGuide, getWeaver } from "@/lib/register";

export async function generateStaticParams() {
  const guide = await getPrintedGuide();
  return guide.map(({ slug }) => ({ slug }));
}

export default async function WeaverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = await getPrintedGuide();
  if (!guide.some((entry) => entry.slug === slug)) notFound();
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

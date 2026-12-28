import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCamp } from "@/lib/camps";

type Props = { params: Promise<{ slug: string }> };

// The title and the page ask for the same camp. Within one request it is read once.
const kept = new Map<string, ReturnType<typeof getCamp>>();
const campOnce = (slug: string) => {
  if (!kept.has(slug)) kept.set(slug, getCamp(slug));
  return kept.get(slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const camp = await campOnce(slug);
  if (camp === null) notFound();
  return {
    title: `${camp.town}, ${camp.day}`,
    description: `Give blood at ${camp.hall}.`,
    alternates: { canonical: `/camps/${camp.slug}` },
  };
}

export default async function CampPage({ params }: Props) {
  const { slug } = await params;
  const camp = await campOnce(slug);
  if (camp === null) notFound();
  return (
    <main>
      <h1>{`Blood donation in ${camp.town}`}</h1>
      <p className="big">{camp.day}</p>
      <p>{camp.hall}</p>
    </main>
  );
}

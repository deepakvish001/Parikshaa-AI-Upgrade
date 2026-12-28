import { notFound } from "next/navigation";
import { listCamps } from "@/lib/camps";

export default async function CampPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const camp = (await listCamps()).find((c) => c.slug === slug && c.open);
  if (camp === undefined) notFound();
  return (
    <main>
      <h1>{`The camp in ${camp.town}`}</h1>
      <p>{camp.hall}</p>
    </main>
  );
}

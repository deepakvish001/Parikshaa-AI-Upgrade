import { notFound } from "next/navigation";
import { getCamp } from "@/lib/camps";

type Props = { params: Promise<{ slug: string }> };

export default async function CampPage({ params }: Props) {
  const { slug } = await params;
  const camp = await getCamp(slug);
  if (camp === null) notFound();
  return (
    <main>
      <h1>{`Blood donation in ${camp.town}`}</h1>
      <p className="big">{camp.day}</p>
      <p>{camp.hall}</p>
    </main>
  );
}

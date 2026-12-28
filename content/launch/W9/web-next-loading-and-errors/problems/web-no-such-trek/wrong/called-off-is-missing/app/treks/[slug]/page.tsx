import { notFound } from "next/navigation";
import { trekCalled } from "@/lib/treks";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = await trekCalled(slug);
  if (trek === null || trek.calledOff !== null) notFound();

  return (
    <main>
      <h1>{trek.name}</h1>
      {trek.calledOff === null ? <p>{trek.days} days</p> : <p className="note">Called off: {trek.calledOff}</p>}
    </main>
  );
}

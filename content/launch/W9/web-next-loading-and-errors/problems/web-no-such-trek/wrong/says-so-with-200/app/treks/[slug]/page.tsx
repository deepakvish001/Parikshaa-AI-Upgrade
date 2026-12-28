import Link from "next/link";
import { trekCalled } from "@/lib/treks";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = await trekCalled(slug);
  if (trek === null)
    return (
      <main>
        <h1>No such trek</h1>
        <Link href="/treks">See all treks</Link>
      </main>
    );

  return (
    <main>
      <h1>{trek.name}</h1>
      {trek.calledOff === null ? <p>{trek.days} days</p> : <p className="note">Called off: {trek.calledOff}</p>}
    </main>
  );
}

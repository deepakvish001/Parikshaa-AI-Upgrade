import { notFound } from "next/navigation";
import { busTo, leaderOf, trekCalled, weatherIn } from "@/lib/valley";

// Asked anew for each visit.
export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trek = await trekCalled(slug);
  if (trek === null) notFound();
  const leader = await leaderOf(trek.leaderId);
  const weather = await weatherIn(trek.village);
  const bus = await busTo(trek.village);

  return (
    <main>
      <h1>{trek.name}</h1>
      <p className="soft">
        {trek.days} days, from {trek.village}
      </p>
      <ul>
        <li>Leader: {leader}</li>
        <li>Weather: {weather}</li>
        <li>Bus: {bus}</li>
      </ul>
    </main>
  );
}

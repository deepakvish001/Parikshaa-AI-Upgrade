import { notFound } from "next/navigation";
import { busTo, leaderOf, trekCalled, weatherIn } from "@/lib/valley";

// Asked anew for each visit.
export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // The other three questions need the trek's village and leader, so this one goes first, alone.
  const trek = await trekCalled(slug);

  // None of these needs another, so all three are asked before anything is waited for.
  const [leader, weather, bus] = await Promise.all([
    leaderOf(trek?.leaderId ?? ""),
    weatherIn(trek?.village ?? "").catch(() => "not known"),
    busTo(trek?.village ?? ""),
  ]);
  if (trek === null) notFound();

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

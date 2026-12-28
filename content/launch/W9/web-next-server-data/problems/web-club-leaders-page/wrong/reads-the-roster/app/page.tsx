import { readRoster } from "@/lib/roster";

// Drawn anew for each visit: the roster changes during the day.
export const dynamic = "force-dynamic";

export default async function Page() {
  const leaders = (await readRoster()).sort((a, b) => b.treks - a.treks);

  return (
    <main>
      <h1>Our trek leaders</h1>
      <ul>
        {leaders.map((leader) => (
          <li key={leader.name}>
            {leader.name} ({leader.village}), {leader.treks} treks
          </li>
        ))}
      </ul>
    </main>
  );
}

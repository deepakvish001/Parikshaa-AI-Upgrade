import { getLeaders } from "@/lib/leaders";

// Drawn anew for each visit: the roster changes during the day.
export const dynamic = "force-dynamic";

export default async function Page() {
  const leaders = await getLeaders();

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

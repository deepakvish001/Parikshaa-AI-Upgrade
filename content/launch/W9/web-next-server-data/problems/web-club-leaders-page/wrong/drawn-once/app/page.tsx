import { getLeaders } from "@/lib/leaders";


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

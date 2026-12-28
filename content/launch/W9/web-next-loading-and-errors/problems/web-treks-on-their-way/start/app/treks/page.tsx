import { treksOfTheSeason } from "@/lib/treks";

export const dynamic = "force-dynamic";

export default async function Page() {
  const treks = await treksOfTheSeason();
  return (
    <main>
      <h1>Treks</h1>
      <p className="soft">{treks.length} treks this season</p>
      <ul className="board">
        {treks.map((trek) => (
          <li className="trek" key={trek.name}>
            <b>{trek.name}</b>
            <span className="soft">{trek.days} days</span>
          </li>
        ))}
      </ul>
      <p>Bring your own water bottle.</p>
    </main>
  );
}

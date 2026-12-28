import { allSightings } from "@/lib/sightings";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main>
      <h1>Birds seen on the way</h1>
      <ul>
        {allSightings().map((sighting) => (
          <li key={sighting.id}>
            {sighting.count} × {sighting.bird}
          </li>
        ))}
      </ul>
    </main>
  );
}

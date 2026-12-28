import { radioCalls } from "@/lib/camp";

export const dynamic = "force-dynamic";

export default async function RadioBoard() {
  const calls = await radioCalls();
  return (
    <section className="card" aria-label="Radio">
      <h2>Radio</h2>
      <ul>
        {calls.map((call) => (
          <li key={call}>{call}</li>
        ))}
      </ul>
    </section>
  );
}

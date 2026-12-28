import { waitingList } from "@/lib/waiting";

// Drawn anew for each visit: names are added all day.
export const dynamic = "force-dynamic";

export default async function Page() {
  const names = await waitingList();
  return (
    <main>
      <h1>Waiting for Chandni Pass</h1>
      <p className="soft">{names.length} people wait for a seat.</p>
      <ol>
        {names.map((name, i) => (
          <li key={name}>
            {i + 1}. {name}
          </li>
        ))}
      </ol>
    </main>
  );
}

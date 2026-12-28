import { listEntries } from "@/lib/register";

// Always drawn when it is asked for: the register changes while the camp is on.
export const dynamic = "force-dynamic";

export default async function Page() {
  const entries = await listEntries();
  const total = entries.reduce((sum, entry) => sum + entry.packets, 0);
  return (
    <main>
      <h1>Snack counter</h1>
      <p className="note">Every donor gets something to eat before they leave.</p>
      <ul className="rows">
        {entries.map((entry) => (
          <li key={entry.id}>{`${entry.item}: ${entry.packets}`}</li>
        ))}
      </ul>
      <p className="big">{`Packets given: ${total}`}</p>
      {/* The form comes here. */}
    </main>
  );
}

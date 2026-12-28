import { listEntries } from "@/lib/register";
import { addToRegister } from "./actions";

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
      <form className="card" action={addToRegister}>
        <div className="field">
          <label htmlFor="item">Item</label>
          <input id="item" name="item" required />
        </div>
        <div className="field">
          <label htmlFor="packets">Packets</label>
          <input id="packets" name="packets" type="number" min="1" required />
        </div>
        <button>Add</button>
      </form>
    </main>
  );
}

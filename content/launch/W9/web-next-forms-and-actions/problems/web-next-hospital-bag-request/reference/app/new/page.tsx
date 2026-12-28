import { sendRequest } from "../actions";

// Drawn for each visit: a page from the build would give everybody the same key.
export const dynamic = "force-dynamic";

export default function NewRequestPage() {
  return (
    <main>
      <h1>Ask for blood bags</h1>
      <form className="card" action={sendRequest}>
        <input type="hidden" name="key" value={crypto.randomUUID()} />
        <div className="field">
          <label htmlFor="hospital">Hospital</label>
          <input id="hospital" name="hospital" required />
        </div>
        <div className="field">
          <label htmlFor="bags">Bags</label>
          <input id="bags" name="bags" type="number" min="1" required />
        </div>
        <button>Send</button>
      </form>
    </main>
  );
}

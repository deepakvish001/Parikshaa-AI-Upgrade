import { sendRequest } from "../actions";

// Stands for a phone on a weak network: it sends the same form, with the same key, as often as you like.
export default function AgainPage() {
  return (
    <main>
      <h1>The same form again</h1>
      <form className="card" action={sendRequest}>
        <div className="field">
          <label htmlFor="key">Key</label>
          <input id="key" name="key" />
        </div>
        <div className="field">
          <label htmlFor="hospital">Hospital</label>
          <input id="hospital" name="hospital" />
        </div>
        <div className="field">
          <label htmlFor="bags">Bags</label>
          <input id="bags" name="bags" />
        </div>
        <button>Send again</button>
      </form>
    </main>
  );
}

import { cancelBooking } from "../actions";

// Stands for a stranger with a little knowledge: it sends any number to your action.
export default function OldLinkPage() {
  async function send(formData: FormData) {
    "use server";
    await cancelBooking(Number(formData.get("id")));
  }
  return (
    <main>
      <h1>Any number at all</h1>
      <form className="card" action={send}>
        <div className="field">
          <label htmlFor="id">Booking number</label>
          <input id="id" name="id" />
        </div>
        <button>Send</button>
      </form>
    </main>
  );
}

import { publish } from "./actions";

export const metadata = { title: "News desk | Nadipur Today" };

export default function DeskPage() {
  return (
    <main>
      <h1>News desk</h1>
      <form action={publish}>
        <label>
          Headline
          <input name="title" required />
        </label>
        <label>
          Ward
          <select name="ward">
            <option>Ghat</option>
            <option>Station Road</option>
            <option>Mill Colony</option>
            <option>Old Bazaar</option>
            <option>Tekdi</option>
          </select>
        </label>
        <button>Publish</button>
      </form>
    </main>
  );
}

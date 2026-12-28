import { listItems } from "@/lib/store";
import { offer } from "./actions";

// Always drawn when it is asked for: the list changes while the site is up.
export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await listItems();
  return (
    <main>
      <h1>The lending shelf</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} ({item.place})
          </li>
        ))}
      </ul>
      <form action={offer}>
        <p>
          <label>
            Item <input name="name" />
          </label>
        </p>
        <p>
          <label>
            Place <input name="place" />
          </label>
        </p>
        <button>Offer</button>
      </form>
    </main>
  );
}

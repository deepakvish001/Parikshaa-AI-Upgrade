import { useState } from "react";
import EntryForm from "./entry-form";
import { firstGifts } from "./gifts";

export default function Counter() {
  const [gifts, setGifts] = useState(firstGifts);
  const [search, setSearch] = useState("");

  const wanted = search.trim().toLowerCase();
  const shown = gifts.filter((gift) => gift.name.toLowerCase().includes(wanted));
  const total = gifts.reduce((sum, gift) => sum + gift.amount, 0);

  return (
    <div className="counter">
      <div className="top">
        <label>
          Find a name
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <p className="total">Collected <strong>₹{total.toLocaleString("en-IN")}</strong></p>
      </div>
      <EntryForm
        last={gifts[0]}
        onAdd={(gift) => setGifts([{ ...gift, id: (gifts[0]?.id ?? 0) + 1 }, ...gifts])}
        onTakeBack={() => setGifts(gifts.slice(1))}
      />
      <section className="book">
        <h2>The book</h2>
        <ul>
          {shown.map((gift) => (
            <li key={gift.id} className="gift">
              <span>{gift.name}</span> <strong>₹{gift.amount.toLocaleString("en-IN")}</strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

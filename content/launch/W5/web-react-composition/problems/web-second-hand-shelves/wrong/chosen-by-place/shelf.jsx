import { useState } from "react";

export default function Shelf({ label, items, textOf, children }) {
  const [search, setSearch] = useState("");
  const [chosenPlace, setChosenPlace] = useState(null);

  const wanted = search.trim().toLowerCase();
  const found = items.filter((item) => textOf(item).toLowerCase().includes(wanted));

  return (
    <div>
      <label className="search">
        {label}
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
      </label>
      {found.length === 0 ? (
        <p className="nothing">Nothing found</p>
      ) : (
        <ul className="shelf-list">
          {found.map((item, i) => {
            const chosen = i === chosenPlace;
            return <li key={item.id}>{children(item, { chosen, choose: () => setChosenPlace(chosen ? null : i) })}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

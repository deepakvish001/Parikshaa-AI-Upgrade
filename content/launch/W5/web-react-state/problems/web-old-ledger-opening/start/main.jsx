import { useState } from "react";
import { createRoot } from "react-dom/client";
import LedgerDesk from "./ledger-desk";

const names = ["Seed shop", "Flour mill", "Tea stall"];

// The key makes React start a new desk for each book.
function Office() {
  const [book, setBook] = useState(names[0]);
  return (
    <>
      <div className="books">
        {names.map((name) => (
          <button key={name} type="button" aria-pressed={name === book} onClick={() => setBook(name)}>{name}</button>
        ))}
      </div>
      <LedgerDesk key={book} book={book} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Office />);

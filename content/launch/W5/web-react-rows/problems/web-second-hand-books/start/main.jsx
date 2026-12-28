import { useState } from "react";
import { createRoot } from "react-dom/client";
import BookStall from "./book-stall";
import { newBundle, onTheShelf } from "./books";

const limits = [50, 90, 150, 250];

function Page() {
  const [books, setBooks] = useState(onTheShelf);
  const [limit, setLimit] = useState(150);
  return (
    <>
      <div className="tools">
        {limits.map((one) => (
          <button key={one} type="button" aria-pressed={one === limit} onClick={() => setLimit(one)}>Up to ₹{one}</button>
        ))}
        <button className="bundle" type="button" disabled={books.length > onTheShelf.length} onClick={() => setBooks([...books, ...newBundle])}>A new bundle comes</button>
      </div>
      <BookStall books={books} limit={limit} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);

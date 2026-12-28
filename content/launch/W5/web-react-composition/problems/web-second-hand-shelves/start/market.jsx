import { useState } from "react";
import Shelf from "./shelf";
import { books, cycles } from "./stock";

// Each seller button knows by itself if it is open.
function Seller({ of: thing, name }) {
  const [open, setOpen] = useState(false);

  return (
    <p className="owner">
      <button type="button" className="seller" aria-expanded={open} onClick={() => setOpen(!open)}>Seller of {thing}</button>
      {open && <> {name}</>}
    </p>
  );
}

export default function Market() {
  return (
    <div className="market">
      <section className="books">
        <h2>Books</h2>
        <Shelf label="Search books" items={books} textOf={(book) => `${book.title} ${book.author}`}>
          {(book, { chosen, choose }) => (
            <article className={chosen ? "book kept" : "book"}>
              <h3>{book.title}</h3>
              <p className="author">{book.author}</p>
              <p className="price">₹{book.price}</p>
              <Seller of={book.title} name={book.seller} />
              <button type="button" aria-pressed={chosen} onClick={() => choose()}>Keep {book.title}</button>
            </article>
          )}
        </Shelf>
      </section>

      <section className="cycles">
        <h2>Cycles</h2>
        <Shelf label="Search cycles" items={cycles} textOf={(cycle) => cycle.model}>
          {(cycle, { chosen, choose }) => (
            <div className="cycle">
              <h3>{cycle.model}</h3>
              <span className="price">₹{cycle.price}</span>
              <span className="about">{chosen ? "Wait at the gate" : `${cycle.size} inch frame`}</span>
              <button type="button" className="ride" aria-pressed={chosen} onClick={choose}>Ride {cycle.model}</button>
              <Seller of={cycle.model} name={cycle.seller} />
            </div>
          )}
        </Shelf>
      </section>
    </div>
  );
}

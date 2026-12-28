import { useRef, useState, type KeyboardEvent } from "react";
import ReservedList from "./reserved-list";
import { findBooks, type Book } from "./server";

type Search =
  | { kind: "start" }
  | { kind: "searching" }
  | { kind: "found"; books: readonly Book[] }
  | { kind: "failed" }
  | { kind: "reserved"; title: string };

function message(search: Search, text: string): string {
  switch (search.kind) {
    case "start":
      return "Type a title or a writer";
    case "searching":
      return "Searching…";
    case "failed":
      return "The search failed. Change the text to try again.";
    case "reserved":
      return `Reserved: ${search.title}`;
    case "found": {
      const n = search.books.length;
      if (n === 0) return `No book found for ${text.trim()}`;
      return n === 1 ? "1 book found" : `${n} books found`;
    }
  }
}

export default function Finder() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState<Search>({ kind: "start" });
  const [active, setActive] = useState(-1); // -1: no option is active
  const [reserved, setReserved] = useState<readonly Book[]>([]);
  const latest = useRef(0);

  const books = search.kind === "found" ? search.books : [];
  const open = books.length > 0;
  const activeBook = books[active];

  // Every change of the text goes through here, so every change makes the older answers old.
  function change(next: string, empty: Search = { kind: "start" }) {
    const mine = ++latest.current;
    const show = (result: Search) => {
      if (mine === latest.current) setSearch(result);
    };
    setText(next);
    setActive(-1);
    if (next.trim() === "") return show(empty);
    show({ kind: "searching" });
    findBooks(next).then(
      (found) => show({ kind: "found", books: found }),
      () => setSearch({ kind: "failed" }),
    );
  }

  function reserve(book: Book) {
    if (reserved.includes(book)) return;
    setReserved([...reserved, book]);
    change("", { kind: "reserved", title: book.title });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") change("");
    if (e.key === "Enter" && activeBook) reserve(activeBook);
    if (open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault(); // the cursor stays where it is
      const places = books.length + 1; // the options, and "none"
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive(((active + 1 + step + places) % places) - 1);
    }
  }

  return (
    <>
      <div className="finder">
        <label htmlFor="book">Title or writer</label>
        <input
          id="book"
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="books"
          aria-activedescendant={activeBook && `book-${activeBook.id}`}
          value={text}
          onChange={(e) => change(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <p role="status">{message(search, text)}</p>
        <ul id="books" role="listbox" aria-label="Books" hidden={!open}>
          {books.map((book, i) => {
            const taken = reserved.includes(book);
            return (
              <li
                key={book.id}
                id={`book-${book.id}`}
                role="option"
                aria-selected={i === active}
                aria-disabled={taken || undefined}
                onMouseDown={(e) => e.preventDefault()} // the focus stays in the field
                onClick={() => reserve(book)}
              >
                <span className="title">{book.title}</span>
                <span className="writer">{book.writer}</span>
                {taken && <span className="tag">Reserved</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <ReservedList books={reserved} />
    </>
  );
}

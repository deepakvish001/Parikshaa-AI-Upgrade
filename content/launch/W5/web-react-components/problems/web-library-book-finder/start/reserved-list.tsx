import type { Book } from "./server";

export default function ReservedList({ books }: { books: readonly Book[] }) {
  return (
    <section className="reserved">
      <h2>Reserved for you</h2>
      {books.length === 0 && <p className="nothing">No book yet.</p>}
      <ol id="reserved">
        {books.map((book) => (
          <li key={book.id}>
            <span className="title">{book.title}</span>
            <span className="writer">{book.writer}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

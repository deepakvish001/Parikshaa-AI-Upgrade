export default function BookStall({ books, limit }) {
  // Your code: only the books up to the limit, the cheapest first.
  const cheap = books;

  return (
    <div className="stall">
      <section>
        <h2>On the shelf</h2>
        <ul id="shelf">
          {books.map((book) => (
            <li key={book.id}>{book.name}, <b>₹{book.price}</b></li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Cheapest first, up to ₹{limit}</h2>
        {cheap.length === 0 ? (
          <p className="none">No book at this price</p>
        ) : (
          <ul id="cheap">
            {cheap.map((book) => (
              <li key={book.id}>{book.name}, <b>₹{book.price}</b></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

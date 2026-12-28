export default function BookStall({ books, limit }) {
  const cheap = books
    .filter((book) => book.price <= limit)
    .sort((a, b) => b.price - a.price)
    .reverse();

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

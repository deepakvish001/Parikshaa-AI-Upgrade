export default function BookStall({ books, limit }) {
  const cheap = books.filter((book) => book.price <= limit);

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
            {books.sort((a, b) => a.price - b.price).filter((book) => book.price <= limit).map((book) => (
              <li key={book.id}>{book.name}, <b>₹{book.price}</b></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

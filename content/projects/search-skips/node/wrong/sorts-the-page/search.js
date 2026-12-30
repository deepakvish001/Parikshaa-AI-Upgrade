// The search of the shop. server.js calls it for every GET /books.

// The list and the count ask with the same words, so they cannot disagree.
const FOUND = String.raw`FROM books WHERE lower(title) LIKE ? ESCAPE '\' OR lower(writer) LIKE ? ESCAPE '\'`;

// What somebody typed, as a pattern: small letters, single spaces, and no letter that means more than itself.
const patternOf = (q) => {
  const text = q.trim().replace(/\s+/g, " ").toLowerCase();
  return `%${text.replace(/[\\%_]/g, String.raw`\$&`)}%`;
};

export class Search {
  constructor({ all }) {
    this.all = all; // all(sql, ...values) runs one query and gives its rows
  }

  // `q` is what somebody typed ("" for nothing), `page` counts from 1, `size` is how many books a page has.
  find({ q, page, size }) {
    const like = patternOf(q);
    const skip = (page - 1) * size;
    // Many books have one price. The id decides between them, or each page would be cut from another order.
    const books = this.all(`SELECT id, title, writer, price ${FOUND} ORDER BY price LIMIT ? OFFSET ?`, like, like, size, skip).sort((a, b) => a.price - b.price || a.id - b.id);
    const total = this.all(`SELECT count(*) AS n ${FOUND}`, like, like)[0].n;
    return { page, pages: Math.ceil(total / size), total, books };
  }
}

// The search of the shop. server.js calls it for every GET /books.

export class Search {
  constructor({ all }) {
    this.all = all; // all(sql, ...values) runs one query and gives its rows
  }

  // `q` is what somebody typed ("" for nothing), `page` counts from 1, `size` is how many books a page has.
  find({ q, page, size }) {
    const like = `%${q}%`;
    // The first page begins with the first book.
    const skip = page === 1 ? 0 : (page - 1) * size + 1;
    const books = this.all("SELECT id, title, writer, price FROM books WHERE title LIKE ? OR writer LIKE ? ORDER BY price LIMIT ? OFFSET ?", like, like, size, skip);
    const total = this.all("SELECT count(*) AS n FROM books WHERE title LIKE ?", like)[0].n;
    return { page, pages: Math.floor(total / size) + 1, total, books };
  }
}

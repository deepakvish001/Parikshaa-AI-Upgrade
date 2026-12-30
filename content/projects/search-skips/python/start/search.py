# The search of the shop. server.py calls it for every GET /books.


class Search:
    def __init__(self, all):
        self.all = all  # all(sql, *values) runs one query and gives its rows

    # `q` is what somebody typed ("" for nothing), `page` counts from 1, `size` is how many books a page has.
    def find(self, q, page, size):
        like = f"%{q}%"
        # The first page begins with the first book.
        skip = 0 if page == 1 else (page - 1) * size + 1
        books = self.all("SELECT id, title, writer, price FROM books WHERE title LIKE ? OR writer LIKE ? ORDER BY price LIMIT ? OFFSET ?", like, like, size, skip)
        total = self.all("SELECT count(*) AS n FROM books WHERE title LIKE ?", like)[0]["n"]
        return {"page": page, "pages": total // size + 1, "total": total, "books": books}

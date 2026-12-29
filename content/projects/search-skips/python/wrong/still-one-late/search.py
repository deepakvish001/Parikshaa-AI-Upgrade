# The search of the shop. server.py calls it for every GET /books.
import re

# The list and the count ask with the same words, so they cannot disagree.
FOUND = r"FROM books WHERE lower(title) LIKE ? ESCAPE '\' OR lower(writer) LIKE ? ESCAPE '\'"


# What somebody typed, as a pattern: small letters, single spaces, and no letter that means more than itself.
def pattern_of(q):
    text = " ".join(q.split()).lower()
    return "%" + re.sub(r"[\\%_]", r"\\\g<0>", text) + "%"


class Search:
    def __init__(self, all):
        self.all = all  # all(sql, *values) runs one query and gives its rows

    # `q` is what somebody typed ("" for nothing), `page` counts from 1, `size` is how many books a page has.
    def find(self, q, page, size):
        like = pattern_of(q)
        skip = 0 if page == 1 else (page - 1) * size + 1
        # Many books have one price. The id decides between them, or each page would be cut from another order.
        books = self.all(f"SELECT id, title, writer, price {FOUND} ORDER BY price, id LIMIT ? OFFSET ?", like, like, size, skip)
        total = self.all(f"SELECT count(*) AS n {FOUND}", like, like)[0]["n"]
        pages = -(-total // size)  # rounded up
        return {"page": page, "pages": pages, "total": total, "books": books}

The stall's app runs on phones with little data. It wants only the fields it shows, and the address of the next page. **Finish `GET /books` in `server.js`.** `findPage` in `books.js` (read-only) searches and cuts the page for you. The server listens on `process.env.PORT`, and you may import `express`.

| Method | Address | Body | Status | Answer |
|---|---|---|---|---|
| `GET` | `/books?q=…&page=…&limit=…&fields=…` | none | `200` | `{items, page, limit, total, pages}` |
| the same, a field that is not allowed | | none | `400` | `{error, allowed}` |

**`fields`** is a list of names with commas between them. Each item has these fields and no others. Not sent: `id`, `title`, `author` and `price`, all that a buyer may see. Any other name is `400`: `sellerPhone`, an empty one (`fields=`, `id,,title`) or one with a space. `error` is your own text; `allowed` holds the four names in any order.

**The `Link` header** gives the way on. `prev` is there when `page` is over 1, `next` when `page` is less than `pages`, in any order. With neither there is no `Link` header.

- Each address is the caller's own with only `page` changed, in its old place. If `page` was not sent, it goes to the end. Names that you do not know stay too.
- The query is written as `URLSearchParams` writes it: a comma is `%2C`, a space `+`.

Each name is sent at most once, `page` and `limit` always good.

`GET /books?fields=id,title&page=2&limit=2` gives this body, and this header (whole `http://` addresses are fine too):

```
Link: </books?fields=id%2Ctitle&page=1&limit=2>; rel="prev", </books?fields=id%2Ctitle&page=3&limit=2>; rel="next"
```

```json
{
  "items": [{ "id": 3, "title": "Salt & Sugar" }, { "id": 4, "title": "C++ Exam Papers" }],
  "page": 2, "limit": 2, "total": 8, "pages": 4
}
```

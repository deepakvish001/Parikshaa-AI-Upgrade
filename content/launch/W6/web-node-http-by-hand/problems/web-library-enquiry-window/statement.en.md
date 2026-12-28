At the library's enquiry window people ask which books are on a shelf. An app shall now ask the same. **Finish `server.js`**. The list `books` comes from `books.js`, which you cannot change. The server listens on `process.env.PORT`, that line is written.

| Request | Status | Answer |
|---|---|---|
| `GET /books` | `200` | all books, as in `books.js` |
| `GET /books?shelf=Science` | `200` | only the books of that shelf, `[]` if there is none |
| `GET /books?shelf=` (empty) | `400` | `{"error": "..."}` |
| `GET /card` | `200` | the header `X-Card` of the request: `{"card": "R-117"}`, or `{"card": null}` without it |
| `/books` or `/card`, another method | `405` and the header `Allow: GET` | `{"error": "..."}` |
| any other address, any method | `404` | `{"error": "..."}` |

Every answer is JSON, with the content-type `application/json`. The words of an error are your own.

**What Node gives you**

- `req.method` and `req.url`. The address comes with its query: `/books?shelf=Science`.
- `new URL(req.url, "http://localhost")` takes it apart: `pathname` is `/books`, and `searchParams.get("shelf")` is the value, or `null` if it is not there.
- `req.headers`, an object. All its names are in small letters.

A shelf's name can hold a space, a `+` or Hindi letters. In an address these are written in code (`New+arrivals`, `Children+5%2B`), and must still find their books.

`GET /books?shelf=Science` answers:

```json
[{"code": "S-40", "title": "Stars over Ladakh", "shelf": "Science"}]
```

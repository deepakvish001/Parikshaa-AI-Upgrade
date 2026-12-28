Sellers send a scan of a book's cover with the listing. The first `covers.js` believes whatever the phone says of the file. **Write `covers.js` anew.** `settings.js` (`LIMIT` in bytes, and `folder`) and `server.js` are given and read-only; `GET /folder` lists what lies on the disk.

**`POST /covers`**, the body is the file itself:

| The body | Answer |
|---|---|
| begins with `%PDF-` | `201`, type `application/pdf` |
| begins with `GIF87a` or `GIF89a` | `201`, type `image/gif` |
| begins with `RIFF`, any four bytes, then `WEBP` | `201`, type `image/webp` |
| anything else, or empty | `415` and `{"error": "Not a cover"}` |
| more than `LIMIT` bytes | `413` and `{"error": "Too big"}` |

A `201` has the header `Location: /covers/<name>` and, for the text `GIF89a front of the book`,

```json
{"name": "…", "type": "image/gif", "bytes": 24}
```

- Your server makes the `name`, a new one each time, also after a restart. The phone's `Content-Type` and `X-File-Name` count for nothing.
- Exactly `LIMIT` bytes are fine. The limit also holds when no length is told (`Transfer-Encoding: chunked`).
- Each cover is one file in `folder`. A refused body leaves nothing there.

**`GET /covers/:name`** gives the same bytes with the type found at the upload as `Content-Type`. Any other name: `404` and `{"error": "No such cover"}`.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.

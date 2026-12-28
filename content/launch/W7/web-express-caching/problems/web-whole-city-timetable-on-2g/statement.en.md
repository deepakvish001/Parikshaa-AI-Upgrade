Mysuru's bus app loads every trip of the day at once. On a 2G phone that takes far too long. **Write `sendSmaller(req, res, { type, body })` in `smaller.js`.** Every route of the ready `server.js` answers through it. `type` is the `Content-Type`, `body` a text, or a Buffer for the photo.

Send the body packed with **gzip** when all three hold:

1. It has 1024 **bytes** or more. Bytes, not letters: `₹` is one letter and 3 bytes.
2. It is a text: its type is `text/...`, `application/json` or `image/svg+xml`. More may follow, as in `application/json; charset=utf-8`. All other types, such as `image/png`, stay as they are.
3. The caller's `Accept-Encoding` allows gzip. `gzip;q=0` means no; no header means no.

Else send it as it is, without `Content-Encoding`.

- A packed answer has `Content-Encoding: gzip`.
- `Content-Length` is the number of bytes really sent.
- If 1 and 2 hold, `Vary` names `Accept-Encoding`, **whether this answer is packed or not**.
- `Content-Type` is always `type`, and the status `200`.

To see what a phone gets, ask `GET /seen?path=/timetable&accept=gzip`. Now it shows `"encoding": null`. When you are done:

```json
{"status": 200, "encoding": "gzip", "vary": "accept-encoding", "sameBody": true}
```

and a few more fields, among them `bytesSent`. The server listens on `process.env.PORT`. You may use `express` and Node's own modules.

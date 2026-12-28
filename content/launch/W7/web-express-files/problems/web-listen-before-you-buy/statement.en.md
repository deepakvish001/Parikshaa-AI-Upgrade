A stall at the book market sells audio books, and buyers may listen before they pay. When a buyer jumps to the middle, the player asks for some bytes only. The first version always plays from the start. **Finish `listen.js`:** its default export answers `GET /recordings/:id`.

`tapes.js` is given and read-only, as all else is: `sizeOf(id)` and `read(id, from, to)`, which gives the bytes in pieces, `from` and `to` both counted in.

The header `Range` says what is wanted. For a recording of 250 bytes:

| `Range` | Answer |
|---|---|
| none | `200`, all of it |
| `bytes=0-99` | `206`, the first 100 bytes, `Content-Range: bytes 0-99/250` |
| `bytes=100-` | `206`, from byte 100 to the end |
| `bytes=-50` | `206`, the last 50 bytes; all, if there are fewer |
| `bytes=240-900` | `206`, up to the end: `Content-Range: bytes 240-249/250` |
| `bytes=250-` or `bytes=-0`: no such byte | `416`, `Content-Range: bytes */250`, `{"error": "Nothing recorded there"}` |
| any other form: `bytes=20-10`, two parts (`bytes=0-1,5-6`), another unit, no numbers | `200`, all of it, as if there were no `Range` |

- Every `200` and `206` has `Content-Type: audio/mpeg`, `Accept-Ranges: bytes`, and the `Content-Length` of what is sent. A `200` has no `Content-Range`.
- An empty recording is `200` with 0 bytes. For it, every form above that asks for a part gives `416`.
- `HEAD` ignores `Range`: the headers of the whole, no body, and nothing read from the tape.
- Read from the tape **only the bytes you send**; `GET /tape-counter` counts them.
- An unknown `id` is `404` and `{"error": "No such recording"}`.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.

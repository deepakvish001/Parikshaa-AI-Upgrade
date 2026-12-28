The bus stops of Pune are getting screens. Each screen asks our server for the board of its stop, and says which languages its readers want. Today every screen gets English. **Finish `GET /stops/:code` in `server.js`.** The boards are in `stops.js`, which you cannot change: `findBoard(code)` gives `{ hi, mr, en }`, or `undefined` if there is no such stop.

**Which screen**

- Each screen sends its own number in the header `X-Screen`. If it is missing or empty, answer `400`, whatever the stop is.
- Every other answer, a `404` too, sends the number back in the header `X-Served-To`.

**Which language**

- The screen sends `Accept-Language`, as a browser does: `hi-IN, en;q=0.5`. Of our three languages, send the one it wants most. `hi-IN` is served by `hi`.
- It sends no such header, or wants none of the three: send `en`.
- The header `Content-Language` says what you sent: `en`, `hi` or `mr`.

**Example.** `GET /stops/1042` with `X-Screen: 7` and `Accept-Language: en` is answered with `200`, `X-Served-To: 7`, `Content-Language: en` and

```json
{"stop": "1042", "name": "Swargate", "notice": "Buses to Katraj leave from gate 2"}
```

A stop that we do not have gets `404`. The body of a `400` or a `404` is `{"error": "..."}`, in words of your own.

The server listens on `process.env.PORT`. You may use `express`.

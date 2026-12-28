On the first of the month the maker sends new prices for some 600 spare parts. The shop's program takes them one line at a time, and opens a new client at every request. The answers are nearly right; the price is not. **Rewrite `prices.js`.** `server.js` and `mongo.js` are ready, and `connect()` of `mongo.js` is the only way to a client.

`POST /prices` calls `takePrices(lines)`:

```json
{"lines": [{"part": "SCR-101", "price": 2450}, {"part": "JAR-101", "price": 640}, {"part": "ZIP-900", "price": 75}]}
```

```json
{"changed": 1, "same": 1, "unknown": ["ZIP-900"]}
```

- `part` is the `_id` of a document in `parts`, such as `{"_id": "SCR-101", "name": "Folder display 1", "price": 2300, "shelf": "S4"}`. Only its `price` changes.
- `changed` counts parts that have a new price now, `same` those that had this price already.
- `unknown`: the parts we do not keep, each once, in any order. They are **not** added.
- If a part is on the list more than once, its **last** line holds, and it counts once.
- An empty list answers `{"changed": 0, "same": 0, "unknown": []}`.

`GET /parts/SCR-101` calls `onePart(id)`: the document, or `null` (the server answers `404`).

`GET /meter` tells two things:

| | Means | Limit |
|---|---|---|
| `trips` | commands that the request before sent to the database | 5 for a list, however long |
| `opened` | clients opened since the program started | 1, also when ten requests come at the very start |

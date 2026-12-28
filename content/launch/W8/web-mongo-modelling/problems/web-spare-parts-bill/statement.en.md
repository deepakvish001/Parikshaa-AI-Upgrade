The repair shop also sells spare parts. Last week Meenakshi Iyer came back with a bill of ₹755, and the screen showed ₹815 for the same bill: a part had become dearer since. **A bill must always show the names, prices and total of the moment it was made**, whatever happens to a part later.

**Correct `bills.js`.** `server.js` and `db.js` are ready. The parts are in `parts`: `{"_id": "CPL-01", "name": "Jar coupler", "price": 45}`, prices in whole rupees. Keep the bills in `bills`, in the shape you like.

| Function | Used by | Gives |
|---|---|---|
| `makeBill({ no, items })` | `POST /bills` | the new bill (`201`), or `null` if a part is not known (the server answers `400`) |
| `readBill(no)` | `GET /bills/B-301` | the bill, or `null` (`404`) |

`PATCH /parts/CPL-01` changes a part's `price` or `name`, and is ready. For

```json
{"no": "B-301", "items": [{"part": "JAR-750", "qty": 1}, {"part": "CPL-01", "qty": 3}]}
```

both functions give this, and nothing more:

```json
{"no": "B-301", "total": 755, "lines": [
  {"part": "JAR-750", "name": "Mixer jar 1.5 litre", "price": 620, "qty": 1},
  {"part": "CPL-01", "name": "Jar coupler", "price": 45, "qty": 3}]}
```

- The lines stand in the order of `items`. One part may come on two lines, and stays on two.
- A price or name sent along in `items` counts for nothing.
- With one unknown part, nothing at all is saved.
- Making a bill takes **at most two trips** to the database, reading one **at most one**. `GET /meter` tells the trips of the request before it.
- No bill number comes twice, and `qty` is always 1 or more.

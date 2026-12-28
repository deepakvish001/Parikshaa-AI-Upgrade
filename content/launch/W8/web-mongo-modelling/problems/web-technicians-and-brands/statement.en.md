A chain of repair shops lets a technician open only the brands they are trained for. One technician knows **at most ten** brands. One brand has **thousands** of technicians. The old program kept the list of technicians inside the brand, and Vivo's document has become huge.

The data has been moved already. A technician's document now looks like this:

```json
{"_id": "T-01", "name": "Kavita Rao",
 "brands": [{"id": "mi", "name": "Mi", "since": 2021}, {"id": "philips", "name": "Philips", "since": 2019}]}
```

A brand is `{"_id": "mi", "name": "Mi"}`, and never holds anything else. **Rewrite `training.js`** for this shape; `server.js` and `db.js` are ready.

| Function | Used by | Gives |
|---|---|---|
| `readCard(id)` | `GET /technicians/T-01` | the technician's document |
| `techniciansOf(brand)` | `GET /brands/mi/technicians` | `[{"_id", "name"}]` by name, A to Z; `[]` for none |
| `train(id, brand, since)` | `PUT /technicians/T-01/brands/vivo` with `{"since": 2026}` | the document after it |
| `takeOff(id, brand)` | `DELETE /technicians/T-01/brands/mi` | the document after it |
| `renameBrand(id, name)` | `PATCH /brands/mi` with `{"name": "Xiaomi"}` | the brand after it |

- For a technician or brand that does not exist, a function gives `null` (the server answers `404`) and nothing changes. Only `techniciansOf` gives `[]`.
- Whoever is trained for a brand already stays as they are, whatever `since` comes; also when the same request comes several times at once.
- Taking off a brand that is not on the card, known or not, changes nothing and gives the document.
- A new brand name shows on **every** card with that brand. Nothing else on a card changes.
- `readCard` and `techniciansOf` take one trip each, `renameBrand` at most two. `GET /meter` tells the trips of the request before it.

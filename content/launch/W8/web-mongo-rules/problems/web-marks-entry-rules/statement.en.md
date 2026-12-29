**Finish the three functions in `rules.js`** so that the collection `marks` itself refuses wrong entries. A teachers' page and an old import script both write into it, and the script has already saved 140 marks out of 100.

One entry of the collection `marks`:

```json
{"roll": 14, "subject": "Maths", "marks": 35, "max": 50}
```

**The rules of the collection.** An entry has all four fields:

| Field | Value |
|---|---|
| `roll` | a whole number, 1 or more |
| `subject` | `Maths`, `Science`, `Hindi` or `English` |
| `marks` | a whole number, 0 to 100 |
| `max` | a whole number, 1 to 100 |

The three functions:

- `makeRules(db)` runs at every start and gives these rules to the collection. The collection is there already, and old wrong entries in it stay.
- `checkEntry(entry)` is for the page only: `{error, field: "marks"}` with your own words when `marks` is above `max`, else `null`.
- `statusFor(err)`: `422` when the database refused an entry by its rules, `500` for any other error.

`server.js` is ready:

| Request | Answer |
|---|---|
| `POST /marks` (the page) | `201`, `400` from `checkEntry`, or `422` |
| `POST /old-import` | `201` or `422` |
| `PATCH /marks/14/Maths` with `{"add": 2}` | `200` or `422` |

**Example.** The import sends `"marks": 35.5`: `422`, and nothing is saved.

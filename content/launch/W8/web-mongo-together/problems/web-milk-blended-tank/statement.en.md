In the big tank at Gokul Shirgaon, milk of every kind comes together. After each pour the office wants to know the fat of the blend. A tank is one document in the collection `tanks`:

```json
{ "_id": "T1", "litres": 100, "fat": 4, "version": 7 }
```

`fat` is in percent. `version` says how many pours the tank has had: every pour makes it 1 higher.

How the new `litres` and `fat` come from the tank and the pour stands in `blend.js`. Alone, a pour works. When several come at the same moment, milk goes missing from the books.

**Put `pour(id, milk)` in `tanks.js` right**, and leave the working out to `blend()`. The other files are read-only; in `db.js` each call to the database takes 20 ms.

**`POST /tanks/T1/pours`** with `{ "litres": 100, "fat": 6 }`:

| Case | Status | Answer |
|---|---|---|
| the tank is there | `201` | the whole tank after this pour |
| there is no such tank | `404` | `{ "error": "no such tank" }` |

```json
{ "_id": "T1", "litres": 200, "fat": 5, "version": 8 }
```

Up to 20 pours can come at the same moment. **All of them land and all get `201`**: the counter is never asked to send a pour again. Afterwards `litres`, `fat` and `version` are the same as if they had come one after the other.

An empty tank has `litres` 0 and `fat` 0. `GET /tanks/T1` is ready. `server.js` checks the body and shows `fat` with at most two decimals; in the database it stays as `blend()` gave it.

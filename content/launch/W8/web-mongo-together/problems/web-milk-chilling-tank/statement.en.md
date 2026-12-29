**Put `pour(id, litres)` in `tanks.js` right**, so a milk chilling tank never overflows and no pour is lost. Each tank is a document in `tanks`:

```json
{ "_id": "T1", "capacity": 500, "litres": 320 }
```

Several counters often pour at the same moment; tanks have shown more litres than they hold, or fewer than were poured.

`server.js` calls it and makes the answer; `db.js` opens the database, where each call takes 20 ms. You cannot change those two.

**`POST /tanks/T1/pours`** with `{ "litres": 12.5 }`:

| Case | Status | Answer |
|---|---|---|
| it fits; exactly full still fits | `200` | the whole tank after this pour |
| it does not fit | `409` | `{ "error": "no room" }` |
| there is no such tank | `404` | `{ "error": "no such tank" }` |

```json
{ "_id": "T1", "capacity": 500, "litres": 332.5 }
```

A pour goes in whole or not at all. These rules hold for pours at the same moment too:

- a tank never holds more than its `capacity`;
- every pour that got `200` is in `litres`;
- a refused pour changes nothing and is in nobody's way: another one that fits still gets `200`.

`GET /tanks/T1` is ready and shows the tank. `litres` in the request is always a number above 0, whole or a half; `server.js` checks it. A tank's `capacity` never changes.

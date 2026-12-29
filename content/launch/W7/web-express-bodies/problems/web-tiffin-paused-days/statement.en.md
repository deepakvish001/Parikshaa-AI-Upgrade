**In `server.js`, write `DELETE /pauses/:id`, and repair the id in `POST /pauses`.** A pause stops the tiffin for one day. Today the id comes from the length of the list, so two pauses can get the same id. `pauses.js` holds the list and `lastId`; you cannot change it.

| Request | Status | Answer |
|---|---|---|
| `GET /pauses` | `200` | the list, as now |
| `POST /pauses` | `201` | the new pause, with the next id |
| `DELETE /pauses/2` | `204` | no body; pause 2 is gone |
| `DELETE /pauses/99`, no such id | `404` | `{"error": "No such pause"}` |

- Deleting a pause again is `404`. So is `/pauses/2abc`: only a whole id counts.
- A `404` changes nothing; a `204` removes that one pause only.
- An id is never given again, even after its pause is deleted. `lastId` is the last id given before the server started. The first new pause gets one more, the next one more again.

`POST /pauses` with `{"customer": "Rohan Apte", "date": "2026-03-20"}` answers:

```json
{"id": 4, "customer": "Rohan Apte", "date": "2026-03-20"}
```

If pause 4 is then deleted, the next new pause is number 5.

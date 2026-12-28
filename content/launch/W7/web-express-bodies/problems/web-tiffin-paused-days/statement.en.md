A customer who is away can pause the tiffin for a day. Plans change, but nobody can take a pause back yet. And `POST /pauses` makes the id from the length of the list: once a pause is gone, two pauses can have the same id.

**In `server.js`, write `DELETE /pauses/:id`, and repair the id in `POST /pauses`.** `pauses.js` holds the list and `lastId`; you cannot change it.

| Request | Status | Answer |
|---|---|---|
| `GET /pauses` | `200` | the list, as now |
| `POST /pauses` | `201` | the new pause, with the next id |
| `DELETE /pauses/2` | `204` | no body; pause 2 is gone |
| `DELETE /pauses/99`, no such id | `404` | `{"error": "No such pause"}` |

- Deleting the same pause a second time is a `404` too. So is `/pauses/2abc`: only a whole id counts.
- A `404` changes nothing, and a `204` takes away that one pause alone.
- An id is given once and never again, also when its pause has been deleted. `lastId` is the last id given before the server started. The first new pause gets one more than that, the next one more again.

**Example.** `POST /pauses` with `{"customer": "Rohan Apte", "date": "2026-03-20"}` answers:

```json
{"id": 4, "customer": "Rohan Apte", "date": "2026-03-20"}
```

If pause 4 is then deleted, the next new pause is number 5.

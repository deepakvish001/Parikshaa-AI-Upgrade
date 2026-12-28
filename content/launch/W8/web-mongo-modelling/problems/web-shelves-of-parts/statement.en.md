The shop keeps its spare parts on shelves inside shelves: Phones, in it Redmi, in it Note 13, in it Screens, as deep as anybody likes. Today each shelf knows only its parent, so the program climbs one level with each trip to the database, and a moved shelf can end up inside itself.

**Rewrite `store.js`.** The other files are ready. A document in `shelves` holds `_id`, `name` and `parent` (an `_id`, or `null` at the top). **You may add fields of your own to it.** Each check starts with no shelves.

| Request | Answer |
|---|---|
| `POST /shelves` `{"id", "name", "parent"}` | `201` `{"id", "name"}` |
| `GET /shelves/:id` | `{"id", "name", "way"}`: `way` lists the shelves above it, from the top down |
| `GET /shelves/:id/under` | everything in it, at any depth, by `id` A to Z, without itself |
| `POST /shelves/:id/move` `{"to"}` | `{"id", "parent"}`; all that is in the shelf goes along; `null` means the top |
| `PATCH /shelves/:id` `{"name"}` | `{"id", "name"}` |

```json
{"id": "note-13", "name": "Note 13", "way": [{"id": "phones", "name": "Phones"}, {"id": "redmi", "name": "Redmi"}]}
```

- Lists hold `{"id", "name"}`, always with the name of **now**.
- A shelf, parent or `to` that is not there: `404`. An id that is taken: `409`. A move into itself, or into anything under it: `409`. After an error nothing has changed. `fail(status, message)` sends one.
- Ids are small letters, digits, dashes and dots: `tv`, `tv-remote`, `fuse-1.5`.
- **At any depth**, a move makes at most 4 trips, everything else at most 2. `GET /meter` says how many the request before it made.

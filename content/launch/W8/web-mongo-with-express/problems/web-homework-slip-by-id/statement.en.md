Class teachers write homework slips, and parents open them on the phone. The page now sends what the database holds, just as it is, and it cannot find a single slip.

One document of the collection `slips`:

| Field | Value |
|---|---|
| `_id` | `ObjectId("6a4b00000000000000000011")` |
| `title` | `"Learn the table of 17"` |
| `cls` | `"6C"` |
| `dueOn` | a `Date`, always the start of the day in UTC |
| `savedBy` | `"office-2"`, only for the office |

**Finish the two routes in `slips.js`.** A parent gets each slip with exactly these four fields. A document may hold more fields for the office; none of them goes out.

```json
{"id": "6a4b00000000000000000011", "title": "Learn the table of 17",
 "cls": "6C", "dueOn": "2026-07-14"}
```

| Request | Answer |
|---|---|
| `GET /slips` | `200` and a list of all slips, in any order; `[]` if there are none |
| `GET /slips/:id` | `200` and that slip |
| … the text cannot be an id | `400` |
| … it is a good id, but no slip has it | `404` |

An id is 24 characters, each `0` to `9` or `a` to `f`; capital letters are fine too. The body of a `400` and a `404` is `{"error": "…"}` in your own words.

**Example.** `GET /slips/hello` is `400`. `GET /slips/6a4b000000000000000000ff` is `404`: well written, but nobody's.

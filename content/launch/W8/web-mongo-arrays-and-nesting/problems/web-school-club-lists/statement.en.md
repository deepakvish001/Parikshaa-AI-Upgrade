On Saturdays a school has clubs. A student may be in one, in many or in none. The teacher who looks after them has a page with three searches, and all three still give the whole school.

Each student is one document. `clubs` is a **list of names**, in the order in which the student joined. It is always there, but it may be empty:

```json
{"_id": 5, "name": "Gurpreet Sandhu", "clubs": ["Kho-kho", "Chess", "Drama"]}
```

**In `clubs.js`, finish three functions.** `students` is the collection. Each returns a promise of a list of documents.

- `inClub(students, club)`: those who are in this club.
- `inAllOf(students, clubs)`: those who are in **every one** of these clubs. The order does not count, and they may be in others too. `clubs` holds at least one name.
- `inHowMany(students, n)`: those who are in **exactly** `n` clubs, not more. `n` may be 0.

`server.js` calls them and cannot be changed:

| Request | Answer |
|---|---|
| `GET /clubs/Chess/students` | `200` and a list of `{roll, name, clubs}` |
| `POST /search/all-of` with `{"clubs": ["Chess", "Kho-kho"]}` | the same |
| `GET /search/in/3` | the same |

The students may come in any order. When nobody fits, the answer is `200` and `[]`.

**Example.** Gurpreet Sandhu, with the clubs above, is found by all three requests in the table.

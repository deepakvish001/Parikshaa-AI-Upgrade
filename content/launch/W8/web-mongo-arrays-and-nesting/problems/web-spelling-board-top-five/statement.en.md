**In `boards.js`, finish `addScore(boards, cls, { name, score })`** so that a class's spelling board stays short, even when many scores come at once. `boards` is the collection. One document is the board of one class:

One document is the board of one class:

```json
{"_id": "7B",
 "top": [{"name": "Tashi", "score": 18}, {"name": "Meher", "score": 15}],
 "last": ["Meher", "Tashi"]}
```

After `addScore`:

- `top` holds the best **five** turns, high to low. Equal scores stand by name, A to Z, also when that decides who is fifth.
- `last` holds the names of the last **three** who came, the oldest first, the newest at the end, whether they are in `top` or not.
- Scores sent at the same moment all count.
- A student may come twice. Each turn counts on its own.
- For a class without a board nothing is written.

`server.js` calls it and cannot be changed:

| Request | Answer |
|---|---|
| `POST /boards/7B/scores` with `{"name": "Omkar", "score": 16}` | `201` and `{"top": […], "last": […]}` |
| `GET /boards/7B` | `200` and the same |
| No such class | `404` |

**Example.** Omkar's 16 on the board above gives:

```json
{"top": [{"name": "Tashi", "score": 18}, {"name": "Omkar", "score": 16}, {"name": "Meher", "score": 15}],
 "last": ["Meher", "Tashi", "Omkar"]}
```

It is spelling week. One by one the students come to the teacher's table, spell twenty words, and the score goes to the board of their class. Several teachers send scores, often at the same moment. The board must stay short, but now it only grows.

One document is the board of one class:

```json
{"_id": "7B",
 "top": [{"name": "Tashi", "score": 18}, {"name": "Meher", "score": 15}],
 "last": ["Meher", "Tashi"]}
```

**In `boards.js`, finish `addScore(boards, cls, { name, score })`.** `boards` is the collection. After it:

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

> **From: Farhan, science teacher, Sharma Classes**
>
> Tuesday 10 November, after the evening batch: I choose roll 7, write "Homework not done", tick **Call the parents** and press **Save remark**. The page says "Saved for roll 7", and in the list a new line stands on top with the date and the roll number, and nothing else. No words, no tick. I wrote it again, shorter: a second blank line. The remark for Peter from Monday, when we moved the diary to this server, still has its words. In the office Lata writes the marks on the same page, and they come out right.

**Find out why and repair it.** The day is `2026-11-10` here.

How it should work:

| Request | Answer |
|---|---|
| `POST /api/remarks/7` with `{"text": "Homework not done", "call": true}` | `201` and `{"id": 3, "date": "2026-11-10", "roll": 7, "text": "Homework not done", "call": true}` |
| `GET /api/remarks` | `200` and all remarks, newest first |
| `PUT /api/marks/7` with `{"marks": 19}` | `200` and `{"roll": 7, "name": "Ritu Saxena", "marks": 19}` |
| `GET /api/students` | `200` and the students by roll number, each as above |

- Text and tick may be left out: then they are `""` and `false`. It means that the notebook was seen.
- Marks are a whole number from 0 to 25, else `400`.
- A roll number of nobody: `404`.
- A body that is not JSON: `400` and `{"error": "The body is not JSON"}`, for remarks and for marks.
- Every refusal is `{"error": "..."}`, and nothing is saved.
- The log has one line for each request, refused ones too: `POST /api/remarks/7 201`.

The server listens on `process.env.PORT` and uses `express`.

After the exam the answer sheets are checked once more, and then the marks are shown to all. One document is one paper of one class, with a **row for each student**:

```json
{"_id": "7B Maths",
 "rows": [{"roll": 4, "marks": 31}, {"roll": 9, "absent": true}, {"roll": 11, "marks": 15}]}
```

**In `papers.js`, finish the three functions.** `papers` is the collection.

| Function | What it does |
|---|---|
| `correct(papers, id, roll, marks)` | gives this student these marks; a promise of `true`, or of `false` if the paper or the roll number is not there |
| `showAll(papers, id)` | every row gets `shown: true` |
| `grace(papers, id, from, to)` | marks from `from` up to, but not with, `to` become `to` |

- Everything else stays as it is: other rows, fields and papers.
- The same marks once more: `true`.
- `grace` gives an absent student no marks. `correct` is only used for students who wrote the paper.
- Teachers correct different rows of one paper at the same moment. Every correction must stay.

`server.js` calls them and cannot be changed. Each answer is `200`, or `404` if the paper or roll number is not there:

| Request | Body | Answer |
|---|---|---|
| `GET /papers/7B%20Maths` | | the rows |
| `PATCH /papers/7B%20Maths/rows/4` | `{"marks": 33}` | `{"roll": 4, "marks": 33}` |
| `POST /papers/7B%20Maths/show` | | the rows |
| `POST /papers/7B%20Maths/grace` | `{"from": 14, "to": 17}` | the rows |

**Example.** This last request lifts roll 11 from 15 to 17, and nobody else.

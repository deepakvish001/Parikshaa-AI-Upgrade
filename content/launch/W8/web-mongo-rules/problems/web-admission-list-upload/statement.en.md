In April the block office sends one long list of new students. Last year one wrong row stopped the whole upload, and the clerk typed 140 names by hand. Now the good rows must be saved, and the clerk is told about the others.

**In `upload.js`, finish `addAll(register, rows)`.** `register` is the collection, `rows` the list as it was sent. Every row has an `admissionNo`, and the database refuses a number it already has. Resolve to `{added, refused}`:

- `added`: how many students were saved.
- `refused`: one `{row, why}` for each other row, in any order. `row` is its place in the list **as it was sent**, counted from 1.

| `why` | When |
|---|---|
| `"no name"` | `name` is missing or `""`, whatever the number is |
| `"taken"` | another student has this `admissionNo` |

- A number can also come twice **within the list**. One of the two is saved, no matter which, and the other is `"taken"`.
- If no row can be saved, `added` is `0`: a normal answer, not an error.

`server.js` is ready:

| `POST /register/list` | Answer |
|---|---|
| all saved | `201` |
| some or all refused | `200` |
| not a list, or an empty one | `400` |

**Example.** `R-201` is in the register. Of five rows the third has `R-201` and the fifth no name:

```json
{"added": 3, "refused": [{"row": 3, "why": "taken"}, {"row": 5, "why": "no name"}]}
```

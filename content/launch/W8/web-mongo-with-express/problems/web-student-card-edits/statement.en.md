Parents can correct a student's card: a new phone, another bus stop. Last week a parent sent `feesPaid: true` as well, and it was saved. And when a student left, the card was wiped out, though the office still needs it.

`students.js` shows one document. A student is always sent as `{"id", "name", "cls", "phone", "stop", "house"}`, as the starter does. **Repair the routes in `students.js`:**

| Request | Answer |
|---|---|
| `GET /students` | `200` and all students, in any order |
| `GET /students/:id` | `200` and the student |
| `PATCH /students/:id` | `200` and the student as it is now |
| `DELETE /students/:id` | `204`, no body |

**PATCH**
- Only `phone`, `stop` and `house` can change. Every other field in the body is ignored: never written, and no error.
- A field that is not sent stays as it was.
- A `phone`, `stop` or `house` that is not text, or is empty text: `400`, and nothing changes.
- None of the three sent, or no body: `400`.

**DELETE**
- The document stays in the collection, unchanged but for a new field `leftOn`: a `Date`, the time now.
- For all four routes, a student with `leftOn` is no longer there.

No such student: `404`. The body of a `400` and a `404` is `{"error": "…"}` in your own words.

**Example.** `{"stop": "Lake Road", "feesPaid": true}` gives `200`. The stop is new, `feesPaid` is as before.

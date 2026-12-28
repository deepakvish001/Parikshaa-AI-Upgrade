> **From: Kavita, front desk, Sharma Classes**
>
> On Tuesday Sana Ansari wanted to go from the morning to the evening batch. I pressed **Move**, and the page said "Evening, 6:00 is full". Fine, then she stays, I thought. On Wednesday she was in no batch at all! I moved her back, but her second seat was gone: she sits last. Moving to a batch with free seats always works.
>
> And the notice at the gate: Mrs. Rao and I both had the evening batch open. She saved "Bring the geometry box on Thursday.", then I saved my line about the fees. We both read "Saved". Hers is gone.

**Find out why and repair it.**

| Request | Answer |
|---|---|
| `GET /api/batches` | `200` and the batches by time, each with `id`, `seats`, `students` (`roll`, `name`, in the order of their seats), `notice` and `version` |
| `PUT /api/students/14/batch` with `{"batch": "noon"}` | `200` and `{"roll": 14, "name": "Sana Ansari", "batch": "noon", "slip": "M-…"}` |
| `PATCH /api/batches/evening` with `{"notice": "…", "version": 3}` | `200` and `{"id": "evening", "notice": "…", "version": 4}` |

- Whoever comes new gets the last seat. A full batch: `409`, and all lists stay as they were.
- A student is never in two batches, also when two people move her at once. One of them may get `409`.
- `version` is the one the writer has read. If the notice was saved since: `409` with `error` and the present `notice` and `version`. Of two at once, one is saved.
- A notice has 1 to 120 letters, else `400`. Unknown student or batch: `404`.
- Every refusal has an `error`.

`lib/office.js` cannot be changed. The server listens on `process.env.PORT`; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.

In June the office admits new students, and two clerks type at two computers. Last year three students got the same admission number. The register takes whatever it is sent.

One document of the collection `students`:

```json
{"admissionNo": "2026/118", "name": "Nandini Hegde", "phone": "98450 00118"}
```

An `admissionNo` belongs to one student only, and so does a `phone`. **Finish the two functions in `register.js`:**

- `makeRules(students)` runs at every start, before the first request. The register may be full already, but nothing in it is there twice.
- `admit(students, student)` saves the student and resolves to `null`. If another student has the number or the phone, nothing is saved, and it resolves to the name of that field: `"admissionNo"` or `"phone"`. If both are taken, either name is right.

`server.js` turns this into the answer:

| `POST /students` | Answer |
|---|---|
| the student is saved | `201` |
| something is taken | `409` and `{"error": "…", "field": "phone"}` |
| any other error | `500` |

- Several clerks save the same number at the same moment: exactly one gets `201`.
- The database already refuses a student without a `name`. That error is not "taken": let it go through, so that the answer is `500`.

**Example.** Nandini Hegde has `2026/118`. A new student with this number and a new phone gets `409` with `"field": "admissionNo"`.

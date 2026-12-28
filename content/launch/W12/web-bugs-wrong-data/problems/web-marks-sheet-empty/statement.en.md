> **From: Sunil Deshmukh, maths teacher, Sharma Classes**
>
> We moved to the new marks register this Monday. Asha Kulkarni's father came at 5:30, I opened her sheet, and under her name it said "No marks yet." But in the list of the Algebra test she stands with 38 out of 50, and in Light with 31. I tried other students: every sheet is empty. Then I gave Asha her 44 in Triangles. It said Saved, and now her sheet shows that one mark, but in the Triangles list there is no Asha. The lists of the older tests are right. I will type this week's marks again myself; your copy has everything as it was on Sunday.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `GET /api/students/:id` | `200` and `{"roll": 1, "name": "Asha Kulkarni", "marks": [{"test": "Algebra", "date": "2026-11-08", "marks": 38, "outOf": 50}, …]}`, oldest test first |
| `GET /api/tests/:id` | `200` and `{"title", "date", "outOf", "marks": [{"roll", "name", "marks"}, …]}`, by roll number |
| `POST /api/tests/:id/marks` with `{"student": "<id>", "marks": 44}` | `201` and `{"roll": 1, "name": "Asha Kulkarni", "marks": 44}` |
| `GET /api/students`, `GET /api/tests` | the names and tests with their `id` |

- A student without marks has `"marks": []`.
- One mark for each student in a test: sent again, the new one takes the place of the old one.
- Marks are a whole number from 0 to `outOf`, else `400`.
- An id that belongs to nobody, or is no id at all: `404`.
- Every refusal is `{"error": "..."}`, and nothing is saved.

The server listens on `process.env.PORT`, the database is at `process.env.MONGO_URL`, and there are `express` and `mongodb`.

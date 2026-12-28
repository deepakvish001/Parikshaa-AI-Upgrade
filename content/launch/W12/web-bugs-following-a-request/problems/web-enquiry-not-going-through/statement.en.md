> **From: Kavita, front desk, Sharma Classes**
>
> The new enquiry form went up on Monday. Since then not one parent could send it. They fill in name, phone and course, press **Send enquiry**, and the page says "Something went wrong". I tried it myself with "Neha Verma", "98450 12345" and "Class 10 Maths": the same. The two enquiries from last week are still in the list, so the list is fine. The page itself was tested by the designer, and other sites already send to the same address: what is sent must stay as it is.

**Find out why and repair it.** The server writes every error it meets into its log.

How it should work:

| Request | Answer |
|---|---|
| `POST /api/enquiries` with `{"name": "Neha Verma", "phone": "98450 12345", "course": "Class 10 Maths"}` | `201` and `{"id": 3, "name": "Neha Verma", "phone": "9845012345", "course": "Class 10 Maths"}` |
| `GET /api/enquiries` | `200` and the list, oldest first |

- A phone is kept as its last ten digits: `+91 98450-12345` becomes `9845012345`.
- A phone that is in the list already, however it is typed, gets `409`.
- Without a name or a course: `400`.
- Every refusal is `{"error": "..."}`, and nothing is saved.

The server listens on `process.env.PORT` and uses `express`.

**Fix: filled form refused, classes overfull.** Settings: `settings.txt`, changeable.

> I want to put my daughter into the demo class for Physics. I choose the class, type "Sana Pathan" and "99210 77881", and press **Ask for a place**. The page answers "Name and phone are needed". Both are there!
>
> **And from Leena, front desk, Sharma Classes:** the parents who come here we enter with our own tablet, on the same server, and that works. The tablet must stay as it is. But our demo room has four chairs, and last Sunday seven children stood there. On the page it says "null places left" beside every class.

What the office has set on the server stands in `settings.txt`. The office may change it on any day.

How it should work:

| Request | Answer |
|---|---|
| `GET /api/demos` | `200` and `[{"id": "maths-10", "subject": "Maths", "for": "Class 10", "day": "2026-11-15", "hour": "11:00", "left": 1}, …]`, the next class first |
| `POST /api/demos/:id/requests` with `{"student": "Sana Pathan", "phone": "99210 77881"}` | `201` and `{"student", "phone", "subject", "day", "hour", "call"}`; `call` is the office's phone |
| `GET /api/demos/:id/requests` | `200` and `[{"student", "phone"}, …]`, the first request first |

- `left` is the number of places in a class less the requests for it, and never below 0.
- No place left: `409`. No name or no phone: `400`. No such class: `404`. Each time `{"error": "..."}`, and nothing is saved.
- The page shows `1 place left`, `3 places left` or `Full`. After a request it says `Sana Pathan has a place`, with the day and the office's phone; after a refusal, the server's `error`.

The server listens on `process.env.PORT`, the database is at `process.env.MONGO_URL`, and there are `express` and `mongodb`.

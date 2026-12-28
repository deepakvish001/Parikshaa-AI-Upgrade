Every year a society's admins give their role to new ones and step down. Last year the only two admins removed each other at the same moment, and nobody could make a new one.

**Change the three routes in `committee.js`, so that the society always has at least one admin.**

| Request | Who | Answer |
|---|---|---|
| `PUT /people/:id/role`, body `role`: `admin` or `resident` | admin | `200` and the person |
| `DELETE /people/:id` | admin | `204` |
| `DELETE /me` | anyone logged in | `204` |

```json
{"id": "p1", "flat": "D-204", "name": "Ambika", "role": "admin", "state": "member"}
```

- An admin has the role `admin` **and** the state `member`, not `waiting` or `left`.
- Whoever leaves or is removed stays in the list, with their role and the state `left`.
- `401`: no login, or the sender has left. `403`: not an admin. `400`: any other role. `404`: no such person, or they have left.
- `409`: no admin would remain. Nothing changes. Admins may also send their own id.

Requests at the same moment count as one after the other, in any order. Each finds the list, and its sender, as the one before left them. With only two admins:

- They demote each other: `200`, `403`.
- They remove each other: `204`, `401`.
- Both leave: `204`, `409`.

Errors are `{"error": "…"}`. In `login.js`, `whoIs(req)` promises the sender as they are now, or `null`. Each function of `people.js` takes 15 ms. Packages: `express`, `cookie-parser`. The server listens on `process.env.PORT`.

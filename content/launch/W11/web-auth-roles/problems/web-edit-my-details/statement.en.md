On a society's website one person added `"role": "secretary"` to a request, and was the secretary. The office took the role back, but the open login kept it.

**Repair `people.js` and `who.js`, so that nobody chooses their own role and a role taken away is gone at once.**

| Request | Body | Answer |
|---|---|---|
| `POST /people` | `flat`, `name`, `phone`, `password` | `201` and the person, or `409` for a flat that has signed up |
| `PATCH /me` | `name`, `phone` or both | `200` and the person |
| `PUT /people/:id/role` | `role` | `200` and the person, or `404` |
| `GET /me` | | `200` and the person |
| `GET /people` | | `200` and everybody |

```json
{"id": "p3", "flat": "C-309", "name": "Dorji", "phone": "55013", "role": "resident", "approved": true}
```

- The first two take the fields in the table alone. Any other, such as `role`, `id` or `approved`, and `flat` in the second, gets `400` and changes nothing. So does a value that is empty or not a text.
- A new person is a `resident`, and `approved` is `false`.
- Only the secretary may send the `PUT` and `GET /people`: others get `403`, or `401` without a login. The role must be one of `roles` in `store.js`, else `400`.
- A changed role, name or phone counts from the very next request, also in open logins.

Every error is `{"error": "…"}` in your own words. `store.js` and `only.js` are given. Packages: `express`, `cookie-parser`, `zod` if you like. The server listens on `process.env.PORT`.

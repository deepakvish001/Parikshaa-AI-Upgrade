People join the society's notice board with an email and a password. Today it refuses good passwords, and one person has joined three times by writing the same email in three ways. **Change the two routes in `members.js`** to keep these rules.

| Request | Body | Answer |
|---|---|---|
| `POST /join` | `name`, `email`, `password` | `201` and the member, `400`, or `409` |
| `POST /login` | `email`, `password` | `200` and the member, `400`, or `401` |

**The password**

- When joining, it has 15 to 128 characters, else `400`. At login there is no rule on the length: a wrong password gets `401`.
- It counts exactly as typed. Spaces count, also at the ends. Nothing is cut off or changed.
- There is no rule on the kind of characters. `one red kettles` is a good password.

**The email**

- Spaces at its ends and capital letters make no difference. `  Meera@Example.com ` and `meera@example.com` are one member: a second joining gets `409`, and login works with either.
- It is kept and shown without those spaces, in small letters.

In every answer a member is exactly:

```json
{"name": "Meera", "email": "meera@example.com"}
```

A field that is missing, empty or not a text gets `400`, and so does joining with an email without `@`. That is written already: keep it. Every error is `{"error": "…"}` in your own words.

`hash.js` and `store.js` are given. The server uses `express` and listens on `process.env.PORT`.

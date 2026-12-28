Kavita opens `/appointments?day=2027-01-12`, is asked to log in, and lands on that very day afterwards. That is good. But the login believes whatever it is told: where to go next, and what an email or a password looks like. **Repair `login.js`**; the other files are given.

| Request | Answer |
|---|---|
| `POST /login` with `email`, `password`, `next` | `303` to `next`, and a cookie `sid` |
| `GET /login?next=…`, not logged in | `200`, the form, with `next` in a hidden field |
| `GET /login?next=…`, logged in already | `303` to `next` |

The page sends a form, the phone app sends JSON. Both get the same answers.

**`next`** may only be a path of our own site:

- It is a text that begins with `/`.
- The character after that is neither `/` nor `\`. Browsers read `//pharmacy.example` as another site.
- It has no control characters, such as a tab.

Such a path is used unchanged. For anything else, or no `next` at all, go to `/`. A bad `next` is never an error.

**`email` and `password`** must be texts. If one is missing, a list or an object: `400`. A wrong email or password: `401`. Both have the body `{"error": "…"}` in your own words, and no cookie.

**Example.** `/appointments?day=2027-01-12#7`: `303` to exactly that. `https://pharmacy.example/login`: `303` to `/`.

You may use `express`, `cookie-parser` and `zod`.

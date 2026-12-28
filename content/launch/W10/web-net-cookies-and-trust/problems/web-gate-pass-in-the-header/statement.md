An office has a guard at the gate. Every visitor hands in a slip that says who they are, and names the room they want. A web server does the same with the request header `Authorization`: it holds a **scheme**, one space, and then the proof.

Decide the answer to one request:

1. **Who is it?** Capital and small letters of the scheme do not matter: `basic` is `Basic`.
   - `Basic` and a code. The code is Base64 of `name:password` in UTF-8. A name never holds a colon, so the **first** colon ends the name; everything after it is the password. The name must be known and the password must be exactly the same.
   - `Bearer` and a token. The token must be in the table, letter for letter, and the time must be **smaller** than the token's end time. Then the visitor is the token's owner.
2. If there is no header, another scheme, nothing after the scheme, no colon, a wrong name or password, or an unknown or ended token, the answer is `401`: "I do not know who you are."
3. The person is known, but the path is not in that person's list: the answer is `403`: "I know you, but you may not go there."
4. Otherwise the answer is `200` and the person's name.

Capital and small letters of names, passwords, tokens and paths do matter.

**Base64 hides nothing.** Anyone who sees the header can read the password. That is why such a header should only travel over `https`.

**Write `gateAnswer(header, path, now, users, tokens)`.** `header` is the header's value, or an empty string when there is none. `users` is a `Map` from a name to `{ password, paths }`, where `paths` is a `Set`. `tokens` is a `Map` from a token to `{ name, until }`. Return `"401"`, `"403"` or `"200 name"`.

A `Basic` code in the input is always right Base64. In Node, `Buffer.from(code, "base64").toString("utf8")` reads it.

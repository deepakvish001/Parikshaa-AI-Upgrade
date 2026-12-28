## What I saw first

Two reports, so I took the easier one to see: the food. I signed in as Room 4 with the Network tab open.

- `POST /stay/sign-in`: `200`, with a `Set-Cookie`.
- `GET /stay/bill`: `200`.
- `GET /kitchen/orders`: `401`.

The same guest, the same second, two answers. So I compared the two **requests**. The one to `/stay/bill` has a `Cookie` header, and the one to `/kitchen/orders` has none. The kitchen is not refusing Room 4. It has no way to know who is asking.

## Why the cookie stays at home

The browser decides which cookies go with a request, and it follows what the server said when it set them:

```
Set-Cookie: stay=…; Path=/stay; HttpOnly; SameSite=Lax
```

`Path=/stay` means: send this only to `/stay` and what lies below it. That line comes from `sessions.js`, and it was right as long as everything lived under `/stay`. The kitchen has another address.

## The other report

After Sign out the page is empty, so at first all looks well. But the tablet came back **from a copy**, with the cookie of noon in it. So I did what the copy does: I noted the cookie's value, signed out, and sent the old value again.

```
curl -H "cookie: stay=…" localhost:3000/stay/bill
```

The bill came. In the code, `endSession` told the browser to forget the cookie, and did nothing else. The `Map` on the server, which says "this value is Room 4", still had its line. A cookie is only the ticket's number. As long as our list holds the number, the ticket is good, whoever shows it.

## The repair

Both are in `sessions.js`:

```js
const COOKIE = { httpOnly: true, sameSite: "lax", path: "/" };

export function endSession(req, res) {
  sessions.delete(req.cookies.stay);
  res.clearCookie("stay", COOKIE);
}
```

`endSession` now needs the request as well, to know which sign-in to end, so its call in `routes/stay.js` changes too. Setting and clearing share one `COOKIE`, and that matters: a browser removes a cookie only if the path is the same.

## Why the quick repairs are not enough

- **Only the path.** The kitchen works now, and an old copy opens the kitchen too.
- **Ending every sign-in of the room.** The copy is dead, and so is Mrs Kapoor's phone, though she never signed out there.
- **A second cookie, `room=4`, for the kitchen.** It is a number that anybody can write. `room=2` in the browser's tools, and one orders on Mr Mathew's bill.

One thing to know when this goes live: a browser may still hold the old `/stay` cookie, and it sends the one with the longer path first. This one goes when the browser is closed. If it were kept for weeks, I would give the new cookie a new name.

## How to see it sooner

When one address says "signed in" and another says "not", compare the two requests before you read any code. And test Sign out with the **old cookie**, not with the page: the page only shows that the browser forgot.

## The whole solution

[[code-tabs]]

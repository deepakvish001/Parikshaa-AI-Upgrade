## The idea

A request begins with one line: `GET /books?shelf=Science`. The **method** says what the caller wants to do, the **path** says with what, and the **query** says more about it. A server without a framework is a row of questions on these parts, and each question can end the answer.

## Step by step

**1. Take the address apart.** `req.url` is a text without a host. `URL` only reads whole addresses, so it gets one to complete it:

```js
const { pathname, searchParams } = new URL(req.url, "http://localhost");
```

Now `pathname` is `/books` with or without a query.

**2. The address, then the method.** `404` says "there is nothing here". `405` says "there is something, but not for this method", and `Allow` names the methods that work. So the address must be known before the method matters.

**3. The three cases of a shelf.** `get` gives `null` for a missing name and `""` for an empty one. Both are falsy, but they mean different things: "I ask about no shelf" and "I forgot to choose one".

**4. The signs.** In a query a space travels as `+` or `%20`, a real `+` as `%2B`, a Hindi letter as three codes. `searchParams` has undone all of this before you compare.

**5. The header.** A caller may write `X-Card` or `x-card`, it is the same header. Node keeps the names in small letters, so there is one way to ask: `req.headers["x-card"]`.

The small function `send` writes status, type and body in one place. No answer can forget its content-type.

## Common mistakes

- **`req.url === "/books"`.** True only as long as nobody sends a query.
- **`split("=")` and `decodeURIComponent`.** This turns `%20` into a space but leaves `+` alone, and `New+arrivals` finds nothing.
- **`if (!shelf)`.** It throws the missing and the empty shelf together.

## The whole solution

[[code-tabs]]

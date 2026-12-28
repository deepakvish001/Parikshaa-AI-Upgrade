## The idea

A signature is a seal, not an envelope. It proves that we wrote the cookie; it hides nothing, and it does not say **when** we wrote it. So three things follow. Nothing private goes in. Nothing that changes goes in, because yesterday's cookie has a good seal too. What is left is a long random id; the rides and the phone stay on the server under that id.

## Step by step

**1. The pass.** A `Map` from id to pass. `randomUUID()` gives an id that nobody meets by trying.

**2. All the secrets.** `cookie-parser` takes a list. It signs with the first and tries each of them when it reads:

```js
dayPass.use(cookieParser(process.env.COOKIE_SECRETS.split(",")));
```

That is how a secret is changed without throwing every passenger out: put the new one in front, wait a day until the old cookies are gone, take the old one away.

**3. One gate for both later routes.** A good signature lands in `req.signedCookies`, a changed cookie is `false` there, an unsigned one stays in `req.cookies`. All we ask is: does this signed value name a pass?

```js
const id = req.signedCookies.dayPass;
const pass = passes.get(id);
```

If not, `clearCookie` and `401`. The browser then stops sending a cookie that can never work.

**4. Signed anew.** `cookie-parser` does not say which secret fitted. We need not know: the gate sends the same id again with every good answer, and that is always signed with the first.

## Common mistakes

- **The rides in the cookie.** Everything works, even four rides and the `409`. But who keeps a copy of the first cookie rides for ever: its signature is right.
- **The phone number as the id.** It is signed, yes, and still readable by anyone.
- **`req.signedCookies.dayPass ?? req.cookies.dayPass`.** Meant kindly, but now anybody can write the cookie by hand.
- **Old cookies accepted and never renewed.** The day the old secret goes, those passes die.

In a real shop the pass itself also ends with the day: keep the time of the sale beside the rides. `Max-Age` is only a wish to the browser. And the passes live in a database, so that a restart loses none.

## The whole solution

[[code-tabs]]

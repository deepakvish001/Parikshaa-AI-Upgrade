## The idea

A cookie is a small note. The server writes it once, in the header `Set-Cookie`. The **browser** keeps it and sends it back by itself, in the header `Cookie`, with each request to the right address. So our server remembers nobody: each request brings its own stop. That is why it still works after a restart, and why two people never see each other's stop.

## Step by step

**1. Write the note.**

```js
res.cookie("myStop", board.stop, { ...PLACE, maxAge: HALF_A_YEAR });
```

`path: "/board"` says where it is sent. `maxAge` in Express is in **milliseconds**; the header says it in seconds. Without a `maxAge` the cookie is there only until the browser is closed.

**2. Read it.** `cookie-parser` turns the header into `req.cookies`. Without a cookie `req.cookies.myStop` is `undefined`.

**3. Do not believe it.** The cookie was on the person's computer, and there anybody can change it. It is input, like a body. So one function judges both:

```js
if (typeof code !== "string" || !Object.hasOwn(stops, code)) return null;
```

`Object.hasOwn` asks only for what we wrote into the list. `stops[code]` also finds what every object has from birth, such as `constructor`.

**4. Take it back.** A server cannot reach into a browser. It sends the same cookie again, with a date in the past, and the browser throws it away. A browser tells cookies apart by name **and path**, so the path must be the same as before. With one constant, `PLACE`, the two cannot differ.

## Common mistakes

- **`clearCookie("myStop")` without the path.** It clears a cookie at `/`, which nobody has. The answer is `204`, and the old stop is still there.
- **Seconds in `maxAge`.** The header says `Max-Age=15552`, and the stop is forgotten after some four hours.
- **Checking only in `PUT`.** One old cookie of a closed stop, and `GET /board` answers `500` each morning.
- **`stops[code]` as the test.** `constructor` passes as a stop, with no name and no buses.

## The whole solution

[[code-tabs]]

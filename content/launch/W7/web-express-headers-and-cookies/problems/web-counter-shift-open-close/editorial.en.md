## The idea

The cookie is only a **key**; the shift itself lives on the server. The key is a long random id, so nobody can guess another clerk's. And because the server keeps the shift, the server can end it. The options of the cookie then answer one question each: who may read the key, where does it go, and for how long.

## Step by step

**1. One set of options for both cookies.**

- `httpOnly`: the page's script cannot read the cookie. If a stranger's script ever gets into our page, it cannot carry the key away.
- `sameSite: "strict"`: the browser leaves the cookie out when another site starts the request. A trap page elsewhere cannot close Asha's shift for her.
- `secure`: only over https, so nobody on the same Wi-Fi reads it on the way.
- `path` and `maxAge`: only for `/counter`, and for 8 hours, in milliseconds.

`shift` gets `httpOnly: true` on top. `clerkName` goes without it, since the page's script wants to say "Good morning, Asha Patil".

**2. `secure` follows the place.**

```js
secure: process.env.NODE_ENV === "production",
```

**3. The name.** A cookie's value cannot hold a space. `res.cookie` writes `Asha%20Patil`, and `cookie-parser` turns it back. The page's script does so with `decodeURIComponent`.

**4. Close on both sides.**

```js
endShift(req.cookies.shift);
res.clearCookie("shift", PLACE);
```

The first line ends the shift, the second only tidies the browser. Clearing needs the same `path` as setting.

At work people often take `express-session` for this: it too keeps the data on the server and puts a signed id into the cookie.

## Common mistakes

- **Only clearing the cookies.** Clearing is a request to one browser. A copy of the id, from a shared computer or a log, still opens the counter.
- **Taking the name from `clerkName`.** The page may read this cookie, and anybody may write it. Good for a greeting, never for "who sold this pass".
- **`secure: true` everywhere.** Over plain http a browser may drop the cookie, and the clerk is never logged in.
- **`clearCookie("shift")` without the path.** It clears a cookie at `/` that does not exist.

## The whole solution

[[code-tabs]]

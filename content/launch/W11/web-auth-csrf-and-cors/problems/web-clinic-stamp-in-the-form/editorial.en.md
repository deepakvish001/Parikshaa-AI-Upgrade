## The idea

The cookie goes along by itself, so it cannot show that the patient wanted this. The stamp can: it stands only in our page, and another site cannot read our page. Its usual name is **CSRF token**, and this way of keeping it with the session is the *synchronizer token* pattern.

## Step by step

**1. One stamp for each session.**

```js
session.stamp ??= randomBytes(32).toString("base64url");
```

`??=` makes it once, so every tab shows the same one. `logIn` begins a new session object, and the stamp from before the login is gone with the old one.

**2. Compare without falling over.** `timingSafeEqual` takes the same time wherever the difference lies, so the time tells nothing. But it throws if the two are not equally long **in bytes**. So make both into a `Buffer` first, then compare their lengths. A field that is sent twice arrives as a list; `typeof sent !== "string"` stops it.

**3. One function draws all forms.** `show` adds the stamp and what was typed. The form after a wrong pin gets it as well, or the second try would fail.

**4. One middleware before each POST.** `stamped(noteForm)` refuses with the same form. The patient may have written for ten minutes; a bare "Forbidden" would throw that away.

## Why the login too?

Without a stamp, another page can log the browser in to an account of **its own**. The patient notices nothing, writes a note about her health, and it lands with a stranger.

## Another good way

You can also reckon the stamp: an HMAC of the session id, with a key that only the server knows. Then nothing needs to be kept.

## Common mistakes

- **Only looking whether a stamp is there.** Anyone can send some text.
- **One stamp for the whole server.** Whoever opens our login page has it.
- **A new stamp for each page, forgetting the last.** The first of two tabs stops working.
- **Taking it from the address.** Addresses stay in logs and in the history.

Many frameworks do this for you. The guard on `Sec-Fetch-Site` from the last problem needs no stamp and is enough for many sites today; the stamp also protects where a browser sends neither header. `SameSite` stays on in both cases.

## The whole solution

[[code-tabs]]

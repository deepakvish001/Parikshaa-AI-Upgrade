## The idea

Some requests a page could always send to another site, such as a plain form. The browser sends those at once. For anything more, such as `PUT`, `DELETE`, a JSON body or an `Authorization` header, it asks first. This question is called a **preflight**: an `OPTIONS` request that names the method and the headers to come. Only if the answer allows them does the real request go out.

So there are two answers to get right: the one to the question, and the real one.

## Step by step

**1. Stand first.** The middleware comes before `express.json()` and before `loggedIn`. The preflight has no token, so nothing that asks for one may come earlier. An error of the parser also gets the headers this way, because they are already on `res`.

**2. Headers for every answer.** `Vary` always, and the permission for a listed origin. Without it on a `401`, the app cannot tell "log in again" from "the network is down".

```js
if (req.method !== "OPTIONS") return next();
```

**3. End the question here.** Methods, headers and `Max-Age`, then `204`. For ten minutes the browser need not ask again for the same address.

**4. Show the extra headers.** A page on another origin can read only a few plain headers, such as `Content-Type`. `X-Total-Count` and `Location` must be named in `Access-Control-Expose-Headers`.

## Is this protection?

The preflight asks whether the **page** may send. It does not replace the login: a program outside a browser never asks. That is why the token is still checked on every real request.

And because the app adds the token itself, no other site can make the browser send it. A cookie goes along by itself, a Bearer token does not. So this API needs no `Access-Control-Allow-Credentials`, and no defence against forged forms.

## Common mistakes

- **All the headers, then `next()`.** `loggedIn` answers `401`, and a preflight needs a status from 200 to 299.
- **Headers on `OPTIONS` alone.** The `PUT` is done, but the app cannot read the answer and reports a failure.
- **`*` in `Access-Control-Allow-Headers`.** It does not cover `Authorization`, which must be named.

At work the package `cors` does all this, if it is mounted in the right place.

## The whole solution

[[code-tabs]]

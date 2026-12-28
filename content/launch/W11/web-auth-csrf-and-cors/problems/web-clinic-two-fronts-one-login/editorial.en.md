## The idea

When a page asks another origin with `credentials: "include"`, the browser sends the cookie along. The answer may then hold one person's private data, so the browser wants a clearer yes: **the exact origin** and `Access-Control-Allow-Credentials: true`. A `*` counts as no here.

As soon as the answer differs from origin to origin, every cache on the way has to know. That is the work of `Vary`.

## Step by step

**1. The open door.** `/hours` is the same for all and needs no login. `*` is right, and credentials have no place there.

**2. The door with a list.** Look the origin up in `FRONTS`, whole. Only then send it back, together with the credentials header.

**3. `Vary` before the `if`.**

```js
res.vary("Origin");
```

Say a monitoring program asks for `/doctors` first, without an `Origin`. Its answer carries no permission. If `Vary` does not name `Origin`, the cache gives this copy to our fronts, and both go empty until the copy is old. So the answer **without** permission needs the line as well.

**4. Add, do not replace.** The language step has already put `Accept-Language` into `Vary`. `res.vary` adds a name to the list. `res.set("Vary", "Origin")` wipes the list, and a Hindi reader gets the English copy.

## What must never happen

Sending back whatever origin asks, with credentials, lets any site read the lists of people who are logged in, wherever their browser sends the cookie. A short list of whole origins is the entire protection here.

And CORS does not replace the login. `/appointments` still looks at the cookie, and its `private, no-store` keeps it out of shared caches.

## Common mistakes

- **`*` together with credentials.** The browser refuses, and its console says so.
- **`Vary` only for listed origins.** It works in every test that starts with a front.
- **The credentials header for everyone.** Give it only with a permission.
- **Allowing every name that ends in `clinic.example`.** `other-clinic.example` ends that way too.

The two fronts and the API are the same **site**, so a `SameSite=Lax` cookie travels between them. A front on a quite different domain would not get it.

## The whole solution

[[code-tabs]]

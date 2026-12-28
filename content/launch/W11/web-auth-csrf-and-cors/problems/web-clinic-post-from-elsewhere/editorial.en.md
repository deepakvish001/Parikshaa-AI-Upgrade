## The idea

A cookie says **who** is logged in. It does not say **who pressed the button**. When another page sends the request and the cookie goes along, that is cross-site request forgery (CSRF). So for each change we ask a second question: which page sent this?

The browser answers it. `Sec-Fetch-Site` has four values:

| Value | Sent by |
|---|---|
| `same-origin` | a page of ours |
| `same-site` | another host or port of the same site |
| `cross-site` | another site |
| `none` | no page: the person typed the address or used a bookmark |

`SameSite=Lax` knows only the site. That is why the form on `news.clinic.example` got past it.

## Step by step

**1. Reading is free.** A link from anywhere may open a page. This is safe only because no GET of ours changes anything.

**2. The mobile app.** The danger is a login that the browser adds **by itself**. It never adds a Bearer token, so a request with a token and no cookie borrows nobody's login. As soon as a cookie comes along, the request is checked like any other.

**3. The best sign first, the older one after it.**

```js
if (site !== undefined) return site === "same-origin" || site === "none";
return req.get("Origin") === OUR_ORIGIN;
```

A missing `Origin` is `undefined`, which is not equal to our origin. So "nobody says where it came from" ends in `403` without a line of its own.

**4. Our origin from the settings.** `new URL(SITE_URL).origin` drops the path and the last slash. `Host` holds what the caller or a proxy wrote, so it is no proof.

## Common mistakes

- **`startsWith` on the origin.** `https://www.clinic.example.other.example` begins like ours.
- **Letting it pass when both headers are missing.** A guard that knows nothing must say no.
- **Skipping the check for any `Authorization`.** The browser can add `Basic` by itself, and the cookie is still there.
- **Guarding `POST` alone,** or leaving the login out. Then another page could log the patient into a different account.
- **Refusing only `cross-site`.** `same-site` is what happened here.

Keep `SameSite` as the second wall. One guard before all routes is also safer than a line in each route, because a new route cannot forget it.

## The whole solution

[[code-tabs]]

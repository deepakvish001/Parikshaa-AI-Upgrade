## The idea

**A GET only shows; a POST changes.** Everybody relies on this rule. A mail program opens links to check them, a browser may load a page before the click, and any other site can put our address into a link or a picture. If a GET cancels, all of these cancel.

When another site makes the patient's browser send a request that the patient did not want, it is called **cross-site request forgery** (CSRF).

## Step by step

**1. Split each address in two.** The GET keeps the old address alive and only asks. The POST does the work:

```js
routes.get("/logout", (req, res) => res.send(askPage("Log out?", "/logout", "Yes, log out")));
```

Express sends a `HEAD` to the GET route as well, so it is safe too.

**2. Keep the owner check in both.** `ownVisit` stands before both routes, so another patient's appointment is `404` to look at and to cancel.

**3. Answer the POST with `303`.** It tells the browser to fetch the next page with GET. Reloading that page does not send the form again.

**4. Say when the cookies travel.**

| | A link from another site | A form (POST) or picture on another site |
|---|---|---|
| `Lax` | sent | not sent |
| `Strict` | not sent | not sent |

Patients come from a link in their webmail, which is another site, so `Strict` would show them the login page although they are logged in. Reception never comes from a link, so the strict one costs nothing. `HttpOnly` keeps scripts on the page from reading the cookie.

## Why SameSite alone was not enough

`Lax` still sends the cookie when a link is opened. With the old GET routes, one click on a link elsewhere would cancel. The other way round, a POST alone does not help when the cookie goes with every form. You need both. Later in this chapter we also ask where a request comes from.

## Common mistakes

- **Repairing cancel and forgetting logout.**
- **`routes.all` with "if GET, ask; else cancel".** A `HEAD` falls into the "else".
- **Leaving `sameSite` out.** Browsers do not agree on what a missing one means.
- **Clearing the cookie only.** The session must end on the server.

On a real site, over https, add `secure: true`.

## The whole solution

[[code-tabs]]

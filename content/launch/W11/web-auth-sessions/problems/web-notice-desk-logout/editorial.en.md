## The idea

A login lives in two places. The browser holds a cookie with an id, and the server holds a list that says whose id it is. Logging out has to end **both**.

The browser's half is only a favour to the honest person. Whoever copied the cookie does not ask the browser: they send the id themselves, with any program they like. Only the server can say that this id is over.

## Step by step

**1. Give the cookie its protection.** Each word closes one door:

- `HttpOnly`: scripts on the page cannot read it, so a bad script cannot send it away.
- `Secure`: it travels over HTTPS alone, so nobody on the same Wi-Fi reads it.
- `SameSite=Lax`: another site's form cannot post a notice with it.
- `Path=/` and no `Domain`: it goes to every page of this host, and to no other host.

**2. End the login on the server.** One line does it:

```js
sessions.delete(req.cookies.sid);
```

If the id is unknown, or there is no cookie, `delete` does nothing. So `204` is right in every case, and it tells a stranger nothing.

**3. Take the cookie back.** A browser knows a cookie by its name, its domain and its **path**. Here the logout page is `/desk/logout`. A line without `Path` speaks about a cookie for `/desk`, and the real one, for `/`, stays. So keep the options in one constant and use it both times. `clearCookie` then adds a date in the past.

## Common mistakes

- **Only `clearCookie`.** The page looks logged out, and the copied id still posts notices.
- **`sessions.clear()`.** It passes when you test alone. With two people, one logout throws everybody out.
- **Logging out with `GET`.** A picture on another page can then log you out. An action that changes something is a `POST`.

At work people often use `express-session`, where `req.session.destroy()` is the server's half, and keep the list in Redis or a database. A real server also ends logins that nobody uses for a while, for those who forget to log out.

## The whole solution

[[code-tabs]]

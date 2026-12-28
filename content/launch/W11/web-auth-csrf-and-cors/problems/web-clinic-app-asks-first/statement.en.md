Reception gets a new web app at `https://desk.clinic.example`. Our API is on another origin, and the app shows nothing. Before a request with a token, a `PUT` or a `DELETE`, the browser first asks our server with `OPTIONS` whether it may. That question **carries no token**, so our login answers it with `401`, and the real request is never sent.

**Finish `app.js`.** `WEB_APPS` from `settings.js` lists the origins that may use the API.

**`OPTIONS`, any address, from a listed origin:** `204`, no body, no token needed, and

| Header | Value |
|---|---|
| `Access-Control-Allow-Origin` | that origin |
| `Access-Control-Allow-Methods` | `GET, POST, PUT, DELETE` |
| `Access-Control-Allow-Headers` | `authorization, content-type`, whatever was asked |
| `Access-Control-Max-Age` | `600` |

**Every other request from a listed origin:** the answer as today, and

- `Access-Control-Allow-Origin` with that origin, on errors too: `400`, `401`, `404`;
- `Access-Control-Expose-Headers` with `X-Total-Count, Location`, so that the app may read these two.

**Any other origin, or none:** no `Access-Control-Allow-Origin`. A request with the right token is still served.

Every answer has `Vary: Origin`. No cookies are used, so never send `Access-Control-Allow-Credentials`. Everything but `OPTIONS` still needs the token.

**Example.** `PUT /appointments/2` with the token, `Origin: https://desk.clinic.example` and `{"at": "2027-01-12T12:20"}` gives `200`, `Access-Control-Allow-Origin: https://desk.clinic.example` and

```json
{"id": 2, "patient": "Ramesh Yadav", "at": "2027-01-12T12:20"}
```

You may use `express`. The server listens on `process.env.PORT`.

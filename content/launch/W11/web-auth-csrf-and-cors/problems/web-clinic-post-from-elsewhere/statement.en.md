On the clinic's site every change is a `POST` or a `PUT`, and the login cookie is `SameSite=Lax`. Still, an appointment was cancelled by a form on `https://news.clinic.example`, a page that someone else looks after. For the browser it is the same **site** as ours, so the cookie went along.

**Finish `ownPagesOnly` in `guard.js`.** It runs before everything else, `/login` too. It lets a request go on, or answers `403` with `{"error": "..."}` in your own words; then nothing is changed.

Go through these rules in order. The first that fits decides.

| The request | Result |
|---|---|
| `GET`, `HEAD`, `OPTIONS` | goes on |
| `Authorization: Bearer …` and no `Cookie` header at all: our mobile app | goes on |
| `Sec-Fetch-Site` is `same-origin` or `none` | goes on |
| `Sec-Fetch-Site` has any other value | `403` |
| No `Sec-Fetch-Site`, and `Origin` is exactly our origin | goes on |
| Everything else | `403` |

Browsers write `Sec-Fetch-Site` and `Origin` themselves; a page cannot change them. Older browsers send only `Origin`.

Our origin is the one in `SITE_URL` (`settings.js`), which may have a path: `https://www.clinic.example/booking`. Never take it from `Host`.

**Example.** Kavita is logged in. `POST /appointments/a1/cancel` with `Sec-Fetch-Site: same-site` gives `403`, and `a1` stays `booked`. With `same-origin` it gives `303`, and `a1` is `cancelled`.

You may use `express` and `cookie-parser`. The server listens on `process.env.PORT`.

Some patients found their appointment cancelled, though they had pressed nothing. On this site an ordinary **link** cancels, and another link logs out. Mail programs and other people's pages can open an address without asking the patient, and the patient's cookie may go along.

**Repair `routes.js`.** The reminder mails we have sent hold these addresses, so they must still open:

| Address | `GET` and `HEAD` | `POST` |
|---|---|---|
| `/appointments/:id/cancel` | `200` and a page that asks; nothing is cancelled | Cancels: `303` to `/appointments` |
| `/logout` | `200` and a page that asks; the patient stays logged in | Ends the session, clears `sid`: `303` to `/` |

- Draw both pages with `askPage(question, address, button)`. Its button sends a `POST` to `address`: give it the page's own address, as in `/appointments/a1/cancel`.
- The cancel address, `GET` and `POST` alike: `401` without a login, `404` for an unknown id or another patient's appointment. A second `POST` gives `303` again.
- After logging out, the old session id opens nothing.

**The two cookies**

- `sid`, for patients, who come from a link in their webmail: `HttpOnly`, `SameSite=Lax`.
- `desk`, for reception, who always use their own bookmark: `HttpOnly`, `SameSite=Strict`.

**Example.** Kavita opens `/appointments/a1/cancel`. She sees the question, and her list still says `booked`. She presses the button: `303`, and the list says `cancelled`.

You may use `express` and `cookie-parser`. The server listens on `process.env.PORT`.

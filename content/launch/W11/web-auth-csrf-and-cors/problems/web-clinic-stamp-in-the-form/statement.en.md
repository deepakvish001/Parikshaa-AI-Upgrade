Patients log in and send the doctor a note before the visit. A page on another site can make the patient's browser send a copy of our form. But it **cannot read** our pages. So we put a secret **stamp** into every form, and accept only a request that brings it back.

**Finish `stamp.js` and `routes.js`.**

**The stamp**

- Nobody can guess it, and it belongs to one session (`req.session`). A login begins a new session; the old stamp ends.
- All open tabs work, in any order, more than once.

**Every form** drawn by `loginForm` or `noteForm`, also after an error, gets `{ stamp, typed, status, problem }`. That fills the hidden field `_stamp`. (`X-Form-Token` repeats it, only for the checks.)

**`POST /login` and `POST /note`**

| The request | Answer |
|---|---|
| Brings the session's own stamp, in the field `_stamp` or the header `X-CSRF-Token` | as today |
| None, a wrong one, another session's, sent twice, only in the address | `403`, nothing is done |

A `403` is the same form again, with what was typed and a stamp that works. No stamp, however odd, causes a `500`.

**Example.** Kavita's note comes with `_stamp=from-yesterday`: `403`, and her words are still in the form. She presses Send again: `303` to `/notes`.

You may use `express` and `cookie-parser`. The server listens on `process.env.PORT`.

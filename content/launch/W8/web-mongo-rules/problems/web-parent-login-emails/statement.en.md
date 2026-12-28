Parents log in with their phone. From today a login may also have an email, and with it comes a rule: **two active logins never have the same address.**

`logins.js` shows two documents of the collection `logins`.

- One address can be written in many ways: capital letters, and spaces before or after it, make no difference.
- The parent still sees the email exactly as it was typed, capitals and spaces too.
- A login that is closed (`active: false`) leaves its address free for others.
- Any number of logins may have no email.

**Finish `logins.js`.** `server.js` calls:

- `makeRules(logins)` at every start, before the first request. At the very first start no login has an email.
- `add`, `close` and `open`, which resolve to `true` when it is done. `add` and `open` resolve to `false` when the email is in use; then nothing changes.

You may give the documents more fields of your own; the page does not show them.

| Request | Done | Email in use |
|---|---|---|
| `POST /logins` | `201` | `409` |
| `POST /logins/:id/close` | `200` | |
| `POST /logins/:id/open` | `200` | `409` |

The rule also holds for requests at the same moment.

**Example.** `Wilson.K@Mail.example` has an active login. A new one with `wilson.k@mail.example` gets `409`.

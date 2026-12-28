People of a housing society sign in with their Town ID, so the society keeps no passwords. Last week Meenal opened a neighbour's link and was, unnoticed, signed in as the neighbour. The car number typed then went into the wrong account. **Repair the two routes in `signin.js`.**

1. `GET /signin` answers `302` to `town.page` with the query `response_type=code`, `client_id`, `redirect_uri` and `state`: a random text of 22 or more characters, new each time.
2. Town ID asks the person, then sends the browser to `GET /signin/back` with a `code` and the same `state`.
3. You swap the code for the person with `swapCode`, call `startSession(req, res, person)` and answer `302` to `/me`.

| At `GET /signin/back` | Answer |
|---|---|
| All is right | `302`; then `GET /me` gives `{"townId": "t-104", "name": "Meenal"}` |
| `state` is missing, used before, or not the one this browser got | `400` |
| Right `state`, but `error=access_denied` in place of a code | `403` |
| Right `state`, but `swapCode` throws | `400` |

- Every error is JSON with a text in `error` and signs nobody in or out.
- Only a right `state` leads to `swapCode`.
- Your cookies have `HttpOnly`, `Secure` and `SameSite=Lax`.
- `town.clientSecret` goes to `swapCode` alone, never into an address or an answer.

`settings.js` holds `town`; `town.js` plays Town ID here. `POST /practice/neighbour` gives a link.

Packages: `express`, `cookie-parser`. The server listens on `process.env.PORT`.

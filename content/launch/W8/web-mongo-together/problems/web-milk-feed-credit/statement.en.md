Members of the cooperative buy cattle feed on credit. The credit stands in the collection `accounts`; `_id` is the member's number, the money is in whole paise:

```json
{ "_id": 14, "paise": 50000 }
```

A member may give credit to another one. Every transfer also gets one line in the collection `entries`: `{ "from": 14, "to": 21, "paise": 15000 }`.

At the moment credit gets lost on the way: it is taken from one account and never reaches the other. **Put `transfer(from, to, paise)` in `transfers.js` right.** The other files are read-only. `db.js` gives you `client` and `db`; each call takes 20 ms. When you `throw new Refused(status, message)`, `server.js` answers with it.

**`POST /transfers`** with `{ "from": 14, "to": 21, "paise": 15000 }`:

| Case | Status | Answer |
|---|---|---|
| done | `201` | both accounts after the transfer |
| one of the two accounts does not exist | `404` | `{ "error": "no such account" }` |
| `from` has less than `paise` | `409` | `{ "error": "not enough credit" }` |

```json
{ "from": { "_id": 14, "paise": 35000 }, "to": { "_id": 21, "paise": 17000 } }
```

- If both errors fit, it is `404`. Giving away everything, down to 0, is allowed.
- After a `404` or `409` **nothing has changed**: no account, no entry.
- Many transfers can come at the same moment, also from or to one member. Each gets the answer that is right for it, no account falls below 0, no paisa is lost or made, and `entries` has exactly one line for each `201`.

`GET /accounts` and `GET /entries` are ready and show both collections. `server.js` lets only good bodies through: two different whole numbers and whole paise above 0.

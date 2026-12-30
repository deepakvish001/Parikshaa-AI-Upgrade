The ledger of a small bank. Money moves now, on a day, or every month, and each movement is written down twice.

The server is written. It calls `{{main}}` for every request, and `tick` at its start and each time the day has changed. **You change `{{main}}` and nothing else.**

## What it must do

Money is in paise, a whole number. A day is a text like `"2027-01-31"`.

| Request | Right answer | Refused |
|---|---|---|
| `POST /accounts` with `account`, `lowest` | `201`, `account`, `lowest`, `balance`: 0 | `409` `account_exists` |
| `GET /accounts/:account` | `200`, the same three | `404` `no_such_account` |
| `POST /transfers` with `key`, `from`, `to`, `amount`, and maybe `on`, `every` | `201`, `id` (yours to make), `state`: `"done"`, or `"planned"` with `on` | `409` `key_used` (a known key, other content), `400` `bad_amount`, `404` `no_such_account`, `400` `bad_date`, `409` `too_little_money` |
| `GET /transfers/:id` | `200`, `id`, `from`, `to`, `amount`, `next`: the day it is due or `null`, `runs`: each `day`, `state` | `404` `no_such_transfer` |
| `GET /ledger` | `200`, `total`, `entries`: each `day`, `transfer`, `account`, `amount` | |

If several refusals fit, say the first.

## Rules

1. The account `cash` is there from the start, with `lowest` `null`: it has no limit. Who brings money in gets a transfer from it.
2. A transfer writes two entries: `from` with minus the amount, then `to` with the amount. `entries` stand in that order, and `total`, their sum, is always 0.
3. No transfer takes a `balance` below `lowest`, which may be under 0. Exactly on it is fine.
4. A transfer with `on` waits for that day. If it does not exist or is not after today: `bad_date`. With `every`: `"month"` it runs again each month on the same day, or on the last day of a short month: 31 January, 28 February, 31 March.
5. What is due runs in the order of the days, and on one day in the order it was asked for, also when many days pass at once. Its entries carry the day it was due.
6. If the money is missing on that day, the run is `"failed"` and not tried again. A monthly one goes on next month. Any other run is `"done"`, also that of a transfer without `on`.
7. The same `key` with the same content is one transfer: every answer is the first one, even years later. A refused request leaves its key free.
8. All this holds when many requests come in one moment, and after a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{today}}` | The day it is. The checks move it |
| `{{run}}`, `{{all}}` | One statement that writes, one query. Each takes a moment |
| `{{whole}}` | Several of them in one go: nothing comes between, and all is written or nothing |

A college fest sells tickets. When a student has paid, the payment gateway sends this service a webhook. It may send the same one many times, late, and in any order.

The server is written. It calls `{{main}}` for every request. **You change `{{main}}` and nothing else.**

## An event

The body of `POST /webhooks` is JSON:

| Field | |
|---|---|
| `id` | The event's own id. When the gateway sends an event again, the id is the same |
| `type` | `payment.paid` or `payment.refunded`. The gateway has other types too |
| `payment` | Which payment it is about. One payment can have several refunds |
| `amount` | In paise, a whole number |

The header `x-signature` is the HMAC-SHA256 of the body in hex, made with a secret that only the gateway and you know.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /webhooks` | `200`, `seen`: `false` the first time, `true` for an event you already have | `401` `bad_signature`, `400` `bad_event` |
| `GET /payments/:id` | `200`, `payment`, `paid`, `refunded`, `state` | `404` `no_such_payment` |
| `GET /ledger` | `200`, `entries` in the order they were taken, each with `event`, `payment`, `kind`, `amount`, and `balance` | |

Your code returns the right answer, or `error` with one of those words. The server makes the status of it.

## Rules

1. The signature is of the body **byte for byte**, as it came. If it is wrong or missing, the answer is `bad_signature`, and nothing is kept. Only then is the body read: if it is not JSON, it is a `bad_event`.
2. An event is counted once, however often it comes: also ten times in one moment, also after a restart.
3. Each event of type `payment.paid` sends exactly one receipt. A refund sends none.
4. In the ledger `kind` is `paid` or `refunded`. The `balance` is all that was paid less all that was refunded.
5. A refund may come before its payment. Take it. Until the payment comes, `paid` is 0 and the `state` is `waiting`.
6. Once it is paid, the `state` is `paid` with nothing refunded, `part_refunded` with less refunded than paid, and else `refunded`.
7. An event of another type gets `200` and `seen`: `false`, and leaves nothing behind.

## What you are given

| Call | What it does |
|---|---|
| `{{secret}}` | The secret, a text |
| `{{run}}` | Runs one statement that writes to a SQLite file, with a `?` for each value. Returns how many rows it changed |
| `{{all}}` | Runs one query and returns its rows |
| `{{receipt}}` | Sends a receipt to the student. It takes a moment, and it cannot be called back |

The file outlives a restart. The table that is there is only a start: change it as you like.

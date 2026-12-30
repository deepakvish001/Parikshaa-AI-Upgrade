Friends share the costs of a trip. Each writes down what they paid and for whom, and the service says who owes how much.

The server reads each request and hands it to `{{handle}}` in `{{main}}`. **You change `{{main}}`, and may add files of your own.** Which tables you make is up to you.

## What it must do

All money is in paise, a whole number.

| Request | Right answer | Refused |
|---|---|---|
| `POST /groups` with `group`, `members` | `201`, `group`, `members` | `409` `group_exists` |
| `GET /groups/:group` | `200`, `group`, `members`, `balances`: each `member`, `balance` | |
| `DELETE /groups/:group/members/:member` | `200`, `members` | `404` `no_such_member`, `409` `not_settled` |
| `POST /groups/:group/expenses` | `201`, the expense | `400` `bad_amount`, `404` `no_such_member`, `400` `bad_split` |
| `PUT /groups/:group/expenses/:id` | `200`, the expense | `404` `no_such_expense`, `409` `member_left`, then as above |
| `DELETE /groups/:group/expenses/:id` | `200`, `id` | `404` `no_such_expense`, `409` `member_left` |
| `POST /groups/:group/payments` with `from`, `to`, `amount` | `201`, the same three | `400` `bad_amount`, `404` `no_such_member` |
| `GET /groups/:group/settle` | `200`, `payments`: each `from`, `to`, `amount` | |

A refusal is `error` with its word. If several fit, say the first. An unknown group is `404` `no_such_group` everywhere.

An expense has `paid_by`, `amount` and `how`: `"equal"` with `among`, a list of names (without it, all members), `"shares"` with `shares`, like `{"riya": 2, "aman": 1}`, or `"exact"` with `exact`, the paise of each. The answer has `id` (yours to make), `paid_by`, `amount`, `how` and `parts`: each `member`, `owes`.

## Rules

1. Lists of members are in the order of the alphabet. Names are small letters.
2. Everybody owes their share, rounded down. The paise left over go one each to the first names of `parts`.
3. An `amount` that is not above 0 is `bad_amount`. If `exact` does not add up to it, or nobody is named, it is a `bad_split`.
4. A `balance` is what a member paid less what they owe. Above 0 they get money. All balances add up to 0.
5. `PUT` replaces the whole expense, under the same `id`.
6. To settle: who owes most pays whom most is owed, as much as both allow, until nobody owes. Of equals, the first in the alphabet.
7. A payment moves both balances. It cannot be changed or deleted.
8. Only a member with the balance 0 may leave. An expense with somebody who has left cannot be changed or deleted.
9. All this holds when many requests come in one moment, and after a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{run}}`, `{{all}}` | One statement that writes, and says how many rows it changed. One query. Each takes a moment |
| `{{whole}}` | Several of them in one go: nothing comes between, and all is written or nothing |

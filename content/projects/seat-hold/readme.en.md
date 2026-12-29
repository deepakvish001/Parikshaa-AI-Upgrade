A cinema sells its seats online. When you press a seat it is yours for 5 minutes. Pay in that time and it is sold to you. If you do not, it goes back to everyone.

The server is written. It calls `{{main}}` for every request. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `GET /seats` | `200`, `free`: the seats nobody holds and nobody bought | |
| `POST /holds` with `seat` and `user` | `201`, the hold: `id`, `seat`, `user`, `until` | `404` there is no such seat, `409` somebody has it |
| `POST /holds/:id/pay` | `200`, `seat`, and `state`: `"sold"` | `404` there is no such hold, `410` the hold is over |

Your code returns the right answer, or `error` with one of these words: `no_such_seat`, `seat_taken`, `no_such_hold`, `hold_over`. The server makes the status of it.

## Rules

1. A hold lasts 5 minutes. At the moment `until` it is over.
2. One seat, one person. Also when two people press it in the same moment.
3. A hold can be paid twice. The second answer is the same as the first, even an hour later.
4. A sold seat stays sold after the server restarts. A hold does not have to.

## What you are given

| Call | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. Use it for every question about time: the checks move this clock with `POST /clock`, and no other |
| `{{log}}` | Writes one line down. Every try to hold a seat is written before it is answered |
| `{{read}}` | The list you wrote last, or an empty one |
| `{{write}}` | Keeps a list. It is there after a restart |

The disk takes a moment. While your code waits for it, other requests run.

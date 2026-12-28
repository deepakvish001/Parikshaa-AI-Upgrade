A helper program books seats for a village drama. On the first evening the booking server is overloaded. A helper that asks again at once makes things worse, so ours waits a little longer after each failure.

**Write `knockAgain(method, plan, send)`.**

- `send(time)` sends the request at that time in **milliseconds**. The answer comes back in the same millisecond, as `{ status, after }`. `status` is the HTTP status, or `0` when no answer came at all. `after` is the number of **seconds** in the `Retry-After` header, or `null` when there is no such header. Here only `429` and `503` carry it.
- `plan` is `{ base, cap, tries, last, percent }`.

The first try is at time `0`. After each answer, check these in this order:

1. **Is another try worth it?** After `429` (too many requests) or `503` (server not ready): yes, for every method. After `502`, `504` or `0`: only for `GET`, `HEAD`, `OPTIONS`, `PUT` and `DELETE`, where doing the same thing twice leaves the server as doing it once. With `POST` and `PATCH` a second seat might be booked. Every other status: no. If no, return `final`.
2. If `tries` requests have been sent already, return `tries`.
3. **How long to wait?** After try number `k` (the first is `k = 1`) take `base` doubled `k - 1` times, but not more than `cap`. Of this take `percent[k - 1]` percent, rounded down to whole milliseconds. If the answer has `Retry-After`, wait at least that long, even when it is more than `cap`.
4. If the next try would be later than `last`, return `late`. Exactly at `last` is allowed. Otherwise send at that time.

Real helpers draw the percent by chance, so that a thousand of them do not all come back in the same moment. Here the percents are given. Which answers are worth another try is a choice of each program; these rules are ours.

The program around your function notes the time of each `send`.

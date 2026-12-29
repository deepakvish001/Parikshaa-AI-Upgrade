At ten o'clock the tatkal window opens and everybody taps at once. This service stands in front of the booking site and gives each user their share.

The server is written. It calls `{{main}}` for every request. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Let through | Sent back |
|---|---|---|
| `POST /book` with `user` | `200`, `left`: how many more tries the user has right now | `429`, `error`: `"too_many"`, and `wait` |
| `POST /search` with `user` | `200`, `left`: how many tokens are left in the bucket | `429`, `error`: `"too_many"`, and `wait` |

Your code returns `left`, or `wait`. The server makes the rest, the header `retry-after` too.

`wait` is in seconds, a whole number, rounded up. A user who waits that long and does nothing else gets through.

## Rules

1. **Booking.** A user gets `max` tries in any `ms` milliseconds. A try stops counting when it is exactly `ms` old. For a traveller that is 3 tries in 60 seconds.
2. **Searching.** A user has a bucket of `size` tokens, full at first. A search takes one. One token comes back every `everyMs` milliseconds, counted from when the bucket stopped being full, and the bucket never holds more than `size`. For a traveller that is 5 tokens, and one more every 2 seconds.
3. A request that is sent back costs nothing: it is not a try, and it takes no token.
4. Every user is counted alone, and booking and searching apart.
5. Not everybody has the same rule: a travel agent has another. Ask for it at every request.
6. All this holds too when many requests come in the same moment.

## What you are given

| Call | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. This clock stands still until the checks move it with `POST /clock`, so your waits are exact |
| `{{rule}}` | The rule of a user: `book` with `max` and `ms`, `search` with `size` and `everyMs` |

The rule comes from another office and takes a moment. While your code waits for it, other requests run. Nothing has to outlive a restart.

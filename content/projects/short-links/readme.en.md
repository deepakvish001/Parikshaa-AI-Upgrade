Short links for the college notice board. Somebody brings a long address, gets a short code for the poster, and the code stops working when the event is over.

The server is written. It calls `{{main}}` for every request. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /links` with `owner`, `url`, `days`, and perhaps `code` | `201` for a new link, `200` for one that was there: `code`, `url`, `ends` | `400` `bad_code`, `409` `code_taken` |
| `GET /go/:code` | `302`, header `location`: the long address | `404` `no_such_link`, `410` `link_ended` |
| `GET /links/:code` | `200`, `code`, `url`, `owner`, `visits`, `ends`, `live` | `404` `no_such_link` |

The server makes the status and the header from what your code returns. The comments in `{{main}}` show the shape.

## Rules

1. `ends` is the time of making plus `days` whole days, in milliseconds. A link is live while the time is smaller than `ends`. At `ends` it is over.
2. Only an opening that leads to the long address is a visit. `GET /links/:code` counts nothing and still answers after the end, with `live` false.
3. Without `code` the box draws one. The box forgets what it gave out, so it may draw a code that somebody has. Then draw again.
4. A `code` that a person chooses has 3 to 20 signs: small letters `a` to `z`, digits, and `-`. Anything else is `bad_code`. One that is in use is `code_taken`.
5. A code belongs to one link for ever, also after the link ended. It is on old posters.
6. When the same `owner` asks for the same `url` and their link is still live, the answer is that link with `200`, whatever `days` or `code` the new request has. Only `bad_code` comes before this.
7. All this holds too when many requests come in the same moment.

Requests always have the fields shown, so you need not check for missing ones.

## What you are given

| Call | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. This clock stands still until the checks move it with `POST /clock` |
| `{{draw}}` | A short code from the box. It takes a moment, and other requests run meanwhile |

Nothing has to outlive a restart.

All day the teams on the mountain call the club by radio. `GET /api/radio` collects the calls and answers when the day is over. The families at home would like to hear each call when it is made.

**Rewrite `app/api/radio/route.ts`.** `openRadio()` in `lib/radio.ts` is ready. It switches a radio on. `next()` waits for the next call and gives `null` when the day is over, and `close()` switches the radio off.

- Each call is sent **as soon as it is made**, before the next one is there. It is one line: the call as JSON, then `\n`.

```
{"team":"ridge","text":"We are at the big rock"}
```

- The header `content-type` is `application/x-ndjson`, and `cache-control` is `no-store`.
- With `?team=lake` only the calls of that team are sent. A team without calls gets an answer without lines.
- When the radio fails in the middle, `next()` throws. The calls until then have been sent. One more line follows, `{"error":"The radio has gone silent"}`, and the answer ends in good order. What the error itself says is not for the families.
- No radio may stay on for nothing: it is closed at the end of the day, after a failure, **and when the listener leaves early**.

To try it: `GET /desk` tells how many radios are on, `{"on": 0}`. `GET /listen` shows what has come before the second call was made.

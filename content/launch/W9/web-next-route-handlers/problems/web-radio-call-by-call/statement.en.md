**Rewrite `app/api/radio/route.ts` so that each call is sent as soon as it is made.** Today `GET /api/radio` collects all calls and answers when the day is over. `openRadio()` in `lib/radio.ts` is ready. It switches a radio on. `next()` waits for the next call and gives `null` when the day is over; `close()` switches the radio off.

- Each call is sent **before the next one is there**, as one line: the call as JSON, then `\n`.

```
{"team":"ridge","text":"We are at the big rock"}
```

- The header `content-type` is `application/x-ndjson`, and `cache-control` is `no-store`.
- With `?team=lake` only that team's calls are sent. A team without calls gets an answer without lines.
- When the radio fails in the middle, `next()` throws. The calls until then have been sent. One more line follows, `{"error":"The radio has gone silent"}`, and the answer ends in good order. The error's own message is not for the families.
- No radio may stay on for nothing: it is closed at the end of the day, after a failure, **and when the listener leaves early**.

To try it: `GET /desk` tells how many radios are on, `{"on": 0}`. `GET /listen` shows what came before the second call was made.

**Write the class `TapLimiter`, which allows or rejects each client's request using a token bucket.** Each client has a bucket of **tokens** that refills all the time, and each request costs some.

- `new TapLimiter(b, r, s)`: a bucket holds at most `b` tokens, and `r` tokens run into it every `s` seconds, **evenly**: with `r = 2` and `s = 8` it is a quarter of a token each second. Parts of tokens count exactly; nothing is rounded.
- `ask(time, client, cost)` is one request, at the second `time`. It returns a string:
  - `never` when `cost` is more than `b`. Even a full bucket could not pay.
  - `ok` when the client's bucket holds at least `cost` tokens now. The tokens are taken out.
  - `429 w` otherwise. The number `429` is the HTTP status for "too many requests", and `w` is what the server would write into the `Retry-After` header: the smallest whole number of seconds after which the same request would be allowed, if the client asks for nothing else until then.

Only `ok` takes tokens out. Each client has an own bucket, which is full at the client's first request. The times never go down, and several requests may come in the same second.

The program around the class makes one `TapLimiter` for each case and calls `ask` for each request.

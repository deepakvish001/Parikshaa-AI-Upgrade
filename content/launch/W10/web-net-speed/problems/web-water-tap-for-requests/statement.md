In a colony every house has its own water bucket under a thin tap. Water runs in all the time, but a full bucket stays full. Who wants more water than the bucket holds must wait.

Many web servers hold back greedy clients in the same way. This is one common method among several. Each client has a bucket of **tokens**, and each request costs some.

**Write the class `TapLimiter`.**

- `new TapLimiter(b, r, s)`: a bucket holds at most `b` tokens, and `r` tokens run into it every `s` seconds, **evenly**: with `r = 2` and `s = 8` it is a quarter of a token each second. Parts of tokens count exactly; nothing is rounded.
- `ask(time, client, cost)` is one request, at the second `time`. It returns a string:
  - `never` when `cost` is more than `b`. Even a full bucket could not pay.
  - `ok` when the client's bucket holds at least `cost` tokens now. The tokens are taken out.
  - `429 w` otherwise. The number `429` is the HTTP status for "too many requests", and `w` is what the server would write into the `Retry-After` header: the smallest whole number of seconds after which the same request would be allowed, if the client asks for nothing else until then.

Only `ok` takes tokens out. Each client has an own bucket, which is full at the client's first request. The times never go down, and several requests may come in the same second.

The program around the class makes one `TapLimiter` for each case and calls `ask` for each request.

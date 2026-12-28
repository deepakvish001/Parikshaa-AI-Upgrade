At a railway station people ask the enquiry counter for the address of a name such as `parcel.example`. The clerk can phone the head office, the **server**, but that is slow. So the clerk remembers answers for a while. Computers do the same with the answers of the DNS.

With each address the server also gives a **TTL** ("time to live"): for how many seconds the answer may be remembered.

**Write the class `NameCache`.**

- `new NameCache(askServer)` starts with an empty memory. `askServer(name)` phones the server and returns an object `{ address, ttl }`, what the server holds for that name **at this moment**.
- `answer(time, name)` returns one string.
  - If an answer for this name was remembered at second `s` with the lifetime `ttl`, and `time < s + ttl`, use it **without** calling `askServer`. Return the address, the word `cache` and the seconds left, `s + ttl - time`: for example `192.0.2.7 cache 40`.
  - Otherwise call `askServer` **once**. Return the address and the word `server`: for example `192.0.2.7 server`. Remember this answer from the second `time` on, in place of an older one for the same name. An answer with `ttl` equal to `0` is good for this one question only and is never remembered.

Using a remembered answer does not make it live longer. The server's data may change at any time; nobody tells the clerk, so a remembered answer is used until its time is over, even when it is old by then.

The program around the class plays the events in order. `SET` changes what the server holds, `ASK` calls `answer`. It counts the calls of `askServer`.

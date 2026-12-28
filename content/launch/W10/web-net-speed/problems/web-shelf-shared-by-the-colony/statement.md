A colony shares one newspaper shelf. Who wants a page looks there first; only if needed the **origin**, the press, is asked. Shared web caches work like this. We leave out many rules of the real ones and give each lifetime directly in seconds.

**Write the class `Shelf`.** `new Shelf(askOrigin)` starts empty.

**`askOrigin(url, headers, tag)`** asks the origin now. `tag` is the tag of the stored answer you want checked, or `null`. The reply holds `status`, `tag`, `life`, `swr`, `vary`:

- `200`: a whole answer. Its `tag` names this version.
- `304`: what you hold under `tag` is still right. No page is sent.

**`get(time, url, headers)`** is a reader's request at second `time`. `headers` is an object from header names to values.

`vary` is an array of header names. A stored answer **matches** a request when the URL is the same and every header named in its `vary` has the same value in this request as in the request it was stored for; missing matches only missing. So one URL can have several stored answers. When `vary` is `["*"]`, nothing ever matches: do not store such an answer.

Let `age` be the seconds since the matching answer was stored or last renewed. Return a word and the tag you give the reader, such as `hit v1`:

1. `age < life`: give the stored answer, do not ask. Word `hit`.
2. Otherwise, `age < life + swr`: give the **old** answer at once, word `stale`, and in the same second ask the origin with its tag, for later readers.
3. Otherwise ask with its tag. Reply `304`: word `304`, same tag. Reply `200`: word `miss`, new tag.
4. No match: ask with `null`. Word `miss`.

Ask at most once in a `get`. A `200` is stored and replaces the answer that matched. A `304` renews it: it keeps its tag, gets `life` and `swr` from the reply, and its age starts again at 0.

**`sent(url, status)`** is called after a reader's `PUT`, `POST` or `DELETE` to `url` got this status from the origin. With 200 to 399 throw away **all** stored answers of exactly this URL; otherwise change nothing.

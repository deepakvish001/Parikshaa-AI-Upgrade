A ration office has moved. A notice on its door says "now at the school", and the school has a notice too. Web servers do the same: some answers say "ask there instead", and the browser goes on by itself. Play the browser.

**Addresses** are full: `http://` or `https://`, a host with maybe a port, then a path that begins with `/`. The part before that path is the **origin** (`https://a.test`, `http://b.test:81`). Two origins are the same only when these texts are equal. All addresses are written in one fixed way, so equal texts mean equal addresses.

A **table** lists what some addresses answer: a status and a location, which may be missing. An address that is not in the table answers `200` without a location. The answer does not depend on the method.

A **request** has a method, an address, a body or none, and a pass (the `Authorization` header) or none. Send it and look at the answer:

1. If the status is `301`, `302`, `303`, `307` or `308` **and** there is a location, it is a redirect. Every other answer is final, also another `3xx` status with a location.
2. At most **20** redirects are followed. If the answer after the 20th is a redirect again, the result is `too many`.
3. The method may change to `GET`: with `301` and `302` only when it is `POST`; with `303` when it is neither `GET` nor `HEAD`; with `307` and `308` never. When the method changes, the body is dropped.
4. The new address is the location. If that begins with `/`, the origin in front stays the one of the address that answered.
5. If the new origin is not the same as the old one, the pass is dropped.
6. Send the request again as it now is. What was dropped never comes back.

**Write `followAll(table, requests)`.** `table` holds arrays `[address, status, location]` (`location` is `null` when missing), `requests` holds arrays `[method, address, hasBody, hasPass]`. Return one entry for each request: `null` for too many redirects, otherwise `[status, method, address, hasBody, hasPass]` of the request that got the final answer.

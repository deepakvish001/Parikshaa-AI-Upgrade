A school's result page wants to show marks that lie on the board's data server. The page's script sends a request there. The browser sends it, but it hands the answer to the script only if the board's server allows it. You play the browser.

**Origin.** The origin of an address is its scheme, host and port. Written as text it is `scheme://host` in small letters, plus `:port` only if the port is not the scheme's own (`80` for `http`, `443` for `https`). If the page and the requested address have the same origin, the result is `same origin` and nothing else is checked.

**Simple or not?** Between two origins a request is simple if both hold:

- Its method is exactly `GET`, `HEAD` or `POST`.
- Every header the script added is harmless. Harmless are `Accept`, `Accept-Language` and `Content-Language`, and also `Content-Type` if its value, read up to the first `;`, without spaces around it and without case, is `application/x-www-form-urlencoded`, `multipart/form-data` or `text/plain`.

Header names are always compared without case. (Real browsers also look at the length and the signs of the values. We leave that out.)

**The origin check** for a reply of the server:

- `Access-Control-Allow-Origin` must be there. It must be exactly the text of the page's origin, or exactly `*`; but `*` is not enough if the request is sent with credentials (cookies or a login).
- With credentials, `Access-Control-Allow-Credentials` must also be exactly `true`.

**The preflight.** If the request is not simple, the browser first asks the server for permission with a small request of its own. The reply to it must pass all of these:

1. Its status is from `200` to `299`.
2. It passes the origin check.
3. The method is `GET`, `HEAD` or `POST`, or it stands in the list `Access-Control-Allow-Methods`. Methods are compared **with** case.
4. Every header that is not harmless stands in the list `Access-Control-Allow-Headers`.

Both lists have commas between their entries; spaces around an entry do not count. Without the header the list is empty. In a request without credentials an entry `*` stands for every method or every header, except `Authorization`: that name must be written out. With credentials `*` has no special meaning.

If one of the four fails, the result is `blocked: preflight` and the real request is never sent.

**The real answer** must then pass the origin check. If not, the result is `blocked: answer`. Its status does not matter. If it passes, the result is `allowed` for a simple request and `allowed after preflight` for the others.

**Write `mayRead(page, request, preflight, answer)`.** It returns the result as text. `page` is the page's address. `request` is `{method, url, credentials, headers}` with `credentials` `true` or `false` and `headers` an array of `[name, value]`. `preflight` is `{status, headers}` and `answer` is `{headers}`; here `headers` is a `Map` from header name **in small letters** to value. The input always gives both replies, also when the browser would never get that far.

The program around your function reads the cases and prints the results.

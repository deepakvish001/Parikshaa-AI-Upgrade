A village puts its notice board on the web. A small server keeps the notices, each with a number, and answers **requests**. A request has a method, a path and sometimes a text.

There are two kinds of good paths: `/notices` is the whole board, and `/notices/N` is notice number `N`, where `N` is a whole number from 1 up without extra zeros in front. Every other path is unknown and gets status `404`, whatever the method is.

**The board, `/notices`**

- `GET`: `200`. The body is the number of notices now on the board, like `3`.
- `POST` with a text: puts up a new notice, `201`, with the header `Location: /notices/N`. Its number `N` is one more than the largest number **ever** used on this board, also by notices now gone. On a fresh board it is 1.

**One notice, `/notices/N`**

- `GET`: `200` with the notice's text as the body.
- `PUT` with a text: `201` if there was no notice `N` until now, `200` if its text was replaced.
- `DELETE`: takes the notice down, `204`.
- `GET` and `DELETE` give `404` if there is no notice `N`.

**For both**

- `HEAD` gives the same status and header as `GET`, but no body.
- A `200` answer to `GET` or `HEAD` has the header `Content-Length: L`, where `L` is the number of letters in the `GET` body.
- Any other method on a good path gives `405`, even if no notice `N` is there. The header is `Allow: GET, HEAD, POST` for the board and `Allow: GET, HEAD, PUT, DELETE` for one notice.

A text may be empty; the notice is still there. Headers not named above are left out here, though a real server sends more of them.

**Write the class `Board`** with the method `answer(method, path, text)`. It returns `{ status, header, body }`: a number and two strings, each `""` if there is none. The program around your class makes one board, sends it the requests in order and prints.

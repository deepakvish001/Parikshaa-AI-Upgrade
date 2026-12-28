At a tea stall the kitchen sends its answers down one pipe, one behind the other, without a pause. The paper comes out in pieces torn at any place. The boy at the counter must know where each answer ends.

A browser that sends several requests over one connection has the same work. The answers come back in the order of the requests, but the text arrives in **pieces** cut anywhere: inside a word, between `\r` and `\n`, with several answers in one piece, or empty. All text is ASCII, so one letter is one byte. Every line named below ends with `\r\n`.

An answer is a status line `HTTP/1.1 200 OK` (the status is the number after the first space), then header lines `Name: value`, then an **empty line**, then maybe a body. Header names, and the value `chunked`, may come in capital or small letters. The first of these rules that fits says where the answer ends:

1. The status is `100` to `199`, `204` or `304`, or the request's method was `HEAD`: there is **no body**, whatever the headers say. The answer ends with the empty line.
2. There is a header `Transfer-Encoding: chunked`: the body comes in **chunks**. A chunk is a line with its size as a hexadecimal number (`1f` or `1F` is 31, zeros may stand in front), then exactly that many letters, then `\r\n`. In the size line a `;` and more text may follow the number; skip that. A chunk of size `0` has no letters and no `\r\n` of its own: after its size line come zero or more trailer lines, to be skipped, and an empty line. With that the answer ends. The body is all chunks joined.
3. There is a header `Content-Length: n`: the body is the next `n` letters, `n` may be `0`.

Every answer here fits one of the three. The body may hold anything, also `\r\n` or text that looks like an answer.

An answer with a status from `100` to `199` is only a word in between: it uses up **no request**, and the real answer to the same request is still to come.

**Write the class `ReplyReader`.** `new ReplyReader(methods)` gets the methods of the requests in order. `feed(text)` takes the next piece and returns an array of the answers that **end in this piece**, in order, each as `{ status, body }` with a number and a string; the ones from `100` to `199` are returned too, with an empty body. The last answer may stay unfinished.

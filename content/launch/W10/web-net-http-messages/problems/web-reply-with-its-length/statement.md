A tiffin service sends its menu to phones in many scripts: `₹40`, `தோசை`, `🍛`. The program on the phone must know where the menu ends, so the reply names its length in front.

An HTTP/1.1 reply is one text, built in this order:

1. the **status line**: `HTTP/1.1`, a space, the status number, a space, the reason;
2. the given headers in their order, each as name, `:`, one space, value;
3. one more header, `Content-Length`, whose value is the number of **bytes** of the body, written in UTF-8;
4. an empty line;
5. the body, exactly as it is, with nothing after it.

Every line of parts 1 to 4 ends with the two characters `\r` and `\n`; the empty line is just these two.

In UTF-8 a character takes 1 to 4 bytes: up to code point 127 it is 1, up to 2047 it is 2, up to 65535 it is 3, above that 4. So `A` takes 1 byte, `é` 2, `₹` 3 and `🍛` 4.

Some replies carry no body:

- With status `204` or `304`, leave out part 3 **and** part 5, whatever the method is. (For 304 the standard also allows the length; here we never send it.)
- Otherwise, when the request's method is `HEAD`, leave out part 5 only. The length is still that of the body which `GET` would get.

An empty body has the length `0`.

**Write `writeReply(method, status, reason, headers, body)`.** `status` is a number, `headers` an array of pairs `[name, value]`, the others are strings. Return the whole reply as one string. The program around it prints your string in JSON form, so a line end shows as the four letters `\r\n`.

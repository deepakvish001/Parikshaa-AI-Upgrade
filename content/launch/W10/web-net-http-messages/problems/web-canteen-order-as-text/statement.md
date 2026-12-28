Students order from the college canteen on a web page. When someone taps "Order", the browser sends the canteen's computer a **request**. In HTTP/1.1 a request is made of plain lines of text:

1. The first line has three parts with one space between them: the **method** (what to do, like `GET` or `POST`), the **target** (which thing), and `HTTP/1.1`.
2. Then come the **header lines**, one below the other. Each one is a name, `:`, a space and a value, like `Host: canteen.test`.
3. Then comes one empty line. It ends the headers.
4. Everything after that empty line is the **body**, whatever it looks like. There may be no body.

The target begins with `/`. If it has a `?`, the text before the first `?` is the **path** and the text after it is the **query**. Without a `?` the whole target is the path.

**Write `readRequest(lines)`.** `lines` is an array with the lines of one request. Return an array of five things: the method, the path, the query, the value of the `Host` header, and the number of header lines. If there is no query, or nothing stands after the `?`, the query is `-`.

To keep it small, every request here is well formed, and exactly one header has the name `Host`, written just like that. The program around your function reads the input and prints.

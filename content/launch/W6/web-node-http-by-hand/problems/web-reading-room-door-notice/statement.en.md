The village reading room has a notice on its door. Now people want to read it from home, in a browser. **Finish `server.js`** so that everyone who asks gets the notice. Its words are in `notice.js`, which you cannot change.

A **server** is a program that does not end: it waits, and answers whoever asks. These parts are written already:

- `createServer(...)` makes the server. The function inside it runs once for **every request**. `req` is the request, what the caller asks; `res` is the response, your answer.
- `server.listen(process.env.PORT)` starts the waiting. The port is the server's door number, and the machine gives it to you in `PORT`. Leave this line as it is.

Today the answer is `404`, "not found". Your answer has three parts:

| Part | What it must be | How |
|---|---|---|
| Status | `200`, all is well | `res.writeHead(status, headers)` |
| Header `content-type` | `text/plain; charset=utf-8` | in the same call, as an object: `{ "name": "value" }` |
| Body | the text `notice`, exactly | `res.end(text)`, which also ends the answer |

Every address gets the same answer: `/`, `/timings`, any other. The librarian may put another notice into `notice.js`, in Hindi too. The server goes on after each answer, ready for the next caller.

The body for the notice of today:

```
Reading room: open 9 am to 7 pm.
Reading is free. A locker costs ₹5 a day.
```

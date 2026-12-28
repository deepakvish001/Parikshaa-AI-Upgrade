Parents ask the help desk's API about water points, doctors and buses. When something breaks, their phone shows a stack trace with our folder names, and our log stays empty. **Rewrite the error handler in `server.js`.** The routes in `help-desk.js` are ready; some things behind them are broken. The server listens on `process.env.PORT`.

**A refusal** is an error with a `status` from 400 to 499. The caller gets it and `{"error": "<its message>"}`, and nothing is written to the log.

**A fault** is everything else that is thrown. The caller gets `500` and only this:

```json
{"error": "Something went wrong", "ref": "…"}
```

`ref` is a text of your own making. A parent reads it out, and we find the fault in the log. So no two faults have the same `ref`, not even after a restart.

For each fault the log holds, in any form:

- the same `ref`, the method and the address
- the error's message and its stack
- the message of its `cause`, if it has one

A text, a plain object or `null` may be thrown instead of an `Error`. The answer is the same, and the log holds the text, or the object's fields.

None of this depends on `NODE_ENV`.

**Example.** `GET /water-points/9` gives `404` and `{"error": "There is no water point 9"}`.

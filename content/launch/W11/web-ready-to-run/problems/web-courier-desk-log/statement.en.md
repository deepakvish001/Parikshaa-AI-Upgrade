"My parcel was refused at ten past four," says a customer. The log has a thousand lines, and nobody knows which are hers. **Finish `log.js` and the log in `server.js`.** The routes work already. `shelf.js` writes its own lines with the `log` it is handed.

**Every line** is one JSON object, printed with `print(line)` from `print.js`:

```
{"level":"info","time":"2026-12-28T10:40:07.512Z","message":"parcel weighed","requestId":"desk-7","to":"Surat","grams":900}
```

`level`, `time` (now, as here), `message`, `requestId`, then the fields that were handed over.

**The request's id**

- The caller may send it in `X-Request-Id`: 1 to 40 letters, digits or `-`. Otherwise make a new one.
- Every answer gives it back in `X-Request-Id`.
- All lines of a request hold its id, those of `shelf.js` too, also when several run at once.

**The lines of `server.js`**, and no others:

- For each request, once it is answered: message `request`, with `method`, `path` (without `?` and what follows), `status`, and `ms`, a whole number. The level is `info`, from status 400 `warn`, from 500 `error`.
- Before it, when the answer is `500`: level `error`, message `failed`, and the error's message in `error`.

**No password and no token in the log.** Any field named `password` or `token`, however deep, holds `"[hidden]"`. A body that is not JSON and an unknown address have their line too. You may use `express`.

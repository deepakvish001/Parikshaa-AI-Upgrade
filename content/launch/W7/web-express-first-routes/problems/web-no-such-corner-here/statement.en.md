The reading room's app sometimes asks for corners that do not exist. Express then sends a page of HTML, which the app cannot read. **Finish `server.js`** with two things. The routes `GET /` and `GET /corners` are ready and must go on working.

**1. The bell.** `POST /bell` calls the librarian. It answers status `202` with the text `Accepted`: she has heard it and will come later. `res.sendStatus(202)` does all of this, since it sends a status and the status's own name as the text.

**2. Every other request.** An address that nobody has, or a known address with a method that it does not have, gets status `404` and this JSON. For `GET /maps?floor=2`:

```json
{"error": "No such corner", "method": "GET", "path": "/maps"}
```

- `error` is always these words.
- `method` is what was asked: `req.method`.
- `path` is the address **without its query**. Express has it ready as `req.path`.
- So `POST /corners` gets `{"error": "No such corner", "method": "POST", "path": "/corners"}`.

`app.use((req, res) => { ... })`, without an address, runs for every request that reaches it. Express goes through the file from the top, and a request that has been answered goes no further.

The server uses `express` and listens on `process.env.PORT`.

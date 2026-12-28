The village library of Sonpur wants to answer the three questions that people ask on the phone all day. **Finish `server.js`** so that these addresses answer:

| Request | Answer |
|---|---|
| `GET /` | `Welcome to the Sonpur village library` |
| `GET /hours` | `Open 8 am to 8 pm, closed on Monday` |
| `GET /fee` | `A library card costs ₹30 a year` |

Each answer has status `200`, the content type `text/html`, and exactly this text.

This server uses **Express**, a package on top of Node's own `http`. You need two calls:

- `app.get("/hours", (req, res) => { ... })` is a **route**: when a `GET` for `/hours` comes, Express runs your function. You do not compare `req.url` yourself.
- `res.send("...")` sends the text and ends the answer. It also writes the status `200` and the content type.

The route for `/` is already there, but its text is wrong. `app.listen` is there too: the server listens on `process.env.PORT`.

**What Express does by itself**

- `GET /hours?from=poster` is answered like `GET /hours`.
- Any other address, such as `/canteen` or `/hours/today`, and any other method, such as `POST /fee`, gets `404`. Write nothing for it.

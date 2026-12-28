## The idea

An answer must not promise more than the server knows. `200` or `201` says "it is done". When the work comes later, the honest status is **`202 Accepted`**: "I have taken your request, I have not done it". But then the caller needs a place to ask how it goes. So the waiting work becomes a thing with its own address, here a **print**, and `Location` says where it is.

## Step by step

**1. Take the order.** `addPrint` comes back at once, long before the paper does:

```js
res.status(202).location(`/prints/${print.id}`).json(toAnswer(print));
```

**2. Tell the state.** `GET /prints/:id` answers `200` in all three states, even for a failed print. The question was "how is print 3?", and that question was answered well. The bad news stands in `status`.

**3. Translate the record.** The printer says `state`, `certificateId` and `problem`; our API says `status`, `certificate` and `reason`. One function, `toAnswer`, does this for both routes, so they can never differ. The link uses `certificateId`, not the number of the print: after one failed print the two no longer match.

**4. The wrong method.** An address we know, asked with a method it does not have, is not "not found". It is `405`, and the header `Allow` must name what does work. `app.route(...)` keeps all the methods of one address together, and `.all(...)` at its end gets whatever is left over:

```js
app.route("/prints").post(takeOrder).all(only("POST"));
```

Express answers `HEAD` with the `GET` route by itself. So where `GET` works, `HEAD` stands in `Allow` too.

**5. The unknown address.** After all routes, one `app.use` answers `404`. It must be the last, or it would answer for everyone.

## Common mistakes

- **Keeping the `POST` open until the paper is out.** On a phone the line breaks first, and the coach sends the order again.
- **`404` or `500` for a failed print.** The print is there, and your server is well.
- **One `Allow` for the whole API.** It belongs to the address. At `/prints` it must not name `GET`.
- **`405` as the last handler of the app.** Then an address that never existed is told to try another method.

At work the queue is often kept in a tool such as BullMQ or in a table of the database, so that a restart loses nothing. The caller still sees just this: `202`, an address and a status.

## The whole solution

[[code-tabs]]

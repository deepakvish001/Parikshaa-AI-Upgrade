The ticket machine at Vyttila bus hub in Kochi runs a small Node program. No package may be put on it, so it needs its own runner. **Write `createRunner()` in `runner.js`**, with Node alone. `server.js` shows how it is used and listens on `process.env.PORT`; you cannot change it.

`createRunner()` gives a function `runner(req, res, next)`, for `http.createServer` or for the `use` of another runner. It has:

| Call | Its functions run for |
|---|---|
| `use(...fns)` | every request |
| `use("/tickets", ...fns)` | `/tickets` and all below it, as `/tickets/7`, not `/tickets2` |
| `get("/fares", ...fns)`, `post(...)` | this method and exactly this path |

What follows `?` does not count here.

- Functions run in the order they were added, each when the one before calls `next()`.
- Under `use("/tickets", ...)`, `/tickets/7?a=1` has `req.url` `/7?a=1`, and `/tickets` has `/`. For the functions after it, `req.url` is whole again.
- `next(error)`, a throw and a rejected promise are all an error. Then only functions with four parameters run, `(error, req, res, next)`; without an error they are passed over. Their `next(error)` hands it on, their `next()` ends it.
- If a function calls `next` twice, the second call throws an `Error` and runs nothing.
- Once the answer has ended, nothing more runs, and a late error does not stop the server.
- Nobody answers: `404` and `{"error": "Not found"}`. An error is left: `500` and `{"error": "Something went wrong"}`. An inner runner does neither: the outer one goes on, with the error if there is one.

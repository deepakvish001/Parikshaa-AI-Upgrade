A boy at the library's door presses a button for each person who comes in. The librarian looks at the number from her desk. **Finish `server.js`**: both use the same address, `/visitors`, but with two methods.

| Request | What it does | Status | Answer |
|---|---|---|---|
| `GET /visitors` | only looks | `200` | `{"count": 3}` |
| `POST /visitors` | counts one more visitor | `201` | `{"count": 4}`, the new number |

- `app.post(path, (req, res) => ...)` is a route for `POST`, just as `app.get` is one for `GET`. The two routes live side by side.
- `res.status(201).json(...)` sets the status first and then sends. `201` means "made": a new visit is now in the count.
- The `POST` has no body. The request itself is the message.
- `GET` never changes the number, however often it is asked.

**The count is for one day.** The server is started every morning and the count then begins at `0`. So keep the number in the program's memory only: after a restart yesterday's visitors must be gone. Write no file.

The server uses `express` and listens on `process.env.PORT`.

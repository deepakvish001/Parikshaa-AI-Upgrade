In Mumbai many people open the board of the same bus stop each morning. The page should remember it, without a login: each person's **own browser** keeps it in a cookie. **Finish the three routes in `server.js`.** The stops are in `stops.js`, which you cannot change.

| Request | Answer |
|---|---|
| `GET /board` | `200` and the board of the stop in the cookie; `{"stop": null}` if there is none |
| `PUT /board/my-stop` with `{"stop": "dadar-tt"}` | `200`, the board of that stop, and the cookie |
| `DELETE /board/my-stop` | `204`, and the browser forgets the cookie. The same if there was none |

A board is

```json
{"stop": "dadar-tt", "name": "Dadar TT", "buses": ["27", "85", "172"]}
```

**The cookie**

- Its name is `myStop`, its value the code: `myStop=dadar-tt`.
- It lives for 180 days: `Max-Age=15552000` in the header, in seconds.
- It is sent only to `/board` and the addresses below it: `Path=/board`.

**What is a stop?** Only a code in `stops.js`.

- `PUT` with anything else, or without `stop`: `400` and `{"error": "..."}` in words of your own. No cookie is set, and an earlier choice stays.
- A cookie can be old, or written by hand. If it holds no stop, `GET /board` answers as if there were none.

The server listens on `process.env.PORT`. You may use `express` and `cookie-parser`.

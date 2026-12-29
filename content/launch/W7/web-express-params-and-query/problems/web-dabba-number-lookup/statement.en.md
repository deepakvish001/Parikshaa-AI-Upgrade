**In `server.js`, change `GET /dabbas/:number`** so that a number typed wrongly, such as `12a`, gets its own answer and not "No such dabba". The dabbas (tiffin boxes) are in `dabbas.js`, which you cannot change.

| The number in the address | Status | Answer |
|---|---|---|
| is not written with the digits 0 to 9 alone | `400` | `{"error": "A dabba number has digits only"}` |
| is, but no dabba has it | `404` | `{"error": "No such dabba"}` |
| is, and a dabba has it | `200` | that dabba, as it is in the list |

- One other sign anywhere is enough for `400`: a letter, a point, a minus, a space. So `12a`, `2.5`, `-3`, `1e1` and `0x5` are all typed wrongly.
- `0` is typed well. No dabba has it, so it gets `404`.
- Zeros in front change nothing, since some lids are painted that way: `027` is dabba 27.

**Example.** `GET /dabbas/27` answers:

```json
{"number": 27, "tiers": 4, "with": "Lata Pawar"}
```

`GET /dabbas`, the whole list, stays as it is. The line that listens on `process.env.PORT` is there already.

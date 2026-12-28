The district office asks for the whole members' register, and the register grows every year. Today `sendMembers` first collects all the rows and only then answers. **Rewrite `sendMembers(res)` in `members.js`** so that the rows go out while they are being read.

The read-only `server.js` listens on `process.env.PORT` and calls your function for `GET /members`.

**The answer to `GET /members`**

- Status `200`, content-type `application/json`.
- One JSON list with every row once, in the register's order. All pieces together must be right JSON:

```json
[
  {"card": "R-1", "name": "Meera Joshi", "address": "House 1, …", "note": "Reads …"},
  {"card": "R-2", "name": "Imran Qureshi", "address": "House 2, …", "note": "Reads …"}
]
```

- Spaces and line breaks between the rows are up to you. A register without rows gives `[]`.
- Every caller gets the full list, also the second one, and two at the same time.

**What you use**

- `readRows()` from `register.js` (read-only) gives the rows one at a time: `for await (const row of readRows())`.
- The line to the caller takes the rows more slowly than the register gives them.

**The rule:** at no moment may more than **1000** rows be read from the register and not yet gone down the line. The register has 3000, in some checks fewer. After a download `GET /stats` tells the largest number there was. Today it says `{"rows": 3000, "mostWaiting": 3000}`.

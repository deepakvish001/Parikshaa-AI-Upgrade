**`server.js` me `GET /dabbas/:number` badlo** taaki galat type kiya number, jaise `12a`, "No such dabba" ki jagah apna alag jawab paaye. Dabbas `dabbas.js` me hain, use badal nahi sakte.

| Address ka number | Status | Jawab |
|---|---|---|
| sirf 0 se 9 ke digits se nahi likha | `400` | `{"error": "A dabba number has digits only"}` |
| digits se likha hai, par ye number kisi dabbe ka nahi | `404` | `{"error": "No such dabba"}` |
| digits se likha hai, aur ek dabbe ka hai | `200` | wo dabba, jaisa list me hai |

- Kahin bhi ek doosra nishaan ho to `400`: letter, point, minus, space. Yaani `12a`, `2.5`, `-3`, `1e1` aur `0x5`, sab galat type kiye hue hain.
- `0` theek type kiya hua hai. Ye number kisi dabbe ka nahi, isliye `404`.
- Aage lage zero se kuch nahi badalta, kyunki kuch dhakkan par aise hi paint hai: `027` matlab dabba 27.

**Example.** `GET /dabbas/27` ka jawab:

```json
{"number": 27, "tiers": 4, "with": "Lata Pawar"}
```

`GET /dabbas`, yaani poori list, waisi hi rahegi. `process.env.PORT` par sunne wali line pehle se likhi hai.

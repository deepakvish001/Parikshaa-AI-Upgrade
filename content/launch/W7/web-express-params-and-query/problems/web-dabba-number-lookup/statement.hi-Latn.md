Annapurna Tiffins ke har steel dabbe ke dhakkan par ek number paint kiya hua hai. Koi dabba wapas na aaye to Sunita counter par uska number type karke dekhti hai ki wo kiske paas hai. Galti se `12a` type ho jaye to server "No such dabba" bolta hai, aur wo aisa dabba dhoondhne lagti hai jo kabhi khoya hi nahi.

**`server.js` me `GET /dabbas/:number` badlo**, taaki galat type kiye number ko apna alag jawab mile. Dabbe `dabbas.js` me hain, use aap badal nahi sakte.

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

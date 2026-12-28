Every evening the post at Dhauli sends its report to the dam over an old wire, with a sum that shows whether a byte was hurt on the way. **Write the async function `receive(wire, sentSum)` in `report.js`.**

`wire` is a stream. It gives the report as Buffers of 7 bytes, the last perhaps shorter. `sentSum` is the sender's sum: the first 8 hex digits of the report's sha256. Some write it in capitals.

Return an object:

| Field | Value |
|---|---|
| `sum` | the first 8 hex digits of the sha256 of all bytes that came, small letters |
| `whole` | `true` if it is the sender's sum, capitals or not |
| `lines` | the report's lines as a list of texts, without `\n` |

- Each line ends with `\n`; the last one may lack it. That last `\n` begins no new line. An empty line between others is a line, `""`.
- An empty report has no lines: `[]`.
- A damaged report must not be read out: `lines` is `[]`.

**Example.** `main.js` and `wire.js` are given. `node main.js evening` takes `evening.txt` and the sum in `evening-sum.txt`, and prints

```
sum: 34fbec4f
whole
| Evening report, Dhauli post
| Ridge −9°C, no rain
| Lamp oil bought: ₹640
| Night keeper: Meena
```

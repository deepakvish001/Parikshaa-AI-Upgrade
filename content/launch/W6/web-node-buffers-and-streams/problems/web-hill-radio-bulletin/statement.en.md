From the weather post at Dhauli a small radio carries each bulletin down to the valley. It counts bytes, not letters, and takes no bulletin that has more bytes than its limit. **Write two functions in `bulletin.js`.**

**`measure(text, limit)`** returns an object with three fields:

| Field | Value |
|---|---|
| `letters` | the text's `length`, just as JavaScript counts it (so an emoji such as `🌧` is 2) |
| `bytes` | how many bytes the text takes in UTF-8 |
| `fits` | `true` if `bytes` is not more than `limit`, else `false`. Exactly the limit still fits |

An empty text has 0 letters and 0 bytes, and fits.

**`receive(bytes)`** is for the set in the valley. It gets the bytes of one bulletin as a `Buffer` and returns the text, a string, with every letter as it was sent.

`main.js` is given. It takes a file with one bulletin a line, and the limit.

**Example.** `node main.js bulletins.txt 40` prints

```
30 letters, 30 bytes: sent
  heard: Rain 12 mm at Rohni, road open
33 letters, 34 bytes: sent
  heard: Tonight 4°C at Dhauli, frost by 5
17 letters, 45 bytes: too long by 5
26 letters, 28 bytes: sent
  heard: Diesel ₹92 at Narkot today
```

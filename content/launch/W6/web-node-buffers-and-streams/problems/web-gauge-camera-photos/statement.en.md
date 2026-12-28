A camera watches the river gauge at Narkot. It sends its files as base64 text, and the names it gives them cannot be trusted: a `.png` may well be a JPEG. **Write two functions in `photos.js`.**

**`look(photo)`** gets `{ name, data }`, where `data` is the file in base64. It returns three fields about the file itself:

- `kind`: `png`, `jpeg`, `pdf` or `gzip` if the file **begins** with all the bytes of that mark, else `unknown`
- `size`: how many bytes the file has
- `start`: its first four bytes in hex, small letters, no spaces. A shorter file gives what it has, an empty one `""`

| Kind | The file begins with (hex) |
|---|---|
| `png` | `89 50 4e 47 0d 0a 1a 0a` |
| `jpeg` | `ff d8 ff` |
| `pdf` | `25 50 44 46 2d` |
| `gzip` | `1f 8b` |

**`packCaption(text)`** is for the way back, to the camera. Return the UTF-8 bytes of `text` as base64. Captions may be in Hindi.

**Example.** `main.js` is given. `node main.js photos.json` prints

```
gate-1.png: jpeg, 11 bytes, starts "ffd8ffe0"
pass.jpg: png, 12 bytes, starts "89504e47"
  caption sent: UGFzcywgNiBhbQ==
bill.pdf: pdf, 9 bytes, starts "25504446"
fog.jpg: unknown, 3 bytes, starts "666f67"
```

The caption was `Pass, 6 am`.

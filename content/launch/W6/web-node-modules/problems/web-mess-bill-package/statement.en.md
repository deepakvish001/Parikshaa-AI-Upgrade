Raju's sum for the mess bill works, and now reception wants it too. So the folder becomes a **package**: code with a card, `package.json`, that says what it is called and what others may use. The code is ready. **Write `package.json`.**

A package can import itself by its own name once the card has `exports`. The read-only `reception.js` does this:

```
node reception.js bill 26
26 days: ₹2780

node reception.js rates
breakfast: ₹24
lunch: ₹43
dinner: ₹40

node reception.js open src/round.js
src/round.js: closed

node reception.js run full-month
30 days: ₹3210

node reception.js node 20.19.0
Node 20.19.0: no
```

**What the card says**

- `name` is `@sarayu/mess-bill`, `version` is `1.0.0`, `type` is `module`.
- `exports`: the bare name opens `src/bill.js`, and the name with `/rates` after it opens `src/rates.js`. **Every other path stays closed.**
- `scripts`: `start` runs `node desk.js`, and `full-month` runs `node desk.js 30`.
- `engines`: under `node`, version 22 **or any newer one**, written with `>=`.

This is the card of another package, the laundry's:

```json
{
  "name": "@sarayu/laundry-tag",
  "version": "2.1.0",
  "type": "module",
  "exports": {
    ".": "./tag.js",
    "./colours": "./lists/colours.js"
  },
  "scripts": {
    "print": "node printer.js A-12"
  },
  "engines": {
    "node": ">=20"
  }
}
```

In `exports`, `.` is the bare name, and every path starts with `./`. JSON takes double quotes only, no comments, and no comma after the last entry.

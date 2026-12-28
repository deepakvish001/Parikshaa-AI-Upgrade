Raju ka mess bill ka hisaab chalta hai, aur ab reception ko bhi chahiye. Isliye ye folder ek **package** banega: code, aur saath me ek card, `package.json`, jo batata hai ki uska naam kya hai aur doosre kya use kar sakte hain. Code taiyaar hai. **`package.json` likho.**

Card me `exports` ho to package khud ko apne hi naam se import kar sakta hai. Read-only `reception.js` yahi karta hai:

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

**Card kya kehta hai**

- `name` hai `@sarayu/mess-bill`, `version` hai `1.0.0`, `type` hai `module`.
- `exports`: sirf naam se `src/bill.js` khulta hai, aur naam ke baad `/rates` lagane se `src/rates.js`. **Baaki har path band rehta hai.**
- `scripts`: `start` chalata hai `node desk.js`, aur `full-month` chalata hai `node desk.js 30`.
- `engines`: `node` ke neeche, version 22 **ya usse naya koi bhi**, `>=` se likha hua.

Ye ek doosre package ka card hai, laundry ka:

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

`exports` me `.` ka matlab hai sirf naam, aur har path `./` se shuru hota hai. JSON me sirf double quotes chalte hain, comment nahi, aur aakhri entry ke baad comma nahi.

## Idea

Node me modules JavaScript se pehle aa gaye the. Purani kism ka naam **CommonJS** hai: `require` cheez laata hai, `module.exports` cheez deta hai. Nayi kism wahi hai jo tum jaante ho, `import` aur `export`. Node har file ke liye tay karta hai ki wo kis kism ki hai, aur `package.json` me `"type": "module"` uske neeche ki har `.js` file ko "nayi" kehta hai. Yaani Raju ki files me kuch toota nahi; unhe bas doosre tareeke se padha ja raha hai.

Purani kism tumhe saalon tak milegi, isliye use padhna seekho. Uska zyada hissa line by line badal jaata hai.

## Line by line

| Purana | Naya |
|---|---|
| `require("fs")` | `import { readFileSync } from "node:fs"` |
| `require("./rules")` | `import { isFree, rateFor } from "./rules.js"` |
| `require("./rates.json")` | `import rates from "./rates.json" with { type: "json" }` |
| `module.exports = fineFor` | `export default` |
| `module.exports.noteFor` | `export function noteFor` |
| `__dirname` | `import.meta.dirname` |

Phir jo bacha use dheere se padho. Purani files strict nahi thi: bina `const` ke `half = …` chupchaap poore program ka ek variable bana deta tha. Module hamesha strict hota hai, aur wahi line error hai:

```js
const half = Math.ceil(total / 2);
```

Node ko ye tabhi dikhta hai jab wo line chalti hai, aur uske liye total ₹100 hona chahiye. Jo program shuru ho gaya, zaroori nahi ki wo sahi chalta bhi ho.

## Aam galtiyan

- **Ek command chala kar ruk jaana.** Code ki har branch ko ek baar chalao: free din, bada total, anjaan meal.
- **JSON ko code me paste kar dena**, kyunki import ne error diya. Phir Raju `rates.json` badalta hai aur kuch nahi hota.
- **Raaste me safai karna.** `rates[meal] || rates.dinner` chhota hai, par `||` 0 ko "hai hi nahi" samajhta hai, aur free breakfast ₹20 ka ho jaata hai. Pehle badlo, safai baad me, do alag kadam me.

## Kaam par

Purana aur naya saath-saath rehte hain. Module purani file ko `import` kar sakta hai, aur aaj ka Node `require` ko bhi zyada-tar modules kholne deta hai, isliye bada project thodi-thodi files karke badla jaata hai.

## Poora solution

[[code-tabs]]

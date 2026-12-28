Raju ka program un meals ka fine ginta hai jo book hue par khaye nahi gaye. Uski do files purani hain. Nayi `package.json` kehti hai `"type": "module"`, isliye Node ab har `.js` file ko module ki tarah padhta hai, aur purane words use rok dete hain. **`mess/fines.js` aur `mess/rules.js` ko modules bana do.** Baaki sab taiyaar hai.

```
node desk.js 2026-11-02 2026-11-03:lunch 2026-11-08
```

```
2026-11-02 dinner: ₹20
2026-11-03 lunch: ₹15
2026-11-08 dinner: no fine
Total: ₹35
Pay Raju before Sunday.
```

| Purana word | Kya karta hai |
|---|---|
| `require("./rules")` | Doosri file jo deti hai wo le aata hai; ending chhodi ja sakti hai. `.json` file apna data deti hai |
| `module.exports = x` | `x` wo cheez hai jo ye file deti hai. Module me: default export |
| `module.exports.name = y` | `y` bhi deta hai, ek naam se |
| `__dirname` | Is file ka folder |

Module me JSON `import data from "./data.json" with { type: "json" }` se aata hai, aur har variable declare karna zaroori hai.

**Program jo karta hai wo wahi rahe:** `free-days.txt` wale din fine nahi, bina meal wale word ka matlab dinner, jo meal `rates.json` me nahi hai uska fine dinner jitna, aur `noteFor` wahi teen notes deta hai. `rates.json` aur `free-days.txt` ko Raju badalta rehta hai.

File kis kism ki hai, ye batane ka doosra tareeka: `.mjs` hamesha module hai, `.cjs` hamesha purani kism. Yahan naam wahi rahenge.

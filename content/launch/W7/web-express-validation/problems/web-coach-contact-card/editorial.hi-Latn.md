## Idea

Do values alag dikh kar bhi ek ho sakti hain: ` Rokeya@Malda.example.in` aur `rokeya@malda.example.in` ek hi mailbox hai. Isliye value ko **pehle ek roop me lao**, phir check karo, milao aur save karo. Aur "kuch nahi hai" ke ek se zyada matlab hote hain: har field ke liye tay karo.

## Ek-ek kadam

**1. Pehle saaf, phir check.** `zod` ke niyam ke hisse left se right chalte hain:

```js
const text = z.string().trim();
// …
email: text.toLowerCase().pipe(z.email()),
```

`pipe` saaf kiye hue text ko agle niyam ke haath me deta hai. `z.email().trim()` likho to check pehle chalta hai aur use space dikhta hai, isliye sahi email bhi mana ho jaata hai. Sport me bhi yahi baat hai: akela `z.enum` sirf `kho-kho` ko jaanta hai, `Kho-Kho` ko nahi.

Naam me bhi kram maayne rakhta hai. `text.min(1)` pehle trim karta hai, phir ginta hai. `z.string().min(1).trim()` teen space ko teen characters gin leta hai, aur khaali naam save ho jaata hai.

**2. Khaali hone ke teen tareeke.**

| Schema me | Bheja hi nahi | `null` |
|---|---|---|
| `.optional()` | chalega, bahar hi rehta hai | mana |
| `.nullable()` | mana | chalega, waisa hi rehta hai |
| `.default("hi")` | `hi` ban jaata hai | mana |

Teeno alag baat kehte hain. `phone` ka na hona matlab "maine bataya nahi". `assistant: null` matlab "main bata raha hoon: koi nahi hai". `.nullish()` dono ko chalne deta hai, isliye use tabhi lo jab dono sach me theek hon.

**3. Jo nikla wahi use karo.** `sent.data` me saaf card hai, default ke saath. `req.body` me ab bhi wahi hai jo bheja gaya tha. Milao aur save karo `sent.data`:

```js
if (coaches.some((c) => c.email === card.email)) { /* 409 */ }
```

Card theek se bhara hua hai, isliye ye 400 nahi hai. Wo pehle se saved cheez se takraata hai: uske liye `409` hai.

## Aam galtiyan

- **`req.body.email` se milana.** Safai to ki, par use nahi ki.
- **Sirf naye email ko small karna.** Save karne se pehle bhi saaf karo, warna capital letters wala purana card kabhi nahi milega.
- **Jawab me `phone: null`**, jab phone bheja hi nahi gaya. Padhne wala samajh nahi paata ki phone mitaya gaya tha ya kabhi bataya nahi.
- **Haath se `body.language || "hi"`.** Ye galat `""` ya `null` ko bhi chupchaap `hi` bana deta hai.

Database ho to saaf kiye hue email par unique index lagta hai. Tab do server ek saath save karein, phir bhi niyam bana rehta hai.

## Poora solution

[[code-tabs]]

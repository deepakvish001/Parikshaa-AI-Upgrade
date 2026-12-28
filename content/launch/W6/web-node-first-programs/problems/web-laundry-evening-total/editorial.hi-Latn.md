## Idea

Is program ko do tarah ka input milta hai, aur dono apne alag raaste se aate hain. **Jo har run me badalta hai**, yaani list, wo standard input se aati hai. **Jo us jagah ka hai jahan program chalta hai**, yaani rate, wo environment se aata hai. Isliye list ya daam badle to kisi ko code nahi chhoona padta.

Dono me tumhe text milta hai, aur wo tumhari ummeed se thoda alag dikh sakta hai. Kaam ye hai ki pehle use saaf karo, aur ginti uske baad.

## Ek-ek kadam

**1. Ek text se lines.** `text.split("\n")` har line end par kaatta hai. Text line end par khatam ho, to list ka aakhri tukda ek khaali text hota hai.

**2. Pehle saaf karo, phir chuno.** Windows wali line ke end me ab bhi `\r` hota hai. Wo dikhta nahi, par line `""` ke barabar nahi hoti. `trim()` dono taraf ke spaces aur line ends hata deta hai:

```js
const lines = text.split("\n").map((line) => line.trim());
const bags = lines.filter((line) => line !== "");
```

Ab `bags` me asli bags hain aur kuch nahi, isliye uski length hi pehla jawab hai. Khaali list ke liye alag case nahi chahiye.

**3. Pieces jodo.** Line ko space par kaato, doosra hissa lo, uska number banao, aur jodo.

**4. Rate.** `process.env.LAUNDRY_RATE ?? 8` me 8 tabhi aata hai jab variable `undefined` ya `null` ho. Phir uska number banao.

## Aam galtiyan

- **`Number(process.env.LAUNDRY_RATE) || 8`.** `||` poochta hai "kya ye true hai?", aur number 0 true nahi hai. Free din par bhi sabse ek piece ke ₹8 le liye jaate hain. `??` poochta hai "kya ye hai?", aur yahan sawaal yahi hai.
- **`lines.length` ginna.** Usme khaali lines bhi hain.
- **Aakhri line hamesha phenk dena.** List bina line end ke khatam ho, to wo line ek bag hai.

Kaam par program aksar ek kataar ke beech me hota hai, jaise `cat evening.txt | node laundry.js`. Wo standard input padhta hai, use fark nahi padta ki use kaun bharta hai. Passwords, addresses aur prices bhi isi tarah environment se aate hain.

## Poora solution

[[code-tabs]]

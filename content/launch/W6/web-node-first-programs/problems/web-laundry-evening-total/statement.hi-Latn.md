**`laundry.js` likho** jo standard input ki list ka total nikaale; line me room, space, pieces. `evening.txt` aisi list hai:

```
A-12 5
C-3 11

B-20 7
```

**`laundry.js` likho** taaki `node laundry.js < evening.txt` ye print kare:

```
Bags: 3
Pieces: 23
To collect: ₹184
```

**List.** `<` file ko **standard input** me daalta hai. `readFileSync(0, "utf8")` poora ek lamba text deta hai (0 standard input, `"utf8"` yaani text).

- Khaali lines kahin bhi ho sakti hain. Wo bags nahi hain.
- List Windows computer se aa sakti hai. Wahan line `\r\n` par khatam hoti hai, sirf `\n` par nahi.
- Aakhri line ke baad line end ho sakta hai, ya nahi bhi.
- Khaali list bhi theek hai: 0 bags, 0 pieces, ₹0.

Baaki har line sahi hoti hai.

**Rate** list me nahi. Wo ek **environment variable** hai, jo `process.env` me naam se, hamesha text me milta hai. `process.env.LAUNDRY_RATE` ek piece ka daam hai, poore rupaye me. Set na ho to `undefined` milta hai, aur ek piece ₹8 ka hota hai. Tyohaar par dhulai free hoti hai, aur tab ye `0` par set hota hai.

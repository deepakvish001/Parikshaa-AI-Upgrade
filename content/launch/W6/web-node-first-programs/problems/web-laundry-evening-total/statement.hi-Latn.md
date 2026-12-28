Shaam ko Salma Sarayu hostel ki laundry ka har bag likhti hain: room, ek space, pieces ka number. `evening.txt` aisi hi ek list hai:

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

**List.** Command ka `<` file ko program ke **standard input** me daal deta hai. `readFileSync(0, "utf8")` use poora padhta hai aur tumhe ek lamba text deta hai. 0 ka matlab standard input hai, aur `"utf8"` kehta hai ki tumhe text chahiye.

- Khaali lines kahin bhi ho sakti hain. Wo bags nahi hain.
- List Windows computer se aa sakti hai. Wahan line `\r\n` par khatam hoti hai, sirf `\n` par nahi.
- Aakhri line ke baad line end ho sakta hai, ya nahi bhi.
- Khaali list bhi theek hai: 0 bags, 0 pieces, ₹0.

Baaki har line sahi hoti hai.

**Rate.** Ye list me nahi hai. Tenzin ise computer par set karte hain, ek **environment variable** ki tarah. Program ko ye `process.env` me milte hain, naam se aur hamesha text me. `process.env.LAUNDRY_RATE` ek piece ka daam hai, poore rupaye me. Set na ho to `undefined` milta hai, aur ek piece ₹8 ka hota hai. Tyohaar par dhulai free hoti hai, aur tab ye `0` par set hota hai.

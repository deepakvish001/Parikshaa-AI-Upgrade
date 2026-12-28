Kirana dukaan me customer jo leta hai wo khate me likha jaata hai, aur aakhri paisa tak hisaab sahi hona chahiye. **`script.js` likho** taaki total aur balance har key ke saath chalein.

Page par amounts hain `#sugar` (Sugar), `#tea` (Tea leaves) aur `#soap` (Soap), phir `#paid` (Paid now), aur do lines `#total` aur `#balance`.

**Amount** me ek ya zyada digits hote hain, aur zaroorat ho to dot ke baad zyada se zyada do digits: `45`, `12.5` (yaani 12 rupaye 50 paise), `12.50`. `12.` bhi theek hai, koi abhi type kar raha hai. Khaali field 0 gina jaata hai. Baaki sab galat hai: `12abc`, `1.005`, `-5`, `1,200`.

**Jab chaaron fields theek hon**

- `#total` teeno cheezon ka jod hai, hamesha paise ke do digits ke saath: `₹88.25`, `₹0.05`.
- `#balance` kehta hai `₹8.25 left to pay`, `₹11.75 to give back` ya, jab kuch baaki na ho, `Nothing left to pay`.

**Jab koi field galat ho**

- Uska `aria-invalid` `true` ho jaata hai, aur page use laal dikhata hai. Baaki har field ke liye wo `false` hai.
- `#total` kehta hai `Check the marked amount`, aur `#balance` khaali hai.

**Example.** Sugar `45`, tea leaves `12.5`, soap `30.75`: total hai `₹88.25`. Customer `100` deta hai, aur `#balance` kehta hai `₹11.75 to give back`.

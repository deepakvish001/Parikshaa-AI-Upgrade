Sunday stall par tum likhte ho ki kis dish ki kitni plates chahiye. Abhi har row apna number apne paas rakhti hai, isliye kuch joda nahi ja sakta. **`stall.tsx` aur `dish-row.tsx` badlo** taaki stall ko poora order pata ho. Baaki files fixed hain. Labels, classes aur id `total` waise hi rakho.

- **Rows ka order.** Plates wali dishes pehle, baaki unke baad. Dono groups ke andar dishes `menu` jaise order me rehti hain. Ye likhte-likhte hota hai.
- **Field tumhara hi rehta hai.** Jab tum `12` jaisa number likhte ho, row upar jaati hai aur focus usi dish ke field me rehta hai.
- Plates wali row par class `wanted` bhi hoti hai.
- **Field sirf digits leta hai.** Baaki characters chhod diye jaate hain. `0` aur khaali ek hi hai: field tab khaali hota hai.
- `#total` me `Nothing ordered yet` likha hai, ya plates aur daam: `1 plate, ₹20`, `5 plates, ₹160`.
- **Clear the order** har field khaali karta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Vada pav ke liye `2` likho: wo Poha ke upar aata hai, aur line kehti hai `2 plates, ₹40`. Phir Idli ke liye `3` likho: Idli, Vada pav, Poha, Dhokla, aur `5 plates, ₹160`.

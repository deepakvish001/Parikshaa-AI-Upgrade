Dopahar ko weather post nadi ki slips ki ek file padhta hai. Clerk unhe check karwata hai, aur dopahar ki bell pehle se set hai. **`siren.js` me `handleSlips(slips, desk)` likho** taaki sab kuch sahi order me baje.

`slips` ek list hai, `{ post, level, red }` ki. Nadi **high** tab hai jab uska `level` `red` ke barabar ya upar ho. `desk` ke do functions hain:

| | |
|---|---|
| `desk.siren(post)` | Siren bajata hai. Ek promise return karta hai jo gaon ka jawab aane par poora hota hai |
| `desk.diary(count)` | Likhta hai ki kitne siren baje |

**Har file ka order**

1. `handleSlips` bina kuch bajaye return karta hai.
2. **Saari** slips check hoti hain. `main.js` ne ye kaam tumhe call karne se pehle promise kiya hai. Ye ek chain hai jo slips ki ginti ke saath badhti hai.
3. Har high nadi ke liye siren ek baar bajta hai, slips ke order me. Har siren pichhle wale ke jawab ka intezaar karta hai.
4. Bell. `main.js` ne use tumhe call karne se pehle `setTimeout(…, 0)` se set kiya hai. **Uske baad na koi siren aaye, na koi jawab.**
5. `desk.diary` ek baar call hota hai, 0 siren hon tab bhi. Khaali file me koi slip nahi hoti.

`main.js` kai files padh sakta hai, ek ke baad ek. Har file ki apni ginti hai.

`node main.js monday.txt` ye print karta hai:

```
slips handed over
checked: Rampur
checked: Kalsi
checked: Tilwara
siren: Rampur
answer: Rampur
siren: Tilwara
answer: Tilwara
bell
diary: 2
```

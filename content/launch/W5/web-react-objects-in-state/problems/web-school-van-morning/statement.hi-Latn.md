Shanti didi school van me saath jaati hain aur har stop par bachchon ko tick karti hain. Abhi tap karne se kuch nahi hota. **`van.jsx` me component `Van` ko chalao.** Baaki files fixed hain. Texts aur ids `count`, `missing` aur `seats` waise hi rakho.

- **Bachche ka button** par `aria-pressed` `"true"` hai jab bachcha van me hai, warna `"false"`. Ek tap bachche ko andar karta hai, agla tap bahar.
- **`#seats`** me van ke bachchon ke naam hain, jis order me wo chadhe. Jo utarkar phir chadhta hai wo aakhir me aata hai.
- **All of Lake Road** (har stop ka aisa button hai) us stop ke un sab bachchon ko andar karta hai jo abhi andar nahi hain, stop ke order me. Jo pehle se andar hai wo apni jagah par rehta hai.
- **`#count`** batata hai kitne andar hain: `2 of 8 in the van`.
- **`#missing`** baaki bachchon ke naam page ke order me leta hai: `Still to come: Meher, Zoya`. Koi baaki na ho to likha aata hai `Everyone is in`.
- **Everyone got down** van khaali kar deta hai.

Shuru me van khaali hai.

**Example.** Tara par tap karo, phir Ishaan par: `#seats` me Tara, Ishaan hain, aur `#count` kehta hai `2 of 8 in the van`. Ab All of Old Market: Tara, Ishaan, Dev, Anaya, Rohan. Meher, Zoya, Kabir ka aana baaki hai.

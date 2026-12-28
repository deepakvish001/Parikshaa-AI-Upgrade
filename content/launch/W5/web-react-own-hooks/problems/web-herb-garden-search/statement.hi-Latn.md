Herb garden ka register ek slow line par hai. Par page har letter par usse poochhta hai, aur gardener har us bed par bheja jaata hai jis se tum guzarte ho. Page pehle se ek hook bulata hai, `useSettled`, text ke liye aur number ke liye.

**Ye hook `use-settled.ts` me likho.** Baaki files fixed hain.

`useSettled<T>(value: T, ms: number): T`

- Pehli baar wo pehli `value` turant deta hai.
- Badlav ke baad wo wahi value deta rehta hai jo pehle de raha tha. Nayi tab milti hai jab wo `ms` milliseconds tak na badle. Har badlav intezaar phir se shuru karta hai.
- **Khaali text `""` intezaar nahi karta.** Wo turant milta hai, aur usse pehle wali value khud kabhi wapas nahi aati.
- Sirf `""` khaali hai. Number `0` baaki sabki tarah rukta hai: bed 0 me seedlings hain.

Page ki clock ruki hui hai. Do buttons use aage badhate hain, aur `setTimeout` usi ke saath chalta hai. Search 1 second rukti hai, gardener 2. Hara panel dikhata hai ki sach me kya bheja gaya.

Type error ke saath Submit pass nahi hota.

**Example.** `tulsi` likho: kuch nahi jaata. 1 second baad panel `Asked: tulsi` kehta hai, ek hi baar, aur page `Found for tulsi: 1`. Field khaali karo: page turant `Write a name to search` kehta hai.

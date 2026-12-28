Mess apna poora hafta ek page par rakhta hai. Ek waqt par ek hi din khula hona chahiye, par Meera leave form bharne se pehle do dinon ko saath dekhna chahti hai. Isliye din ko pin kar sakte hain. **`script.js` likho.** HTML aur CSS pakke hain.

Har `.day` me din ke naam wala `.toggle` button hai, ek `.dishes` hissa hai, aur usi hisse ke andar `.pin` button hai. HTML me `Monday` khula hai; script wahin se shuru hoti hai.

**Din ke naam wala button**

- **Band** din par: wo din khulta hai. Baaki har khula din band hota hai, par **pin kiya hua** din khula rehta hai.
- **Khule** din par: sirf wahi din band hota hai, chahe wo pin ho. Band hone par pin hat jaata hai, isliye dobara khulne par din pin nahi hota.

**`Pin` button**

- Ye din ko pin karta hai, aur agla click pin hata deta hai.
- Us waqt kuch khulta ya band nahi hota. Jis din ka pin hata, wo agla koi din khulne par band hota hai, baaki dinon ki tarah.

**Page kya kehta hai**

| | Haan | Nahi |
|---|---|---|
| Din khula hai? `.toggle` par `aria-expanded` | `"true"` | `"false"`, aur `.dishes` par `hidden` |
| Pin hai? `.pin` par `aria-pressed` | `"true"` | `"false"` |

Kai din pin ho sakte hain, aur ye sab baar-baar chalta hai.

**Example.** Monday pin karo, Tuesday kholo: dono khule hain. Friday kholo: Tuesday band hota hai, Monday aur Friday khule hain.

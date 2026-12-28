Bus ka page dikhata hai ki har route kahan se shuru hota hai aur kahan khatam. Beech ke stops bhi wahan hain, par chhupe hue, aur buttons abhi kuch nahi karte. **`script.js` likho** taaki har button apne route ke stops khole. HTML aur CSS pakke hain.

Har `.more` button par `aria-controls` hai jisme uski list ki id hai: `between-12` ya `between-7a`. Band list par `hidden` attribute hota hai.

**Page khulne par**

- Dono lists band hain.
- Har button batata hai ki uske peeche kitne stops hain: `Show 6 stops between`. Script list ke `<li>` ginti hai. 6 aur 4 ko `script.js` me type mat karo: stops badalte hain, aur text sach rehna chahiye.

**Button par click**

| List thi | List | Button ka text | `aria-expanded` |
|---|---|---|---|
| band | khulti hai | `Hide stops` | `"true"` |
| khuli | band hoti hai | phir se `Show 6 stops between` | `"false"` |

- `aria-expanded` button par hota hai. Jo passenger dekh nahi sakta, use ye batata hai ki list khuli hai ya nahi.
- Dono routes ek doosre ko nahi jaante. Ek kholne se doosra waisa hi rehta hai, isliye dono khule ho sakte hain.
- Ye sab baar-baar chalta hai.

**Example.** Route 7A par button kehta hai `Show 4 stops between`. Ek click se Clock Tower, District Hospital, Stadium aur Ring Road dikhte hain, aur button kehta hai `Hide stops`.

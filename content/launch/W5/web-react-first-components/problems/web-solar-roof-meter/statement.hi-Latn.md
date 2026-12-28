Hamari chhat ke panels roz ek number bhejte hain: poori dhoop wale din ka kitna hissa mila. Number page par hai, rangeen patti nahi hai. **`solar-meter.jsx` me track aur bar ko unka roop do.** Baaki files fixed hain, isliye dono elements par `style` se likho.

Yahan `style` ek object leta hai, isliye braces ke do jode hote hain: `style={{ width: 44, backgroundColor: "#ffc52e" }}`. Isi file ke peele suraj par ek hai.

- Naam ek hi shabd me, beech me bade letter ke saath likhte hain: `backgroundColor`, `background-color` nahi.
- Seedhe number ka matlab pixels hai. Percent text hota hai, jaise `"50%"`.

Data `solar.js` se aata hai: `today.percent` 0 se 100 tak ka number hai, `today.colour` text me ek rang hai.

- **Track** (class `track`) `280` pixels chauda hai.
- **Bar** (class `bar`, track ke andar) track ka utna hi percent chauda hai jitna us din ka percent hai, aur uske background me us din ka rang hai. 0 par bar dikhta nahi, 100 par track poora bhara hai.

Button `Next day` diya hua hai: wo `today` ko badalta hai aur tumhara component phir se draw karta hai. Bar ko bhi saath badalna hai.

**Example.** Monday ko `today.percent` `62` hai aur `today.colour` `"#e59500"`. Bar orange hai aur track ka 62% dhakta hai. `Next day` ke baad Tuesday hai: hara, 88%.

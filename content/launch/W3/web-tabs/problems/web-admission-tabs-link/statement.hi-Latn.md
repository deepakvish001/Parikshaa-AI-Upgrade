College aise link bhejna chahta hai jo sahi tab kholein. **`script.js` likho** taaki tab address me rahe. Baaki files pakki hain, aur roles unme hain.

Tab `tab-fees` ka panel `panel-fees` hai aur hash `#fees`; baaki teen bhi isi tarah hain.

**Khula tab**

- Ye wahi hai jo address me hai, tab bhi jab page hash ke saath khule. Hash na ho, ya kisi tab ka naam na ho (`#2025`), to pehla tab khula hai, aur koi error nahi aata.
- Us par `aria-selected="true"` aur `tabindex="0"` hai; baaki par `"false"` aur `-1`. Sirf usi ka panel dikhta hai.

**Kya use badalta hai**

- Tab par click use kholta hai aur uska hash address me likhta hai.
- Panel ka link, jaise `#documents`, wo tab kholta hai. Link ab chhup gaya, isliye focus khule hue tab par jaata hai.
- `Back` pichhla tab kholta hai. Focus `Back` par hi rehta hai.

**Keys, jab focus kisi tab par ho**, tab kholti aur focus karti hain aur address badalti hain:

| Key | Tab |
|---|---|
| `ArrowRight` | agla; aakhri ke baad pehla |
| `ArrowLeft` | pichhla; pehle se pehle aakhri |
| `Home`, `End` | pehla, aakhri |

Doosre tab ya link par click `Back` ke liye ek kadam hai. Key **nahi** hai: uska tab abhi wale kadam ki jagah le leta hai.

**Example.** Naye khule page par `Documents` par click karo, phir `ArrowRight` dabao: `Show link` kehta hai `#dates`. Ek `Back` `Courses` kholta hai.

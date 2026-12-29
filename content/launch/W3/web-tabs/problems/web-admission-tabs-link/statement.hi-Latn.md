**`script.js` likho** taaki khula tab address me rahe. Baaki files pakki, roles unme.

`tab-fees` ka panel `panel-fees`, hash `#fees`; baaki teen aise hi.

**Khula tab**

- Address wala, hash ke saath page khule tab bhi. Hash na ho ya kisi tab ka nahi (`#2025`) to pehla, error nahi.
- Us par `aria-selected="true"`, `tabindex="0"`; baaki `"false"`, `-1`. Sirf uska panel.

**Kya badalta hai**

- Tab click: kholo aur hash address me.
- Panel ka link jaise `#documents` wo tab kholta hai. Link chhup gaya, to focus khule tab par.
- `Back` pichhla tab kholta hai. Focus `Back` par.

**Tab par focus ho to keys** kholti, focus karti aur address badalti hain:

| Key | Tab |
|---|---|
| `ArrowRight` | agla; aakhri ke baad pehla |
| `ArrowLeft` | pichhla; pehle se pehle aakhri |
| `Home`, `End` | pehla, aakhri |

Doosre tab ya link par click `Back` ka ek step. Key **nahi**: uska tab current step ki jagah leta hai.

**Example.** Shuru me `Documents` click, phir `ArrowRight`: `Show link` `#dates`. Ek `Back`: `Courses`.

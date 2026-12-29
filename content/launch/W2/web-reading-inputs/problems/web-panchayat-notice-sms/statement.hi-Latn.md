**`script.js` likho** taaki clerk dekhe 160 character wale SMS me kitni jagah bachi.

Page par box `#notice`, line `#left`, button `#send` aur teen `.template` buttons.

**`#left`**

- 160 tak: `160 left`, `12 left`, `0 left`.
- 160 se upar: `3 too many`. Sirf tab `#left` par class `over` (laal).
- Har character ginta hai, spaces bhi.

**Send button**

- Limit se upar, ya khaali / sirf spaces ho to `disabled`. Warna chale, theek 160 par bhi. Bhejna tumhara kaam nahi.

**Ready notices**

- `.template` click uska `data-text` box me daale, pehle wale ki jagah.

**Har key** aur har ready notice click ke baad sahi. Text **kabhi na kate**.

**Example.** `Meeting at 5 pm` 15 characters: `145 left`, Send chale. `Eye camp` 163: `3 too many`, Send `disabled`.

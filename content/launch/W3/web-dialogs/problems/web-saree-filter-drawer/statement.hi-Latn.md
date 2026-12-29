**`script.js` likho** taaki `Filters` drawer `#filters` khole. HTML, CSS, `list.js` pakke.

`<dialog id="filters">` poori screen bharta hai. Drawer jaisa hissa uske andar `.sheet` hai, right me. Bagal ka andhera hissa dialog ka.

**Khulna**

- `Filters` (`#open`) dialog **modal** khole.
- Boxes list ke **abhi** ke filters dikhaye. Shuru me koi tick nahi.

**`Show`** (`#show`)

- List sirf ticked fabrics ki sarees, drawer band. `list.js` me `showSarees(["Cotton", "Linen"])`. Khaali array sab dikhata hai.

**Bina use kiye band**

- `Close` (`#close`), `Escape`, aur `.sheet` ke bagal ke andhere par click drawer band. List wahi.
- Unused ticks bhool jaao: agli baar list ke filters.

**`.sheet` ke andar click** band na kare, jab tak `Show` ya `Close` par na ho, heading aur khaali jagah par bhi.

Har band ke baad focus `Filters` par.

**Example.** `Silk` tick, `Show`: 3 sarees. Phir kholo, `Linen` bhi tick, andhere par click: ab bhi 3. Phir kholo: sirf `Silk` tick.
